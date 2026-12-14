import {
  CROSSING,
  DEPARTURE,
  HARD_RATE,
  HERO_SLOW,
  IN_FLIGHT,
  type Mode,
  PLATE_LIMIT,
  SITES,
  START_ANODE,
  START_CATHODE,
  STATUS,
  VOLTS_CEILING,
  VOLTS_FLOOR,
  WINDOW,
  plateOdds,
  restingVolts,
  targetVolts,
} from "./model";
import { ANODE_FACE, BINS, CATHODE_FACE, CHART_BOTTOM, CHART_LEFT, CHART_RIGHT, CHART_TOP, chartX, chartY, onWire } from "./view";

const NS = "http://www.w3.org/2000/svg";

function add<K extends keyof SVGElementTagNameMap>(tag: K, attributes: Record<string, string | number>, parent: Element): SVGElementTagNameMap[K] {
  const node = document.createElementNS(NS, tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, String(value));
  parent.appendChild(node);
  return node;
}

/** The SVG groups and readouts the engine draws into; all rendered by live.tsx. */
export interface Nodes {
  anodeSites: SVGGElement;
  cathodeSites: SVGGElement;
  plated: SVGGElement;
  ions: SVGGElement;
  electrons: SVGGElement;
  volts: HTMLElement;
  curveDot: SVGCircleElement;
  chargeArea: SVGPathElement;
  dischargeArea: SVGPathElement;
  trace: SVGPolylineElement;
  traceDot: SVGCircleElement;
  bands: SVGGElement;
  events: SVGGElement;
}

/** What the engine tells React about. */
export interface Hooks {
  status: (text: string) => void;
  docked: (count: number) => void;
  stalled: (stalled: boolean) => void;
  mode: (mode: Mode) => void;
}

interface Site {
  el: SVGCircleElement;
  x: number;
  y: number;
  full: boolean;
  reserved: boolean;
}

interface Flight {
  t: number;
  dir: 1 | -1;
  src: Site;
  dst: Site | null;
  plate: boolean;
  ion: SVGGElement;
  ionTail: SVGCircleElement;
  electron: SVGGElement;
  electronTail: SVGCircleElement;
  hero: boolean;
  announced: boolean;
  fromX: number;
  toX: number;
  endX: number;
  endY: number;
  seed: number;
}

interface Band {
  t0: number;
  t1: number | null;
  rect: SVGRectElement;
}

interface Stamp {
  t: number;
  line: SVGLineElement;
  text: SVGTextElement;
}

const smooth = (u: number) => u * u * (3 - 2 * u);
const pickOne = <T>(list: T[]) => (list.length ? list[Math.floor(Math.random() * list.length)] : null);
const setFull = (site: Site, full: boolean) => site.el.setAttribute("data-full", full ? "true" : "false");

/** Ion route: along its row to the electrode face, across the electrolyte with a slight wander, then to its site. */
function ionAt(f: Flight, u: number): [number, number] {
  if (u < 0.22) return [f.src.x + (f.fromX - f.src.x) * (u / 0.22), f.src.y];
  if (u < 0.78) {
    const k = (u - 0.22) / 0.56;
    return [f.fromX + (f.toX - f.fromX) * k, f.src.y + (f.endY - f.src.y) * k + Math.sin(k * Math.PI * 2 + f.seed) * 3];
  }
  const k = (u - 0.78) / 0.22;
  return [f.toX + (f.endX - f.toX) * k, f.endY];
}

/** A short trailing tail behind a moving dot, capped in length. */
function trail(tail: SVGCircleElement, from: [number, number], to: [number, number], cap: number) {
  let dx = (from[0] - to[0]) * 1.6;
  let dy = (from[1] - to[1]) * 1.6;
  const length = Math.hypot(dx, dy);
  if (length > cap) {
    dx *= cap / length;
    dy *= cap / length;
  }
  tail.setAttribute("cx", dx.toFixed(1));
  tail.setAttribute("cy", dy.toFixed(1));
}

/** Filled band between the live voltage and the resting curve, one closed shape per run of recorded bins. */
function areaPath(bins: (number | null)[]) {
  let d = "";
  let run: [string, string, string][] = [];
  const close = () => {
    if (run.length > 1) {
      d += `M${run[0][0]},${run[0][1]}`;
      for (const point of run.slice(1)) d += `L${point[0]},${point[1]}`;
      for (const point of [...run].reverse()) d += `L${point[0]},${point[2]}`;
      d += "Z";
    }
    run = [];
  };
  for (const [index, volts] of bins.entries()) {
    if (volts === null) {
      close();
      continue;
    }
    const soc = index / (BINS - 1);
    run.push([chartX(soc).toFixed(1), chartY(volts).toFixed(1), chartY(restingVolts(soc)).toFixed(1)]);
  }
  close();
  return d;
}

/**
 * The cell's simulation (after BESS.engineer, CC BY 4.0): lithium undocks from one electrode, the ion crosses the
 * electrolyte while its electron goes round the wire, and both dock together on the other side. Voltage follows the
 * resting LFP curve, sagging when discharging and pushed up when charging. Charging above 2 C can plate lithium.
 */
export function createEngine(nodes: Nodes, hooks: Hooks) {
  const sitesOf = (group: SVGGElement, startFull: number): Site[] =>
    Array.from(group.querySelectorAll("circle"), (el, index) => ({ el, x: Number(el.getAttribute("cx")), y: Number(el.getAttribute("cy")), full: index < startFull, reserved: false }));
  const anode = sitesOf(nodes.anodeSites, START_ANODE);
  const cathode = sitesOf(nodes.cathodeSites, START_CATHODE);

  const sim = { mode: "discharge" as Mode, speed: 1, rate: 1, stalled: false, heroNext: false, heroActive: false };
  const flights: Flight[] = [];
  const bands: Band[] = [];
  const stamps: Stamp[] = [];
  const samples: [number, number][] = [];
  const chargeBins: (number | null)[] = new Array(BINS).fill(null);
  const dischargeBins: (number | null)[] = new Array(BINS).fill(null);
  let plated = 0;
  let spawnIn = 0.3;
  let kneeShown = false;
  let soc = START_ANODE / SITES;
  let volts = restingVolts(soc);
  let sampleIn = 0;
  let phase = "";
  const timers = new Set<number>();

  const now = () => performance.now() / 1000;
  const dockedCount = () => anode.filter((site) => site.full).length;

  function stamp(label: string) {
    const line = add("line", { x1: CHART_RIGHT, y1: CHART_TOP, x2: CHART_RIGHT, y2: CHART_BOTTOM, class: "cl-stamp" }, nodes.events);
    const text = add("text", { x: CHART_RIGHT, y: 23, "text-anchor": "middle", class: "cl-tick" }, nodes.events);
    text.textContent = label;
    stamps.push({ t: now(), line, text });
  }

  function refreshStatus() {
    if (sim.stalled) return;
    if (sim.mode === "paused") hooks.status(STATUS.paused);
    else if (sim.mode === "discharge") hooks.status(STATUS.discharge);
    else hooks.status(sim.rate > HARD_RATE ? STATUS.chargeHard : STATUS.charge);
  }

  function setStalled(stalled: boolean) {
    sim.stalled = stalled;
    hooks.stalled(stalled);
  }

  function stall(text: string, label: string) {
    if (sim.stalled) return;
    setStalled(true);
    stamp(label);
    hooks.status(text);
  }

  function dim(on: boolean) {
    const level = on ? "0.3" : "1";
    nodes.anodeSites.style.opacity = level;
    nodes.cathodeSites.style.opacity = level;
    nodes.plated.style.opacity = level;
  }

  function makeDot(parent: SVGGElement, hero: boolean, kind: "ion" | "electron") {
    const g = add("g", { class: `cl-${kind}` }, parent);
    const ion = kind === "ion";
    if (hero) add("circle", { r: ion ? 13.5 : 10, class: "cl-ring" }, g);
    const tail = add("circle", { r: ion ? 5 : 3.5, class: "cl-tail" }, g);
    add("circle", { r: ion ? (hero ? 9 : 7.5) : hero ? 5.5 : 5, class: "cl-body" }, g);
    const arm = ion ? 3.4 : 2.5;
    add("line", { x1: -arm, y1: 0, x2: arm, y2: 0, class: "cl-sign" }, g);
    if (ion) add("line", { x1: 0, y1: -arm, x2: 0, y2: arm, class: "cl-sign" }, g);
    return { g, tail };
  }

  function spawn() {
    const dir: 1 | -1 = sim.mode === "discharge" ? 1 : -1;
    const from = dir > 0 ? anode : cathode;
    const to = dir > 0 ? cathode : anode;
    const src = pickOne(from.filter((site) => site.full && !site.reserved));
    if (!src) {
      if (dir > 0) stall(STATUS.empty, "empty");
      else stall(plated > 0 ? STATUS.fade : STATUS.full, "full");
      return;
    }
    const plate = dir < 0 && plated < PLATE_LIMIT && Math.random() < plateOdds(sim.rate);
    const dst = plate ? null : pickOne(to.filter((site) => !(site.full || site.reserved)));
    if (!(plate || dst)) {
      stall(dir < 0 ? STATUS.full : STATUS.cathodeFull, "full");
      return;
    }
    if (sim.stalled) {
      setStalled(false);
      refreshStatus();
    }
    src.reserved = true;
    src.full = false;
    setFull(src, false);
    if (dst) dst.reserved = true;

    const hero = sim.heroNext;
    const ion = makeDot(nodes.ions, hero, "ion");
    const electron = makeDot(nodes.electrons, hero, "electron");
    const fromX = dir > 0 ? ANODE_FACE : CATHODE_FACE;
    const toX = dir > 0 ? CATHODE_FACE : ANODE_FACE;
    const flight: Flight = {
      t: 0,
      dir,
      src,
      dst,
      plate,
      ion: ion.g,
      ionTail: ion.tail,
      electron: electron.g,
      electronTail: electron.tail,
      hero,
      announced: false,
      fromX,
      toX: plate ? ANODE_FACE + 8 : toX,
      endX: dst ? dst.x : ANODE_FACE + 3 + Math.random() * 4,
      endY: dst ? dst.y : 160 + Math.random() * 196,
      seed: Math.random() * 6,
    };
    if (hero) {
      sim.heroNext = false;
      sim.heroActive = true;
      dim(true);
      for (const other of flights) {
        other.ion.style.opacity = "0.15";
        other.electron.style.opacity = "0.15";
      }
      hooks.status(STATUS.depart);
    } else if (sim.heroActive) {
      ion.g.style.opacity = "0.15";
      electron.g.style.opacity = "0.15";
    }
    flights.push(flight);
  }

  function arrive(f: Flight) {
    if (f.plate) {
      add("circle", { cx: f.endX.toFixed(1), cy: f.endY.toFixed(1), r: 5, class: "cl-plate" }, nodes.plated);
      plated += 1;
      if (!sim.stalled) hooks.status(STATUS.plated);
    } else if (f.dst) {
      f.dst.full = true;
      f.dst.reserved = false;
      setFull(f.dst, true);
    }
    f.src.reserved = false;
    f.ion.remove();
    f.electron.remove();
    hooks.docked(dockedCount());
    if (f.hero) {
      sim.heroActive = false;
      dim(false);
      for (const other of flights) {
        other.ion.style.opacity = "1";
        other.electron.style.opacity = "1";
      }
      hooks.status(f.plate ? STATUS.heroPlated : STATUS.reunion);
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        refreshStatus();
      }, 3400);
      timers.add(timer);
    }
  }

  function moveFlights(dt: number, pace: number) {
    for (let index = flights.length - 1; index >= 0; index--) {
      const f = flights[index];
      f.t = Math.min(1, f.t + (dt * pace) / CROSSING);
      const u = smooth(f.t);
      const lag = smooth(Math.max(0, f.t - 0.06));
      const ionNow = ionAt(f, u);
      f.ion.setAttribute("transform", `translate(${ionNow[0].toFixed(1)} ${ionNow[1].toFixed(1)})`);
      trail(f.ionTail, ionAt(f, lag), ionNow, 12);
      const along = (share: number) => onWire(f.dir > 0 ? share : 1 - share);
      const electronNow = along(u);
      f.electron.setAttribute("transform", `translate(${electronNow[0].toFixed(1)} ${electronNow[1].toFixed(1)})`);
      trail(f.electronTail, along(lag), electronNow, 10);
      if (f.hero && f.t > 0.22 && !f.announced) {
        f.announced = true;
        hooks.status(STATUS.roads);
      }
      if (f.t >= 1) {
        arrive(f);
        flights.splice(index, 1);
      }
    }
  }

  function drawTrace(clock: number) {
    const xAt = (t: number) => CHART_LEFT + (1 - (clock - t) / WINDOW) * (CHART_RIGHT - CHART_LEFT);
    const points: string[] = [];
    for (const [t, v] of samples) {
      const x = xAt(t);
      if (x >= CHART_LEFT - 1) points.push(`${x.toFixed(1)},${chartY(v).toFixed(1)}`);
    }
    nodes.trace.setAttribute("points", points.join(" "));
    nodes.traceDot.setAttribute("cy", chartY(volts).toFixed(1));

    // Event stamps slide left; a label hides when it would overlap the one to its right.
    let lastX = Number.POSITIVE_INFINITY;
    let lastWidth = 0;
    for (let index = stamps.length - 1; index >= 0; index--) {
      const s = stamps[index];
      const x = xAt(s.t);
      if (x < CHART_LEFT + 2) {
        s.line.remove();
        s.text.remove();
        stamps.splice(index, 1);
        continue;
      }
      s.line.setAttribute("x1", x.toFixed(1));
      s.line.setAttribute("x2", x.toFixed(1));
      const labelX = Math.max(52, Math.min(CHART_RIGHT - 16, x));
      s.text.setAttribute("x", labelX.toFixed(1));
      const width = (s.text.textContent ?? "").length * 6.8;
      if (lastX - labelX < (lastWidth + width) / 2 + 6) s.text.setAttribute("visibility", "hidden");
      else {
        s.text.setAttribute("visibility", "visible");
        lastX = labelX;
        lastWidth = width;
      }
    }

    // Bands: red while discharging, blue while charging; rest stays unshaded.
    const next = sim.mode === "paused" || sim.stalled ? "rest" : sim.mode;
    if (next !== phase) {
      const open = bands.at(-1);
      if (open && open.t1 === null) open.t1 = clock;
      if (next !== "rest") bands.push({ t0: clock, t1: null, rect: add("rect", { x: CHART_RIGHT, y: CHART_TOP, width: 0, height: CHART_BOTTOM - CHART_TOP, class: `cl-band cl-band-${next}` }, nodes.bands) });
      phase = next;
    }
    for (let index = bands.length - 1; index >= 0; index--) {
      const band = bands[index];
      const start = Math.max(CHART_LEFT, xAt(band.t0));
      const end = band.t1 === null ? CHART_RIGHT : xAt(band.t1);
      if (end < CHART_LEFT + 1) {
        band.rect.remove();
        bands.splice(index, 1);
      } else {
        band.rect.setAttribute("x", start.toFixed(1));
        band.rect.setAttribute("width", Math.max(0, end - start).toFixed(1));
      }
    }
    return next;
  }

  /** One frame. `dt` in seconds. */
  function step(dt: number) {
    const clock = now();
    const pace = sim.mode === "paused" ? 0 : sim.speed * (sim.heroActive ? HERO_SLOW : 1);
    if (sim.mode !== "paused" && !sim.heroActive) {
      spawnIn -= dt * pace;
      if (spawnIn <= 0 && flights.length < IN_FLIGHT) {
        spawn();
        spawnIn = DEPARTURE / (sim.mode === "charge" ? sim.rate : 1);
      }
    }
    moveFlights(dt, pace);

    soc += (dockedCount() / SITES - soc) * Math.min(1, dt * 2.5);
    volts += (targetVolts(soc, sim.mode, sim.stalled, sim.speed, sim.rate) - volts) * Math.min(1, dt * 2.2);
    volts = Math.max(VOLTS_FLOOR, Math.min(VOLTS_CEILING, volts));
    nodes.volts.textContent = `${volts.toFixed(2)} V`;
    nodes.curveDot.setAttribute("cx", chartX(soc).toFixed(1));
    nodes.curveDot.setAttribute("cy", chartY(volts).toFixed(1));

    sampleIn -= dt;
    if (sampleIn <= 0) {
      sampleIn = 0.1;
      samples.push([clock, volts]);
      while (samples.length && clock - samples[0][0] > WINDOW + 0.5) samples.shift();
    }
    const current = drawTrace(clock);
    if (current !== "rest") {
      const bin = Math.max(0, Math.min(BINS - 1, Math.round(soc * (BINS - 1))));
      if (current === "charge") {
        chargeBins[bin] = volts;
        nodes.chargeArea.setAttribute("d", areaPath(chargeBins));
      } else {
        dischargeBins[bin] = volts;
        nodes.dischargeArea.setAttribute("d", areaPath(dischargeBins));
      }
    }

    if (sim.mode === "discharge" && !sim.stalled && soc < 0.16 && !kneeShown) {
      kneeShown = true;
      hooks.status(STATUS.knee);
    }
    if (soc > 0.3) kneeShown = false;
  }

  function pick(mode: Mode) {
    sim.mode = mode;
    setStalled(false);
    hooks.mode(mode);
    stamp(mode === "paused" ? "paused" : mode);
    refreshStatus();
  }

  function follow() {
    sim.heroNext = true;
    hooks.status(STATUS.watching);
  }

  function setSpeed(speed: number) {
    sim.speed = speed;
  }

  function setRate(rate: number) {
    sim.rate = rate;
    if (sim.mode === "charge") refreshStatus();
  }

  function reset() {
    for (const f of flights) {
      f.ion.remove();
      f.electron.remove();
    }
    flights.length = 0;
    nodes.plated.replaceChildren();
    plated = 0;
    sim.heroNext = false;
    sim.heroActive = false;
    dim(false);
    for (const [index, site] of anode.entries()) {
      site.full = index < START_ANODE;
      site.reserved = false;
      setFull(site, site.full);
    }
    for (const [index, site] of cathode.entries()) {
      site.full = index < START_CATHODE;
      site.reserved = false;
      setFull(site, site.full);
    }
    hooks.docked(START_ANODE);
    soc = START_ANODE / SITES;
    volts = restingVolts(soc);
    spawnIn = 0.3;
    kneeShown = false;
    chargeBins.fill(null);
    dischargeBins.fill(null);
    nodes.chargeArea.setAttribute("d", "");
    nodes.dischargeArea.setAttribute("d", "");
    sim.mode = "discharge";
    setStalled(false);
    hooks.mode("discharge");
    stamp("reset");
    refreshStatus();
  }

  function dispose() {
    for (const timer of timers) window.clearTimeout(timer);
    timers.clear();
  }

  return { step, pick, follow, setSpeed, setRate, reset, dispose };
}

export type Engine = ReturnType<typeof createEngine>;

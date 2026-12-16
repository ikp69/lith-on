import { prefersReducedMotion } from "@/components/motion/motion-env";
import { isSafari, LAND_HANDOFF } from "./volty-media";

/**
 * The Lith-On chatbot (chatbot.lith-onbharat.com/widget.js), opened by clicking VOLTY.
 *
 * The widget has no JS API: it renders its own launcher button inside an open
 * shadow root on #lithon-chat-widget. We load it on VOLTY's first click and
 * dress it as VOLTY's chat:
 * - its launcher and first-visit nudge are hidden (VOLTY is the launcher);
 * - a VOLTY band like the panel's sits above the header: he dives in from the
 *   sky as the chat opens and stands in his hands-on-hips loop for a moment;
 * - then he shrinks, whole, as he flies into the greeting's avatar circle while
 *   the band folds away; once he is inside it his face appears there. The
 *   header then shows the logo, "VOLTY" and the widget's expand, reset and
 *   close buttons;
 * - every reply has his face as its avatar.
 * We press the hidden launcher to open the chat. Its aria-expanded tells us
 * when the visitor closes it, so VOLTY can land back and take the focus.
 */

const WIDGET_SRC = "https://chatbot.lith-onbharat.com/widget.js";
const HOST_ID = "lithon-chat-widget";
const TITLE = "VOLTY";
const READY_TIMEOUT = 8000;
const FOCUS_TIMEOUT = 4000;

// Same figure as the panel (VoltyPanel / VoltyPanelArrival): 230px tall, 12px from the top of the band.
const BAND_H = 140;
const TOP = 12;
const IDLE_H = 230;
const IDLE_W = Math.round((IDLE_H * 840) / 900);
const LAND_H = Math.round((IDLE_W * 1320) / 840);
/** A beat of empty sky (the chat's own open transition), so the dive reads as the same VOLTY arriving. */
const DIVE_DELAY = 250;
/** How long he stands in the band once landed before he moves into the avatar. */
const STAND_MS = 700;
/** Flight into the avatar circle, then his face fades in there as the tiny figure fades out. */
const FLY_MS = 700;
const FACE_MS = 300;
/** His height inside the circle, as a share of the circle's size. */
const FIT = 0.9;
const COLLAPSED = "volty-collapsed";
const BUST = "/images/volty/volty-bust.webp";
const EASE = "cubic-bezier(.65,0,.35,1)";

const asset = (path: string) => new URL(path, window.location.origin).href;

/** Styles added inside the widget's shadow root. Asset URLs must be absolute there. */
const voltyCss = () => `
.launch, .nudge { display: none !important; }
.av { position: relative; overflow: hidden; width: 32px; height: 32px; margin-top: 0; background: #f0f4f8; }
.av::before { content: ""; position: absolute; inset: 0; background: url("${asset(BUST)}") center 18% / cover no-repeat; transition: opacity ${FACE_MS}ms ease-out; }
.av svg { display: none; }
.av.volty-waiting::before { opacity: 0; }
.volty-fly { position: absolute; z-index: 4; top: 0; left: 0; max-width: none; transform-origin: 0 0; pointer-events: none; will-change: transform, clip-path; }

.volty-band { position: relative; flex: none; height: ${BAND_H}px; overflow: hidden; background: #f0f4f8; transition: height ${FLY_MS}ms ${EASE}; }
.volty-stage { position: absolute; inset: 0; pointer-events: none; transition: opacity .3s ease-out; }
.volty-stage > * { position: absolute; left: 50%; max-width: none; transform: translateX(-50%); transition: opacity .3s ease-out; }
.${COLLAPSED} .volty-band { height: 0; }
.${COLLAPSED} .volty-stage { opacity: 0; }

.volty-actions { position: absolute; z-index: 3; top: 12px; right: 12px; display: flex; gap: 6px; transition: top ${FLY_MS}ms ${EASE}; }
.volty-actions .hb { background: rgb(255 255 255 / .9); box-shadow: 0 0 0 1px rgb(15 23 42 / .08); transition: background-color .3s, box-shadow .3s, color .25s; }
.volty-actions .hb:hover { background: #fff; }
.volty-actions .hb:focus-visible { outline: 2px solid #0b3388; outline-offset: 2px; }
.${COLLAPSED} .volty-actions { top: 14px; }
.${COLLAPSED} .volty-actions .hb { background: transparent; box-shadow: none; }
.${COLLAPSED} .volty-actions .hb:hover { background: var(--surface); }

.head { padding: 12px 20px; transition: padding-right ${FLY_MS}ms ${EASE}; }
.${COLLAPSED} .head { padding-right: 140px; }
.ht b { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

@media (prefers-reduced-motion: reduce) {
  .volty-band, .volty-stage, .volty-stage > *, .volty-actions, .head, .av::before { transition: none; }
}
`;

let loading: Promise<HTMLButtonElement> | null = null;

const findLauncher = () =>
  document.getElementById(HOST_ID)?.shadowRoot?.querySelector<HTMLButtonElement>("button.launch") ?? null;

const shadow = () => document.getElementById(HOST_ID)?.shadowRoot ?? null;

/** Restyles the widget as VOLTY's chat (see the file comment). Runs once per page load. */
function dressAsVolty(root: ShadowRoot) {
  if (root.querySelector("style[data-volty]")) {
    return;
  }
  const style = document.createElement("style");
  style.dataset.volty = "";
  style.textContent = voltyCss();
  root.append(style);

  const name = root.querySelector(".head .ht b");
  if (name) {
    name.textContent = TITLE;
  }
  const panel = root.querySelector(".panel");
  panel?.setAttribute("aria-label", "Chat with VOLTY, Lith-On's energy guide");

  const head = root.querySelector(".head");
  if (!(panel && head)) {
    return;
  }
  const band = document.createElement("div");
  band.className = "volty-band";
  const stage = document.createElement("div");
  stage.className = "volty-stage";
  stage.setAttribute("aria-hidden", "true");
  band.append(stage);
  head.before(band);

  // The buttons sit on the band, then in the header once it folds away; kept in the header's
  // place in the tab order. Moving the nodes keeps the widget's own click handlers on them.
  const actions = document.createElement("div");
  actions.className = "volty-actions";
  actions.append(...head.querySelectorAll(".hb"));
  head.after(actions);
}

const isChatOpen = () => findLauncher()?.getAttribute("aria-expanded") === "true";

function setCollapsed(collapsed: boolean) {
  shadow()?.querySelector(".panel")?.classList.toggle(COLLAPSED, collapsed);
}

/**
 * VOLTY, whole, leaves his spot in the band and shrinks as he flies into the avatar
 * circle (a copy of his stance loop, clipped to the band at first, as he is there).
 * Once he fits inside the circle, the tiny figure fades out as his face fades in.
 * The band folds away meanwhile. The target is read every frame, so it follows the
 * greeting as the band folds and the messages move up.
 */
function flyToAvatar(av: HTMLElement) {
  const panel = av.closest(".panel");
  const band = panel?.querySelector(".volty-band");
  const stage = panel?.querySelector<HTMLElement>(".volty-stage");
  if (!(panel && band && stage)) {
    return;
  }
  const p = panel.getBoundingClientRect();
  const b = band.getBoundingClientRect();
  const from = { x: b.left - p.left + (b.width - IDLE_W) / 2, y: b.top - p.top + TOP };
  // At first he is cut off by the band's bottom edge, exactly as he stands in it.
  const hiddenBelow = Math.max(0, IDLE_H - (b.height - TOP));

  const ghost = figure("img", "/images/volty/volty-stance-loop.webp", 0, IDLE_W, IDLE_H);
  ghost.className = "volty-fly";
  ghost.setAttribute("aria-hidden", "true");
  panel.append(ghost);
  stage.style.visibility = "hidden";
  av.classList.add("volty-waiting");
  setCollapsed(true);

  const started = performance.now();
  const showFace = () => {
    av.classList.remove("volty-waiting");
    ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FACE_MS, easing: "ease-out", fill: "forwards" }).finished.then(
      () => ghost.remove(),
      () => ghost.remove()
    );
  };
  const frame = (now: number) => {
    if (!(ghost.isConnected && av.isConnected)) {
      ghost.remove();
      av.classList.remove("volty-waiting");
      return;
    }
    const t = Math.min(1, (now - started) / FLY_MS);
    const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
    const a = av.getBoundingClientRect();
    const scaleTo = (a.height * FIT) / IDLE_H;
    const scale = 1 + (scaleTo - 1) * e;
    // Where his top-left must be for him to stand centred in the circle.
    const to = { x: a.left - p.left + (a.width - IDLE_W * scaleTo) / 2, y: a.top - p.top + (a.height - IDLE_H * scaleTo) / 2 };
    // A gentle arc out to the left, like his flights on the page.
    const arc = Math.sin(Math.PI * e) * -40;
    const x = from.x + (to.x - from.x) * e + arc;
    const y = from.y + (to.y - from.y) * e;
    ghost.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    ghost.style.clipPath = `inset(0 0 ${hiddenBelow * (1 - e)}px 0)`;
    if (t < 1) {
      requestAnimationFrame(frame);
    } else {
      showFace();
    }
  };
  requestAnimationFrame(frame);
}

/** He has stood in the band for a moment: into the newest reply's avatar he goes, and the band folds. */
function moveIntoChat() {
  if (!isChatOpen()) {
    return;
  }
  const all = shadow()?.querySelectorAll<HTMLElement>(".msgs .av");
  const av = all?.[all.length - 1];
  if (av) {
    flyToAvatar(av);
  } else {
    setCollapsed(true);
  }
}

let arrivalTimers: number[] = [];

const later = (fn: () => void, ms: number) => {
  arrivalTimers.push(window.setTimeout(fn, ms));
};

function clearStage() {
  for (const t of arrivalTimers) {
    window.clearTimeout(t);
  }
  arrivalTimers = [];
  shadow()?.querySelector(".volty-stage")?.replaceChildren();
}

function figure(tag: "img" | "video", src: string, top: number, width: number, height: number) {
  const el = document.createElement(tag);
  el.src = asset(src);
  el.style.top = `${top}px`;
  el.style.width = `${width}px`;
  el.style.height = `${height}px`;
  if (el instanceof HTMLImageElement) {
    el.alt = "";
  } else {
    el.muted = true;
    el.playsInline = true;
    el.preload = "auto";
  }
  return el;
}

/**
 * VOLTY in the chat's band. With `arrive` he dives in from above (the sky-landing clip),
 * then crossfades into his stance loop, as in the panel; otherwise he is already standing.
 * Either way he then moves into the chat (moveIntoChat). Reduced motion: no band at all,
 * the chat opens with the header and his face on the replies.
 * Safari can't show transparent WebM, so it gets animated WebP.
 */
function showVolty(arrive: boolean) {
  clearStage();
  const stage = shadow()?.querySelector<HTMLElement>(".volty-stage");
  if (!stage || prefersReducedMotion()) {
    setCollapsed(true);
    return;
  }
  stage.style.visibility = "";
  setCollapsed(false);
  const landTop = TOP + IDLE_H - LAND_H;
  const standThenMove = () => later(moveIntoChat, STAND_MS);

  if (isSafari()) {
    const idle = () => stage.replaceChildren(figure("img", "/images/volty/volty-stance-loop.webp", TOP, IDLE_W, IDLE_H));
    if (!arrive) {
      idle();
      later(moveIntoChat, STAND_MS + DIVE_DELAY);
      return;
    }
    later(() => {
      stage.replaceChildren(figure("img", "/images/volty/volty-sky-landing.webp", landTop, IDLE_W, LAND_H));
      later(() => {
        idle();
        standThenMove();
      }, LAND_HANDOFF * 1000);
    }, DIVE_DELAY);
    return;
  }

  const idle = figure("video", "/videos/volty/volty-stance-loop.webm", TOP, IDLE_W, IDLE_H) as HTMLVideoElement;
  idle.loop = true;
  const toIdle = () => {
    idle.style.opacity = "1";
    idle.currentTime = 0;
    idle.play().catch(() => null);
  };
  if (!arrive) {
    stage.append(idle);
    toIdle();
    later(moveIntoChat, STAND_MS + DIVE_DELAY);
    return;
  }
  const land = figure("video", "/videos/volty/volty-sky-landing.webm", landTop, IDLE_W, LAND_H) as HTMLVideoElement;
  idle.style.opacity = "0";
  stage.append(land, idle);
  const landed = () => {
    land.style.opacity = "0";
    toIdle();
    standThenMove();
  };
  land.addEventListener("ended", landed, { once: true });
  later(() => {
    land.play().catch(landed);
  }, DIVE_DELAY);
}


/** Gives the keyboard focus back to VOLTY once he is on screen again (he lands back after the chat closes). */
function focusVolty() {
  const started = Date.now();
  const poll = () => {
    const volty = document.querySelector<HTMLButtonElement>("[data-volty-button]");
    if (volty?.checkVisibility({ visibilityProperty: true })) {
      volty.focus({ preventScroll: true });
      return;
    }
    if (Date.now() - started < FOCUS_TIMEOUT) {
      window.setTimeout(poll, 100);
    }
  };
  poll();
}

function waitForLauncher(): Promise<HTMLButtonElement> {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const poll = () => {
      const launcher = findLauncher();
      if (launcher) {
        resolve(launcher);
        return;
      }
      if (Date.now() - started > READY_TIMEOUT) {
        reject(new Error("Lith-On chat widget did not start"));
        return;
      }
      window.setTimeout(poll, 50);
    };
    poll();
  });
}

/** Loads the widget once; resolves with its (hidden) launcher button. */
function loadChat(): Promise<HTMLButtonElement> {
  if (loading) {
    return loading;
  }
  loading = new Promise<void>((resolve, reject) => {
    if (findLauncher()) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = WIDGET_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Lith-On chat widget failed to load"));
    document.body.append(script);
  })
    .then(waitForLauncher)
    .then((launcher) => {
      const root = launcher.getRootNode();
      if (root instanceof ShadowRoot) {
        dressAsVolty(root);
      }
      return launcher;
    })
    .catch((error: unknown) => {
      // Let a later click try again (e.g. the visitor was briefly offline).
      loading = null;
      throw error;
    });
  return loading;
}

/** Start loading early (VOLTY's click), so the chat is ready when his flight ends. */
export function preloadChat() {
  loadChat().catch(() => undefined);
}

/**
 * Opens the chat and calls onClose once the visitor closes it. `arrive`: VOLTY just flew
 * off the top of the screen, so he dives into the chat's band.
 * Rejects if the widget cannot load, so the caller can fall back to the VOLTY panel.
 */
export async function openChat(arrive: boolean, onClose: () => void): Promise<void> {
  const launcher = await loadChat();
  showVolty(arrive);
  if (launcher.getAttribute("aria-expanded") !== "true") {
    launcher.click();
  }
  const observer = new MutationObserver(() => {
    if (launcher.getAttribute("aria-expanded") !== "true") {
      observer.disconnect();
      // Cleared once the chat has faded out (its own .25s transition), so he does not vanish first.
      arrivalTimers.push(window.setTimeout(clearStage, 400));
      onClose();
      // The widget focuses its own (hidden) launcher on close, which leaves focus nowhere.
      focusVolty();
    }
  });
  observer.observe(launcher, { attributes: true, attributeFilter: ["aria-expanded"] });
}

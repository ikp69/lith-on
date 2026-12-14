import { dotsSvg, lineSvg, solidSvg, type Flat, type LineTone, type SolidPaths, type Tone } from "@/components/iso/iso-kit";

/** A drawable part. Figures build lists of these on the server; layersDocument() turns them into SVG. */
export type Part =
  | { kind: "solid"; paths: SolidPaths; tone?: Tone; crease?: Tone | "none"; flat?: boolean; inner?: string; innerTone?: LineTone; part?: string }
  | { kind: "line"; d: string; tone?: LineTone; free?: boolean | "start" | "end"; dotted?: boolean; flow?: boolean; className?: string; part?: string }
  | { kind: "dots"; points: Flat[]; size?: number; tone?: Tone; pulse?: boolean; part?: string }
  | { kind: "halo"; d: string; part?: string };

export const solid = (paths: SolidPaths, tone: Tone = "mid", extra: Partial<Extract<Part, { kind: "solid" }>> = {}): Part => ({ kind: "solid", paths, tone, crease: "faint", ...extra });
export const line = (d: string, tone: LineTone = "lo", extra: Partial<Extract<Part, { kind: "line" }>> = {}): Part => ({ kind: "line", d, tone, ...extra });
export const dots = (points: Flat[], size = 0.5, tone: Tone = "mid", pulse = false, part?: string): Part => ({ kind: "dots", points, size, tone, pulse, part });
export const join = (list: string[]) => list.filter(Boolean).join("");

const wrap = (part: string | undefined, body: string) => (part ? `<g data-part="${part}">${body}</g>` : body);

function partSvg(part: Part): string {
  switch (part.kind) {
    case "solid":
      return wrap(
        part.part,
        solidSvg(part.paths, {
          tone: part.tone,
          crease: part.crease,
          flat: part.flat,
          inner: part.inner ? lineSvg(part.inner, { tone: part.innerTone ?? "faint" }) : "",
        }),
      );
    case "line":
      return wrap(part.part, lineSvg(part.d, { tone: part.tone, free: part.free, dotted: part.dotted, flow: part.flow, className: part.className }));
    case "dots":
      return wrap(part.part, dotsSvg(part.points, { size: part.size, tone: part.tone, pulse: part.pulse }));
    case "halo":
      return wrap(part.part, `<path class="iso-halo" d="${part.d}"/>`);
    default:
      return "";
  }
}

/** A whole drawing as one SVG document, one `<g data-layer>` per slot the live component renders. */
export function layersDocument(layers: Record<string, Part[]>) {
  const body = Object.entries(layers)
    .map(([name, parts]) => `<g data-layer="${name}">${parts.map(partSvg).join("")}</g>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

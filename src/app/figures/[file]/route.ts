import { figureDocument as bessContainer } from "@/components/figures/bess-container/svg";
import { figureDocument as bmsChain } from "@/components/figures/bms-chain/svg";
import { figureDocument as containerSafety } from "@/components/figures/container-safety/svg";
import { figureDocument as cutover } from "@/components/figures/cutover/svg";
import { figureDocument as homeBattery } from "@/components/figures/home-battery/svg";
import { figureDocument as iceBattery } from "@/components/figures/icebattery/svg";
import { figureDocument as lfpCell } from "@/components/figures/lfp-cell/svg";

/**
 * Static drawings for the Anatomy figures, built at `next build` and cached.
 * Each figure's live component fetches its file when it nears the viewport,
 * so the paths never travel inside page HTML or the React payload.
 */
const FILES: Record<string, () => string> = {
  "bess-container.svg": bessContainer,
  "bms-chain.svg": bmsChain,
  "container-safety.svg": containerSafety,
  "cutover.svg": cutover,
  "home-battery.svg": homeBattery,
  "icebattery.svg": iceBattery,
  "lfp-cell.svg": lfpCell,
};

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(FILES).map((file) => ({ file }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const build = FILES[file];
  if (!build) return new Response("Not found", { status: 404 });
  return new Response(build(), {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}

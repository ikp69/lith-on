"use client";

import * as React from "react";

/** Start fetching a drawing this far before its figure scrolls into view. */
const PREFETCH = "800px 0px";

/** Fill every `<g data-slot>` in `root` with the matching `<g data-layer>` of the fetched drawing. */
function fill(root: SVGSVGElement, markup: string) {
  const parsed = new DOMParser().parseFromString(markup, "image/svg+xml");
  for (const layer of parsed.querySelectorAll("g[data-layer]")) {
    const slot = root.querySelector(`g[data-slot="${layer.getAttribute("data-layer")}"]`);
    if (slot) slot.replaceChildren(...Array.from(layer.childNodes, (node) => document.importNode(node, true)));
  }
}

/**
 * Fetches a figure's static drawing (src/app/figures/[file]) once, shortly before
 * `anchor` scrolls into view, and fills the slots in `svg`. Returns true once drawn.
 * If the fetch fails the card keeps its label and controls; the drawing stays empty.
 */
export function useDrawing(source: string, anchor: React.RefObject<Element | null>, svg: React.RefObject<SVGSVGElement | null>) {
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    const node = anchor.current;
    const root = svg.current;
    if (!(node && root)) return;
    let cancelled = false;
    const watcher = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        watcher.disconnect();
        fetch(source)
          .then((response) => (response.ok ? response.text() : Promise.reject(new Error(`Drawing failed to load: ${response.status}`))))
          .then((markup) => {
            if (cancelled) return;
            fill(root, markup);
            setReady(true);
          })
          .catch(() => {
            // Leave the drawing empty; the label, readout and buttons still work.
          });
      },
      { rootMargin: PREFETCH },
    );
    watcher.observe(node);
    return () => {
      cancelled = true;
      watcher.disconnect();
    };
  }, [source, anchor, svg]);
  return ready;
}

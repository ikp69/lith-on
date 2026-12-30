"use client";

import { Close, Content, Overlay, Portal, Root, Title } from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { createContext, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode, type Ref, use, useMemo, useRef, useState } from "react";
import { EASE_OUT, prefersReducedMotion } from "@/components/motion/motion-env";
import { cn } from "@/lib/utils";

export interface LightboxItem {
  src: string;
  alt: string;
  caption: string;
  /** Text placed over a 16:9 picture; `x` and `y` are percentages of it. */
  labels?: readonly { text: string; x: number; y: number }[];
}

type OpenAt = (index: number, opener: HTMLElement) => void;

const LightboxContext = createContext<OpenAt | null>(null);

/** How far (px) a finger must travel sideways to change the picture. */
const SWIPE_THRESHOLD = 50;
const IMAGE_SIZES = "(min-width: 1360px) 1200px, 90vw";

/** Glass buttons; darker on phones, where the arrows sit on the picture. */
const control =
  "pointer-events-auto grid size-11 place-items-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none sm:bg-white/10";

/** `preview` is the thumbnail already on the page, shown until the large file arrives. */
function Picture({ item, preview, frameRef }: { item: LightboxItem; preview?: string; frameRef: Ref<HTMLDivElement> }) {
  return (
    <div
      ref={frameRef}
      style={preview ? { backgroundImage: `url("${preview}")` } : undefined}
      className={cn(
        "@container pointer-events-auto relative overflow-hidden rounded-media bg-white/5 bg-cover bg-center shadow-2xl",
        item.labels ? "aspect-video w-[min(100cqw,177.78cqh,1200px)]" : "aspect-[5/3] w-[min(100cqw,166.67cqh,1200px)]"
      )}
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes={IMAGE_SIZES}
        loading="eager"
        draggable={false}
        className="object-cover transition-opacity duration-300 motion-reduce:transition-none starting:opacity-0"
      />
      {item.labels && (
        <div aria-hidden="true" className="hidden @min-[22rem]:block">
          {item.labels.map((label) => (
            <span
              key={label.text}
              className="absolute text-[0.75rem] leading-4 font-[500] whitespace-nowrap text-ink @xl:text-small @4xl:text-body"
              style={{ left: `${label.x}%`, top: `${label.y}%` }}
            >
              {label.text}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** The picture grows out of the thumbnail that opened it. */
function growFrom(opener: HTMLElement | null, frame: HTMLElement | null) {
  if (!opener || !frame || prefersReducedMotion()) {
    return;
  }
  const from = opener.getBoundingClientRect();
  const to = frame.getBoundingClientRect();
  if (to.width === 0) {
    return;
  }
  const x = from.left + from.width / 2 - (to.left + to.width / 2);
  const y = from.top + from.height / 2 - (to.top + to.height / 2);
  frame.animate([{ transform: `translate(${x}px, ${y}px) scale(${from.width / to.width})` }, { transform: "none" }], {
    duration: 600,
    easing: `cubic-bezier(${EASE_OUT.join(",")})`,
  });
}

/**
 * Full-screen gallery for the pictures inside it (owner request, 30 Dec 2026). Put a
 * `LightboxTrigger` over each picture, with its index in `items`. Close with the cross,
 * Escape or a click outside the picture; move with the arrows, arrow keys or a swipe.
 */
export function Lightbox({ items, label, children }: { items: readonly LightboxItem[]; label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [preview, setPreview] = useState<{ index: number; src: string } | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);
  const count = items.length;
  const several = count > 1;
  const item = items[active];

  const openAt = useMemo<OpenAt>(
    () => (index, opener) => {
      openerRef.current = opener;
      const thumbnail = opener.parentElement?.querySelector("img")?.currentSrc;
      setPreview(thumbnail ? { index, src: thumbnail } : null);
      setActive(index);
      setOpen(true);
    },
    []
  );
  const step = (by: number) => setActive((i) => (i + by + count) % count);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      step(1);
    } else if (e.key === "ArrowLeft") {
      step(-1);
    }
  };
  const onPointerDown = (e: PointerEvent) => {
    swipeStart.current = e.pointerType === "touch" && e.isPrimary ? e.clientX : null;
  };
  const onPointerUp = (e: PointerEvent) => {
    const moved = swipeStart.current === null ? 0 : e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(moved) > SWIPE_THRESHOLD) {
      step(moved < 0 ? 1 : -1);
    }
  };
  const onPointerCancel = () => {
    swipeStart.current = null;
  };
  /** Only the empty area reaches the panel itself: the layers above it ignore the pointer. */
  const onPanelClick = (e: MouseEvent) => {
    if (e.target === e.currentTarget) {
      setOpen(false);
    }
  };
  const onCloseAutoFocus = (e: Event) => {
    e.preventDefault();
    openerRef.current?.focus({ preventScroll: true });
  };

  return (
    <LightboxContext value={openAt}>
      {children}
      <Root open={open} onOpenChange={setOpen}>
        <Portal>
          <Overlay className="mobile-sheet-overlay fixed inset-0 z-[110] bg-[#08080a]/86 backdrop-blur-[26px] backdrop-saturate-120" />
          <Content
            aria-describedby={undefined}
            data-lenis-prevent=""
            onOpenAutoFocus={() => growFrom(openerRef.current, frameRef.current)}
            onCloseAutoFocus={onCloseAutoFocus}
            onClick={onPanelClick}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
            className="fixed inset-0 z-[111] flex touch-pan-y flex-col gap-4 px-4 pt-20 pb-6 select-none focus:outline-none sm:px-20"
          >
            <Title className="sr-only">{label}</Title>
            <div className="pointer-events-none grid min-h-0 flex-1 place-items-center [container-type:size]">
              <Picture key={item.src} item={item} preview={preview?.index === active ? preview.src : undefined} frameRef={frameRef} />
            </div>
            <div aria-live="polite" className="pointer-events-none">
              <p className="mx-auto max-w-[65ch] text-center text-body text-white">{item.caption}</p>
              {several && (
                <p className="tabular absolute top-7 left-4 text-small text-white/80 sm:left-6">
                  <span className="sr-only">Image </span>
                  {active + 1} <span aria-hidden="true">/</span>
                  <span className="sr-only">of</span> {count}
                </p>
              )}
            </div>
            {/* The neighbours load ahead, so the arrows feel instant. */}
            {several && (
              <div className="hidden" aria-hidden="true">
                {[...new Set([(active + 1) % count, (active - 1 + count) % count])].map((i) => (
                  <Image key={items[i].src} src={items[i].src} alt="" width={1660} height={986} sizes={IMAGE_SIZES} loading="eager" />
                ))}
              </div>
            )}
            {several && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Previous image" className={cn(control, "absolute top-1/2 left-2 -translate-y-1/2 sm:left-5")}>
                  <ChevronLeft className="size-6" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next image" className={cn(control, "absolute top-1/2 right-2 -translate-y-1/2 sm:right-5")}>
                  <ChevronRight className="size-6" aria-hidden="true" />
                </button>
              </>
            )}
            <Close className={cn(control, "absolute top-4 right-2 sm:right-5")} aria-label="Close gallery">
              <X className="size-6" aria-hidden="true" />
            </Close>
          </Content>
        </Portal>
      </Root>
    </LightboxContext>
  );
}

/** Covers its positioned parent and opens the gallery at `index`. Must be inside a `Lightbox`. `corner` places the expand icon. */
export function LightboxTrigger({ index, name, corner = "bottom" }: { index: number; name: string; corner?: "top" | "bottom" }) {
  const openAt = use(LightboxContext);
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={`Enlarge: ${name}`}
      onClick={(e) => openAt?.(index, e.currentTarget)}
      className="group/zoom absolute inset-0 z-10 cursor-zoom-in rounded-media focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-lithon-blue"
    >
      <span
        className={cn(
          "absolute right-2 grid size-8 place-items-center rounded-full bg-canvas/90 text-ink transition-colors group-hover/zoom:bg-lithon-blue group-hover/zoom:text-white motion-reduce:transition-none",
          corner === "top" ? "top-2" : "bottom-2"
        )}
      >
        <Maximize2 className="size-4" aria-hidden="true" />
      </span>
    </button>
  );
}

"use client";

import Image from "next/image";
import { startTransition, useId, useState, ViewTransition } from "react";
import { cn } from "@/lib/utils";

const NON_IDENT = /[^a-zA-Z0-9_-]/g;

type Plate = { src: string; alt: string };

/**
 * Home-range product photos (ProductPlate `stacked`). Phones, three or more photos: the main photo runs full
 * width (4:3) with the rest in one row below; tapping a small photo swaps it into the large slot, the two
 * plates gliding past each other (React <ViewTransition>, class "plate-swap" in globals.css). Two photos sit
 * side by side. From 640px every plate is square, one under another. Browsers without the View Transitions
 * API, and reduced-motion users, get an instant swap.
 */
export function StackedPlates({ images, sizes, className, pad }: { images: Plate[]; sizes: string; className?: string; pad: string }) {
  const baseId = useId().replace(NON_IDENT, "");
  const [order, setOrder] = useState(() => images.map((_, i) => i));
  const lead = images.length > 2;
  const restSpan = images.length > 3 ? "col-span-2" : "col-span-3";

  const show = (pos: number) => {
    startTransition(() => {
      setOrder((prev) => {
        const next = [...prev];
        [next[0], next[pos]] = [next[pos], next[0]];
        return next;
      });
    });
  };

  return (
    <div className={cn("grid gap-2 sm:gap-3", images.length > 1 && "grid-cols-6 sm:grid-cols-1", className)}>
      {order.map((idx, pos) => {
        const im = images[idx];
        const isLead = lead && pos === 0;
        let imagePad = pad;
        if (isLead) {
          imagePad = "p-6 sm:p-5";
        } else if (lead) {
          imagePad = "p-3 sm:p-5";
        }
        let span = "aspect-square";
        if (isLead) {
          span = "col-span-6 aspect-[4/3]";
        } else if (images.length > 1) {
          span = `${restSpan} aspect-square`;
        }
        return (
          <ViewTransition key={im.src} name={`plate-${baseId}-${idx}`} update="plate-swap" default="none">
            <div className={cn("group relative overflow-hidden rounded-media bg-surface sm:col-span-1 sm:aspect-square", span)}>
              <Image src={im.src} alt={im.alt} fill sizes={sizes} quality={75} className={cn("object-contain mix-blend-multiply transition-opacity motion-reduce:transition-none", imagePad, lead && pos > 0 && "group-hover:opacity-80")} />
              {lead && pos > 0 && (
                <button type="button" onClick={() => show(pos)} className="absolute inset-0 cursor-pointer rounded-media focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lithon-blue">
                  <span className="sr-only">Show this view larger</span>
                </button>
              )}
            </div>
          </ViewTransition>
        );
      })}
    </div>
  );
}

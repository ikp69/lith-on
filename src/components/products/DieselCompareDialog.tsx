"use client";

import { Close, Content, Description, Overlay, Portal, Title } from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { DieselHeadToHead } from "@/components/products/DieselHeadToHead";
import { CompareTable } from "@/components/system/CompareTable";
import type { ProductDetail } from "@/data/products";
import { type DieselEquivalent, dieselComparison } from "@/lib/diesel-equivalent";

/** One product against one generator; needs a Radix Root around it. Opened from CompareTray. */
export function DieselCompareDialog({ product, equivalent }: { product: ProductDetail; equivalent: DieselEquivalent }) {
  return (
    <Portal>
      <Overlay className="mobile-sheet-overlay fixed inset-0 z-[80] bg-ink/40" />
      <Content className="modal-pop fixed top-1/2 left-1/2 z-[90] flex max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-[1080px] flex-col overflow-hidden rounded-media bg-canvas shadow-dialog">
        <div className="flex items-start justify-between gap-6 border-b border-line px-5 py-5 sm:px-8">
          <div>
            <Title className="text-heading-2 text-ink">Compare with {equivalent.sets > 1 ? "diesel generators" : "a diesel generator"}</Title>
            <Description className="mt-1 text-small text-ink-3">
              {product.name} beside {equivalent.sets > 1 ? `${equivalent.sets} typical generators` : "a typical generator"} of similar power.
            </Description>
          </div>
          <Close className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink-2 hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-lithon-blue" aria-label="Close comparison">
            <X className="size-5" aria-hidden="true" />
          </Close>
        </div>
        <div className="overflow-y-auto px-5 py-6 sm:px-8" data-lenis-prevent="">
          <DieselHeadToHead product={product} equivalent={equivalent} compact />
          <CompareTable data={dieselComparison(product, equivalent)} className="mt-8" />
        </div>
      </Content>
    </Portal>
  );
}

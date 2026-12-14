"use client";

import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";
import { MODES, ModeFlow } from "./ModeDiagram";

/**
 * TEC-05, console layout (approved and live on /technology#stack, 14 Dec 2026).
 * Heading, lead and a numbered list of the six modes in a side rail; the same
 * flow drawing (ModeFlow) on a white stage beside it, with a mode readout,
 * step bar, previous / next controls and a legend. The intro sits in the rail
 * rather than above, so the drawing keeps its full width on short screens
 * (design.md §6). Phones: intro, stage, list.
 */

const pad = (n: number) => String(n).padStart(2, "0");

export function ModeConsole({ titleId, title, lead }: { titleId: string; title: ReactNode; lead?: ReactNode }) {
  const [index, setIndex] = useState(0);
  const mode = MODES[index];
  const step = (d: number) => setIndex((i) => (i + d + MODES.length) % MODES.length);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-12">
      <div className="flex flex-col lg:col-span-4">
        <h2 id={titleId} className="text-heading-1 text-balance text-ink">
          {title}
        </h2>
        {lead && <p className="mt-4 text-body text-pretty text-ink-2">{lead}</p>}

        <ol aria-label="Energy management modes" className="mt-8 hidden border-b border-line lg:mt-auto lg:block lg:pt-8">
          <ModeList index={index} onSelect={setIndex} />
        </ol>
      </div>

      <figure className="flex flex-col rounded-[28px] bg-white p-5 shadow-hairline sm:p-8 lg:col-span-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <p className="tabular shrink-0 text-small text-ink-3">
              <span className="font-[500] text-lithon-blue">{pad(index + 1)}</span> / {pad(MODES.length)}
            </p>
            <div aria-hidden="true" className="hidden gap-1 sm:flex">
              {MODES.map((m, i) => (
                <span key={m.id} className={cn("h-1 w-6 rounded-full transition-colors duration-300", i <= index ? "bg-lithon-blue" : "bg-line")} />
              ))}
            </div>
            <p className="truncate text-body font-[500] text-ink">{mode.name}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <StepButton label="Previous mode" onClick={() => step(-1)}>
              <ChevronLeft className="size-5" aria-hidden="true" />
            </StepButton>
            <StepButton label="Next mode" onClick={() => step(1)}>
              <ChevronRight className="size-5" aria-hidden="true" />
            </StepButton>
          </div>
        </div>

        <div className="-mx-3 flex flex-1 items-center py-6 sm:mx-0 lg:py-8">
          <div key={mode.id} className="w-full motion-safe:animate-[sheet-fade-in_300ms_ease-out]">
            <ModeFlow mode={mode} />
          </div>
        </div>

        <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-4 text-small text-ink-3">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Legend">
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="w-6 border-t-2 border-dashed border-lithon-blue" />
              Power flowing
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="w-6 border-t border-line-strong" />
              No flow
            </li>
            <li className="flex items-center gap-2">
              <X aria-hidden="true" className="size-4 text-lithon-red" strokeWidth={3} />
              Grid lost
            </li>
          </ul>
          <span>Schematic. The EMS switches between modes automatically.</span>
        </figcaption>
      </figure>

      <ol aria-label="Energy management modes" className="border-b border-line lg:hidden">
        <ModeList index={index} onSelect={setIndex} />
      </ol>

      <p className="sr-only" aria-live="polite">{`${mode.name}. ${mode.text}`}</p>
    </div>
  );
}

function StepButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full border border-line text-ink-2 transition-colors hover:border-ink-3 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
    >
      {children}
    </button>
  );
}

function ModeList({ index, onSelect }: { index: number; onSelect: (i: number) => void }) {
  return MODES.map((m, i) => {
    const on = i === index;
    return (
      <li key={m.id} className="relative border-t border-line">
        <span
          aria-hidden="true"
          className={cn(
            "absolute -top-px left-0 h-0.5 w-full origin-left bg-lithon-blue transition-transform duration-500 ease-out motion-reduce:transition-none",
            on ? "scale-x-100" : "scale-x-0"
          )}
        />
        <button
          type="button"
          aria-pressed={on}
          onClick={() => onSelect(i)}
          className="group flex min-h-11 w-full items-center gap-4 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
        >
          <span className={cn("tabular w-6 text-small", on ? "text-lithon-blue" : "text-ink-3")}>{pad(i + 1)}</span>
          <span className={cn("text-body font-[500] transition-colors", on ? "text-ink" : "text-ink-2 group-hover:text-ink")}>{m.name}</span>
          <ArrowRight
            aria-hidden="true"
            className={cn("ml-auto size-4 text-lithon-blue transition-opacity duration-300", on ? "opacity-100" : "opacity-0")}
          />
        </button>
        <div
          aria-hidden={!on}
          className={cn(
            "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
            on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          )}
        >
          <p className="overflow-hidden pl-10 text-small text-ink-2">
            <span className="block pb-3">{m.text}</span>
          </p>
        </div>
      </li>
    );
  });
}

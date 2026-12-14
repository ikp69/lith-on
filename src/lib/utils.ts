import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge needs to know the design-system type scale (design.md §5);
 * otherwise `text-body` is mistaken for a colour and dropped when combined
 * with a colour class such as `text-ink-2`.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display-xl", "display-l", "heading-1", "heading-2", "heading-3", "lead", "body", "small", "label", "stat-xl", "stat-l"],
      radius: ["media", "control"],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Lower-cases the first letter for use mid-sentence, unless the first word is
 * an acronym or brand spelling: "Ceiling fans" → "ceiling fans", while
 * "LED TV", "Wi-Fi router" and "RO purifier" keep their capitals.
 */
export function lowerFirst(text: string): string {
  const first = text.split(" ")[0];
  return /[A-Z]/.test(first.slice(1)) ? text : text.charAt(0).toLowerCase() + text.slice(1);
}

import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

interface SampleContentProps {
  /** What real content is needed, e.g. "Leader names, roles and portraits". */
  needed: string;
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Visible tag on a section that shows demo content (src/data/demo-content.ts),
 * the text counterpart of PhotoNeeded (design.md §12). It stays until the real
 * content arrives. Every instance carries `data-sample-content`, so the full
 * list is `grep -rn "SampleContent" src`. Remove the tag with the demo data.
 */
export function SampleContent({ needed, tone = "light", className }: SampleContentProps) {
  return (
    <p
      data-sample-content={needed}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-dashed px-3 py-1 text-small",
        tone === "dark" ? "border-white/40 text-on-dark-2" : "border-line-strong bg-surface text-ink-2",
        className
      )}
    >
      <FlaskConical aria-hidden="true" className={cn("h-4 w-4 shrink-0", tone === "dark" ? "text-on-dark" : "text-lithon-blue")} strokeWidth={1.5} />
      <span>
        <span className={cn("font-[500]", tone === "dark" ? "text-on-dark" : "text-ink")}>Sample content.</span> To be confirmed: {needed}
      </span>
    </p>
  );
}

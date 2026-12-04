import { forwardRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A saddle-stitch line (gold dashes) that sews itself in. Drive it with setStitch(el, p) from a
 * scroll handler; CSS (globals.css, "Motion") reveals the dashes with clip-path, so they never stretch.
 * Under reduced motion it is shown complete.
 */
export const StitchLine = forwardRef<HTMLDivElement, { axis?: "x" | "y"; className?: string; track?: string }>(
  function StitchLine({ axis = "x", className, track = "bg-current/15" }, ref) {
    return (
      <div aria-hidden className={cn("relative", axis === "x" ? "h-0.5 w-full" : "h-full w-0.5", className)}>
        <div className={cn("absolute", axis === "x" ? "inset-x-0 top-1/2 h-px -translate-y-1/2" : "inset-y-0 left-1/2 w-px -translate-x-1/2", track)} />
        <div ref={ref} className={cn("stitch absolute inset-0", axis === "x" ? "stitch-x" : "stitch-y")} />
      </div>
    );
  }
);

/** Writes stitch progress (0..1) straight to the element, no React render. */
export function setStitch(el: HTMLElement | null, p: number) {
  el?.style.setProperty("--p", String(p));
}

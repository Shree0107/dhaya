"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Infinite CSS marquee. Content is duplicated once; the second copy is hidden from assistive tech.
 * It pauses on hover and keyboard focus, and has a visible pause control (WCAG 2.2.2).
 * Under prefers-reduced-motion it does not move at all (see globals.css).
 */
export function Marquee({
  children,
  duration = 45,
  className,
  label = "logos",
}: {
  children: ReactNode;
  duration?: number;
  className?: string;
  /** What scrolls, for the pause button's accessible name. */
  label?: string;
}) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={cn("relative", className)}>
      <div className="marquee relative flex overflow-hidden" data-paused={paused || undefined}>
        <div
          className="marquee-track flex w-max shrink-0"
          style={{ ["--marquee-duration" as string]: `${duration}s` }}
        >
          <div className="flex shrink-0 items-center">{children}</div>
          <div className="flex shrink-0 items-center" aria-hidden>
            {children}
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? `Play scrolling ${label}` : `Pause scrolling ${label}`}
        className="marquee-toggle eyebrow absolute right-[var(--gutter)] -bottom-14 inline-flex min-h-11 items-center gap-2 text-muted transition-colors duration-300 hover:text-espresso"
      >
        <svg viewBox="0 0 20 20" aria-hidden className="h-3 w-3" fill="currentColor">
          {paused ? <path d="M6 4l10 6-10 6z" /> : <path d="M6 4h3v12H6zM11 4h3v12h-3z" />}
        </svg>
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}

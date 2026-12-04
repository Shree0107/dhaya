"use client";

import { useEffect, type RefObject } from "react";

/**
 * Calls `onProgress(0..1)` as the element scrolls: 0 when its top reaches `start` (a fraction of
 * the viewport height from the top), 1 when its bottom reaches `end`. One passive listener, rAF-throttled.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (p: number) => void,
  { start = 0, end = 1, enabled = true }: { start?: number; end?: number; enabled?: boolean } = {}
) {
  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const from = r.top - vh * start; // distance until the start line
      const total = r.height - vh * end + vh * start;
      onProgress(total <= 0 ? 1 : Math.min(1, Math.max(0, -from / total)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, onProgress, start, end, enabled]);
}

"use client";

import { useEffect } from "react";

/**
 * Marks [data-reveal] and [data-lid] elements as [data-shown] when they scroll into view (once each).
 * A MutationObserver picks up elements added later: new pages, filtered products, form states.
 */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-shown", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    const scan = () => document.querySelectorAll("[data-reveal]:not([data-shown]), [data-lid]:not([data-shown])").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}

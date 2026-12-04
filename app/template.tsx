"use client";

import { useEffect, useState, type ReactNode } from "react";

// Becomes true (in the browser only) after the first page has mounted.
// The very first load is not animated: the intro covers it, and it keeps LCP fast.
let hasMounted = false;

/**
 * Route transition (CSS only, see globals.css "Page transition"): a template re-mounts on every
 * navigation, so each new page is uncovered by a short curtain and its content fades up.
 */
export default function Template({ children }: { children: ReactNode }) {
  const [animateIn] = useState(() => typeof window !== "undefined" && hasMounted);

  useEffect(() => {
    hasMounted = true;
  }, []);

  return (
    <>
      {animateIn && <div aria-hidden className="page-curtain pointer-events-none fixed inset-0 z-[45] origin-top bg-night" />}
      <div className={animateIn ? "page-enter" : undefined}>{children}</div>
    </>
  );
}

import type { ReactNode } from "react";
import { RevealObserver } from "@/components/ui/reveal-observer";

/**
 * App-wide client wiring, kept deliberately small: native scrolling (no smooth-scroll library),
 * and one observer for scroll reveals. Animation-library features load only where used (MotionRoot).
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <RevealObserver />
    </>
  );
}

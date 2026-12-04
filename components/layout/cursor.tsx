"use client";

import { m, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";

type Mode = "default" | "link" | "view" | "hidden";

// Desktop only: a real mouse, hover support, and a viewport of at least 1024px.
const QUERY = "(pointer: fine) and (hover: hover) and (min-width: 1024px)";

/**
 * Subtle custom cursor: a small ring and dot in ivory with mix-blend-mode: difference,
 * so it inverts whatever is underneath instead of sitting on top as a coloured shape.
 * Grows (and shows "View") over [data-cursor="view"]; hides over form fields, outside
 * the window, on touch devices, below 1024px and under reduced motion.
 */
export function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 300, damping: 30, mass: 0.4 });
  const ry = useSpring(y, { stiffness: 300, damping: 30, mass: 0.4 });

  // Enable/disable as the viewport or input device changes.
  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const update = () => setEnabled(mq.matches && !reduce);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduce]);

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.classList.remove("has-custom-cursor");
      setVisible(false);
      return;
    }
    root.classList.add("has-custom-cursor");

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target as HTMLElement | null;
      if (!t?.closest) return;
      if (t.closest("input, textarea, select, iframe, [data-cursor='none']")) setMode("hidden");
      else if (t.closest('[data-cursor="view"]')) setMode("view");
      else if (t.closest("a, button, [role='button'], label")) setMode("link");
      else setMode("default");
    };
    const hide = () => setVisible(false);
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) hide(); // pointer left the window
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseout", onOut);
    document.addEventListener("mouseleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("mouseleave", hide);
      window.removeEventListener("blur", hide);
      root.classList.remove("has-custom-cursor");
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = mode === "view" ? 84 : mode === "link" ? 44 : 28;
  const show = visible && mode !== "hidden";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] mix-blend-difference">
      <m.div
        className="absolute top-0 left-0 flex items-center justify-center rounded-full border border-ivory/80"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: size,
          height: size,
          opacity: show ? 1 : 0,
          backgroundColor: mode === "view" ? "rgba(246,241,233,1)" : "rgba(246,241,233,0)",
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <m.span
          className="text-[0.58rem] font-semibold tracking-[0.25em] text-night uppercase"
          animate={{ opacity: mode === "view" ? 1 : 0 }}
        >
          View
        </m.span>
      </m.div>
      <m.div
        className="absolute top-0 left-0 h-1 w-1 rounded-full bg-ivory"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: show && mode === "default" ? 1 : 0 }}
      />
    </div>
  );
}

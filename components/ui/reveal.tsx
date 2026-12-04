import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
 * Scroll reveals without an animation library.
 * These components only render markup: [data-reveal] elements start faded (and 14px low) and
 * <RevealObserver /> marks them [data-shown] as they enter the viewport; CSS does the rest
 * (globals.css, "Reveals"). Without JavaScript, or under reduced motion, content is simply visible.
 */

type Tag = "div" | "section" | "li" | "p" | "span" | "figure" | "article" | "ul" | "ol" | "dl";

const delayStyle = (name: string, s: number) => (s ? ({ [name]: `${s}s` } as CSSProperties) : undefined);

/** Fades in with a short rise, once, when scrolled into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Comp = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: Tag;
}) {
  return (
    <Comp data-reveal="" className={className} style={delayStyle("--reveal-delay", delay)}>
      {children}
    </Comp>
  );
}

/** Its direct <StaggerItem> children reveal one after another (by position, see globals.css). */
export function Stagger({
  children,
  className,
  delay = 0,
  as: Comp = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: Tag;
}) {
  return (
    <Comp data-stagger="" className={className} style={delayStyle("--reveal-delay", delay)}>
      {children}
    </Comp>
  );
}

export function StaggerItem({ children, className, as: Comp = "div" }: { children: ReactNode; className?: string; as?: Tag }) {
  return (
    <Comp data-reveal="" className={className}>
      {children}
    </Comp>
  );
}

/** Section heading: each line fades in with a short rise when scrolled into view. */
export function RevealLines({
  lines,
  as: Comp = "h2",
  className,
  lineClassName,
  italicLine,
  delay = 0,
  id,
}: {
  id?: string;
  lines: string[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  italicLine?: number;
  delay?: number;
}) {
  return (
    <Comp id={id} className={className}>
      {lines.map((line, i) => (
        <span
          key={line}
          data-reveal=""
          className={cn("block pb-[0.08em]", italicLine === i && "italic", lineClassName)}
          style={delayStyle("--reveal-delay", delay + i * 0.1)}
        >
          {line}
        </span>
      ))}
    </Comp>
  );
}

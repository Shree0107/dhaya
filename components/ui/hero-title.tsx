import { cn } from "@/lib/utils";

/**
 * Page title whose lines slide up from behind a mask, in pure CSS (globals.css: .hero-line).
 * It starts as the intro curtain lifts, or straight away on later pages, with no JavaScript,
 * so the heading is never waiting on hydration. No motion under prefers-reduced-motion.
 */
export function HeroTitle({
  lines,
  italicLine,
  id,
  className,
  lineClassName,
}: {
  lines: string[];
  italicLine?: number;
  id?: string;
  className?: string;
  lineClassName?: string;
}) {
  return (
    <h1 id={id} className={className}>
      {lines.map((line, i) => (
        <span key={line} className="block overflow-hidden pb-[0.08em]">
          <span
            className={cn("hero-line block", italicLine === i && "italic", lineClassName)}
            style={{ animationDelay: `calc(var(--intro-delay) + ${i * 0.1}s)` }}
          >
            {line}
          </span>
        </span>
      ))}
    </h1>
  );
}

/** Delay for content that fades in after the title (with the .hero-fade class). */
export function heroDelay(step: number) {
  return { animationDelay: `calc(var(--intro-delay) + ${0.35 + step * 0.12}s)` };
}

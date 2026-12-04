import { cn } from "@/lib/utils";

/** Hairline icons drawn to match the site's 1px rules. Decorative: pair them with visible text or an aria-label. */
type IconProps = { className?: string };

const base = "inline-block shrink-0 fill-none stroke-current";

export function ArrowRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={cn(base, "h-[0.9em] w-[0.9em]", className)} strokeWidth="1.2">
      <path d="M3 10h13M11.5 5.5 16 10l-4.5 4.5" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowLeft({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={cn(base, "h-[0.9em] w-[0.9em]", className)} strokeWidth="1.2">
      <path d="M17 10H4M8.5 5.5 4 10l4.5 4.5" strokeLinecap="square" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={cn(base, "h-[0.9em] w-[0.9em]", className)} strokeWidth="1.2">
      <path d="M4.5 4.5l11 11M15.5 4.5l-11 11" strokeLinecap="square" />
    </svg>
  );
}

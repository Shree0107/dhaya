import { cn } from "@/lib/utils";

/** Text wordmark. Replace with an <Image src="/logo.svg" … /> once the real logo is available. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span className="font-serif text-[1.45rem] font-normal tracking-[0.14em] whitespace-nowrap uppercase">Sai Chithra</span>
      <span className="mt-1.5 text-[0.6875rem] font-semibold tracking-[0.3em] uppercase opacity-80">Impex · India</span>
    </span>
  );
}

export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={cn("h-24 w-24", className)} aria-hidden>
      <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" strokeWidth="0.8" className="text-gold" />
      <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="0.4" className="text-gold" />
      <text
        x="60"
        y="72"
        textAnchor="middle"
        fontFamily="var(--font-serif)"
        fontSize="38"
        fontWeight="400"
        letterSpacing="2"
        fill="currentColor"
      >
        SC
      </text>
    </svg>
  );
}

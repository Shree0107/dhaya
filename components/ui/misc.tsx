import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { flags } from "@/content/site";

export function GoldRule({ className }: { className?: string }) {
  return <div aria-hidden className={cn("h-px w-full bg-gold/60", className)} />;
}

/** Only rendered while `flags.showPlaceholderNotes` is true in content/site.ts. */
export function PlaceholderNote({ children, className }: { children: ReactNode; className?: string }) {
  if (!flags.showPlaceholderNotes) return null;
  return <p className={cn("mt-8 text-xs italic", className)}>{children}</p>;
}

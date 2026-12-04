import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/*
 * Motion tokens live in CSS (app/globals.css: --ease-luxe, --ease-curtain, reveals, the stitch line,
 * lid reveal, hero settle/scroll frame, parallax, view transitions). DESIGN.md documents them.
 */

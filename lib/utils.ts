import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/*
 * Motion tokens live in CSS (app/globals.css: --ease-luxe, --ease-curtain, and the reveal,
 * title, curtain and dialog rules). DESIGN.md documents them.
 */

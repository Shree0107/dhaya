import { Monogram } from "@/components/ui/logo";

const KEY = "sc-intro-seen";

/**
 * First-visit-per-session logo reveal: about 1.7s, pure CSS, so it plays from the first paint
 * without waiting for JavaScript. It never blocks input (pointer-events: none) and is decorative.
 * Skipped for returning visitors in the same session and under prefers-reduced-motion:
 * the inline head script below sets html[data-intro-seen] before first paint (see globals.css).
 */
export function Preloader() {
  return (
    <div data-preloader aria-hidden className="intro on-dark fixed inset-0 z-[70] flex items-center justify-center bg-night text-ivory">
      <div className="flex flex-col items-center">
        <div className="intro-mark">
          <Monogram className="h-24 w-24 md:h-28 md:w-28" />
        </div>
        <div className="mt-8 overflow-hidden">
          <p className="intro-line font-serif text-2xl font-light tracking-[0.3em] uppercase md:text-3xl">Sai Chithra</p>
        </div>
        <div className="mt-3 overflow-hidden">
          <p className="intro-line eyebrow text-tan [animation-delay:0.3s]">Impex · India</p>
        </div>
        <div className="intro-rule mt-10 h-px w-40 origin-left bg-gold/70" />
      </div>
    </div>
  );
}

/**
 * Inline script for <head>, runs before first paint.
 * Second view in a session, or reduced motion: mark the intro as seen so it never shows.
 * First view: remember it for the rest of the session. Also flags that JavaScript runs (html[data-js]).
 */
export const introScript = `var d=document.documentElement;d.setAttribute("data-js","");try{if(sessionStorage.getItem("${KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)d.setAttribute("data-intro-seen","");sessionStorage.setItem("${KEY}","1")}catch(e){}`;

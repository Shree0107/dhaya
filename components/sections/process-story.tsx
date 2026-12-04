"use client";

import Image from "@/components/ui/img";
import { useCallback, useEffect, useRef, useState } from "react";
import { craftProcess as steps } from "@/content/site";
import { useScrollProgress } from "@/lib/use-scroll-progress";
import { Reveal } from "@/components/ui/reveal";
import { StitchLine, setStitch } from "@/components/ui/stitch-line";
import { cn } from "@/lib/utils";

/**
 * "Anatomy of a bag" (Process page).
 * Desktop (≥1024px): the photo column stays pinned while the six stages scroll past; the photo
 * crossfades to the active stage, a stitch line sews down beside the text and each stage number
 * fills once reached. Below 1024px: an alternating list whose photos open like a bag flap.
 * Both layouts are rendered and switched in CSS, so there is no layout jump on hydration.
 */
export function ProcessStory() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const stitchRef = useRef<HTMLDivElement>(null);

  // The stage whose text crosses the middle band of the screen becomes active.
  useEffect(() => {
    const items = listRef.current?.querySelectorAll<HTMLElement>("[data-stage]");
    if (!items?.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.stage));
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const onProgress = useCallback((p: number) => setStitch(stitchRef.current, p), []);
  useScrollProgress(listRef, onProgress, { start: 0.5, end: 0.5 });

  return (
    <>
      {/* Desktop: pinned photo + scrolling stages */}
      <div className="mt-20 hidden lg:grid lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <div className="sticky top-[calc(var(--header-h)+2rem)] h-[calc(100svh-var(--header-h)-4rem)] overflow-hidden bg-cream">
            {steps.map((s, i) => (
              <div
                key={s.step}
                aria-hidden={i !== active}
                className={cn(
                  "absolute inset-0 transition-[opacity,scale] duration-[900ms] ease-[var(--ease-luxe)]",
                  i === active ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
                )}
              >
                <Image src={s.image} alt={s.alt} fill sizes="45vw" className="object-cover" />
              </div>
            ))}
            <p className="eyebrow absolute bottom-0 left-0 bg-night/80 px-5 py-3 text-ivory" aria-hidden>
              {steps[active].step} / 0{steps.length} · {steps[active].title}
            </p>
          </div>
        </div>

        <ol ref={listRef} className="relative lg:col-span-6">
          <StitchLine ref={stitchRef} axis="y" className="absolute top-0 bottom-0 left-[17px]" track="bg-parchment" />
          {steps.map((s, i) => (
            <li key={s.step} data-stage={i} className="relative flex min-h-[70svh] items-center pl-16 first:min-h-[50svh] first:items-start last:min-h-[60svh]">
              <span
                aria-hidden
                className={cn(
                  "absolute left-0 flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold transition-colors duration-500",
                  i === 0 ? "top-4" : "top-1/2 -translate-y-1/2",
                  i <= active ? "border-cognac bg-cognac text-ivory" : "border-gold bg-ivory text-cognac"
                )}
              >
                {s.step}
              </span>
              <div>
                <p className="eyebrow text-cognac">Step {s.step}</p>
                <h3 className="h2 mt-4">{s.title}</h3>
                <div className="mt-6 h-px w-16 bg-gold" />
                <p className="mt-6 max-w-[48ch] text-muted">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Phones and tablets: alternating list, photos open like a bag flap */}
      <ol className="mt-20 space-y-24 md:space-y-32 lg:hidden">
        {steps.map((s, i) => (
          <li key={s.step} className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
            <div data-lid="" className={cn("relative aspect-[4/3] overflow-hidden bg-cream md:col-span-7", i % 2 && "md:order-2")}>
              <Image src={s.image} alt={s.alt} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
            </div>
            <Reveal delay={0.15} className="md:col-span-5">
              <p className="eyebrow text-cognac">Step {s.step}</p>
              <h3 className="h2 mt-4">{s.title}</h3>
              <div className="mt-6 h-px w-16 bg-gold" />
              <p className="mt-6 text-muted">{s.detail}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </>
  );
}

"use client";

import Image from "@/components/ui/img";
import { useCallback, useEffect, useRef, useState } from "react";
import { useScrollProgress } from "@/lib/use-scroll-progress";
import { craftProcess as steps } from "@/content/site";
import { Reveal, RevealLines } from "@/components/ui/reveal";
import { StitchLine, setStitch } from "@/components/ui/stitch-line";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";

function Intro({ className = "w-[88vw] shrink-0 pr-10 sm:w-[60vw] lg:w-[34vw]" }: { className?: string }) {
  return (
    <div className={`flex flex-col justify-center self-center ${className}`}>
      <RevealLines
        id="process-title"
        as="h2"
        lines={["Six steps.", "No shortcuts."]}
        italicLine={1}
        className="h1"
        lineClassName="[&.italic]:text-tan"
      />
      <p className="mt-8 max-w-sm text-ivory-dim">
        Every piece that leaves our floor follows the same path, from raw hide to export carton.
      </p>
      <Link href="/process" className="eyebrow link-underline mt-6 inline-flex min-h-11 items-center gap-3 self-start text-ivory hover:text-tan">
        The full process <ArrowRight />
      </Link>
    </div>
  );
}

function StepCard({ s, className = "shrink-0 w-[min(78vw,calc((100svh-var(--header-h)-20rem)*0.8))] sm:w-[min(46vw,calc((100svh-var(--header-h)-20rem)*0.8))] lg:w-[min(30vw,calc((100svh-var(--header-h)-20rem)*0.8))]" }: { s: (typeof steps)[number]; className?: string }) {
  return (
    <article className={`group ${className}`}>
      <div className="relative aspect-[4/5] overflow-hidden bg-night-2">
        <Image
          src={s.image}
          alt={s.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 78vw"
          className="object-cover opacity-90 transition-transform duration-[1600ms] ease-[var(--ease-luxe)] group-hover:scale-[1.025]"
        />
        <span className="absolute top-5 left-5 font-serif text-6xl font-light text-ivory/90">{s.step}</span>
      </div>
      <div className="mt-6 border-t border-gold/40 pt-6">
        {/* Titles share one height (the tallest, set in Process), so descriptions line up across cards. */}
        <h3 className="h3 text-balance">{s.title}</h3>
        <p className="mt-3 max-w-sm text-sm text-ivory-dim">{s.text}</p>
      </div>
    </article>
  );
}

/**
 * Pinned section: vertical scroll drives a horizontal track (tablet and desktop).
 * On phones and under reduced motion it is a plain stacked list, so scrolling is never hijacked.
 */
export function Process() {
  // Read after mount so the server and first client render match.
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)");
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Equal title heights: every card title takes the height of the tallest one, so the descriptions
  // start on the same line whether or not a title wraps (re-measured when the cards resize).
  useEffect(() => {
    const root = sectionRef.current;
    const first = root?.querySelector("article");
    if (!root || !first) return;
    const fit = () => {
      const titles = [...root.querySelectorAll<HTMLElement>("article h3")];
      titles.forEach((t) => (t.style.minHeight = ""));
      const max = Math.max(...titles.map((t) => t.offsetHeight));
      titles.forEach((t) => (t.style.minHeight = `${max}px`));
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(first);
    return () => ro.disconnect();
  }, [reduce]);

  // Vertical scroll through the (tall) section moves the track sideways; written straight to the DOM.
  const onProgress = useCallback(
    (p: number) => {
      if (trackRef.current) trackRef.current.style.transform = `translate3d(${-p * distance}px,0,0)`;
      setStitch(barRef.current, p);
    },
    [distance]
  );
  useScrollProgress(sectionRef, onProgress, { start: 0, end: 1, enabled: !reduce });

  if (reduce) {
    return (
      <section ref={sectionRef} aria-labelledby="process-title" className="on-dark section-y bg-night text-ivory">
        <div className="container-luxe grid gap-14 sm:grid-cols-2 lg:grid-cols-3">
          <Intro className="w-full" />
          {steps.map((s) => (
            <Reveal key={s.step}>
              <StepCard s={s} className="w-full" />
            </Reveal>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="process-title"
      className="on-dark relative bg-night text-ivory"
      style={{ height: `calc(100svh + ${distance}px)` }}
    >
      {/* The progress row is in normal flow (not absolute), so it can never sit on top of the step text. */}
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden pt-[var(--header-h)]">
        <div className="flex min-h-0 flex-1 items-center">
          <div ref={trackRef} className="flex w-max items-start will-change-transform gap-8 pr-[var(--gutter)] pl-[max(var(--gutter),calc((100vw-1400px)/2+var(--gutter)))] md:gap-12">
            <Intro />
            {steps.map((s) => (
              <StepCard key={s.step} s={s} />
            ))}
          </div>
        </div>
        <div className="container-luxe flex shrink-0 items-center gap-6 pt-6 pb-8" aria-hidden>
          <span className="eyebrow text-ivory-dim">Process</span>
          <StitchLine ref={barRef} className="flex-1" track="bg-ivory/15" />
          <span className="eyebrow text-ivory-dim">0{steps.length}</span>
        </div>
      </div>
    </section>
  );
}

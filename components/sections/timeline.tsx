"use client";

import { useCallback, useRef } from "react";
import { useScrollProgress } from "@/lib/use-scroll-progress";
import { about } from "@/content/site";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { StitchLine, setStitch } from "@/components/ui/stitch-line";

/** Vertical timeline whose spine is a gold thread that sews itself down as you scroll. */
export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const spine = useRef<HTMLDivElement>(null);
  const onProgress = useCallback((p: number) => {
    setStitch(spine.current, p);
  }, []);
  // From the list's top at 75% of the viewport to its bottom at 60%. Under reduced motion CSS shows it full.
  useScrollProgress(ref, onProgress, { start: 0.75, end: 0.6 });

  return (
    <div className="relative">
      <StitchLine ref={spine} axis="y" track="bg-parchment" className="absolute top-0 bottom-0 left-[6.5px] md:left-[calc(50%-1px)]" />
      <ol ref={ref} className="relative">
        {about.timeline.map((item, i) => {
        const left = i % 2 === 0;
        return (
          <li key={i} className="relative grid pb-16 pl-10 last:pb-0 md:grid-cols-2 md:gap-20 md:pl-0">
            <span
              aria-hidden
              className="absolute top-3 left-0 h-[15px] w-[15px] rounded-full border border-gold bg-ivory md:left-1/2 md:-translate-x-1/2"
            />
            <Reveal className={cn(left ? "md:col-start-1 md:text-right" : "md:col-start-2")}>
              <p className="font-serif text-5xl font-light text-cognac md:text-6xl">{item.year}</p>
              <h3 className="h3 mt-3">{item.title}</h3>
              <p className={cn("mt-3 max-w-md text-muted", left && "md:ml-auto")}>{item.text}</p>
            </Reveal>
          </li>
        );
      })}
      </ol>
    </div>
  );
}

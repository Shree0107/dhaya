"use client";

import Image from "@/components/ui/img";
import * as Dialog from "@radix-ui/react-dialog";
import { useState } from "react";
import { about } from "@/content/site";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";

// Column span on the item; aspect ratio on the image frame only.
const layout = [
  { col: "md:col-span-7", img: "aspect-[4/3]" },
  { col: "md:col-span-5", img: "aspect-[4/3] md:aspect-[5/4]" },
  { col: "md:col-span-4", img: "aspect-[4/5]" },
  { col: "md:col-span-4 md:pt-16", img: "aspect-[4/5]" },
  { col: "md:col-span-4", img: "aspect-[4/5]" },
  { col: "md:col-span-12", img: "aspect-[16/9] md:aspect-[21/9]" },
];

/** Factory and team gallery with a keyboard-accessible lightbox (CSS fades, no animation library). */
export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const items = about.gallery;
  const current = index === null ? null : items[index];

  return (
    <>
      <Stagger as="ul" className="grid gap-x-6 gap-y-10 md:grid-cols-12 md:gap-x-8 md:gap-y-12">
        {items.map((g, i) => (
          <StaggerItem as="li" key={g.src} className={layout[i % layout.length].col}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Open image: ${g.caption}`}
              className="group block w-full text-left"
            >
              <span data-lid="" className={cn("relative block overflow-hidden bg-cream", layout[i % layout.length].img)}>
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-luxe)] group-hover:scale-[1.025]"
                />
              </span>
              <span className="eyebrow mt-4 block text-espresso-soft">{g.caption}</span>
            </button>
          </StaggerItem>
        ))}
      </Stagger>

      <Dialog.Root open={index !== null} onOpenChange={(o) => !o && setIndex(null)}>
        {current && (
            <Dialog.Portal>
              <Dialog.Overlay className="fade-in fixed inset-0 z-50 bg-night/95" />
              <Dialog.Content
                className="on-dark fixed inset-0 z-50 flex flex-col items-center justify-center p-4 text-ivory md:p-12"
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") setIndex((i) => ((i ?? 0) + 1) % items.length);
                  if (e.key === "ArrowLeft") setIndex((i) => ((i ?? 0) - 1 + items.length) % items.length);
                }}
              >
                <Dialog.Title className="sr-only">{current.caption}</Dialog.Title>
                <Dialog.Description className="sr-only">{current.alt}</Dialog.Description>
                <div key={current.src} className="fade-in relative h-[72vh] w-full max-w-6xl">
                  <Image src={current.src} alt={current.alt} fill sizes="90vw" className="object-contain" />
                </div>
                <div className="mt-6 flex w-full max-w-6xl items-center justify-between">
                  <p className="eyebrow text-tan">
                    {String((index ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")} — {current.caption}
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="h-11 w-11 border border-ivory/30 hover:bg-ivory hover:text-espresso"
                      onClick={() => setIndex((i) => ((i ?? 0) - 1 + items.length) % items.length)}
                      aria-label="Previous image"
                    >
                      <ArrowLeft />
                    </button>
                    <button
                      type="button"
                      className="h-11 w-11 border border-ivory/30 hover:bg-ivory hover:text-espresso"
                      onClick={() => setIndex((i) => ((i ?? 0) + 1) % items.length)}
                      aria-label="Next image"
                    >
                      <ArrowRight />
                    </button>
                  </div>
                </div>
                <Dialog.Close className="eyebrow absolute top-6 right-6 min-h-11 border border-ivory/30 px-5 hover:bg-ivory hover:text-espresso">
                  Close
                </Dialog.Close>
              </Dialog.Content>
            </Dialog.Portal>
        )}
      </Dialog.Root>
    </>
  );
}


"use client";

import Image from "@/components/ui/img";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { CloseIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function ProductModal({
  product,
  onClose,
  morph = false,
}: {
  product: Product | null;
  onClose: () => void;
  /** Opened with the card-photo morph (View Transition): skip the slide-in, the photo carries the motion. */
  morph?: boolean;
}) {
  const [active, setActive] = useState(0);
  useEffect(() => setActive(0), [product?.slug]);

  // Swipe left/right on the main photo (touch and pen). The thumbnails are the keyboard alternative.
  const swipeX = useRef<number | null>(null);
  const count = product?.images.length ?? 0;
  const step = (d: number) => setActive((i) => (i + d + count) % count);

  return (
    <Dialog.Root open={!!product} onOpenChange={(o) => !o && onClose()}>
      {product && (
          <Dialog.Portal>
            <Dialog.Overlay className="fade-in fixed inset-0 z-50 bg-night/75" />
            {/* Slides in from the right (CSS: .drawer-in); a plain fade under reduced motion. */}
            <Dialog.Content
              aria-describedby="product-desc"
              className={cn(
                !morph && "drawer-in",
                "fixed inset-y-0 right-0 z-50 flex w-full max-w-5xl flex-col overflow-y-auto bg-ivory lg:flex-row lg:overflow-hidden"
              )}
            >
                {/* Phones/tablets: the close control stays pinned over the image while the panel scrolls. */}
                <div className="sticky top-0 z-10 flex h-0 justify-end lg:hidden">
                  <Dialog.Close className="eyebrow mt-4 mr-4 inline-flex min-h-11 items-center gap-2 bg-ivory/95 px-4 text-espresso">
                    Close <CloseIcon />
                  </Dialog.Close>
                </div>

                {/* Gallery */}
                <div className="relative flex shrink-0 flex-col bg-cream lg:w-[55%]">
                  <div
                    className="relative aspect-[4/5] w-full touch-pan-y lg:aspect-auto lg:flex-1"
                    style={{ viewTransitionName: morph ? "product-photo" : undefined }}
                    onPointerDown={(e) => {
                      if (e.pointerType !== "mouse") swipeX.current = e.clientX;
                    }}
                    onPointerUp={(e) => {
                      if (swipeX.current === null || count < 2) return;
                      const dx = e.clientX - swipeX.current;
                      swipeX.current = null;
                      if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
                    }}
                    onPointerCancel={() => (swipeX.current = null)}
                  >
                    <div key={product.images[active]?.src} className="fade-in absolute inset-0">
                        <Image
                          src={product.images[active].src}
                          alt={product.images[active].alt}
                          fill
                          sizes="(min-width: 1024px) 40vw, 100vw"
                          className="object-cover"
                        />
                    </div>
                  </div>
                  {product.images.length > 1 && (
                    <div className="flex gap-2 p-3" role="group" aria-label="Product images">
                      {product.images.map((im, i) => (
                        <button
                          key={im.src}
                          type="button"
                          onClick={() => setActive(i)}
                          aria-label={`Show image ${i + 1}: ${im.alt}`}
                          aria-pressed={i === active}
                          className={cn(
                            "relative h-16 w-16 overflow-hidden border transition-colors",
                            i === active ? "border-espresso" : "border-transparent opacity-60 hover:opacity-100"
                          )}
                        >
                          <Image src={im.src} alt="" fill sizes="64px" className="object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-8 md:p-12 lg:overflow-y-auto">
                  <div className="flex items-start justify-between gap-6">
                    <p className="eyebrow text-cognac">{product.category}</p>
                    <Dialog.Close className="eyebrow -mt-3 -mr-3 hidden min-h-11 items-center gap-2 px-3 text-espresso transition-colors hover:text-cognac lg:inline-flex">
                      Close <CloseIcon />
                    </Dialog.Close>
                  </div>
                  <Dialog.Title className="h2 mt-6">{product.name}</Dialog.Title>
                  <Dialog.Description id="product-desc" className="mt-6 text-muted">
                    {product.description}
                  </Dialog.Description>

                  <div className="mt-10 h-px bg-gold/50" />
                  <dl className="mt-8 grid gap-8 sm:grid-cols-2">
                    <div>
                      <dt className="eyebrow text-espresso-soft">Materials</dt>
                      <dd className="mt-3">
                        <ul className="space-y-1 text-sm text-muted">
                          {product.materials.map((m) => (
                            <li key={m}>{m}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-espresso-soft">Finishes</dt>
                      <dd className="mt-3 text-sm text-muted">{product.finishes.join(" · ")}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-espresso-soft">Minimum order</dt>
                      <dd className="mt-3 font-serif text-2xl">{product.moq}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-espresso-soft">Lead time</dt>
                      <dd className="mt-3 text-sm text-muted">{product.leadTime}</dd>
                    </div>
                  </dl>

                  <div className="mt-auto flex flex-wrap gap-4 pt-12">
                    <Link
                      href={`/contact?product=${encodeURIComponent(product.name)}&interest=${encodeURIComponent(product.category)}`}
                      className={buttonVariants({ variant: "solid", size: "lg" })}
                      onClick={onClose}
                    >
                      Request a quote for this piece
                    </Link>
                  </div>
                  <p className="mt-6 text-xs text-muted">Available under your label. Custom colours, sizes and hardware on request.</p>
                </div>
            </Dialog.Content>
          </Dialog.Portal>
      )}
    </Dialog.Root>
  );
}

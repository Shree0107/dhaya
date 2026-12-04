import Image from "@/components/ui/img";
import Link from "next/link";
import { collections } from "@/content/site";
import { Reveal, RevealLines, Stagger, StaggerItem } from "@/components/ui/reveal";
import { ArrowRight } from "@/components/ui/icons";


export function Collections() {
  return (
    <section className="section-y" aria-labelledby="collections-title">
      <div className="container-luxe">
        {/* Intro sits on the same columns as the tiles below: from 1024px the text starts exactly
            where the third tile starts (tablet: the usual 7/5 split). Bottoms aligned. */}
        <div className="grid gap-10 md:grid-cols-12 md:items-end lg:grid-cols-3 lg:gap-x-8">
          <div className="md:col-span-7 lg:col-span-2">
            <RevealLines
              id="collections-title"
              as="h2"
              lines={["Six disciplines,", "one standard."]}
              italicLine={1}
              className="h1"
              lineClassName="[&.italic]:text-cognac"
            />
          </div>
          <Reveal className="md:col-span-5 lg:col-span-1">
            <p className="max-w-md text-muted">
              Each collection is developed in-house, from pattern to finished piece, and can be made under your label.
            </p>
            <Link href="/products" className="eyebrow link-underline mt-6 inline-flex min-h-11 items-center gap-3 py-3 text-espresso">
              All collections <ArrowRight />
            </Link>
          </Reveal>
        </div>

        {/* An even grid: every tile the same width and shape, rows aligned top and bottom. */}
        <Stagger as="ul" className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
          {collections.map((c) => {
            return (
              <StaggerItem as="li" key={c.title}>
                <Link href={`/products?category=${encodeURIComponent(c.title)}`} className="group block">
                  {/* Image frame: opens like a bag flap on reveal (data-lid). On hover a second photo
                      crossfades in (if there is one) and the caption slides up from the bottom edge. */}
                  <div data-lid="" className="relative aspect-[4/5] overflow-hidden bg-cream">
                    <Image
                      src={c.image}
                      alt={c.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-luxe)] group-hover:scale-[1.025]"
                    />
                    {c.hoverImage && (
                      <Image
                        src={c.hoverImage}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover opacity-0 transition-opacity duration-700 ease-[var(--ease-luxe)] group-hover:opacity-100 group-focus-visible:opacity-100"
                      />
                    )}
                    <div aria-hidden className="absolute inset-x-0 bottom-0 overflow-hidden">
                      <p className="translate-y-full bg-night/80 px-6 py-5 text-sm text-ivory transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:translate-y-0 group-focus-visible:translate-y-0 md:px-8">
                        {c.caption}
                      </p>
                    </div>
                  </div>
                  {/* Caption row in normal flow, below the image */}
                  <div className="mt-5 flex items-center justify-between gap-6 border-b border-parchment pb-5">
                    <h3 className="h3 transition-colors duration-500 group-hover:text-cognac">{c.title}</h3>
                    <span
                      aria-hidden
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-espresso/25 text-espresso transition-all duration-500 group-hover:border-cognac group-hover:text-cognac"
                    >
                      <ArrowRight className="transition-transform duration-500 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                  <p className="sr-only">{c.caption}</p>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

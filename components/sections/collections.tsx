import Image from "@/components/ui/img";
import Link from "next/link";
import { collections } from "@/content/site";
import { Reveal, RevealLines, Stagger, StaggerItem } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { ArrowRight } from "@/components/ui/icons";

// Editorial rhythm on a 12-col grid. Column span on the card; aspect ratio on the image frame only.
const layout = [
  { col: "lg:col-span-7", img: "aspect-[4/5] lg:aspect-[7/6]" },
  { col: "lg:col-span-5 lg:pt-24", img: "aspect-[4/5]" },
  { col: "lg:col-span-4", img: "aspect-[4/5]" },
  { col: "lg:col-span-4 lg:pt-16", img: "aspect-[4/5]" },
  { col: "lg:col-span-4", img: "aspect-[4/5]" },
  { col: "sm:col-span-2 lg:col-span-12", img: "aspect-[4/5] sm:aspect-[16/7]" },
];

export function Collections() {
  return (
    <section className="section-y" aria-labelledby="collections-title">
      <div className="container-luxe">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <RevealLines
              id="collections-title"
              as="h2"
              lines={["Six disciplines,", "one standard."]}
              italicLine={1}
              className="h1"
              lineClassName="[&.italic]:text-cognac"
            />
          </div>
          <Reveal className="max-w-sm">
            <p className="text-muted">
              Each collection is developed in-house, from pattern to finished piece, and can be made under your label.
            </p>
            <Link href="/products" className="eyebrow link-underline mt-6 inline-flex min-h-11 items-center gap-3 py-3 text-espresso">
              All collections <ArrowRight />
            </Link>
          </Reveal>
        </div>

        <Stagger as="ul" className="mt-16 md:mt-20 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
          {collections.map((c, i) => {
            const l = layout[i % layout.length];
            return (
              <StaggerItem as="li" key={c.title} className={l.col}>
                <Link href={`/products?category=${encodeURIComponent(c.title)}`} className="group block">
                  {/* Image frame: image + decorative hover overlay only */}
                  <div className={cn("relative overflow-hidden bg-cream", l.img)}>
                    <Image
                      src={c.image}
                      alt={c.alt}
                      fill
                      sizes={i === 5 ? "100vw" : "(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"}
                      className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-luxe)] group-hover:scale-[1.025]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 flex items-end bg-night/0 p-6 opacity-0 transition-all duration-700 group-hover:bg-night/45 group-hover:opacity-100 md:p-8"
                    >
                      <p className="max-w-xs text-sm text-ivory">{c.caption}</p>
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

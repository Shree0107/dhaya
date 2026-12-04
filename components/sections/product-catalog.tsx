"use client";

import Image from "@/components/ui/img";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { categories, products, type Category, type Product } from "@/content/site";
import { ProductModal } from "./product-modal";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";

type Filter = "All" | Category;

export function ProductCatalog() {
  // Read when a filter is chosen, so no motion library is needed for it.
  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const gridRef = useRef<HTMLUListElement>(null);

  const initial = params.get("category");
  const [filter, setFilter] = useState<Filter>(
    initial && (categories as readonly string[]).includes(initial) ? (initial as Category) : "All"
  );
  const [open, setOpen] = useState<Product | null>(null);
  // True when the dialog was opened with the photo morph, so it skips its own slide-in.
  const [morph, setMorph] = useState(false);
  const lastFrame = useRef<HTMLElement | null>(null);

  /**
   * Runs a state change inside a View Transition where the browser supports it (Chrome, Edge,
   * Safari 18+) and the visitor has not asked for reduced motion; otherwise it just runs.
   */
  function transition(update: () => void) {
    if (!document.startViewTransition || reduceMotion()) {
      update();
      return null;
    }
    return document.startViewTransition(() => flushSync(update));
  }

  // Card photo grows into the dialog photo: both carry the name "product-photo", never at the same time.
  function openProduct(p: Product, frame: HTMLElement | null) {
    lastFrame.current = frame;
    if (!frame || !document.startViewTransition || reduceMotion()) {
      setMorph(false);
      setOpen(p);
      return;
    }
    frame.style.viewTransitionName = "product-photo";
    transition(() => {
      frame.style.viewTransitionName = "";
      setMorph(true);
      setOpen(p);
    });
  }

  function closeProduct() {
    const frame = lastFrame.current;
    if (!morph || !frame || !document.contains(frame)) {
      setOpen(null);
      return;
    }
    const t = transition(() => {
      setOpen(null);
      frame.style.viewTransitionName = "product-photo";
    });
    const clear = () => (frame.style.viewTransitionName = "");
    if (t) t.finished.finally(clear);
    else clear();
  }

  const list = useMemo(() => (filter === "All" ? products : products.filter((p) => p.category === filter)), [filter]);

  function choose(f: Filter, button?: HTMLElement) {
    // Cards glide to their new places (each <li> has its own view-transition-name).
    transition(() => setFilter(f));
    // On phones the filter row scrolls sideways: keep the chosen chip fully in view.
    button?.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "nearest", inline: "center" });
    const q = f === "All" ? "" : `?category=${encodeURIComponent(f)}`;
    router.replace(`${pathname}${q}`, { scroll: false });

    // If the visitor has scrolled into the grid, bring its first row back into view below the sticky bar.
    const grid = gridRef.current;
    if (!grid) return;
    const offset = parseFloat(getComputedStyle(grid).scrollMarginTop) || 0;
    if (grid.getBoundingClientRect().top < offset) {
      window.scrollTo({ top: grid.getBoundingClientRect().top + window.scrollY - offset, behavior: reduceMotion() ? "auto" : "smooth" });
    }
  }

  const filters: Filter[] = ["All", ...categories];

  return (
    <>
      {/* Sticky only within the products section (its parent), directly under the fixed header. */}
      <div className="sticky top-[var(--header-h)] z-30 mx-[calc(50%-50vw)] border-b border-parchment bg-ivory px-[max(var(--gutter),calc((100vw-1400px)/2+var(--gutter)))]">
        <div
            role="toolbar"
            aria-label="Filter products by category"
            className="flex flex-nowrap gap-1 overflow-x-auto py-3 [mask-image:linear-gradient(to_right,#000_82%,transparent)] [scrollbar-width:none] lg:[mask-image:none] [&::-webkit-scrollbar]:hidden"
          >
            {filters.map((f) => {
              const count = f === "All" ? products.length : products.filter((p) => p.category === f).length;
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={(e) => choose(f, e.currentTarget)}
                  className={cn(
                    "relative min-h-11 shrink-0 px-5 text-[0.75rem] font-semibold tracking-[0.2em] whitespace-nowrap uppercase transition-colors duration-300",
                    active ? "bg-espresso text-ivory" : "text-espresso hover:text-cognac"
                  )}
                >
                  <span className="relative">
                    {f} <span className={active ? "opacity-70" : "text-muted"}>({count})</span>
                  </span>
                </button>
              );
            })}
          </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {list.length} {list.length === 1 ? "product" : "products"}
        {filter === "All" ? "" : ` in ${filter}`}
      </p>

      <ul
        ref={gridRef}
        className="mt-12 grid scroll-mt-[calc(var(--header-h)+6rem)] gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8"
      >
          {list.map((p) => {
            // A single result (e.g. Custom / OEM) gets a full-row editorial spread instead of one lonely card.
            const solo = list.length === 1;
            return (
            // Cards fade in as a filter brings them in (CSS: .fade-in).
            <li
              key={p.slug}
              className={cn("fade-in", solo && "sm:col-span-2 lg:col-span-3")}
              style={{ viewTransitionName: `card-${p.slug}` }}
            >
              <article className={cn("group relative", solo && "grid items-center gap-8 lg:grid-cols-12 lg:gap-16")}>
                <div data-photo="" data-lid="" className={cn("relative aspect-[4/5] overflow-hidden bg-cream", solo && "lg:col-span-7 lg:aspect-[7/6]")}>
                  <Image
                    src={p.images[0].src}
                    alt={p.images[0].alt}
                    fill
                    sizes={solo ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"}
                    className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-luxe)] group-hover:scale-[1.025]"
                  />
                </div>
                <div className={cn(solo && "lg:col-span-5")}>
                <div className={cn("mt-5 flex items-baseline justify-between gap-4", solo && "lg:mt-0")}>
                  <h2 className={cn("transition-colors duration-500 group-hover:text-cognac", solo ? "h2" : "h3")}>
                    {/* Stretched button: the whole card is clickable, the markup stays valid */}
                    <button
                      type="button"
                      onClick={(e) => openProduct(p, e.currentTarget.closest("article")?.querySelector<HTMLElement>("[data-photo]") ?? null)}
                      aria-haspopup="dialog"
                      className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-cognac"
                    >
                      {p.name}
                    </button>
                  </h2>
                  <span className="eyebrow shrink-0 text-muted">{p.category}</span>
                </div>
                <p className={cn("mt-2 text-sm text-muted", !solo && "line-clamp-2")}>{p.description}</p>
                <p className="mt-3 text-xs text-espresso-soft">
                  Minimum order · <span className="text-muted">{p.moq}</span>
                </p>
                {/* Sits above the stretched card button, so it goes straight to the enquiry form. */}
                <Link
                  href={`/contact?product=${encodeURIComponent(p.name)}&interest=${encodeURIComponent(p.category)}`}
                  className="eyebrow link-underline relative z-10 mt-4 inline-flex min-h-11 items-center gap-3 text-espresso hover:text-cognac"
                >
                  Wholesale enquiry <ArrowRight />
                </Link>
                </div>
              </article>
            </li>
            );
          })}
      </ul>

      <ProductModal product={open} onClose={closeProduct} morph={morph} />
    </>
  );
}


"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // The header never hides: it is a fixed bar of a set height (--header-h), so sticky
  // elements below it (e.g. the product filter bar) can line up with it exactly.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const light = !scrolled && !open; // ivory text while over the dark hero

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 h-[var(--header-h)] transition-colors duration-500",
          scrolled && !open ? "border-b border-parchment bg-ivory" : "border-b border-transparent"
        )}
      >
        {/* Mobile: logo | burger. 1024px: logo | links. Wide (≥1280px): 3-column grid so the links are truly centred. */}
        <div
          className={cn(
            "container-luxe flex h-full items-center justify-between gap-6 transition-colors duration-500 xl:grid xl:grid-cols-[1fr_auto_1fr]",
            light || open ? "text-ivory" : "text-espresso"
          )}
        >
          <Link href="/" className="relative flex min-h-11 items-center justify-self-start">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-10">
              {nav.slice(1).map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "link-underline py-2 text-[0.75rem] font-semibold tracking-[0.14em] whitespace-nowrap uppercase xl:tracking-[0.2em]",
                        active && "bg-[length:100%_1px]"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="relative flex items-center gap-4 justify-self-end">
            {/* Hidden at 1024–1279px where the centred links need the room; the hero has the same CTA. */}
            <Link
              href="/contact"
              className={cn(
                "hidden md:inline-flex lg:hidden xl:inline-flex min-h-11 items-center border px-6 text-[0.75rem] font-semibold tracking-[0.2em] whitespace-nowrap uppercase transition-colors duration-500",
                light
                  ? "border-ivory/40 hover:bg-ivory hover:text-espresso"
                  : "border-espresso/30 hover:bg-espresso hover:text-ivory"
              )}
            >
              Request a Quote
            </Link>
            <button
              type="button"
              className="flex h-11 w-11 flex-col items-center justify-center gap-[7px] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span
                className={cn(
                  "block h-px w-7 bg-current transition-transform duration-500 ease-[var(--ease-luxe)]",
                  open && "translate-y-1 rotate-45"
                )}
              />
              <span
                className={cn(
                  "block h-px w-7 bg-current transition-transform duration-500 ease-[var(--ease-luxe)]",
                  open && "-translate-y-1 -rotate-45"
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Always in the DOM so it can animate both ways in CSS; inert (and invisible) while closed. */}
      <div
        id="mobile-menu"
        data-open={open || undefined}
        inert={!open}
        className="mobile-menu on-dark fixed inset-0 z-[39] flex flex-col bg-night pt-[var(--header-h)] text-ivory lg:hidden"
      >
        <nav aria-label="Mobile" className="container-luxe flex flex-1 flex-col justify-center">
          <ul className="space-y-2">
            {nav.map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <div className="mobile-menu-item" style={{ transitionDelay: open ? `${0.2 + i * 0.06}s` : "0s" }}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="flex min-h-11 items-baseline py-2 font-serif text-5xl font-light sm:text-6xl"
                  >
                    {item.label}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </nav>
        <div className="container-luxe pb-10">
          <div className="h-px bg-gold/40" />
          <Link
            href="/contact"
            className="mt-6 inline-flex min-h-12 items-center bg-ivory px-8 text-[0.75rem] font-semibold tracking-[0.2em] text-espresso uppercase"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </>
  );
}

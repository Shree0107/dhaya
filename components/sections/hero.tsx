import Image from "@/components/ui/img";
import Link from "next/link";
import { hero } from "@/content/site";
import { HeroTitle, heroDelay } from "@/components/ui/hero-title";
import { buttonVariants } from "@/components/ui/button";

/**
 * Layout rules:
 * - The section is at least one screen tall (min-h-[100svh]) but grows if its content needs more,
 *   so nothing can ever be pushed up under the fixed header.
 * - Content starts below the header (padding-top = --header-h + spacing).
 * - The photograph is still; only the title and copy animate in, in CSS (no JavaScript needed).
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night text-ivory"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          fetchPriority="high"
          quality={50}
          sizes="100vw"
          className="object-cover object-[60%_45%]"
        />
        {/* One scrim, local to the text (bottom-left), so the craft in the photo stays visible. */}
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(120%_90%_at_0%_100%,rgb(23_17_13/0.92)_0%,rgb(23_17_13/0.55)_45%,rgb(23_17_13/0.12)_100%)]" />
        {/* Keeps the transparent header legible over bright photos */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-night/70 to-transparent" />
      </div>

      <div className="container-luxe flex flex-1 flex-col justify-end pt-[calc(var(--header-h)+3rem)] pb-14 md:pb-20">
        <div className="max-w-4xl">
          <HeroTitle
            id="hero-title"
            lines={hero.lines}
            italicLine={hero.italicLine}
            className="display"
            lineClassName="[&.italic]:text-tan"
          />

          <p className="hero-fade lead mt-6 max-w-xl text-ivory/85 md:mt-8" style={heroDelay(1)}>
            {hero.intro}
          </p>

          <div className="hero-fade mt-8 flex flex-wrap items-center gap-4 md:mt-10" style={heroDelay(2)}>
            <Link href={hero.primaryCta.href} className={buttonVariants({ variant: "light", size: "lg" })}>
              {hero.primaryCta.label}
            </Link>
            <Link href={hero.secondaryCta.href} className={buttonVariants({ variant: "outline-light", size: "lg" })}>
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

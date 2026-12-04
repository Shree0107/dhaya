import { Hero } from "@/components/sections/hero";
import { StoryTeaser } from "@/components/sections/story-teaser";
import { Stats } from "@/components/sections/stats";
import { Collections } from "@/components/sections/collections";
import { Process } from "@/components/sections/process";
import { ClientsSection } from "@/components/sections/clients";
import { WorldMap } from "@/components/sections/world-map";
import { CTA } from "@/components/sections/cta";
import { PlaceholderNote } from "@/components/ui/misc";
import { Reveal, RevealLines } from "@/components/ui/reveal";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StoryTeaser />
      <Stats />
      <Collections />
      <Process />
      <ClientsSection />

      <section aria-labelledby="presence-title" className="section-y bg-cream">
        <div className="container-luxe">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <RevealLines
                id="presence-title"
                as="h2"
                lines={["Made in India.", "Carried worldwide."]}
                italicLine={1}
                className="h1"
                lineClassName="[&.italic]:text-cognac"
              />
            </div>
            <Reveal className="md:col-span-5">
              <p className="text-muted">
                Our goods travel from our workshop to brands and retailers across Europe, the Americas, the Middle East and Asia
                Pacific. Each point marks a market we ship to.
              </p>
              <Link href="/clients" className="eyebrow link-underline mt-6 inline-flex min-h-11 items-center gap-3 py-3 text-espresso">
                All countries <ArrowRight />
              </Link>
            </Reveal>
          </div>
          <Reveal className="mt-16 md:mt-20">
            <WorldMap />
          </Reveal>
          <PlaceholderNote className="text-muted">Sample export markets: replace the country list in content/site.ts.</PlaceholderNote>
        </div>
      </section>

      <CTA />
    </>
  );
}

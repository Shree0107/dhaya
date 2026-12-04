import type { Metadata } from "next";
import Image from "@/components/ui/img";
import { clients, clientsPage, countries } from "@/content/site";
import { PageHero } from "@/components/sections/page-hero";
import { ClientLogo } from "@/components/sections/clients";
import { WorldMap } from "@/components/sections/world-map";
import { CTA } from "@/components/sections/cta";
import { PlaceholderNote } from "@/components/ui/misc";
import { Reveal, RevealLines, Stagger, StaggerItem } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Clients & Countries",
  description:
    "The brands and markets Sai Chithra Impex India manufactures for — client highlights and our export footprint.",
  alternates: { canonical: "/clients" },
};

export default function ClientsPage() {
  return (
    <>
      <PageHero {...clientsPage.hero} />

      {/* Logo wall */}
      <section className="section-y" aria-labelledby="logos-title">
        <div className="container-luxe">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <RevealLines
                id="logos-title"
                as="h2"
                lines={["Partners who", "return each season."]}
                italicLine={1}
                className="h1"
                lineClassName="[&.italic]:text-cognac"
              />
            </div>
          </div>
          <Stagger as="ul" className="mt-16 grid grid-cols-2 border-t border-l border-parchment md:mt-20">
            {clients.map((c, i) => (
              <StaggerItem as="li" key={i} className="flex items-center justify-center border-r border-b border-parchment">
                <div className="[&>div]:w-full [&>div]:border-r-0">
                  <ClientLogo {...c} />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Case highlights */}
      <section className="section-y border-t border-parchment bg-cream" aria-labelledby="cases-title">
        <div className="container-luxe">
          <RevealLines
            id="cases-title"
            as="h2"
            lines={["Work we are", "proud of."]}
            italicLine={1}
            className="h1"
            lineClassName="[&.italic]:text-cognac"
          />
          <div className="mt-20 space-y-24 md:space-y-32">
            {clientsPage.cases.map((c, i) => (
              <article key={i} className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
                <Reveal className={`relative aspect-[4/3] overflow-hidden md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                  <Image src={c.image} alt={c.alt} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
                </Reveal>
                <Reveal delay={0.15} className="md:col-span-5">
                  <h3 className="h2">{c.title}</h3>
                  <p className="eyebrow mt-5 text-cognac">
                    {c.client} · {c.country}
                  </p>
                  <div className="mt-6 h-px w-16 bg-gold" />
                  <p className="mt-6 text-muted">{c.text}</p>
                </Reveal>
              </article>
            ))}
          </div>
          <PlaceholderNote className="text-muted">Sample case studies: replace them in content/site.ts.</PlaceholderNote>
        </div>
      </section>

      {/* Map + country list */}
      <section className="section-y" aria-labelledby="countries-title">
        <div className="container-luxe">
          <div className="mb-16 grid gap-10 md:mb-20 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <RevealLines
                id="countries-title"
                as="h2"
                lines={["From India", "to the world."]}
                italicLine={1}
                className="h1"
                lineClassName="[&.italic]:text-cognac"
              />
            </div>
            <Reveal className="md:col-span-5 md:text-right">
              <p className="font-serif text-7xl font-light text-cognac">
                {countries.length}
              </p>
              <p className="eyebrow mt-3 text-muted">Markets shown</p>
            </Reveal>
          </div>
          <Reveal>
            <WorldMap showList />
          </Reveal>
          <PlaceholderNote className="text-muted">Sample export markets: replace the country list in content/site.ts.</PlaceholderNote>
        </div>
      </section>

      <CTA />
    </>
  );
}

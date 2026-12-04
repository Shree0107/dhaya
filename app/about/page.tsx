import type { Metadata } from "next";
import { about } from "@/content/site";
import { PageHero } from "@/components/sections/page-hero";
import { Timeline } from "@/components/sections/timeline";
import { Gallery } from "@/components/sections/gallery";
import { CTA } from "@/components/sections/cta";
import { Reveal, RevealLines, Stagger, StaggerItem } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The heritage, people and standards behind Sai Chithra Impex India — leather goods manufacturer and exporter.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero {...about.hero} />

      <section className="section-y" aria-labelledby="intro-title">
        <div className="container-luxe grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <h2 id="intro-title" className="h2">
                {about.intro.title}
              </h2>
            </Reveal>
          </div>
          <div className="max-w-[65ch] space-y-6 text-muted lg:col-span-6 lg:col-start-7">
            {about.intro.body.map((p, i) => (
              <Reveal key={i} delay={0.1 * i}>
                <p className={i === 0 ? "lead text-espresso-soft" : ""}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y border-t border-parchment" aria-labelledby="purpose-title">
        <div className="container-luxe">
          <RevealLines
            id="purpose-title"
            as="h2"
            lines={["What we", "stand for."]}
            italicLine={1}
            className="h1"
            lineClassName="[&.italic]:text-cognac"
          />
          <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-16">
            {[
              { label: "Our vision", text: about.vision },
              { label: "Our mission", text: about.mission },
            ].map((b, i) => (
              <Reveal key={b.label} delay={0.1 * i} className="border-t border-gold/40 pt-8">
                <h3 className="eyebrow text-cognac">{b.label}</h3>
                <p className="mt-5 max-w-[40ch] font-serif text-2xl leading-snug font-light text-espresso md:text-3xl">
                  {b.text}
                </p>
              </Reveal>
            ))}
          </div>
          <h3 className="eyebrow mt-20 text-espresso-soft md:mt-24">Our values</h3>
          <Stagger as="ul" className="mt-6 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v) => (
              <StaggerItem as="li" key={v.title} className="border-t border-parchment pt-6">
                <h4 className="h3">{v.title}</h4>
                <p className="mt-3 text-sm text-muted">{v.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-y border-t border-parchment bg-cream" aria-labelledby="timeline-title">
        <div className="container-luxe">
          <div className="mb-16 text-center md:mb-20">
            <RevealLines
              id="timeline-title"
              as="h2"
              lines={["A history", "written in leather."]}
              italicLine={1}
              className="h1"
              lineClassName="[&.italic]:text-cognac"
            />
          </div>
          <Timeline />
        </div>
      </section>

      <section className="section-y" aria-labelledby="gallery-title">
        <div className="container-luxe">
          <div className="mb-16 grid gap-10 md:mb-20 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <RevealLines
                id="gallery-title"
                as="h2"
                lines={["Our floor,", "our people."]}
                italicLine={1}
                className="h1"
                lineClassName="[&.italic]:text-cognac"
              />
            </div>
            <Reveal className="md:col-span-5">
              <p className="text-muted">
                Hide selection, cutting, stitching and finishing all happen under one roof in [CITY], so every stage is
                supervised by people who have done it for years.
              </p>
            </Reveal>
          </div>
          <Gallery />
        </div>
      </section>

      <section className="on-dark section-y bg-night text-ivory" aria-labelledby="cert-title">
        <div className="container-luxe">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <RevealLines
                id="cert-title"
                as="h2"
                lines={["Standards you", "can audit."]}
                italicLine={1}
                className="h1"
                lineClassName="[&.italic]:text-tan"
              />
            </div>
            <Reveal className="md:col-span-5">
              <p className="text-ivory-dim">
                Our processes are documented, audited and open to our partners. Certificates are available on request.
              </p>
            </Reveal>
          </div>
          {/* A ruled register rather than a grid of equal cards: name, then what it covers. */}
          <Stagger as="ul" className="mt-16 border-b border-gold/25 md:mt-20">
            {about.certifications.map((c, i) => (
              <StaggerItem as="li" key={i} className="grid gap-2 border-t border-gold/25 py-8 md:grid-cols-12 md:gap-10">
                <h3 className="h3 md:col-span-5 [overflow-wrap:anywhere]">{c.name}</h3>
                <p className="max-w-[60ch] text-ivory-dim md:col-span-7 md:pt-1.5">{c.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTA />
    </>
  );
}

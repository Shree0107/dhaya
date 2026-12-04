import type { Metadata } from "next";
import Image from "@/components/ui/img";
import { craftProcess, processPage } from "@/content/site";
import { PageHero } from "@/components/sections/page-hero";
import { CTA } from "@/components/sections/cta";
import { Reveal, RevealLines } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Manufacturing Process",
  description:
    "How Sai Chithra Impex India makes leather handbags: material selection, designing, cutting, stitching, quality checking and packaging.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <>
      <PageHero {...processPage.hero} />

      <section className="section-y" aria-labelledby="stages-title">
        <div className="container-luxe">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <RevealLines
                id="stages-title"
                as="h2"
                lines={["Six steps.", "No shortcuts."]}
                italicLine={1}
                className="h1"
                lineClassName="[&.italic]:text-cognac"
              />
            </div>
            <Reveal className="md:col-span-5">
              <p className="text-muted">
                Every bag that leaves our floor follows the same path, from raw hide to export carton. Nothing is
                outsourced, so every stage is supervised by our own team.
              </p>
            </Reveal>
          </div>

          {/* Same alternating image/text rhythm as the case studies on the Clients page. */}
          <ol className="mt-20 space-y-24 md:space-y-32">
            {craftProcess.map((s, i) => (
              <li key={s.step} className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
                <Reveal className={`relative aspect-[4/3] overflow-hidden bg-cream md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
                </Reveal>
                <Reveal delay={0.15} className="md:col-span-5">
                  <p className="eyebrow text-cognac">Step {s.step}</p>
                  <h3 className="h2 mt-4">{s.title}</h3>
                  <div className="mt-6 h-px w-16 bg-gold" />
                  <p className="mt-6 text-muted">{s.detail}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTA />
    </>
  );
}

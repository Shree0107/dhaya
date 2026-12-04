import Link from "next/link";
import { story } from "@/content/site";
import { Reveal, RevealLines, Stagger, StaggerItem } from "@/components/ui/reveal";
import { FramedImage } from "@/components/ui/framed-image";
import { ArrowRight } from "@/components/ui/icons";

export function StoryTeaser() {
  return (
    <section className="section-y" aria-labelledby="story-title">
      <div className="container-luxe grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6 lg:pr-10">
          <RevealLines id="story-title" as="h2" lines={story.title} italicLine={1} className="h1" lineClassName="[&.italic]:text-cognac" />
          <div className="mt-10 max-w-xl space-y-6 text-muted">
            {story.body.map((p, i) => (
              <Reveal key={i} delay={0.1 * i}>
                <p className={i === 0 ? "lead text-espresso-soft" : ""}>{p}</p>
              </Reveal>
            ))}
          </div>

          <Stagger as="dl" className="mt-14 grid gap-8 border-t border-parchment pt-10 sm:grid-cols-3">
            {story.values.map((v) => (
              <StaggerItem key={v.title}>
                <dt className="font-serif text-2xl">{v.title}</dt>
                <dd className="mt-2 text-sm text-muted">{v.text}</dd>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-12">
            <Link href={story.link.href} className="eyebrow link-underline inline-flex min-h-11 items-center gap-3 py-3 text-espresso">
              {story.link.label} <ArrowRight />
            </Link>
          </Reveal>
        </div>

        {/* Images column: a plain grid. Two still images, offset. */}
        <div className="lg:col-span-6">
          <div className="grid grid-cols-5 gap-4 md:gap-6">
            <Reveal className="col-span-3">
              <FramedImage
                src={story.images[0].src}
                alt={story.images[0].alt}
                className="aspect-[3/4] w-full"
                sizes="(min-width: 1024px) 26vw, 60vw"
              />
            </Reveal>
            <Reveal delay={0.15} className="col-span-2 self-end">
              <FramedImage
                src={story.images[1].src}
                alt={story.images[1].alt}
                className="aspect-[3/4] w-full"
                sizes="(min-width: 1024px) 17vw, 40vw"
              />
            </Reveal>
          </div>
          <Reveal delay={0.2} className="mt-10 border-t border-parchment pt-8 md:mt-12">
            <blockquote className="max-w-md font-serif text-2xl leading-snug italic text-espresso-soft">
              {story.founderQuote}
            </blockquote>
            <p className="eyebrow mt-5 text-cognac">
              {story.founderName} · {story.founderRole}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

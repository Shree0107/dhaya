import Link from "next/link";
import { cta } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { FramedImage } from "@/components/ui/framed-image";
import { Reveal, RevealLines } from "@/components/ui/reveal";

export function CTA() {
  return (
    <section aria-labelledby="cta-title" className="on-dark relative overflow-hidden bg-night text-ivory">
      <FramedImage src={cta.image} alt="" className="absolute inset-0 bg-night" imgClassName="opacity-35" sizes="100vw" />
      <div className="container-luxe relative section-y text-center">
        <RevealLines
          id="cta-title"
          as="h2"
          lines={cta.title}
          italicLine={1}
          className="display mx-auto max-w-[16ch]"
          lineClassName="[&.italic]:text-tan"
        />
        <Reveal delay={0.2}>
          <p className="lead mx-auto mt-10 max-w-xl text-ivory/80">{cta.text}</p>
        </Reveal>
        <Reveal delay={0.3} className="mt-12 flex flex-wrap justify-center gap-4">
            <Link href={cta.primary.href} className={buttonVariants({ variant: "light", size: "lg" })}>
              {cta.primary.label}
            </Link>
            <Link href={cta.secondary.href} className={buttonVariants({ variant: "outline-light", size: "lg" })}>
              {cta.secondary.label}
            </Link>
        </Reveal>
      </div>
    </section>
  );
}

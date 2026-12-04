import Image from "@/components/ui/img";
import { clients } from "@/content/site";
import { Marquee } from "@/components/ui/marquee";
import { Reveal, RevealLines } from "@/components/ui/reveal";

export function ClientLogo({ name, logo, repeat }: { name: string; logo?: string; repeat?: boolean }) {
  return (
    <div aria-hidden={repeat || undefined} className="flex h-24 w-56 shrink-0 items-center justify-center border-r border-parchment px-8 md:w-72">
      {logo ? (
        <Image src={logo} alt={name} width={160} height={60} className="max-h-12 w-auto object-contain opacity-70 grayscale" />
      ) : (
        <span className="font-serif text-base whitespace-nowrap tracking-[0.14em] text-muted uppercase md:text-lg md:tracking-[0.18em]">{name}</span>
      )}
    </div>
  );
}

export function LogoMarquee() {
  // Repeat short lists so one copy of the track is always wider than the screen.
  const reps = Math.max(1, Math.ceil(8 / clients.length));
  const items = Array.from({ length: reps }, () => clients).flat();
  return (
    <div className="border-y border-parchment">
      <h3 className="sr-only">Our clients</h3>
      <Marquee duration={50} label="client names">
        {items.map((c, i) => (
          <ClientLogo key={i} {...c} repeat={i >= clients.length} />
        ))}
      </Marquee>
    </div>
  );
}

export function ClientsSection() {
  return (
    <section className="section-y" aria-labelledby="clients-title">
      <div className="container-luxe">
        {/* Centred, stacked intro: varies the rhythm from the split intros around it. */}
        <div className="mx-auto max-w-3xl text-center">
          <RevealLines
            id="clients-title"
            as="h2"
            lines={["In the company", "of good brands."]}
            italicLine={1}
            className="h1"
            lineClassName="[&.italic]:text-cognac"
          />
          <Reveal>
            <p className="mx-auto mt-8 max-w-xl text-muted">
              We manufacture quietly for fashion houses, retailers and private labels — partners who return season after
              season.
            </p>
          </Reveal>
        </div>
      </div>
      <div className="mt-16 md:mt-20">
        <LogoMarquee />
      </div>
    </section>
  );
}

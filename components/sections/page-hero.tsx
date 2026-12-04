import Image from "@/components/ui/img";
import { HeroTitle, heroDelay } from "@/components/ui/hero-title";
import { cn } from "@/lib/utils";

/** Dark editorial hero used by the inner pages. Still photograph; title and copy animate in CSS. */
export function PageHero({
  title,
  text,
  image,
  alt,
  compact = false,
}: {
  title: string[];
  text: string;
  image: string;
  alt: string;
  /** Shorter hero for task pages (Contact), so the form starts within the first screen. */
  compact?: boolean;
}) {
  return (
    <section
      className={cn(
        "on-dark relative isolate flex flex-col overflow-hidden bg-night text-ivory",
        compact ? "min-h-[52svh]" : "min-h-[78svh]"
      )}
    >
      <div className="absolute inset-0 -z-10">
        <Image src={image} alt={alt} fill priority fetchPriority="high" quality={50} sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/45 to-night/20" />
        {/* Keeps the transparent header legible over bright photos */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-night/70 to-transparent" />
      </div>
      <div className="container-luxe flex flex-1 flex-col justify-end pt-[calc(var(--header-h)+4rem)] pb-16 md:pb-24">
        <HeroTitle lines={title} italicLine={title.length - 1} className="display max-w-4xl" lineClassName="[&.italic]:text-tan" />
        <p className="hero-fade lead mt-6 max-w-xl text-ivory/85 md:mt-8" style={heroDelay(1)}>
          {text}
        </p>
      </div>
    </section>
  );
}

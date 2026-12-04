import { stats } from "@/content/site";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { PlaceholderNote } from "@/components/ui/misc";

const fmt = new Intl.NumberFormat("en-IN");

export function Stats() {
  return (
    <section aria-label="Company in numbers" className="on-dark bg-night text-ivory">
      <div className="container-luxe py-24 md:py-32">
        <Stagger as="dl" className="grid grid-cols-2 gap-y-16 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StaggerItem
              key={s.label}
              className={`flex flex-col px-4 md:px-8 ${i % 2 === 1 ? "border-l border-gold/30" : ""} ${i > 0 ? "lg:border-l lg:border-gold/30" : ""}`}
            >
              <dt className="eyebrow order-2 mt-5 text-ivory-dim">{s.label}</dt>
              <dd className="order-1 font-serif text-[clamp(2.75rem,4.6vw,4.25rem)] leading-none font-light text-ivory">
                {fmt.format(s.value) + s.suffix}
              </dd>
            </StaggerItem>
          ))}
        </Stagger>
        <PlaceholderNote className="px-4 text-ivory-dim md:px-8">
          Figures shown are placeholders: replace them in content/site.ts.
        </PlaceholderNote>
      </div>
    </section>
  );
}

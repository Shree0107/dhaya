import Link from "next/link";
import { categories, company, nav } from "@/content/site";
import { Logo } from "@/components/ui/logo";
import { whatsappHref } from "./whatsapp-button";

export function Footer() {
  const a = company.address;
  return (
    <footer className="on-dark relative bg-night text-ivory">
      <div className="container-luxe pt-24 pb-28 md:pt-32">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-serif text-4xl leading-tight font-light md:text-5xl">
              Made by hand.
              <br />
              <span className="text-tan italic">Made to last.</span>
            </p>
            <p className="mt-6 max-w-sm text-ivory-dim">{company.description}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="eyebrow text-tan">Explore</h2>
              <ul className="mt-4 text-sm text-ivory-dim">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="link-underline inline-flex min-h-11 min-w-11 items-center hover:text-ivory lg:min-h-9 lg:min-w-0">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow text-tan">Products</h2>
              <ul className="mt-4 text-sm text-ivory-dim">
                {categories.map((c) => (
                  <li key={c}>
                    <Link href={`/products?category=${encodeURIComponent(c)}`} className="link-underline inline-flex min-h-11 min-w-11 items-center hover:text-ivory lg:min-h-9 lg:min-w-0">
                      {c}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow text-tan">Visit</h2>
              <address className="mt-6 text-sm leading-relaxed text-ivory-dim not-italic">
                <p>{a.line1}</p>
                <p>{a.line2}</p>
                <p>
                  {a.city}, {a.state} {a.postcode}
                </p>
                <p>{a.country}</p>
                <p className="pt-3">
                  <a href={`tel:${company.phoneHref}`} className="link-underline inline-flex min-h-11 min-w-11 items-center hover:text-ivory lg:min-h-9 lg:min-w-0">
                    {company.phone}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${company.email.replace(/[[\]]/g, "")}`} className="link-underline inline-flex min-h-11 min-w-11 items-center hover:text-ivory lg:min-h-9 lg:min-w-0">
                    {company.email}
                  </a>
                </p>
                <p>
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex min-h-11 min-w-11 items-center hover:text-ivory lg:min-h-9 lg:min-w-0">
                    WhatsApp
                  </a>
                </p>
              </address>
            </div>
          </nav>
        </div>

        <div className="mt-24 h-px bg-gold/40" />
        <div className="mt-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <Logo className="text-ivory" />
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 pr-16 text-xs tracking-wide text-ivory-dim md:pr-20">
            {/* A profile without a real URL yet ("#") is shown as plain text, never as a dead link. */}
            {company.social.map((s) =>
              s.href && s.href !== "#" ? (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex min-h-11 items-center hover:text-ivory">
                  {s.label}
                </a>
              ) : (
                <span key={s.label} className="inline-flex min-h-11 items-center">
                  {s.label}
                </span>
              )
            )}
            <p>
              © {new Date().getFullYear()} {company.legalName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { company, contactPage } from "@/content/site";
import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/sections/contact-form";
import { WhatsAppIcon, whatsappHref } from "@/components/layout/whatsapp-button";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a quote or start a private-label project with Sai Chithra Impex India.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const a = company.address;
  return (
    <>
      {/* This page has its own WhatsApp button, so the floating one is hidden here (see globals.css). */}
      <span data-hide-floating hidden />
      <PageHero {...contactPage.hero} compact />

      <section className="section-y" aria-labelledby="enquiry-title">
        <div className="container-luxe grid gap-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 id="enquiry-title" className="h2 mb-14">
                Request a quote
              </h2>
            </Reveal>
            <Suspense fallback={<div className="min-h-[560px]" />}>
              <ContactForm />
            </Suspense>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9" aria-label="Contact details">
            <Reveal className="border-t border-gold/60 pt-10">
              <h2 className="eyebrow text-cognac">Visit</h2>
              <address className="mt-5 font-serif text-2xl leading-snug not-italic">
                {company.legalName}
                <br />
                {a.line1}
                <br />
                {a.line2}
                <br />
                {a.city}, {a.state} {a.postcode}
                <br />
                {a.country}
              </address>
            </Reveal>
            <Reveal delay={0.1} className="mt-12 border-t border-parchment pt-10">
              <h2 className="eyebrow text-cognac">Speak with us</h2>
              <ul className="mt-4 text-lg">
                <li>
                  <a href={`tel:${company.phoneHref}`} className="link-underline inline-flex min-h-11 items-center">
                    {company.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${company.email.replace(/[[\]]/g, "")}`} className="link-underline inline-flex min-h-11 items-center">
                    {company.email}
                  </a>
                </li>
                <li className="mt-2 text-sm text-muted">{company.hours}</li>
              </ul>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-12 items-center gap-3 border border-espresso/30 px-6 text-[0.75rem] font-semibold tracking-[0.2em] uppercase transition-colors duration-500 hover:bg-espresso hover:text-ivory"
              >
                <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
              </a>
            </Reveal>
          </aside>
        </div>
      </section>

      <section aria-label="Map" className="border-t border-parchment">
        {/* Focus moves inside the cross-origin frame, so the visible ring is drawn on this wrapper.
            The frame opens upward on reveal (data-lid). */}
        <div data-lid="" className="relative focus-within:outline-2 focus-within:-outline-offset-4 focus-within:outline-cognac focus-within:outline-solid">
          <iframe
            title={`Map showing the location of ${company.name}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`}
            className="block h-[460px] w-full border-0 grayscale-[0.6] sepia-[0.25]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}

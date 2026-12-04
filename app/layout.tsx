import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { company, seo } from "@/content/site";
import { AppProviders } from "@/components/providers/app-providers";
import { Preloader, introScript } from "@/components/layout/preloader";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";

// Fonts are self-hosted from app/fonts (Cormorant Garamond and Manrope, both SIL Open Font Licence), so the build
// never depends on reaching Google Fonts.
// Only the upright display face is preloaded: it sets the first screen (logo, page title).
// The italic face and the body sans load right after, with metric-matched fallbacks (display: swap).
const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/cormorant-400.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-cormorant",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const cormorantItalic = localFont({
  src: [
    { path: "./fonts/cormorant-300-italic.woff2", weight: "300", style: "italic" },
    { path: "./fonts/cormorant-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-cormorant-italic",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

const manrope = localFont({
  src: "./fonts/manrope-variable.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
  preload: false,
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(seo.siteUrl),
  title: { default: seo.title, template: `%s — ${company.name}` },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: company.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: company.name,
    title: seo.title,
    description: seo.description,
    url: "/",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#17110D",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.legalName,
  url: seo.siteUrl,
  description: company.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.line1,
    addressLocality: company.address.city,
    addressRegion: company.address.state,
    postalCode: company.address.postcode,
    addressCountry: "IN",
  },
  telephone: company.phone,
  email: company.email,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${cormorantItalic.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[200] bg-espresso px-5 py-3 text-ivory focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <AppProviders>
          <Preloader />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton />
        </AppProviders>
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}

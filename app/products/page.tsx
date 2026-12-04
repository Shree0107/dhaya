import type { Metadata } from "next";
import { Suspense } from "react";
import { img } from "@/content/site";
import { PageHero } from "@/components/sections/page-hero";
import { ProductCatalog } from "@/components/sections/product-catalog";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Leather bags, wallets, belts, jackets, footwear, accessories and private-label OEM production by Sai Chithra Impex India.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title={["The", "collections."]}
        text="Six collections and a private-label programme, one standard of make. Every piece can be produced under your label, in your colours and to your specification."
        image={img("1664286074176-5206ee5dc878")}
        alt="A hand-finished leather belt on a dark wooden surface"
      />
      <section className="pb-24 md:pb-32" aria-label="Product catalogue">
        <div className="container-luxe">
          <Suspense fallback={<div className="h-96" />}>
            <ProductCatalog />
          </Suspense>
        </div>
      </section>
      <CTA />
    </>
  );
}

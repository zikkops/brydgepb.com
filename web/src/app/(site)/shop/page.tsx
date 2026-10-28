import type { Metadata } from "next";
import { BoxDiscounts } from "@/components/BoxDiscounts";
import { PageIntro } from "@/components/PageIntro";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { getProducts, getSettings, toSummary } from "@/lib/data";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop Brydge protein bars: Crispy Almond, Crispy Strawberry, Crispy Dark Chocolate and Matcha Coconut. Boxes of 12, order on WhatsApp, cash on delivery.",
};

export default async function ShopPage() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  return (
    <>
      <PageIntro eyebrow="Shop" title="Find your flavour." lead="Four flavours, twelve bars per box. Choose your favourites, order on WhatsApp and pay cash on delivery." />
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <BoxDiscounts price={Math.min(...products.map((p) => p.price))} currency={settings.currency} className="mb-10" />
        <Reveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={toSummary(p)} protein={p.nutrition.protein} currency={settings.currency} />
          ))}
        </Reveal>
        <ul className="mt-16 grid gap-4 border-t border-line pt-10 text-sm sm:grid-cols-2">
          <li><strong className="font-display uppercase tracking-widest">Payment.</strong> Cash when your order arrives. You order through WhatsApp at checkout.</li>
          <li>
            <strong className="font-display uppercase tracking-widest">Delivery.</strong> Delivery fees are paid separately to the courier upon delivery.
          </li>
        </ul>
      </section>
    </>
  );
}

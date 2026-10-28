import Link from "next/link";
import { BoxDiscounts } from "@/components/BoxDiscounts";
import { FlavourSwitcher } from "@/components/home/FlavourSwitcher";
import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { Marquee } from "@/components/Marquee";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { getProducts, getSettings, toSummary } from "@/lib/data";

const STEPS = [
  { n: "01", title: "Pick your boxes", text: "Choose your favourite flavours. Each box contains 12 bars." },
  { n: "02", title: "Send it on WhatsApp", text: "Checkout writes your order into a WhatsApp message. Press send and we confirm." },
  { n: "03", title: "We deliver", text: "Your BRYDGE boxes, delivered to your door. Pay cash when they arrive." },
];

export default async function HomePage() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  const withNutrition = products.map((p) => ({ ...toSummary(p), protein: p.nutrition.protein, description: p.description, nutrition: p.nutrition }));

  return (
    <>
      <Hero products={withNutrition} />

      <Marquee words={["Simplicity", "Balance", "Satisfaction", "Built for you"]} className="bg-espresso py-6 text-cream" />

      <FlavourSwitcher products={withNutrition} currency={settings.currency} />

      <Stats />

      <section aria-labelledby="lineup-title" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-espresso-soft">The lineup</p>
            <h2 id="lineup-title" className="display mt-4 text-5xl sm:text-7xl">Four flavours.<br />Find your favourite.</h2>
          </div>
          <Link href="/shop" className="btn btn-outline">See the shop</Link>
        </div>
        <Reveal className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {withNutrition.map((p) => (
            <ProductCard key={p.slug} product={p} protein={p.protein} currency={settings.currency} />
          ))}
        </Reveal>
      </section>

      <section aria-labelledby="cod-title" className="grain bg-almond">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <p className="eyebrow text-espresso/70">How it works</p>
          <h2 id="cod-title" className="display mt-4 max-w-3xl text-5xl sm:text-7xl">Order your way.</h2>
          <Reveal as="ol" className="mt-14 grid gap-6 md:grid-cols-3" stagger={0.15}>
            {STEPS.map((s) => (
              <li key={s.n} className="rounded-[2rem] bg-cream-soft p-8">
                <span className="display text-6xl text-almond">{s.n}</span>
                <h3 className="display mt-6 text-2xl">{s.title}</h3>
                <p className="mt-2 text-espresso-soft">{s.text}</p>
              </li>
            ))}
          </Reveal>
          <p className="mt-10 max-w-2xl text-sm font-semibold">
            Delivery fees are paid separately to the courier upon delivery.
          </p>
          <BoxDiscounts price={Math.min(...products.map((p) => p.price))} currency={settings.currency} className="mt-14" />
        </div>
      </section>

      <Marquee words={products.map((p) => p.name)} className="bg-cream py-8 text-espresso/15" />
    </>
  );
}

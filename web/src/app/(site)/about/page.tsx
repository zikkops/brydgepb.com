import type { Metadata } from "next";
import Link from "next/link";
import { ProductPhoto } from "@/components/ProductPhoto";
import { MadeSteps } from "@/components/MadeSteps";
import { Marquee } from "@/components/Marquee";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "About us",
  description: "Brydge makes protein bars that get both taste and nutrition right: simplicity, balance and satisfaction.",
};

// Copy from the owner's agreed About Us change list (14 Oct 2026).

const VALUES = [
  { title: "Simplicity", text: "Simply making a better choice while getting the protein you need.", bg: "bg-almond", fg: "text-espresso" },
  { title: "Balance", text: "Balanced between good nutrition and what you enjoy eating.", bg: "bg-matcha", fg: "text-espresso" },
  { title: "Satisfaction", text: "Satisfied with great taste, the right texture, and a bar you crave.", bg: "bg-chocolate", fg: "text-paper" },
];

const STEPS = [
  { title: "Start with real food", text: "We start with ingredients like nuts, cocoa and matcha, carefully chosen for their flavour.", color: "#CEA67D" },
  { title: "Build the protein", text: "We use milk protein concentrate and whey protein for a soft, chewy bar with 15–20g of protein.", color: "#A04150" },
  // To check before publishing: "fibre" and "energy lasts past lunchtime" against the final product information.
  { title: "Keep it balanced", text: "Sweetened lightly and packed with fibre, so the energy lasts past lunchtime.", color: "#556A78" },
  { title: "Wrap it for your day", text: "Individually wrapped and packed in boxes of twelve, ready whenever you need a snack.", color: "#9EA488" },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About us" title="The bar we wished existed." lead="We couldn't find a protein bar that got both taste and nutrition right. So we made our own." />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-24 sm:px-6 md:grid-cols-2">
        <Reveal className="grid grid-cols-2 gap-4" stagger={0.12}>
          {PRODUCTS.map((p, i) => (
            <div key={p.slug} className={`grain flex aspect-square items-center rounded-[2rem] p-4 ${i % 2 ? "translate-y-8" : ""}`} style={{ background: p.color }}>
              <ProductPhoto slug={p.slug} name={p.name} color={p.color} ink={p.ink} protein={p.nutrition.protein} sizes="(min-width: 768px) 22vw, 45vw" className={i % 2 ? "rotate-6" : "-rotate-6"} />
            </div>
          ))}
        </Reveal>
        <Reveal className="space-y-6 text-lg text-espresso-soft">
          <h2 className="display text-4xl text-espresso sm:text-5xl">It started with two brothers.</h2>
          <p>Brothers by bond, we trained together and shared the same frustration: finding a bar that got both taste and nutrition right.</p>
          <p>So we made a bar we would actually look forward to eating. Great taste, balanced nutrition, and a place in our everyday routine.</p>
          <p className="font-semibold text-espresso">That&apos;s how BRYDGE was born.</p>
          <p>To us, BRYDGE is more than a name. It&apos;s a bridge between You and Future You, built on small, everyday choices.</p>
          <p>Whether you train regularly or simply want a delicious snack during your day, BRYDGE is built for you.</p>
          <p>We keep the lineup small on purpose. Four flavours, each carefully refined and wrapped in its own colour, so you can spot your favourite at a glance.</p>
        </Reveal>
      </section>

      <Marquee words={["Simplicity", "Balance", "Satisfaction"]} className="bg-espresso py-6 text-cream" />

      <section aria-labelledby="values-title" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <p className="eyebrow text-espresso-soft">What we stand for</p>
        <h2 id="values-title" className="display mt-4 text-5xl sm:text-7xl">Three promises.</h2>
        <Reveal className="mt-14 grid gap-6 md:grid-cols-3" stagger={0.15}>
          {VALUES.map((v, i) => (
            <article key={v.title} className={`grain rounded-[2rem] p-8 ${v.bg} ${v.fg}`}>
              <span className="display text-7xl opacity-40">0{i + 1}</span>
              <h3 className="display mt-10 text-4xl">{v.title}</h3>
              <p className="mt-4 opacity-90">{v.text}</p>
            </article>
          ))}
        </Reveal>
      </section>

      <section aria-labelledby="made-title" className="bg-cream-soft">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow text-espresso-soft">From our kitchen to your next bite</p>
            <h2 id="made-title" className="display mt-4 text-5xl sm:text-6xl">How a Brydge bar is made</h2>
          </div>
          <MadeSteps steps={STEPS} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6">
        <h2 className="display mx-auto max-w-3xl text-5xl sm:text-7xl">Find your flavour.</h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-dark">Shop the bars</Link>
          <Link href="/contact" className="btn btn-outline">Say hello</Link>
        </div>
      </section>
    </>
  );
}

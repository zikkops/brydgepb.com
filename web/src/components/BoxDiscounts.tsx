import { BOX_DISCOUNTS, boxPrice, formatMoney } from "@/lib/pricing";

// The box-discount tiers, worked out from pricing.ts so the table can never
// disagree with what checkout charges. `price` is the list price of one box.
const tiers = (price: number) =>
  [1, ...BOX_DISCOUNTS.map((t) => t.minBoxes).sort((a, b) => a - b)].map((boxes, i, all) => ({
    label: i === all.length - 1 ? `${boxes}+` : `${boxes}`,
    price: boxPrice(price, boxes),
  }));

// Full block for Home and Shop: heading, explanation and the tier table.
export function BoxDiscounts({ price, currency, className = "" }: { price: number; currency: string; className?: string }) {
  return (
    <div className={`grid items-center gap-8 rounded-[2rem] bg-paper p-6 text-espresso sm:p-10 md:grid-cols-[1.2fr_1fr] ${className}`}>
      <div>
        <h2 className="display text-4xl sm:text-5xl">Save more with every additional box.</h2>
        <p className="mt-4 max-w-md text-espresso-soft">
          Mix your favourite flavours. Your discount applies automatically based on the total number of boxes in your order.
        </p>
      </div>
      {/* PLACEHOLDER prices: example tiers pending final pricing (src/lib/pricing.ts) */}
      <table className="w-full text-left">
        <thead>
          <tr className="border-b-2 border-espresso">
            <th scope="col" className="eyebrow py-3 pr-4">Boxes</th>
            <th scope="col" className="eyebrow py-3 text-right">Price per box</th>
          </tr>
        </thead>
        <tbody>
          {tiers(price).map((t) => (
            <tr key={t.label} className="border-b border-line last:border-0">
              <td className="display py-3 pr-4 text-2xl">{t.label}</td>
              <td className="display py-3 text-right text-2xl">{formatMoney(t.price, currency)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// One-line version for the product page, next to the quantity stepper.
export function BoxDiscountsInline({ price, currency }: { price: number; currency: string }) {
  return (
    <div className="mt-6 max-w-md rounded-2xl border-2 border-current/25 px-4 py-3 text-sm">
      <p className="font-display font-extrabold uppercase tracking-widest">Save more with every additional box</p>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 opacity-90">
        {tiers(price).map((t) => (
          <li key={t.label}>
            {t.label} {t.label === "1" ? "box" : "boxes"}: <strong>{formatMoney(t.price, currency)}</strong> each
          </li>
        ))}
      </ul>
      <p className="mt-1 text-xs opacity-75">Boxes of every flavour count together.</p>
    </div>
  );
}

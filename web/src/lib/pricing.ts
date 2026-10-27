// Order totals. Runs on the server at checkout (the only total that counts)
// and in the browser for the cart estimate. Works in cents so 0.1 + 0.2 never
// turns into 0.30000000000000004 on a receipt.
//
// Delivery isn't charged through the website: the courier collects the fee
// separately on delivery, even for orders paid online (owner brief, 14 Oct 2026).

export const MAX_QTY_PER_ITEM = 20;

// Box discount: every box in the order is counted, across all flavours, and
// every box gets the same discount. No code needed.
// PLACEHOLDER: example tiers from the 14 Oct 2026 brief ($30, $29, $28, $27 a
// box), pending final prices from the manufacturer.
export const BOX_DISCOUNTS: readonly { minBoxes: number; offPerBox: number }[] = [
  { minBoxes: 4, offPerBox: 3 },
  { minBoxes: 3, offPerBox: 2 },
  { minBoxes: 2, offPerBox: 1 },
];

export type PricedLine = { unitPrice: number; quantity: number }; // unitPrice = list price per box

export type Totals = {
  boxes: number;
  offPerBox: number;
  fullPrice: number; // before the box discount
  savings: number;
  total: number;
};

const cents = (n: number) => Math.round(n * 100);

export function discountPerBox(boxes: number) {
  return BOX_DISCOUNTS.find((t) => boxes >= t.minBoxes)?.offPerBox ?? 0;
}

// What one box costs in an order of `boxes` boxes.
export function boxPrice(listPrice: number, boxes: number) {
  return Math.max(0, cents(listPrice) - cents(discountPerBox(boxes))) / 100;
}

export function calculateTotals(lines: PricedLine[]): Totals {
  const boxes = lines.reduce((sum, l) => sum + l.quantity, 0);
  const fullC = lines.reduce((sum, l) => sum + cents(l.unitPrice) * l.quantity, 0);
  const totalC = lines.reduce((sum, l) => sum + cents(boxPrice(l.unitPrice, boxes)) * l.quantity, 0);
  return { boxes, offPerBox: discountPerBox(boxes), fullPrice: fullC / 100, savings: (fullC - totalC) / 100, total: totalC / 100 };
}

export function isValidQuantity(q: unknown): q is number {
  return Number.isInteger(q) && (q as number) >= 1 && (q as number) <= MAX_QTY_PER_ITEM;
}

export function formatMoney(amount: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

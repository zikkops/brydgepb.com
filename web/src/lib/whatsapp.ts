import { CONTACT } from "@/data/products";
import { boxPrice, calculateTotals, formatMoney, type PricedLine } from "@/lib/pricing";

// Orders and contact messages go out as WhatsApp messages to the Brydge
// number (owner, 27 Oct 2026: no backend for now). The customer presses send
// in WhatsApp; the team confirms and delivers, cash on delivery.

export const whatsappLink = (text: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

// A short reference so the team and the customer can talk about the same order.
export function orderReference(now = new Date()) {
  const d = `${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const r = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BRY-${d}-${r}`;
}

export type OrderLine = PricedLine & { name: string };
export type Customer = { name: string; phone: string; city: string; address: string; notes: string };

export function orderMessage(reference: string, lines: OrderLine[], customer: Customer, currency: string) {
  const totals = calculateTotals(lines);
  const money = (n: number) => formatMoney(n, currency);
  const rows = lines.map((l) => `• ${l.quantity} × ${l.name}: ${money(boxPrice(l.unitPrice, totals.boxes) * l.quantity)}`);
  return [
    `Hi Brydge! I'd like to order (${reference}):`,
    "",
    ...rows,
    "",
    `Boxes: ${totals.boxes}`,
    ...(totals.savings > 0 ? [`Box discount: −${money(totals.savings)}`] : []),
    `Total: ${money(totals.total)} (cash on delivery, delivery fee paid to the courier)`,
    "",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `City / area: ${customer.city}`,
    `Address: ${customer.address}`,
    ...(customer.notes ? [`Notes: ${customer.notes}`] : []),
  ].join("\n");
}

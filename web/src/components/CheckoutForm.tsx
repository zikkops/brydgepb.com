"use client";

import Link from "next/link";
import { useState } from "react";
import { OrderSummary, useCartLines } from "@/components/CartView";
import { CONTACT } from "@/data/products";
import { cart, lineProblem } from "@/lib/cart";
import type { ProductSummary } from "@/lib/data";
import { boxPrice, formatMoney } from "@/lib/pricing";
import { orderMessage, orderReference, whatsappLink } from "@/lib/whatsapp";

// Checkout without a backend: the order is written into a WhatsApp message to
// the Brydge number. The customer presses send; the team confirms by phone.
export function CheckoutForm({ products, currency }: { products: ProductSummary[]; currency: string }) {
  const lines = useCartLines(products);
  const [sent, setSent] = useState<{ reference: string; link: string } | null>(null);

  if (sent) {
    return (
      <div role="status" className="rounded-[2rem] bg-paper px-6 py-14 text-center sm:px-12">
        <p className="eyebrow text-espresso-soft">Order {sent.reference}</p>
        <p className="display mt-3 text-4xl sm:text-5xl">Almost done!</p>
        <p className="mx-auto mt-4 max-w-md text-espresso-soft">
          Your order is ready in WhatsApp. <strong className="text-espresso">Press send</strong> to place it, and we&apos;ll reply to confirm
          delivery. You pay in cash when it arrives.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={sent.link} target="_blank" rel="noreferrer" className="btn btn-dark">Open WhatsApp again</a>
          <Link href="/shop" className="btn btn-outline">Keep shopping</Link>
        </div>
        <p className="mt-6 text-xs text-espresso-soft">No WhatsApp? Call or message us on {CONTACT.phone}.</p>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="rounded-[2rem] bg-paper px-6 py-16 text-center">
        <p className="display text-3xl">Nothing to check out yet</p>
        <Link href="/shop" className="btn btn-dark mt-8">Shop the bars</Link>
      </div>
    );
  }

  const boxes = lines.reduce((sum, l) => sum + l.quantity, 0);
  const blocked = lines.some((l) => lineProblem(l.product));

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const reference = orderReference();
    const text = orderMessage(
      reference,
      lines.map((l) => ({ name: l.product.name, unitPrice: l.unitPrice, quantity: l.quantity })),
      { name: get("name"), phone: get("phone"), city: get("city"), address: get("address"), notes: get("notes") },
      currency,
    );
    const link = whatsappLink(text);
    // Opened straight from the click, so pop-up blockers allow it.
    window.open(link, "_blank", "noopener");
    cart.clear();
    setSent({ reference, link });
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-10">
        <fieldset className="space-y-5">
          <legend className="display mb-5 text-3xl">Your details</legend>
          <div>
            <label htmlFor="name" className="label">Full name</label>
            <input id="name" name="name" required autoComplete="name" className="field" maxLength={200} />
          </div>
          <div>
            <label htmlFor="phone" className="label">Phone</label>
            <input id="phone" name="phone" type="tel" required autoComplete="tel" className="field" placeholder="+961 …" maxLength={30} pattern="\+?[\d\s\-()]{7,20}" title="A phone number, e.g. +961 70 123 456" />
          </div>
        </fieldset>

        <fieldset className="space-y-5">
          <legend className="display mb-5 text-3xl">Delivery</legend>
          <div>
            <label htmlFor="city" className="label">City / area</label>
            <input id="city" name="city" required autoComplete="address-level2" className="field" placeholder="e.g. Achrafieh, Beirut" maxLength={100} />
          </div>
          <div>
            <label htmlFor="address" className="label">Address</label>
            <textarea id="address" name="address" required rows={3} autoComplete="street-address" className="field" placeholder="Street, building, floor, landmark" maxLength={1000} />
          </div>
          <div>
            <label htmlFor="notes" className="label">Notes <span className="normal-case tracking-normal opacity-60">(optional)</span></label>
            <textarea id="notes" name="notes" rows={2} className="field" placeholder="Best time to call, delivery instructions…" maxLength={1000} />
          </div>
        </fieldset>

        <div className="flex items-start gap-4 rounded-[2rem] border-2 border-espresso p-6">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-espresso font-display font-black text-cream">$</span>
          <div>
            <p className="font-display font-extrabold uppercase tracking-widest">Order on WhatsApp, pay on delivery</p>
            <p className="mt-1 text-sm text-espresso-soft">
              We&apos;ll open WhatsApp with your order filled in. Press send, we confirm, and you pay the driver in cash when your bars arrive.
            </p>
          </div>
        </div>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="display mb-5 text-3xl">Your order</h2>
        <ul className="mb-4 space-y-3">
          {lines.map((l) => (
            <li key={l.product.slug} className="flex items-center gap-3 text-sm">
              <span className="size-8 shrink-0 rounded-full" style={{ background: l.product.color }} />
              <span className="flex-1">{l.quantity} × {l.product.name}</span>
              <span className="font-semibold">{formatMoney(boxPrice(l.unitPrice, boxes) * l.quantity, currency)}</span>
            </li>
          ))}
        </ul>
        <OrderSummary lines={lines} currency={currency} />
        <button type="submit" disabled={blocked} className="btn btn-dark mt-4 w-full">
          Send order on WhatsApp
        </button>
        <Link href="/cart" className="mt-3 block text-center text-sm underline underline-offset-4">Back to cart</Link>
      </aside>
    </form>
  );
}

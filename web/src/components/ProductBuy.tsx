"use client";

import { useState } from "react";
import { INK } from "@/components/BarArt";
import { QuantityStepper } from "@/components/QuantityStepper";
import { cart } from "@/lib/cart";
import { MAX_QTY_PER_ITEM } from "@/lib/pricing";

export function ProductBuy({ slug, inStock, stock, color, ink }: { slug: string; inStock: boolean; stock: number; color: string; ink: "espresso" | "cream" }) {
  const [qty, setQty] = useState(1);
  const inkHex = INK[ink];
  return (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <QuantityStepper value={qty} onChange={setQty} max={Math.max(1, Math.min(MAX_QTY_PER_ITEM, stock))} color={inkHex} label="Number of boxes" />
      <button
        type="button"
        disabled={!inStock}
        onClick={() => {
          cart.add(slug, qty);
          setQty(1);
        }}
        className="btn btn-ink min-w-48"
        style={{ "--btn-bg": inkHex, "--btn-fg": color } as React.CSSProperties}
      >
        {inStock ? "Add to cart" : "Sold out"}
      </button>
      {inStock && stock <= 5 && <p className="w-full text-sm font-semibold">Only {stock} {stock === 1 ? "box" : "boxes"} left</p>}
    </div>
  );
}

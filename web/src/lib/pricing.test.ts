import { describe, expect, it } from "vitest";
import { boxPrice, calculateTotals, discountPerBox, formatMoney, isValidQuantity, MAX_QTY_PER_ITEM } from "./pricing";

describe("discountPerBox", () => {
  it("follows the example tiers: 1 box full price, then $1, $2, $3 off", () => {
    expect([1, 2, 3, 4, 12].map(discountPerBox)).toEqual([0, 1, 2, 3, 3]);
  });

  it("gives no discount on an empty order", () => {
    expect(discountPerBox(0)).toBe(0);
  });
});

describe("boxPrice", () => {
  it("matches the $30 / $29 / $28 / $27 example table", () => {
    expect([1, 2, 3, 4].map((n) => boxPrice(30, n))).toEqual([30, 29, 28, 27]);
  });

  it("never goes below zero", () => {
    expect(boxPrice(2, 4)).toBe(0);
  });
});

describe("calculateTotals", () => {
  it("charges full price for a single box", () => {
    expect(calculateTotals([{ unitPrice: 30, quantity: 1 }])).toEqual({ boxes: 1, offPerBox: 0, fullPrice: 30, savings: 0, total: 30 });
  });

  it("counts boxes across flavours and discounts every box", () => {
    const t = calculateTotals([
      { unitPrice: 30, quantity: 2 },
      { unitPrice: 30, quantity: 1 },
    ]);
    expect(t).toEqual({ boxes: 3, offPerBox: 2, fullPrice: 90, savings: 6, total: 84 });
  });

  it("uses the top tier from four boxes up", () => {
    const t = calculateTotals([
      { unitPrice: 30, quantity: 3 },
      { unitPrice: 30, quantity: 2 },
      { unitPrice: 30, quantity: 1 },
    ]);
    expect(t).toEqual({ boxes: 6, offPerBox: 3, fullPrice: 180, savings: 18, total: 162 });
  });

  it("is zero for an empty cart", () => {
    expect(calculateTotals([])).toEqual({ boxes: 0, offPerBox: 0, fullPrice: 0, savings: 0, total: 0 });
  });

  it("has no floating point drift", () => {
    const t = calculateTotals([{ unitPrice: 10.1, quantity: 3 }]);
    expect(t).toEqual({ boxes: 3, offPerBox: 2, fullPrice: 30.3, savings: 6, total: 24.3 });
  });
});

describe("isValidQuantity", () => {
  it("accepts whole numbers from 1 to the limit", () => {
    expect(isValidQuantity(1)).toBe(true);
    expect(isValidQuantity(MAX_QTY_PER_ITEM)).toBe(true);
  });

  it("rejects zero, negatives, fractions, too many and non-numbers", () => {
    for (const q of [0, -1, 1.5, MAX_QTY_PER_ITEM + 1, "2", null, NaN]) expect(isValidQuantity(q)).toBe(false);
  });
});

describe("formatMoney", () => {
  it("drops cents on whole amounts", () => {
    expect(formatMoney(30)).toBe("$30");
    expect(formatMoney(12.5)).toBe("$12.50");
  });
});

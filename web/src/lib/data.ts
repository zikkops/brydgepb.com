import { CURRENCY, PRODUCTS, type ProductSeed } from "@/data/products";

// Products come from src/data/products.ts. No database for now (owner,
// 27 Oct 2026): orders go out as WhatsApp messages. The last version with the
// Supabase backend (orders, stock, admin) is git tag supabase-backend-2026-10-27.

export type Product = ProductSeed;

// What the browser needs for the cart and product cards.
export type ProductSummary = Pick<Product, "slug" | "name" | "tagline" | "color" | "ink" | "price" | "barsPerBox" | "weightGrams" | "inStock"> & { protein: number };

export const toSummary = (p: Product): ProductSummary => ({
  slug: p.slug,
  name: p.name,
  tagline: p.tagline,
  color: p.color,
  ink: p.ink,
  price: p.price,
  barsPerBox: p.barsPerBox,
  weightGrams: p.weightGrams,
  inStock: p.inStock,
  protein: p.nutrition.protein,
});

const sorted = () => [...PRODUCTS].sort((a, b) => a.sortOrder - b.sortOrder);

export async function getProducts(): Promise<Product[]> {
  return sorted();
}

export async function getProduct(slug: string): Promise<Product | null> {
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export type ShopSettings = { currency: string };

export async function getSettings(): Promise<ShopSettings> {
  return { currency: CURRENCY };
}

// The four Brydge flavours, one per colour in the brand palette (24 Sep 2026).
// This is the seed for the `products` table (npm run db:seed-sql) and what the
// shop shows until Supabase is connected.
//
// Names, taglines, descriptions, bar weights, ingredients, allergens and
// nutrition come from the owner's agreed change list (14 Oct 2026).
// PLACEHOLDER: prices (pending the manufacturer) and starting stock.

export type Nutrition = {
  protein: number; // grams per bar
  calories: number;
  carbs: number;
  sugar: number;
  fat: number;
  fibre: number;
};

export type ProductSeed = {
  slug: string;
  name: string;
  tagline: string; // the palette's two-word line, e.g. "Natural & nutty"
  description: string;
  color: string; // flavour colour from the palette
  ink: "espresso" | "cream"; // readable text colour on top of `color`
  price: number; // per box, in USD
  barsPerBox: number;
  stock: number; // boxes on hand when the database is first set up
  weightGrams: number; // per bar
  nutrition: Nutrition;
  ingredients: string;
  allergens: string; // shown as "Contains: …" under the ingredients
  sortOrder: number;
};

export const PRODUCTS: ProductSeed[] = [
  {
    slug: "almond",
    name: "Crispy Almond",
    tagline: "Crisp & nutty",
    description: "Almond pieces and a light, crispy crunch, with a rich, nutty flavour in every bite.",
    color: "#CEA67D",
    ink: "espresso",
    price: 30,
    barsPerBox: 12,
    stock: 50, // PLACEHOLDER starting stock
    weightGrams: 45,
    nutrition: { protein: 15, calories: 190, carbs: 17, sugar: 4, fat: 8, fibre: 2.6 },
    ingredients: "Peanut butter, crushed almonds, milk protein concentrate (MPC), whey protein, sugar-free white chocolate, sugar-free dark chocolate, rice flakes, natural honey, maltitol, soy lecithin, natural almond flavour.",
    allergens: "Milk, peanuts, almonds, soy.",
    sortOrder: 1,
  },
  {
    slug: "strawberry",
    name: "Crispy Strawberry",
    tagline: "Fruity & vibrant",
    description: "Bright strawberry flavour with a light, crispy crunch. A sweet, fruity bite to savour.",
    color: "#A04150",
    ink: "cream",
    price: 30,
    barsPerBox: 12,
    stock: 50, // PLACEHOLDER starting stock
    weightGrams: 55,
    nutrition: { protein: 20, calories: 250, carbs: 25.3, sugar: 4.9, fat: 10, fibre: 2.6 },
    ingredients: "Peanut butter, milk protein concentrate (MPC), whey protein, sugar-free white chocolate, sugar-free dark chocolate, rice flakes, natural honey, maltitol, soy lecithin, natural strawberry flavour.",
    allergens: "Milk, peanuts, soy.",
    sortOrder: 2,
  },
  {
    slug: "dark-chocolate",
    name: "Crispy Dark Chocolate",
    tagline: "Rich & indulgent",
    description: "Rich dark chocolate flavour with a light, crispy crunch. A satisfying bite for chocolate lovers.",
    color: "#556A78",
    ink: "cream",
    price: 30,
    barsPerBox: 12,
    stock: 50, // PLACEHOLDER starting stock
    weightGrams: 55,
    nutrition: { protein: 20, calories: 254, carbs: 16, sugar: 2.5, fat: 13, fibre: 2.3 },
    ingredients: "Peanut butter, milk protein concentrate (MPC), whey protein, sugar-free dark chocolate, rice flakes, natural honey, maltitol, soy lecithin, natural chocolate flavour.",
    allergens: "Milk, peanuts, soy.",
    sortOrder: 3,
  },
  {
    slug: "coconut-matcha",
    name: "Matcha Coconut",
    tagline: "Fresh & balanced",
    description: "The delicate flavour of matcha meets mellow coconut sweetness. A distinctive pairing to savour in every bite.",
    color: "#9EA488",
    ink: "espresso",
    price: 30,
    barsPerBox: 12,
    stock: 50, // PLACEHOLDER starting stock
    weightGrams: 45,
    nutrition: { protein: 15, calories: 199, carbs: 14, sugar: 1.5, fat: 11, fibre: 1.5 },
    ingredients: "Peanut butter, milk protein concentrate (MPC), whey protein, sugar-free white chocolate, matcha, coconut oil, allulose, natural coconut flavour.",
    allergens: "Milk, peanuts.",
    sortOrder: 4,
  },
];

// Seed for the `settings` table.
export const DEFAULT_SETTINGS = {
  currency: "USD",
  lowStockAt: 10, // admin warning at or below this many boxes
};

// Contact details from the owner (27 Oct 2026). The phone number is also the WhatsApp number.
// Instagram (@brydge.lb) is real.
export const CONTACT = {
  phone: "+961 79 392 092",
  whatsapp: "96179392092",
  email: "admin@brydgepb.com",
  instagram: "brydge.lb",
  area: "Beirut, Lebanon",
};

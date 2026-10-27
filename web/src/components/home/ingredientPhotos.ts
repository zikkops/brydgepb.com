import type { StaticImageData } from "next/image";
import almondA from "@/assets/ingredients/almond-a.webp";
import almondB from "@/assets/ingredients/almond-b.webp";
import almondC from "@/assets/ingredients/almond-c.webp";
import chocolate from "@/assets/ingredients/chocolate.webp";
import coconut from "@/assets/ingredients/coconut.webp";
import matchaBowl from "@/assets/ingredients/matcha-bowl.webp";
import strawberries from "@/assets/ingredients/strawberries.webp";
import strawberry from "@/assets/ingredients/strawberry.webp";
import teaLeaves from "@/assets/ingredients/tea-leaves.webp";

// Real ingredient photos floating around the bar in the home flavour switcher
// (owner, 27 Oct 2026: "replace the drawn pieces with real photos").
// Sources, all free to use without attribution:
// - almonds: Wikimedia Commons "Blanched Almonds.png" (public domain), split into single nuts
// - strawberries: Commons "Two strawberries.png" (public domain) and
//   "Strawberry (transparent background).png" (CC0)
// - chocolate: Commons "Righteously Raw chocolate.jpg" (CC0), background removed
// - coconut: Commons "Kokosnuss-Coconut.jpg" (public domain), background removed
// - matcha bowl + tea leaves: Commons "Matcha layout with leaf, tea, and powder.jpg" (CC0), cut out
export type FloatingPhoto = { src: StaticImageData; alt: string; top: string; left: string; width: string; rotate: number };

export const INGREDIENT_PHOTOS: Record<string, FloatingPhoto[]> = {
  almond: [
    { src: almondA, alt: "", top: "6%", left: "10%", width: "17%", rotate: -20 },
    { src: almondB, alt: "", top: "73%", left: "18%", width: "12%", rotate: 15 },
    { src: almondC, alt: "", top: "14%", left: "72%", width: "19%", rotate: 25 },
  ],
  strawberry: [
    { src: strawberries, alt: "", top: "4%", left: "8%", width: "22%", rotate: -12 },
    { src: strawberry, alt: "", top: "73%", left: "20%", width: "13%", rotate: 18 },
    { src: strawberry, alt: "", top: "12%", left: "76%", width: "12%", rotate: -25 },
  ],
  "dark-chocolate": [
    { src: chocolate, alt: "", top: "6%", left: "6%", width: "26%", rotate: -14 },
    { src: chocolate, alt: "", top: "73%", left: "60%", width: "20%", rotate: 22 },
  ],
  "coconut-matcha": [
    { src: matchaBowl, alt: "", top: "2%", left: "8%", width: "20%", rotate: 0 },
    { src: coconut, alt: "", top: "73%", left: "16%", width: "24%", rotate: -8 },
    { src: teaLeaves, alt: "", top: "10%", left: "74%", width: "15%", rotate: 30 },
  ],
};

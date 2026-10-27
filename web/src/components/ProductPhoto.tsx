import Image, { type StaticImageData } from "next/image";
import { BarArt } from "@/components/BarArt";
import almond from "@/assets/products/almond.webp";
import coconutMatcha from "@/assets/products/coconut-matcha.webp";
import darkChocolate from "@/assets/products/dark-chocolate.webp";
import strawberry from "@/assets/products/strawberry.webp";

// Real wrapper photos (owner, 27 Oct 2026): transparent cut-outs the owner
// supplied (Downloads/"protine images"), trimmed and with stray specks removed,
// so they sit on any flavour colour.
const PHOTOS: Record<string, StaticImageData> = {
  almond,
  strawberry,
  "dark-chocolate": darkChocolate,
  "coconut-matcha": coconutMatcha,
};

type Props = {
  slug: string;
  name: string;
  color: string;
  ink: "espresso" | "cream";
  protein: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

// A product's wrapper photo, or the drawn SVG bar for a product that has no
// photo yet (e.g. one added later in the admin).
export function ProductPhoto({ slug, name, color, ink, protein, className = "", sizes = "(min-width: 1024px) 25vw, 90vw", priority }: Props) {
  const photo = PHOTOS[slug];
  if (!photo) return <BarArt name={name} color={color} ink={ink} protein={protein} className={className} />;
  return (
    <Image
      src={photo}
      alt={`Brydge ${name} protein bar`}
      sizes={sizes}
      priority={priority}
      placeholder="empty"
      className={`h-auto w-full drop-shadow-[0_18px_18px_rgba(57,37,25,0.25)] ${className}`}
    />
  );
}

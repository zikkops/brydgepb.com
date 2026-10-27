import Link from "next/link";
import { Logo } from "@/components/Logo";
import { CONTACT } from "@/data/products";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo className="w-44" />
            <p className="mt-6 max-w-xs text-sm text-cream/70">
              Protein bars that bring together great taste and balanced nutrition. Four flavours to find your favourite.
            </p>
          </div>
          <div>
            <h2 className="eyebrow text-cream/50">Shop</h2>
            <ul className="mt-4 space-y-1 text-sm">
              <li><Link href="/shop/almond" className="inline-block py-1 hover:text-almond">Crispy Almond</Link></li>
              <li><Link href="/shop/strawberry" className="inline-block py-1 hover:text-almond">Crispy Strawberry</Link></li>
              <li><Link href="/shop/dark-chocolate" className="inline-block py-1 hover:text-almond">Crispy Dark Chocolate</Link></li>
              <li><Link href="/shop/coconut-matcha" className="inline-block py-1 hover:text-almond">Matcha Coconut</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-cream/50">Brydge</h2>
            <ul className="mt-4 space-y-1 text-sm">
              <li><Link href="/about" className="inline-block py-1 hover:text-almond">About us</Link></li>
              <li><Link href="/contact" className="inline-block py-1 hover:text-almond">Contact</Link></li>
              <li><Link href="/cart" className="inline-block py-1 hover:text-almond">Your cart</Link></li>
            </ul>
          </div>
          {/* PLACEHOLDER phone and email (src/data/products.ts CONTACT) */}
          <div>
            <h2 className="eyebrow text-cream/50">Get in touch</h2>
            <ul className="mt-4 space-y-1 text-sm">
              <li><a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="inline-block py-1 hover:text-almond">{CONTACT.phone}</a></li>
              <li><a href={`mailto:${CONTACT.email}`} className="inline-block py-1 hover:text-almond">{CONTACT.email}</a></li>
              <li><a href={`https://instagram.com/${CONTACT.instagram}`} className="inline-block py-1 hover:text-almond" target="_blank" rel="noreferrer">@{CONTACT.instagram}</a></li>
              <li className="py-1 text-cream/70">{CONTACT.area}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-cream/15 pt-6 text-xs text-cream/50">
          <p>© {year} Brydge. All rights reserved.</p>
          <p className="eyebrow !text-[10px]">Simplicity · Balance · Satisfaction</p>
          <p>Online payment or cash on delivery across Lebanon</p>
        </div>
      </div>
    </footer>
  );
}

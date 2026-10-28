# Brydge Protein Bars: build plan

E-commerce site for **Brydge** ("Built for you"), a protein bar brand with four
flavours. **Next.js front end + Supabase back end**, cash on delivery, and an
admin area where the team sees and manages orders. Plan written 24 Sep 2026.

Project notes live in the AI brain vault at
`C:\Users\User\Documents\ai brain\01 - Projects\Brydge Protein Bars\`
(main note, Pages, Open Questions). When a task here finishes, update the vault
to match.

The owner's goals, in order:

1. Four pages for customers: **Home, About us, Shop, Contact us** (plus cart,
   checkout and order confirmation, which the shop needs).
2. Four products, one per flavour in the brand palette.
3. A back end for sales. **Version 1 is cash on delivery only.**
4. GSAP animation and good-looking placeholders until real photos and copy exist.

## How to use this file

- Work top-down. Each phase needs the one before it.
- **Each task is one session.** If a task grows, split it here before starting.
- **(owner)** marks a task that needs the owner's answer first. Ask, write the
  answer next to the task, then build.
- Tick `[x]` and add one line on what was done when a task finishes.
- Every task ends with `npm run lint` and `npm run build` (in `web/`). For anything
  the customer sees, check it at phone width (360px) and desktop width.
- Next.js 16 has breaking changes. Read `web/node_modules/next/dist/docs/` before
  writing code (middleware is `proxy.ts`, `params` is a Promise).
- Same stack and patterns as [Tailored Times](C:\Projects\tailored times) (Next.js 16,
  Supabase, Tailwind v4, GSAP). Copy from there before inventing something new.

---

## Brand (from the owner's files, 24 Sep 2026)

Logo: `C:\Users\User\Downloads\brydge_logo.png` → `web/public/brand/logo.png`.
Espresso wordmark "BRYDGE" with the split Y, tagline "BUILT FOR YOU".
Brand line: **Strength · Balance · Everyday fuel**.

| Name | Hex | Use |
|---|---|---|
| Almond (natural & nutty) | `#CEA67D` | Almond flavour, packaging |
| Strawberry (fruity & vibrant) | `#A04150` | Strawberry flavour, packaging |
| Dark Chocolate (rich & indulgent) | `#556A78` | Dark Chocolate flavour, packaging |
| Coconut Matcha (fresh & balanced) | `#9EA488` | Coconut Matcha flavour, packaging |
| Warm Cream (clean & timeless) | `#E3DDD2` | Primary: backgrounds, layouts |
| Espresso Brown (bold & refined) | `#392519` | Typography and key text only |

The four flavour colours give the four products: **Almond, Strawberry,
Dark Chocolate, Coconut Matcha**. Each product page and card takes its flavour colour.

Fonts: the logo is a heavy geometric sans. The site uses **Montserrat** (800/900,
uppercase, for headings, close to the logo) and **DM Sans** (body), both free
Google Fonts. Swap for the brand's real typeface if one exists (owner).

## Stack

- **Next.js 16** (App Router, TypeScript, Tailwind v4) in `web/`.
- **GSAP + ScrollTrigger** (`@gsap/react` `useGSAP`) for all animation.
  Everything respects `prefers-reduced-motion`.
- **Supabase:** Postgres with RLS, Auth (admin login only). No storage bucket in v1.
- Cart lives in the browser (`localStorage`). The server **recalculates every
  price** from the database at checkout. Never trust a price from the browser.
- Not hosted yet. Never push or deploy without being asked.

## Data model (v1)

- `products`: slug, name, flavour tagline, description, colour, price, bars per box,
  nutrition (jsonb), `in_stock`, `active`, `sort_order`.
- `settings` (one row): currency, delivery fee, free-delivery threshold, delivery areas note.
- `orders`: reference `BRY-000123`, customer name/phone/email, city/area, address,
  notes, subtotal, delivery fee, total, `status`, `payment_method = 'cod'`.
- `order_items`: product id, name and unit price **copied at order time**, quantity, line total.
- `order_events`: status history with admin notes.
- `contact_messages`: name, email, phone, subject, message, handled.
- `admins`: invited users only (no public sign-up).

Order statuses: `pending` → `confirmed` → `out_for_delivery` → `delivered`,
plus `cancelled` (admin only).

## Pages

| Route | Page |
|---|---|
| `/` | Home: animated hero with the bars, flavour switcher, "why Brydge" stats, marquee, CTA |
| `/about` | About us: story, values (Strength, Balance, Everyday fuel), timeline |
| `/shop` | Shop: the four products |
| `/shop/[slug]` | Product: colour-themed page, nutrition, add to cart |
| `/cart` | Cart |
| `/checkout` | Checkout (cash on delivery) |
| `/order/[reference]` | Order confirmation |
| `/contact` | Contact us: form + details |
| `/admin/login` | Admin login |
| `/admin` | Orders list (filter by status, search) |
| `/admin/orders/[id]` | Order detail: items, customer, status changes, notes |
| `/admin/products` | Edit product name, price, description, in stock, visible |
| `/admin/messages` | Contact messages inbox |
| `/admin/settings` | Delivery fee and free-delivery threshold |

---

## Current state (27 Oct 2026): no backend, WhatsApp ordering

Owner decision (27 Oct 2026): keep hosting on Hostinger, deployed from GitHub, and
**remove Supabase for now**; the backend will be replaced later.

- Removed: Supabase clients and keys, `/admin`, order confirmation pages, server actions,
  database migrations/seed, stock counts, Resend email alerts, `proxy.ts`. All recoverable
  from git tag `supabase-backend-2026-10-27`.
- Checkout now builds the order (items, box discount, total, name, phone, address, notes,
  reference `BRY-YYMMDD-XXXX`) into a WhatsApp message to +961 79 392 092 and opens it;
  the customer presses send. Contact form does the same. Cart empties after checkout.
- Products, prices and "sold out" (`inStock`) are edited in `web/src/data/products.ts`.
- Every page is static (product pages via `generateStaticParams`); the build needs no env vars.
- Verified: lint, 16 tests, build; checkout and contact flows tested in a browser (WhatsApp stubbed).
- Live-site findings before this change (brydgepb.com, 27 Oct): it ran an older build, wasn't
  connected to Supabase, and Hostinger served JS slowly (8–10 s), which delays every animation.
  Redeploy from `main` and purge Hostinger's cache after pushing.

## Earlier state

- **Connected to Supabase** (project `brydge`). Tested end to end on localhost against the real database:
  checkout created BRY-000001 (2 Almond + 1 Dark Chocolate, $90, free delivery) and took the boxes off stock;
  cancel put them back, un-cancel took them again, un-cancel with too little stock was refused with nothing changed;
  an oversell through `place_order` was refused and rolled back; the cart blocks a line above stock;
  the contact form saved a message; the confirmation page 404s with a wrong token; the public key can't read
  orders or call `place_order`. BRY-000001 and the "TEST Contact" message are test data (left in, cancelled / unhandled).
- ⚠️ **No admin user yet**, so `/admin` has still never been opened against the database.
- ⚠️ New-order emails are built but off until a Resend key is added.

## Earlier state (24 Sep 2026)

- Whole site + admin built in `web/`. `npm run lint`, `npm test` (9/9) and `npm run build` pass.
- Checked in Chrome at 1440px and 390px: every public page, no JS errors, no sideways scroll.
  Cart flow tested (add, quantities, free delivery at $60, checkout keeps what was typed after an error).
- ⚠️ **Not connected to a database yet.** Pages show the seed products from `src/data/products.ts`;
  checkout and contact reply "isn't connected yet". Blocked on P4.1.
- ⚠️ Admin pages are built and type-checked but have never run against a real Supabase project.
- ⚠️ All prices, nutrition facts, About copy and contact details are PLACEHOLDER.

## Phase 0: Set up

- [x] **P0.1 Add the project to the AI brain vault.** Main note, Pages Index,
  one note per page, Open Questions, and a link from `Home.md`.
- [x] **P0.2 Write this plan.**
- [x] **P0.3 Scaffold `web/`.** Next.js 16, Tailwind v4, GSAP, Supabase client libs,
  Vitest. Brand tokens in `globals.css`, logo in `public/brand/`, fonts. *Done 24 Sep 2026: Next 16.3.6, Tailwind v4, GSAP 3.15, Supabase SSR, Vitest. Tokens in globals.css, logo as a CSS mask (components/Logo.tsx).*
- [ ] **P0.4 (owner) Answer the open questions** (see the bottom of this file).

## Phase 1: The site (front end, placeholder content)

- [x] **P1.1 Layout.** Sticky header (logo, Home / Shop / About / Contact, cart with
  item count), footer (tagline, links, contact, socials). Mobile menu. *Done 24 Sep 2026: SiteHeader (sticky, cart count + bump, added-to-cart toast, mobile menu), SiteFooter.*
- [x] **P1.2 Placeholder product art.** An SVG bar wrapper for each flavour
  (flavour colour, BRYDGE wordmark, protein callout), used until real product
  photos arrive. No stock photos. *Done 24 Sep 2026: components/BarArt.tsx (SVG wrapper per flavour) + components/Ingredient.tsx (almond, strawberry, chocolate, leaf, coconut).*
- [x] **P1.3 Home.** Hero with floating bars (GSAP intro + scroll parallax),
  marquee band, flavour switcher that re-colours the section, pinned
  "why Brydge" numbers that count up, shop CTA. *Done 24 Sep 2026: Hero (word-by-word title, bars fly in, float, cursor tilt, scroll parallax), Marquee, FlavourSwitcher (pinned on desktop, tabs on phones), Stats count-up, lineup grid, how-it-works.*
- [x] **P1.4 Shop + product page.** Grid of four cards with a hover tilt; product
  page themed in its flavour colour with nutrition panel and quantity stepper. *Done 24 Sep 2026: ProductCard (tilt), /shop/[slug] (ProductHero, nutrition grid, stepper, other flavours).*
- [x] **P1.5 About us.** Story, three values, "how a bar is made" steps that
  reveal on scroll. **Copy is placeholder.** *Done 24 Sep 2026: Copy is PLACEHOLDER. MadeSteps draws its line on scroll.*
- [x] **P1.6 Contact us.** Form (name, email, phone, subject, message, honeypot),
  contact details panel. *Done 24 Sep 2026: ContactForm + channel cards (WhatsApp, email, Instagram: PLACEHOLDER details).*

## Phase 2: Sales back end (cash on delivery)

- [x] **P2.1 Database.** `supabase/migrations/0001_init.sql` (tables above, RLS,
  admin check function), `seed.sql` with the four products, one-file `setup.sql`. *Done 24 Sep 2026: place_order() Postgres function writes order + items + event in one transaction; only service_role can run it.*
- [x] **P2.2 Cart.** Client cart context in `localStorage`, add/remove/quantity,
  cart page with totals shown as an estimate. *Done 24 Sep 2026: lib/cart.ts (useSyncExternalStore over localStorage, synced across tabs).*
- [x] **P2.3 Checkout.** Server action validates input, reloads products and
  prices from the database, computes subtotal + delivery fee, saves order +
  items + first event, returns the reference. Honeypot against bots. *Done 24 Sep 2026: placeOrder in app/actions.ts. Tested in the browser up to the "not connected yet" reply; not yet run against a live database.*
- [x] **P2.4 Order confirmation page** with reference, items, total and
  "pay cash when it arrives". Shows only what's safe: looked up by reference + a
  random token in the URL, so references can't be guessed. *Done 24 Sep 2026: Confetti + tick animation (OrderPlaced.tsx). Link is /order/BRY-000123?t=<access_token>.*
- [x] **P2.5 Pricing logic tests** (Vitest): totals, delivery fee, free-delivery
  threshold, quantity limits. *Done 24 Sep 2026: 9 tests pass (src/lib/pricing.test.ts).*

## Phase 3: Admin

- [x] **P3.1 Login + guard.** Supabase Auth, `proxy.ts` session redirect,
  `requireAdmin()` in every admin page and action. *Done 24 Sep 2026: Ported from Tailored Times. Not tested against a live database.*
- [x] **P3.2 Orders list + detail**, status changes with history and notes,
  `tel:` / WhatsApp links for the customer. *Done 24 Sep 2026: Status filter with counts, search, WhatsApp/tel links, history. Not tested live.*
- [x] **P3.3 Products editor** (name, tagline, description, price, in stock, visible). *Done 24 Sep 2026: Not tested live.*
- [x] **P3.4 Messages inbox** and **delivery settings.** *Done 24 Sep 2026: Not tested live.*

## Phase 4: Go live (blocked on the owner)

- [ ] **P4.1 (owner) Create the Supabase project**
  *19 Oct 2026: project `brydge` created (ref `lbelskoelnrmyhwgntcn`, West EU / Ireland, free plan, same org as Tailored Times). `setup.sql` run (both migrations + seed: 4 products, 50 boxes each). New publishable + secret API keys created and written to `web/.env.local` (git-ignored). **Left for the owner:** create the first admin user (see "Admin access" below); this task closes once someone has signed in to `/admin`.*
  Original task:, fill in `web/.env.local`
  (see `.env.example`), run `supabase/setup.sql`, create the first admin user.
  Until then the shop shows the seed products and checkout says "isn't connected yet".
- [ ] **P4.2 (owner) Real content:** product photos, prices, nutrition facts,
  About us story, contact details, social links. Replace every item marked
  `PLACEHOLDER` in the code (`grep -r PLACEHOLDER web/src`).
  *29 Sep 2026: first real wrapper received (Crispy Almond: 15g protein, 180 cal). Almond protein/calories set from it; a Higgsfield product shot of it (`web/src/assets/hero-almond.webp`) replaces the SVG bar fan in the home hero. Other three flavours still PLACEHOLDER.*
  *30 Sep 2026: desktop hero (1024px and up) plays a 5s Higgsfield video of the same shot, almonds dropping onto the slab, played once and held on its last frame (`web/public/video/hero-almond.mp4`); phones and reduced-motion visitors keep the still and never download the video.*
  *24 Oct 2026: owner's three change lists (About, Home + product pages, Shop; dated 14 Oct 2026, in `Downloads/protine`) applied. Final names (Crispy Almond, Crispy Strawberry, Crispy Dark Chocolate, Matcha Coconut; slugs unchanged), taglines, descriptions, bar weights (45g / 55g), nutrition, ingredients and a new "Contains:" allergen line; "fuel" removed everywhere; SIMPLICITY · BALANCE · SATISFACTION; new About story, promises and steps; @brydge.lb. **Box discount** across flavours (`BOX_DISCOUNTS` in `src/lib/pricing.ts`: example $30/$29/$28/$27, PLACEHOLDER) shown on Home, Shop, product pages and in the cart with savings, and charged at checkout. **Delivery is no longer charged by the website** (courier collects it); the delivery-fee settings were removed from admin. Database: `migrations/0003_product_copy.sql` (adds `allergens`, updates the 4 product rows) **must be run in the Supabase SQL editor**, or the live site keeps the old names. Still waiting on the owner: final product images, certifications to link from the product pages, final prices, phone and email, and confirming the "fibre / energy lasts past lunchtime" step on About.*
  *⚠️ The copy now says customers can pay online, but checkout still only offers cash on delivery (Phase 5 "Online payment" not built).*
  *27 Oct 2026: owner sent real wrapper photos of all four flavours. Cut out of their cream backdrop (`web/src/assets/products/*.webp`, ~65 KB each) and shown everywhere the SVG bar was: shop cards, product pages, flavour switcher, About, cart and admin, via `components/ProductPhoto.tsx` (falls back to the SVG for a product without a photo). Wrappers match the nutrition already on the site (Almond 15g/190, Strawberry 20g/250, Dark Chocolate 20g/254, Matcha Coconut 15g/199). The home hero keeps its Higgsfield almond shot/video.* *Same day: replaced with the owner's own transparent cut-outs (Downloads/"protine images"), cleaner than the cut-outs made from the photos; trimmed and stray specks removed. Same file names, no code change.*
  *27 Oct 2026: home flavour switcher now floats real ingredient photos instead of drawn shapes (`components/home/ingredientPhotos.ts`, `web/src/assets/ingredients/`). Almonds: Wikimedia Commons "Blanched Almonds.png" (public domain), split into single nuts. Strawberries: Commons "Two strawberries.png" (public domain) + "Strawberry (transparent background).png" (CC0). Chocolate: Commons "Righteously Raw chocolate.jpg" (CC0). Coconut: "Kokosnuss-Coconut.jpg" (public domain). Matcha bowl + tea leaves: "Matcha layout with leaf, tea, and powder.jpg" (CC0). Backgrounds removed locally; no attribution needed. Product pages use the same photos. Same day: all buttons got hover colours (dark → Strawberry, outline → Espresso fill, flavour buttons swap their two colours via `.btn-ink`).*
  *27 Oct 2026: real contact details in `src/data/products.ts` CONTACT: +961 79 392 092 (also used for WhatsApp links; confirm it's on WhatsApp), admin@brydgepb.com. Still PLACEHOLDER: prices and starting stock.*
- [ ] **P4.3 New-order notification** (email via Resend or WhatsApp). Until then
  the team checks `/admin`.
  *19 Oct 2026: owner chose email via Resend. Built (`src/lib/notify.ts`, sent after the response so it can't slow or fail an order): items, total to collect, customer, address, notes, a link to the order in `/admin`, and a low-stock line. **Off until** `RESEND_API_KEY` and `NOTIFY_EMAIL_TO` are set in `.env.local` (owner: create a resend.com account and API key). Not yet sent for real.*
- [ ] **P4.4 Hosting** (Vercel, root directory `web`) and domain. Only when asked.

## Phase 5: Later (version 2+)

- [ ] Online payment (card / Whish / OMT); `payment_method` column is already there.
- [x] Stock counts that go down with each order, low-stock warning in admin. *Done 19 Oct 2026 (brought forward from v2, owner's choice "block + auto sold out"): `migrations/0002_stock.sql`. `place_order` takes boxes off stock in the same transaction and refuses the whole order if any flavour is short; cancelling puts boxes back, un-cancelling takes them again (trigger `orders_restock`, refuses if sold since). Shop shows "N left" at 5 or fewer and "Sold out" at 0; steppers stop at what's left; cart blocks checkout on a short line. Admin: "Boxes in stock" per product, "Low-stock warning at" in Settings (default 10), banner on the orders page. Starting stock 50 per flavour is PLACEHOLDER.*
- [ ] Pack sizes (single bar, box of 6, box of 12) and a mixed "variety box".
- [ ] Discount codes.
- [ ] Customer order tracking page by phone + reference.
- [ ] Subscriptions ("a box every month").
- [ ] Arabic version.

---

## Open questions (owner)

Assumed for now so the build isn't blocked; each is easy to change.

- **Prices:** placeholder **$30 per box of 12**, all flavours. Real prices?
- **Sold how?** Assumed boxes of 12 only. Single bars too?
- **Currency:** assumed USD.
- **Delivery:** assumed Lebanon only, **$3 fee, free over $60**. Real areas and fees?
- **Nutrition facts** per flavour (protein, calories, sugar, ingredients, allergens).
  Placeholders shown until then, marked in the code.
- **Contact details:** phone / WhatsApp, email, Instagram, address.
- **Who gets admin access**, and where should new-order alerts go?
- **Brand font:** is there an official typeface for the wordmark?
- **Domain** for the site.

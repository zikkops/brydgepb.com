# Brydge Protein Bars

E-commerce site for Brydge ("Built for you"), a protein bar brand with four
flavours (Crispy Almond, Crispy Strawberry, Crispy Dark Chocolate, Matcha Coconut).
Next.js 16 app, **no backend for now**: orders and contact messages go out as
WhatsApp messages to the Brydge number. Cash on delivery. GSAP animation.

- **Plan and task list:** `UPGRADE.md`. Work top-down, tick tasks when done.
- **Project notes:** AI brain vault, `C:\Users\User\Documents\ai brain\01 - Projects\Brydge Protein Bars\`.
  When a task lands, update the vault note and page notes to match.
- **App:** `web/` (see `web/AGENTS.md`: Next 16 has breaking changes; read
  `web/node_modules/next/dist/docs/` before writing code. `params` is a Promise).
- **Hosting:** Hostinger, deployed from the GitHub repo (`main`). Every page is static.
- **The old Supabase backend** (orders table, stock, admin, email alerts) was removed on
  27 Oct 2026 and lives on in git tag `supabase-backend-2026-10-27`. A new backend comes later.

## Commands (run in `web/`)

- `npm run dev`: local site at http://localhost:3000
- `npm test`: Vitest (box discounts, totals, WhatsApp order message)
- `npm run lint`, `npm run build`: run both before calling a task done

## Rules

- Products, prices, "sold out" and contact details live in `web/src/data/products.ts`. Change them there and redeploy.
- Brand colours live in `web/src/app/globals.css` and `web/src/data/products.ts`. Espresso is for text only; Warm Cream is the base background.
- Totals and box discounts come from `src/lib/pricing.ts`; the WhatsApp message is built in `src/lib/whatsapp.ts`. Both are tested.
- Payment is cash on delivery only. The delivery fee is paid to the courier, not on the website.
- All animation goes through GSAP and must respect `prefers-reduced-motion`.
- Made-up content is marked `PLACEHOLDER` in the code. Never present it as real.
- Never push or deploy without being asked.

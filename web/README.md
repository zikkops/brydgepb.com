# Brydge web

Next.js 16 shop for Brydge protein bars. Plan: `../UPGRADE.md`.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # box discounts, totals, WhatsApp order message
npm run lint && npm run build
```

There is no backend for now. Products and prices are in `src/data/products.ts`.
Checkout writes the order into a WhatsApp message to the Brydge number
(`CONTACT.whatsapp` in the same file); the customer presses send.
Every page is static, so the build needs no environment variables.

The previous Supabase backend (orders, stock, admin) is kept in git tag
`supabase-backend-2026-10-27`.

# CCEC Aqaba — tender demo

A lightweight, bilingual (Arabic RTL / English LTR) prototype of the website and
e-commerce marketplace for the **Creative Circular Economy Centre (CCEC)** in Aqaba,
prepared to support the technical proposal for the UNDP RFP. It is a demo, not the
official site: names, prices, figures and photos are illustrative.

## Live demo

Every push to `main` builds and deploys the site with GitHub Actions
(`.github/workflows/deploy.yml`) to GitHub Pages:

- Arabic: https://apptrainers-design.github.io/ECommerce/#/ar
- English: https://apptrainers-design.github.io/ECommerce/#/en

One-time setup: repository **Settings → Pages → Source: GitHub Actions**.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173/#/ar  (English: #/en)
npm run build      # static site in dist/
npm run preview    # serve the built site at http://localhost:4173
```

## Status

**Step 1 — design gate (done):** scaffold, design tokens, site shell (demo ribbon,
header, footer) and the Home page in Arabic and English.

**Step 2 — official website first (current):** the Home page is now the Centre's
institutional front page, with the marketplace lower on the same page:

- the Centre and its partners (hero, about, the material's journey)
- the seven workshops and the facilities (with an illustrative plan)
- the circular economy and the 9R ladder (R0–R9), with the RT-CMS impact panel
- the media centre: news, articles, a photo viewer and two short illustrative films
- events, the market (featured piece and departments) and the donate-and-collect call

The header and footer jump to these sections (`#/ar#about`, `#/en#media`, ...). Links to
pages that are not built yet open a "coming soon" page on purpose.

**Step 3 — shopping and services (current):**

- product page with materials, impact, variants and a **QR code** that opens the piece's
  public trace record (`#/ar/trace/CCEC-TR-26-0412`)
- cart, guest checkout (pickup or delivery in Aqaba), payment by card through a
  **simulated hosted gateway** (no card data is ever entered), bank transfer or cash on
  delivery; a one-of-a-kind piece is marked sold and cannot be bought twice
- order confirmation and tracking, collection (donate) requests with photos, status and a
  simulated Collection App sync log, event registration, FAQ, contact, and a lookup page
  for any request number (`#/ar/track`)
- demo state lives in `localStorage`; "simulate next stage" buttons stand in for the
  operator until the admin panel exists

**Step 4 — role-based administration (current):** `#/ar/admin` (also linked from the
demo ribbon). Pick a demo role; the two admin roles pass a two-step verification screen
(demo code `482913`).

| Role | Sees |
|---|---|
| ASEZA super admin | everything, read-only on daily operations; users and roles, vendor approval, audit log |
| CCEC operator | dashboard, orders, collection requests, products and stock, bookings, vendors, integrations, audit log |
| Approved vendor | their own products and stock, and the orders that include them |

Screens: dashboard (KPIs, charts with a table view, alerts, recent activity), orders,
collection requests (schedule, weigh, send to a workshop, with a Collection App sync log),
products (Arabic and English names, price, stock), bookings and registrations, vendor
approvals, integrations (Collection App, RT-CMS, payment gateway, email/SMS) with sandbox
test calls showing request and response, users and the permission matrix, and the audit
log. Everything the panel changes shows on the public site at once (same browser).

**Step 5 — circular entrepreneurs and the customer account (current):**

- `#/ar/entrepreneurs`: profiles of incubated projects, the incubation programme, and an
  application form. An application lands in the admin panel's vendor queue; once the
  operator approves it, the project appears on the public page with its own profile.
  Product pages link a vendor's pieces to its profile.
- `#/ar/account`: phone sign-in with a one-time code (demo code `270419`), then the
  visitor's purchases, collection requests, registrations and bookings, a personal impact
  summary, and saved details that pre-fill checkout and collection forms.

**Step 6 — full RFP coverage (current):** checked against the RFP (Annex 1-A sections, F01–F25,
sections 3.5–3.8). The demo guide at `#/ar/guide` (also in the demo ribbon) maps every
functional requirement to the screen that shows it, lists the demo roles and codes, and can
reset the demo data.

Added in this step: Our Impact dashboard, Innovation & Entrepreneurship (services, open
calls, success story, applications), seven dedicated workshop pages, site-wide search,
downloadable publications (PDF), an events calendar, privacy page with cookie consent,
newsletter sign-up, social sharing, quick-access services on the home page, order
cancellation and returns, discount codes and a featured collection, customer and admin
notifications, the "authorized staff" role, and admin screens for content (CMS with preview,
publishing, archiving and a media library), promotions and exportable reports.

## How it is put together

- **Vite + Vue 3** (`<script setup lang="ts">`), **vue-router** with hash history (deep
  links never 404 on GitHub Pages), **vue-i18n** (`src/i18n/ar.json`, `en.json`).
- **Tailwind CSS v4**. The provisional brand lives in one file,
  `src/styles/tokens.css`: swap its values when the approved CCEC identity arrives.
- **No backend.** Seed content is in `src/data/*.ts`; demo state (cart) is kept in
  `localStorage` (`src/stores/`).
- Fonts are self-hosted (`@fontsource-variable/kufam`, `@fontsource-variable/readex-pro`).
- Design records: `PRODUCT.md` (product truth), `DESIGN.md` (visual system),
  `.impeccable/` (direction contract, decision comps, review screenshots).

## Assets to replace before any real use

- `public/images/*` — representative Unsplash photos (see `CREDITS.md`).
- `public/media/*.webm` — illustrative films made from those photos; replace with the Centre's footage.
- `public/docs/*.pdf` — sample publications generated for the demo; replace with the Centre's documents.
- `public/logos/*.svg` — placeholders for the official ASEZA, UNDP and EU logos
  (keep the file names).

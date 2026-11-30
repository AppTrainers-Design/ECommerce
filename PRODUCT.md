# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + Vue 3 (`<script setup lang="ts">`) single-page app, vue-router (hash history), vue-i18n, Tailwind CSS v4. No backend: seed content in `src/data/`, mutable demo state (cart, orders, requests, registrations, audit log) in localStorage. Hosted on GitHub Pages and presented by link. Chosen with the user on 2026-11-30 ("light, done in about a day, uploaded to GitHub"); kept in plain Vue so it ports to the team's Nuxt 4 stack if the bid is won.

## Users

- **Primary — who the demo must convince:** the UNDP / ASEZA technical evaluation committee for the RFP "Design, Development, Implementation, Hosting, and Maintenance of an Integrated Website and E-Commerce Marketplace for the Creative Circular Economy Center (CCEC) in Aqaba". They open the demo from a link in the technical proposal, usually on a laptop while scoring, and browse it as if it were the live CCEC website; a phone comes out for QR traceability. A small side Demo Guide points them through the flows and maps screens to RFP requirements (confirmed by the user).
- **In-world users the site serves** (RFP Annex 1-A roles):
  - Shoppers: Aqaba residents and visitors buying refurbished, repaired, upcycled and limited-batch products.
  - Material donors: households, hotels, businesses and institutions requesting collection or donating materials.
  - Trainees and community: youth, women and entrepreneurs registering for training, events and facility bookings.
  - Approved vendors: artisans, trainees and incubated enterprises selling through the marketplace under CCEC operator control.
  - Administrators: ASEZA super-administrator (oversight), CCEC operator administrator (daily commerce and content), authorized CCEC staff.

## Product Purpose

The CCEC's official bilingual web presence and marketplace: it presents the Centre (seven vocational workshops, the 9Rs, facilities, three planned Satellite Collection Points), sells finished products made from recovered materials, and runs public services (collection and donation requests, training and event registration, facility booking, entrepreneurship), presenting verified RT-CMS environmental indicators and exchanging data with the Collection Application.

Demo success: within the first seconds the evaluator believes this bidder can deliver a **professional, ready-to-sell marketplace** (the user's stated priority, 2026-11-30), and then finds every RFP requirement demonstrated as a working screen or an honest simulation.

## Positioning

A marketplace where every product carries the story of the material it was made from: items link to RT-CMS identification records and QR traceability (donated material, the workshop that processed it, the finished piece, verified kilograms diverted and CO2e avoided). One-of-a-kind refurbished pieces (stock of one) sell beside limited batches and variants from approved Aqaba artisans. Rooted in Aqaba, owned by ASEZA, implemented by UNDP, funded by the European Union.

## Operating Context

- Scoring: 70% technical / 30% financial. Form 2 (website, e-commerce solution, methodology and architecture) carries 50 of the 100 technical points; section 8.3.1 asks for preliminary wireframes and mock-ups. Submission deadline: less than one week from 2026-11-30.
- Material-to-marketplace workflow (RFP 3.2): material source, collection request, CCEC reception, identification and processing, finished product, product registration and inventory, marketplace, customer order, payment, delivery or collection, transaction reporting.
- Commerce: approved Jordanian online payment gateway (card), bank transfer, cash on delivery; fulfilment by pickup at the CCEC or locally arranged delivery in Aqaba; currency JOD.
- The Collection Application and RT-CMS are procured separately and may not exist during implementation; simulated interfaces are an accepted, required demonstration path.

## Capabilities and Constraints

- Fully bilingual: Arabic is the default (RTL), English mirrors it (LTR); the language lives in the URL (`#/ar/...`, `#/en/...`).
- Required site sections (Annex 1-A): Home, About CCEC, Workshops and Services, E-Commerce Marketplace, Circular Entrepreneurs, Donate and Collect, Training and Events, Innovation and Entrepreneurship, Our Impact, News and Resources, Contact and Visit, User Account; plus role-based administration.
- Terminology: CCEC (Creative Circular Economy Centre), ASEZA (Aqaba Special Economic Zone Authority), SCCPs (Satellite Collection Points), RT-CMS (Real-Time Carbon Monitoring System), Collection Application, 9Rs.
- The platform presents RT-CMS carbon results and never calculates or alters them. Cardholder data never touches the site (hosted gateway).
- Demo constraints: no backend, light, deployable to GitHub Pages, built in about a day. Step 1 is a design gate: scaffold, shell and the Home page, reviewed by the user before the remaining pages.
- Undecided: the final CCEC brand identity (separate assignment), exact workshop names, SCCP locations, payment provider, the real product catalogue.

## Brand Commitments

- Official CCEC branding is being developed under a separate assignment; the demo uses a provisional identity whose colors and fonts live in one tokens file so the approved package can replace it.
- Visual constraint chosen by the user (2026-11-30): "Red Sea & Desert" — deep sea `#0F4C5C`, lagoon `#1E8A8A`, sand `#E9DCC6`, coral `#E2725B`, paper `#FBF8F3`.
- Partner visibility: ASEZA institutional identity and UNDP / EU project visibility are required; official logo files are not on hand, so placeholders hold their places.
- Anti-references (user, 2026-11-30): the recycled eco template (green leaves, recycling-arrow icons, globe imagery); visual excess (too much motion, color or effects, which erodes trust).
- The demo is labelled as a prototype for proposal evaluation and never presents itself as the official site.

## Evidence on Hand

- None yet from the client or the bidder (confirmed 2026-11-30): no CCEC photographs, no real products, no official logos, no bidder name or logo.
- Usable RFP facts: seven specialized vocational workshops, three planned SCCPs, the 9Rs, the social-enterprise operator model, payment and fulfilment options, the indicator types RT-CMS reports (material recovery, diversion, avoided emissions).
- Everything else (product names and prices, vendors, events, indicator values, order numbers) is synthetic demonstration data and is labelled as such. Photography is representative free-license stock, credited in `CREDITS.md`, to be replaced.
- Never fabricate: testimonials, partner endorsements, real impact figures, the bidder's credentials, or any figure from the financial offer.

## Product Principles

1. **Shop first, provenance always.** The marketplace leads the first impression; every product still proves where its material came from.
2. **Arabic-first, never translated-feeling.** RTL is the primary composition and English mirrors it, not the reverse.
3. **Demonstrate, don't describe.** Each RFP requirement is visible as a working screen or an honestly labelled simulation, mapped for the evaluator.
4. **An honest prototype.** Synthetic data and integrations say so; nothing claims to be official.
5. **Swappable identity.** Brand lives in tokens and content lives in data files, so the approved identity and real catalogue drop in without redesign.

## Accessibility & Inclusion

WCAG 2.2 Level AA (RFP T05). Full RTL/LTR parity, phone-first QR traceability, keyboard navigation, visible focus, and respect for reduced-motion preferences.

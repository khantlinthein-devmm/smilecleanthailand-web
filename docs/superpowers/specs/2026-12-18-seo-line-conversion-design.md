# Design Spec: SEO Growth & LINE Conversion Funnel (Approach B)

**Date:** 2026-12-18
**Project:** `smilecleanthailand-web` (Next.js 16.5 / React 19 / Tailwind CSS v4)
**Status:** Approved 2026-12-18 ("เอาเลย")

## Decisions Recorded at Approval
- **Scope:** Phase 1 and Phase 2 are both in this milestone (Phase 1 ships first).
- **VAT / Tax Invoice:** Owner confirmed by approving; the existing claim in `PricingSection.tsx` (quotation, receipt and tax invoice for companies) stays and is reused in the B2B trust block.
- **Before/After photos:** Not supplied yet. `BEFORE_AFTER` stays `[]`; `BeforeAfterSection` already returns `null` when empty. Populating it is a follow-up asset drop.
- **Estimator pricing (builder-check finding):** All estimator prices are computed from `src/lib/rates.ts` (`WEEKLY_RATES`, `weeklyVisitPrice`, `CONDO_RATES`) and `SERVICE_STARTING_PRICES`; no hardcoded price list. Weekly = hourly × hours (Condo ฿280, Office ฿300); House has no weekly rate, so House + Weekly uses the condo hourly rate and is labelled "estimate". One-time/Deep show "from ฿X" starting prices.

---

## 1. Intent & Why

Smile Clean Thailand wants to increase **organic search rankings (SEO)** and **LINE chat inquiries / bookings** with a clear split by audience:

- **Organic Search (Google SEO):** Primary target is **Thai customers**, **companies/offices**, and **condo residents/juristic offices**, with **Weekly Cleaning (`weekly-cleaning`, แม่บ้านรายสัปดาห์ ฿280/hr)** as the flagship recurring service.
- **Paid / Social Traffic (Facebook):** **Foreigners/Expats** primarily arrive from **Facebook** rather than Google Search. When they land on `/en` (or `/th`), the site must convert them immediately into **WhatsApp / LINE** inquiries and fire accurate ad conversion events.

Currently, the site already has a solid technical foundation (`sitemap.ts`, `robots.ts` welcoming AI crawlers, `llms.txt`, `JsonLd` schemas, `MobileCtaBar`, `BookingWizard`, and `SERVICE_META_OVERRIDES` for 4 Thai services), but leaves major conversion and SEO gaps on the table:
1. LINE buttons open `https://lin.ee/xHXjraz` directly without pre-filled context (service, frequency, room/office size), forcing users to re-explain what they want.
2. There is no interactive quick estimator on the homepage/service pages tailored to **weekly cleaning** (condo vs. office, hours/frequency, instant estimated price -> send straight to LINE).
3. `Analytics.tsx` supports GA4 and LINE Tag, but has **no Meta Pixel** support for tracking Facebook-driven foreign/Thai leads.
4. `SERVICE_META_OVERRIDES` in `src/app/[lang]/services/[slug]/page.tsx` only covers 4 Thai services (`weekly-cleaning`, `deep-cleaning`, `air-condition-services`, `junk-removal`), missing `condo-cleaning`, `office-cleaning`, `house-cleaning`, `move-in-move-out`, and `after-renovation`.
5. `AreasSection.tsx` lists 11+ Bangkok areas as non-clickable cards; there are no indexable local landing pages (`/[lang]/areas/[slug]`).
6. `BEFORE_AFTER` in `src/data.ts` is currently empty (`[]`), leaving proof-of-work visual comparison unused.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **Increase LINE & WhatsApp conversion rate** from both organic Thai visitors and Facebook-referred expat visitors via a quick-estimate + pre-filled LINE `oaMessage` flow.
- **Spotlight Weekly Cleaning (`weekly-cleaning`)** as the primary recurring offer for condos and offices (฿280/cleaner/hr, 3-hour minimum = ฿840/visit, supplies & equipment included).
- **Capture Thai Local & Service SEO** across core service pages (`condo-cleaning`, `office-cleaning`, `weekly-cleaning`, `deep-cleaning`, `move-in-move-out`, `after-renovation`) and key Bangkok area pages.
- **Enable Facebook Ad Optimization** by adding optional Meta Pixel tracking (`NEXT_PUBLIC_FB_PIXEL_ID`) on page views and LINE/WhatsApp/booking conversion events.

### Non-Goals
- Building a full online payment gateway / credit card checkout (bookings close via LINE / WhatsApp / `/api/booking`).
- Creating thin programmatic pages for every single BTS station or sub-soi in Bangkok.
- Rewriting the 3D bubbles, visual theme, or multi-language routing architecture (`en`, `th`, `my`, `zh`, `ru`).

### Anti-Goals
- **Do not make unverified legal/tax claims** (e.g., claiming VAT 7% Tax Invoice issuance unless confirmed by the business owner; use verified wording such as ใบเสนอราคา / quotation and ใบเสร็จรับเงิน / receipt until VAT status is confirmed).
- **Do not create duplicate/thin area pages** that only swap the district name; each area page must include distinct neighborhood context (building types, transit/travel notes, recommended services, localized FAQs, and schema).
- **Do not degrade Core Web Vitals** (preserve `experimental.inlineCss`, `lazyOnload` analytics, and mobile-first performance).

---

## 3. Approaches Considered

| Approach | Summary | Trade-offs | Decision |
| :--- | :--- | :--- | :--- |
| **A. Quick-Win Conversion & On-Page SEO** | Pre-filled LINE quote estimator, Meta Pixel, and complete Thai service meta overrides only. | Fastest to ship; improves conversion on existing traffic, but does not expand local search footprint. | Rejected as standalone |
| **B. Full Funnel (2 Phases)** | **Phase 1:** Quick estimator + pre-filled LINE/WhatsApp + Meta Pixel + Thai service & B2B/weekly SEO polish. **Phase 2:** Curated Bangkok Area Landing Pages + Before/After proof + Thai SEO blog posts. | More work than A and needs real Before/After photos (or graceful fallback), but delivers immediate LINE conversions *and* long-term local SEO growth. | **Selected** |
| **C. Content & Local SEO Heavy** | Mass-generate district/BTS pages and blog posts without fixing the LINE quote flow or Meta Pixel. | Higher traffic potential later, but leaks conversions today and risks thin-content penalties. | Rejected |

---

## 4. Architecture & Implementation Design

### Phase 1: Conversion Funnel & On-Page SEO Polish

#### 1.1 Pre-filled LINE & WhatsApp Link Builder (`src/lib/channels.ts` / `src/lib/site.ts`)
- Add a pure helper `buildLineMessageUrl(message: string)` using `https://line.me/R/oaMessage/${LINE_ID}/?${encodeURIComponent(message)}` (with fallback to `LINE_URL` when no message is supplied) and `buildWhatsAppUrl(message?: string)` using `https://wa.me/${WHATSAPP_NUMBER}?text=...`.
- Update primary conversion buttons (`CtaBand`, `PricingSection`, `BookingWizard`, service detail pages, and `MobileCtaBar` where contextual) to pass structured pre-filled messages (e.g., service name, property type, frequency, estimated price).

#### 1.2 Interactive Weekly & Quick Quote Estimator (`src/components/QuickQuoteEstimator.tsx`)
- Embedded in the homepage (near/above `PricingSection`) and highlighted on `/[lang]/services/weekly-cleaning` and `/[lang]/services/office-cleaning`.
- **Inputs (3 taps max):**
  1. Property / Client Type: Condo (`คอนโด`), House (`บ้าน`), Office / Company (`ออฟฟิศ / บริษัท`).
  2. Service Focus: Weekly Maid (`แม่บ้านรายสัปดาห์` — default selected), One-time / Basic (`ทำความสะอาดทั่วไป`), Big Cleaning (`Deep Cleaning`).
  3. Size / Hours: e.g. `3 ชม. (฿840)` / `4 ชม. (฿1,120)` / `6 ชม. (฿1,680)` / `รายเดือน (ประเมินราคาพิเศษ)` based on `RATE_TEXT` & `SERVICE_STARTING_PRICES`.
- **Output:** Instant estimated price range + 1-click **"ส่งรายละเอียดเข้า LINE เพื่อจองคิว"** (for `th`) or **"Send Quote to WhatsApp / LINE"** (for `en`/Facebook expat visitors).
- Fires `trackEvent("quick_quote_click", "conversion", `${service}_${propertyType}`)` on click.

#### 1.3 Meta Pixel & Conversion Tracking (`src/components/Analytics.tsx`)
- Add optional `NEXT_PUBLIC_FB_PIXEL_ID` script loading with `strategy="lazyOnload"` (matching existing `GA_ID` and `LINE_TAG_ID` pattern).
- Extend `trackEvent(action, category, label)` to also fire `window.fbq("track", "Contact", ...)` or `window.fbq("track", "Lead", ...)` for `click_line`, `click_whatsapp`, `click_call`, `booking_submit`, and `quick_quote_click`.

#### 1.4 Thai On-Page SEO & Weekly/B2B Positioning
- Complete `SERVICE_META_OVERRIDES.th` in `src/app/[lang]/services/[slug]/page.tsx` for all core services:
  - `weekly-cleaning` (highlight แม่บ้านรายสัปดาห์ คอนโด/ออฟฟิศ เริ่มต้น ฿280/ชม.)
  - `condo-cleaning` (ทำความสะอาดคอนโด กรุงเทพฯ รายครั้ง & รายสัปดาห์)
  - `office-cleaning` (รับทำความสะอาดออฟฟิศ สำนักงาน รายสัปดาห์/รายเดือน ออกใบเสนอราคาได้)
  - `house-cleaning` (ทำความสะอาดบ้าน กรุงเทพฯ ทีมมืออาชีพ)
  - `move-in-move-out` (ทำความสะอาดก่อนย้ายเข้า-ย้ายออก คืนเงินมัดจำ)
  - `after-renovation` (Big Cleaning หลังรีโนเวท เก็บฝุ่นปูน-คราบสี)
- Add B2B / Condo Juristic trust block on `office-cleaning` and `weekly-cleaning` service pages (quotation/receipt availability, consistent team assignment, supplies included, On Nut base coverage).

---

### Phase 2: Local Area Landing Pages, Proof & Content

#### 2.1 Curated Bangkok Area Landing Pages (`src/app/[lang]/areas/[slug]/page.tsx`)
- Define structured area data in `src/lib/areas.ts` (or `src/data.ts`) for **6 high-priority Bangkok zones** derived from `dict.areas.list`:
  1. `sukhumvit-asok-phrom-phong` (สุขุมวิท – อโศก – พร้อมพงษ์)
  2. `thong-lo-ekkamai` (ทองหล่อ – เอกมัย)
  3. `on-nut-phra-khanong` (อ่อนนุช – พระโขนง)
  4. `bang-na` (บางนา)
  5. `sathorn-silom` (สาทร – สีลม)
  6. `rama-9-ratchada` (พระราม 9 – รัชดา)
- Each area page includes:
  - Localized `pageMeta` + `alternatesFor` + `breadcrumbSchema` + `faqSchema` (area-specific FAQs).
  - Tailored neighborhood copy (condo density, office hubs, travel time from On Nut base, transport fee clarity).
  - Featured services in that area (leading with `weekly-cleaning`, `condo-cleaning`, `office-cleaning`) + `QuickQuoteEstimator` pre-tagged with the area name.
- Update `AreasSection.tsx` so each listed area links to its corresponding `/[lang]/areas/[slug]` page (or nearest zone), and include all localized area URLs in `src/app/sitemap.ts`.

#### 2.2 Before / After Proof & Thai SEO Blog (`src/data.ts`, `BeforeAfterSection.tsx`)
- Populate `BEFORE_AFTER` in `src/data.ts` with real before/after image pairs (condo kitchen, bathroom grout, office pantry/floor) once assets are placed in `public/`, or keep `BeforeAfterSection` cleanly guarded if assets are pending.
- Add 2–3 high-intent Thai blog posts in `POSTS` (`src/data.ts`) targeting weekly cleaning & condo/office buyers, with contextual internal links to `/th/services/weekly-cleaning`, `/th/services/office-cleaning`, and `/th/booking`.

---

## 5. Open Decisions & What's Left to the Builder

### Business Confirmation Needed Before Copy Finalization
Resolved — see "Decisions Recorded at Approval" at the top.

### Left to the Builder
- Exact Tailwind styling, spacing, and animations for `QuickQuoteEstimator` and `areas/[slug]/page.tsx` consistent with existing `card`, `btn`, and `Reveal` components.
- Exact Thai/EN/MY/ZH/RU dictionary keys (for non-TH/EN locales, keep existing fallback pattern if full translations are deferred).
- Unit/build verification (`npm run lint`, `npm run build`, and checking rendered JSON-LD & pre-filled LINE URLs).

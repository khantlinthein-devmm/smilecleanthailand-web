# SEO Growth & LINE Conversion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn more Thai/B2B Google visitors and Facebook-referred expats into LINE/WhatsApp chats (weekly maid service first), and grow Thai local search coverage with curated area pages.

**Architecture:** Pure, unit-tested helpers in `src/lib/` (quote pricing + pre-filled chat messages, Meta Pixel event mapping, area data) feed thin React components. Prices always come from `src/lib/rates.ts` / `SERVICE_STARTING_PRICES`. Chat links reuse the existing `channelHref()` in `src/lib/channels.ts`. Area pages are a new static route `src/app/[lang]/areas/[slug]` for `th` and `en` only.

**Tech Stack:** Next.js 16.5 App Router, React 19, TypeScript 5, Tailwind CSS v4, Node 24 `node:test` + `tsx` (new dev dependency, test runner only).

**Spec:** `docs/superpowers/specs/2026-12-18-seo-line-conversion-design.md`

## Global Constraints

- No hardcoded prices in components: every ฿ figure comes from `WEEKLY_RATES`, `weeklyVisitPrice`, `CONDO_RATES`, `WEEKLY_HOUR_CHOICES` (`src/lib/rates.ts`) or `SERVICE_STARTING_PRICES` (`src/lib/site.ts`).
- Weekly rates: Condo ฿280/hr, Office ฿300/hr, minimum 3 hours. House has no weekly rate → use condo hourly and mark as estimate.
- Every estimate shown to users carries the existing note text `RATE_TEXT[locale].bkEstimateNote` (transport extra, team confirms final price).
- LINE links: `channelHref("line", message, subject)`; WhatsApp: `channelHref("whatsapp", ...)`. No new URL builders.
- Analytics scripts load with `strategy="lazyOnload"` and only when their env var is set (`NEXT_PUBLIC_FB_PIXEL_ID` new).
- New UI copy: full `th` and `en`; `my`/`zh`/`ru` fall back to `en` text for new strings.
- Area pages exist only for `th` and `en`; other locales `notFound()` and are excluded from sitemap/hreflang.
- Tax-invoice wording: reuse the existing `PricingSection.tsx` line ("ออกใบเสนอราคา ใบเสร็จ และใบกำกับภาษีถูกต้องสำหรับนิติบุคคล" / "Official quotations, receipts & tax invoices available for companies"). No new tax claims.
- `BEFORE_AFTER` stays `[]` (photos pending).
- Do not touch `next.config.ts` performance flags, 3D bubbles, or locale routing in `src/proxy.ts`.

## Review Focus

- Office + Weekly selected → price must be ฿900 for 3h (฿300 rate), never ฿840. Test in Task 1.
- House + Weekly → estimate uses condo rate and `isEstimate === true`; message says "ประมาณ"/"approx.". Test in Task 1.
- Thai text in pre-filled LINE message must survive URL encoding (round-trip decode equals input). Test in Task 1.
- Pixel absent (`window.fbq` undefined) → `trackEvent` must not throw and GA/LINE Tag still fire. Test in Task 2.
- Unknown/legacy area name in `dict.areas.list` (e.g. "Sathorn" when no exact slug) → `AreasSection` links to the nearest zone or renders plain text, never a 404 link. Test in Task 5.

---

### Task 1: Test harness + quote helper

**Files:**
- Modify: `package.json` (add `"test": "node --import tsx --test \"src/**/*.test.ts\""`, devDependency `tsx`)
- Create: `src/lib/quote.ts`
- Test: `src/lib/quote.test.ts`

**Interfaces:**
- Produces:
  - `type PropertyType = "condo" | "house" | "office"`
  - `type ServiceFocus = "weekly" | "basic" | "deep"`
  - `type QuoteInput = { property: PropertyType; focus: ServiceFocus; hours: number; area?: string }`
  - `type Quote = { price: number; isFrom: boolean; isEstimate: boolean; serviceSlug: string }`
  - `computeQuote(input: QuoteInput): Quote`
  - `quoteMessage(input: QuoteInput, quote: Quote, locale: Locale): string`
  - `hourChoices(focus: ServiceFocus): number[]` (weekly → `WEEKLY_HOUR_CHOICES`, else `[]`)

- [ ] **Step 1: Install runner** — `npm i -D tsx`, add the `test` script.
- [ ] **Step 2: Write failing tests** in `src/lib/quote.test.ts`:

```ts
test("condo weekly 3h = 840", () => assert.deepEqual(computeQuote({ property: "condo", focus: "weekly", hours: 3 }), { price: 840, isFrom: false, isEstimate: false, serviceSlug: "weekly-cleaning" }));
test("office weekly 3h = 900", () => assert.equal(computeQuote({ property: "office", focus: "weekly", hours: 3 }).price, 900));
test("office weekly 4h = 1200", () => assert.equal(computeQuote({ property: "office", focus: "weekly", hours: 4 }).price, 1200));
test("house weekly uses condo rate, flagged estimate", () => { const q = computeQuote({ property: "house", focus: "weekly", hours: 3 }); assert.equal(q.price, 840); assert.equal(q.isEstimate, true); });
test("hours below minimum clamp to 3", () => assert.equal(computeQuote({ property: "condo", focus: "weekly", hours: 1 }).price, 840));
test("condo basic = from 1000", () => assert.deepEqual(computeQuote({ property: "condo", focus: "basic", hours: 0 }), { price: 1000, isFrom: true, isEstimate: false, serviceSlug: "condo-cleaning" }));
test("condo deep = from 1400", () => assert.equal(computeQuote({ property: "condo", focus: "deep", hours: 0 }).price, 1400));
test("house basic = from 1100 (house-cleaning)", () => assert.equal(computeQuote({ property: "house", focus: "basic", hours: 0 }).serviceSlug, "house-cleaning"));
test("office basic/deep = from 1500 (office-cleaning)", () => assert.equal(computeQuote({ property: "office", focus: "deep", hours: 0 }).price, 1500));
test("th message mentions service, hours, price, area", () => { const i = { property: "condo", focus: "weekly", hours: 4, area: "อ่อนนุช" } as const; const m = quoteMessage(i, computeQuote(i), "th"); for (const s of ["แม่บ้านรายสัปดาห์", "คอนโด", "4 ชั่วโมง", "฿1,120", "อ่อนนุช"]) assert.ok(m.includes(s), s); });
test("estimate message says approx", () => { const i = { property: "house", focus: "weekly", hours: 3 } as const; assert.match(quoteMessage(i, computeQuote(i), "en"), /approx/i); });
test("thai message survives URL round trip", () => { const i = { property: "condo", focus: "weekly", hours: 3 } as const; const m = quoteMessage(i, computeQuote(i), "th"); assert.equal(decodeURIComponent(encodeURIComponent(m)), m); });
```

- [ ] **Step 3: Run** `npm test` → FAIL (module not found).
- [ ] **Step 4: Implement `src/lib/quote.ts`.** Weekly: `weeklyVisitPrice(rate, 1, max(hours, WEEKLY_MIN_HOURS))`, rate from `WEEKLY_RATES` (`house` → `condo`). Basic/deep: condo → `CONDO_RATES` general/deep price; house → `SERVICE_STARTING_PRICES["house-cleaning"]` (basic) / `["deep-cleaning"]` (deep); office → `SERVICE_STARTING_PRICES["office-cleaning"]`. Format ฿ with `toLocaleString("en-US")`. Message templates (th): `สวัสดีค่ะ สนใจบริการ{service} ({property}) {hours} ชั่วโมง ราคาประเมิน{ประมาณ }฿{price}/ครั้ง{ ย่าน{area}} จากหน้าเว็บ ขอเช็กคิวว่างค่ะ`; en equivalent with "approx." when estimate; other locales use en.
- [ ] **Step 5: Run** `npm test` → PASS.
- [ ] **Step 6: Commit** `feat: add quote pricing and pre-filled chat message helper`.

---

### Task 2: Meta Pixel + conversion event mapping

**Files:**
- Create: `src/lib/pixel.ts`
- Modify: `src/components/Analytics.tsx`
- Test: `src/lib/pixel.test.ts`

**Interfaces:**
- Produces: `fbEventFor(action: string): "Contact" | "Lead" | null` — `click_line`, `click_whatsapp`, `click_call`, `booking_chat_click`, `quick_quote_click` → `"Contact"`; `booking_submit` → `"Lead"`; else `null`.
- `trackEvent(action, category, label?)` signature unchanged; additionally calls `window.fbq("track", evt, { content_category: category, content_name: label })` when `fbEventFor(action)` is non-null and `window.fbq` is a function.

- [ ] **Step 1: Failing tests:** each mapped action returns the right event; `"page_scroll"` → `null`; calling `trackEvent("click_line","x")` with a stub `globalThis.window = { gtag: spy }` and no `fbq` does not throw and calls `gtag` once; with `fbq` stub it is called with `("track","Contact", …)`.
- [ ] **Step 2: Run** `npm test` → FAIL.
- [ ] **Step 3: Implement** `pixel.ts`; in `Analytics.tsx` add `fbq?` to the `Window` declaration, read `NEXT_PUBLIC_FB_PIXEL_ID`, render the standard Meta Pixel base snippet (`fbq('init', id); fbq('track','PageView')`) via `<Script id="fb-pixel" strategy="lazyOnload">` only when set. Move `trackEvent` body to use `fbEventFor` (importable by tests: keep `trackEvent` exported from `Analytics.tsx`; test imports it from there).
- [ ] **Step 4: Run** `npm test` → PASS.
- [ ] **Step 5: Commit** `feat: add optional Meta Pixel with Contact/Lead events`.

---

### Task 3: QuickQuoteEstimator component + placement

**Files:**
- Create: `src/components/QuickQuoteEstimator.tsx` (`"use client"`)
- Create: `src/lib/quoteText.ts` (UI strings `Record<Locale, {...}>`, th + en written, my/zh/ru = en)
- Modify: `src/app/[lang]/page.tsx` (insert directly above `<PricingSection …>`)
- Modify: `src/app/[lang]/services/[slug]/page.tsx` (render after the hero when `slug` is `weekly-cleaning` or `office-cleaning`, with `defaultProperty` `"condo"` / `"office"`)

**Interfaces:**
- Consumes: `computeQuote`, `quoteMessage`, `hourChoices` (Task 1); `trackEvent` (Task 2); `channelHref` (`src/lib/channels.ts`); `RATE_TEXT[locale].bkEstimateNote`.
- Produces: `<QuickQuoteEstimator lang: Locale; defaultProperty?: PropertyType; defaultFocus?: ServiceFocus; area?: string />` (defaults `"condo"`, `"weekly"`).

- [ ] **Step 1: Implement.** Three button groups (property, focus, hours — hours group hidden unless focus is weekly). Price line shows `฿{price}` with "เริ่มต้น"/"from" prefix when `isFrom`, "ประมาณ"/"approx." when `isEstimate`, then `bkEstimateNote`. Primary button: `th` → LINE (`channelHref("line", msg, "")`), label "ส่งรายละเอียดเข้า LINE เพื่อจองคิว"; non-`th` → WhatsApp primary, label "Send this quote on WhatsApp", plus secondary LINE button. Both `target="_blank" rel="noopener noreferrer"` and `onClick={() => trackEvent("quick_quote_click", "conversion", `${focus}_${property}`)}`. Reuse existing `card`, `btn`, `Reveal` classes.
- [ ] **Step 2: Verify** `npm run lint` → 0 errors; `npm run dev`, open `/th` and `/th/services/office-cleaning`: Office+Weekly+3h shows ฿900; LINE button href starts `https://line.me/R/oaMessage/%40smileclean/?`.
- [ ] **Step 3: Commit** `feat: add quick quote estimator with pre-filled LINE/WhatsApp`.

---

### Task 4: Contextual pre-filled LINE buttons

**Files:**
- Modify: `src/components/CtaBand.tsx`, `src/components/MobileCtaBar.tsx`, `src/app/[lang]/services/[slug]/page.tsx`
- Modify: `src/lib/quote.ts` (+ test in `src/lib/quote.test.ts`)

**Interfaces:**
- Produces: `contactMessage(locale: Locale, serviceTitle?: string): string` in `quote.ts` — th: `สวัสดีค่ะ สนใจบริการ{serviceTitle ?? "ทำความสะอาด"} จากหน้าเว็บ ขอประเมินราคาค่ะ`; en: `Hi, I'm interested in {serviceTitle ?? "your cleaning service"} (from your website). Could I get a quote?`.
- `CtaBand` gains optional prop `serviceTitle?: string`; `MobileCtaBar` unchanged props (generic message).

- [ ] **Step 1: Failing test:** `contactMessage("th","แม่บ้านรายสัปดาห์")` includes `"แม่บ้านรายสัปดาห์"`; `contactMessage("en")` includes `"your cleaning service"`.
- [ ] **Step 2: Run** `npm test` → FAIL; implement; → PASS.
- [ ] **Step 3: Replace `LINE_URL` hrefs** in the three files with `channelHref("line", contactMessage(lang, serviceTitle), "")` (WhatsApp hrefs in `MobileCtaBar` likewise with `channelHref("whatsapp", …)`). Service page passes `t.title` to `CtaBand`. Keep existing `trackEvent` calls; add `trackEvent("click_line", "cta_band")` to `CtaBand` (make the LINE anchor a tiny client child component if needed, since `CtaBand` is a server component).
- [ ] **Step 4: Verify** `npm run lint` clean; `/th/services/weekly-cleaning` CTA band LINE href decodes to a message containing "แม่บ้านรายสัปดาห์".
- [ ] **Step 5: Commit** `feat: pre-fill service context in LINE and WhatsApp CTAs`.

---

### Task 5: Thai service SEO + B2B trust block

**Files:**
- Modify: `src/app/[lang]/services/[slug]/page.tsx` (`SERVICE_META_OVERRIDES.th`, `SERVICE_META_OVERRIDES.en["weekly-cleaning"]`/`["office-cleaning"]`)
- Create: `src/components/B2BTrust.tsx`

**Interfaces:**
- Produces: `<B2BTrust lang: Locale />` — 4 bullet cards; rendered on `weekly-cleaning` and `office-cleaning` pages after the rate details.

- [ ] **Step 1: Add/replace `th` overrides** (title ≤ 60 chars, description ≤ 155 chars, keyword first):
  - `weekly-cleaning`: "แม่บ้านรายสัปดาห์ คอนโด ออฟฟิศ กรุงเทพฯ ฿280/ชม. | Smile Clean"
  - `condo-cleaning`: "ทำความสะอาดคอนโด กรุงเทพฯ เริ่มต้น ฿1,000 | Smile Clean"
  - `office-cleaning`: "รับทำความสะอาดออฟฟิศ สำนักงาน กรุงเทพฯ | Smile Clean"
  - `house-cleaning`: "ทำความสะอาดบ้าน กรุงเทพฯ เริ่มต้น ฿1,100 | Smile Clean"
  - `move-in-move-out`: "ทำความสะอาดก่อนย้ายเข้า-ย้ายออก กรุงเทพฯ | Smile Clean"
  - `after-renovation`: "ทำความสะอาดหลังรีโนเวท เก็บฝุ่นปูน กรุงเทพฯ | Smile Clean"
  - Descriptions: builder writes, must mention price source value where one exists and "จองผ่าน LINE".
- [ ] **Step 2: Implement `B2BTrust`.** Bullets (th): the existing tax-invoice line verbatim; "แม่บ้านชุดเดิมเมื่อตารางเอื้ออำนวย"; "รวมอุปกรณ์และน้ำยาตามขอบเขตงาน"; "แพ็กเกจรายสัปดาห์/รายเดือน ปรับตามพื้นที่". en: matching lines (tax line verbatim from `PricingSection.tsx:389`). Bullets 2–3 reuse `RATE_TEXT[locale].benefits` strings where identical.
- [ ] **Step 3: Verify** `npm run build` succeeds; view-source of `/th/services/office-cleaning` shows the new `<title>`.
- [ ] **Step 4: Commit** `feat(seo): complete Thai service meta and add B2B trust block`.

---

### Task 6: Area data module

**Files:**
- Create: `src/lib/areas.ts`
- Test: `src/lib/areas.test.ts`

**Interfaces:**
- Produces:
  - `type AreaText = { name: string; title: string; description: string; intro: string[]; buildings: string; travel: string; faqs: { q: string; a: string }[] }`
  - `type Area = { slug: string; aliases: string[]; featuredServices: string[]; th: AreaText; en: AreaText }`
  - `AREAS: Area[]` with slugs `sukhumvit-asok-phrom-phong`, `thong-lo-ekkamai`, `on-nut-phra-khanong`, `bang-na`, `sathorn-silom`, `rama-9-ratchada`
  - `AREA_LOCALES = ["th", "en"] as const`
  - `areaForName(name: string): Area | undefined` — case-insensitive match against `aliases` (aliases hold every TH and EN spelling from `dict.areas.list`, e.g. `["Sukhumvit","สุขุมวิท","Asok","อโศก","Phrom Phong","พร้อมพงษ์"]`).

- [ ] **Step 1: Failing tests:** 6 areas, unique slugs; every `featuredServices[0] === "weekly-cleaning"` and all entries exist in `SERVICES`; each `th`/`en` has ≥ 2 intro paragraphs and ≥ 3 FAQs; no two areas share an identical `intro[0]` or `travel` string (anti-thin-content); `areaForName("อ่อนนุช")?.slug === "on-nut-phra-khanong"`; `areaForName("Sathorn")?.slug === "sathorn-silom"`; `areaForName("Nowhere") === undefined`; every name in the `en` and `th` `dict.areas.list` either resolves or is in an explicit `UNMAPPED_AREAS` export (test prints which).
- [ ] **Step 2: Run** `npm test` → FAIL.
- [ ] **Step 3: Write content.** Each area: real neighborhood specifics (main BTS/MRT stations, typical condo vs office mix, travel note relative to the On Nut base and `TRANSPORT_FEES` bands without promising a fee), 3 local FAQs (e.g. "มีค่าเดินทางไหมถ้าอยู่{area}", "รับแม่บ้านรายสัปดาห์ออฟฟิศในย่าน{area}ไหม").
- [ ] **Step 4: Run** `npm test` → PASS.
- [ ] **Step 5: Commit** `feat: add curated Bangkok area data`.

---

### Task 7: Area landing pages, sitemap, area links

**Files:**
- Create: `src/app/[lang]/areas/[slug]/page.tsx`
- Modify: `src/app/sitemap.ts`, `src/components/AreasSection.tsx`

**Interfaces:**
- Consumes: `AREAS`, `AREA_LOCALES`, `areaForName` (Task 6); `QuickQuoteEstimator` (Task 3) with `area={t.name}`; `pageMeta`, `breadcrumbSchema`, `faqSchema`, `JsonLd`, `CtaBand`, `HowItWorks`.
- `AreasSection` gains prop `lang: Locale` (update all call sites).

- [ ] **Step 1: Page.** `generateStaticParams` → `AREA_LOCALES × AREAS`. Non-`th`/`en` or unknown slug → `notFound()`. Metadata via `pageMeta(locale, `/areas/${slug}`, t.title, t.description)` then override `alternates.languages` to only `th`, `en`, `x-default` (→ en). Body: `PageHero`, intro paragraphs, buildings/travel block, featured service cards linking `/${lang}/services/${slug}` with "from ฿" from `SERVICE_STARTING_PRICES`, `QuickQuoteEstimator`, FAQ list, `CtaBand`. JSON-LD: breadcrumb (Home › Areas name) + FAQ.
- [ ] **Step 2: Sitemap.** Append `AREAS × AREA_LOCALES` entries, `priority: 0.7`, `changeFrequency: "monthly"`, `alternates.languages` th/en only.
- [ ] **Step 3: AreasSection.** For each name: `areaForName(name)` → when `lang` is th/en and found, wrap the card in `<Link href={`/${lang}/areas/${area.slug}`}>`; otherwise render the existing plain card.
- [ ] **Step 4: Verify** `npm run build` passes and lists 12 area routes; `/zh/areas/bang-na` returns 404; `/th` areas grid "อ่อนนุช" links to `/th/areas/on-nut-phra-khanong`; `sitemap.xml` contains `/th/areas/sathorn-silom`.
- [ ] **Step 5: Commit** `feat(seo): add Bangkok area landing pages`.

---

### Task 8: Thai weekly/B2B blog posts

**Files:**
- Modify: `src/data.ts` (`POSTS`)

- [ ] **Step 1: Add 3 posts** (th required, en optional), `date: "2026-12-18"`, existing `/services/*.webp` images, `relatedServices` set:
  - `weekly-maid-condo-bangkok-price` — "จ้างแม่บ้านรายสัปดาห์ คอนโด กรุงเทพฯ ราคาเท่าไหร่" → `["weekly-cleaning","condo-cleaning"]`; prices quoted must equal `rates.ts` values (฿280/hr, 3 h min = ฿840, 2 cleaners −฿30).
  - `office-cleaning-checklist-bangkok` — "เช็กลิสต์จ้างแม่บ้านทำความสะอาดออฟฟิศ" → `["office-cleaning","weekly-cleaning"]`.
  - `weekly-vs-one-time-cleaning` — "แม่บ้านรายสัปดาห์ vs ทำความสะอาดรายครั้ง เลือกแบบไหนคุ้ม" → `["weekly-cleaning","deep-cleaning"]`.
  Each body ends with a paragraph pointing to LINE @smileclean.
- [ ] **Step 2: Verify** `npm run build` passes; `/th/blog/weekly-maid-condo-bangkok-price` renders and its related-service links resolve; post URLs appear in `sitemap.xml`.
- [ ] **Step 3: Commit** `content: add Thai weekly maid and office cleaning posts`.

---

### Task 9: Final verification

- [ ] **Step 1:** `npm test` → all pass.
- [ ] **Step 2:** `npm run lint` → 0 errors.
- [ ] **Step 3:** `npm run build` → success, no new warnings about dynamic rendering on area/service pages.
- [ ] **Step 4:** Validate JSON-LD of `/th/areas/on-nut-phra-khanong` and `/th/services/weekly-cleaning` (paste HTML into Google Rich Results Test or check `<script type="application/ld+json">` parses with `JSON.parse`).
- [ ] **Step 5:** Note for owner in commit/PR description: set `NEXT_PUBLIC_FB_PIXEL_ID` in Vercel to enable Pixel; add Before/After photos to `public/` + `BEFORE_AFTER` when ready.

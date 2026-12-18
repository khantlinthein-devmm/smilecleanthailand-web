# SEO & CTR Expansion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Maximize organic Google rankings and click-through rate (CTR) across all Thai service pages, cover 100% of listed Bangkok/Samut Prakan zones in `dict.areas.list`, fix area metadata/breadcrumb polish, and add 3 problem-focused Thai blog posts.

**Architecture:** Extend existing `SERVICE_META_OVERRIDES` in `src/app/[lang]/services/[slug]/page.tsx`, `AREAS` in `src/lib/areas.ts`, `areas/[slug]/page.tsx`, and `POSTS` in `src/data.ts`. All prices match `src/lib/site.ts`, `src/lib/rates.ts`, and `src/components/PricingSection.tsx`.

**Tech Stack:** Next.js 16.5 App Router, TypeScript 5, Node `node:test` + `tsx`.

## Global Constraints

- All quoted prices must match `SERVICE_STARTING_PRICES` (`src/lib/site.ts`), `src/lib/rates.ts`, and `PricingSection.tsx` (`balcony-cleaning` from ฿1,400, `bird-netting-install` from ฿2,000, `sofa-cleaning` ฿1,100 / L-Shaped ฿1,800, `mattress-cleaning` Queen ฿1,500 / King ฿1,800, `airbnb-turnover` from ฿850, `move-in-move-out` from ฿1,400, `deep-cleaning` from ฿1,300).
- Every `AREAS` entry must have distinct `th`/`en` `intro[0]` and `travel` strings, `featuredServices[0] === "weekly-cleaning"`, ≥ 3 FAQs, and `title.length <= 65` so Google SERP doesn't aggressively truncate titles.
- Every `POSTS` entry must use an existing `.webp` image in `public/services/` (verified by `src/lib/assets.test.ts`).

---

### Task 1: Complete `SERVICE_META_OVERRIDES.th` & CTR Copy

**Files:**
- Modify: `src/app/[lang]/services/[slug]/page.tsx`

- [ ] **Step 1:** Add `th` overrides for `upholstery-cleaning` ("ซักโซฟา ฿1,100 & ซักที่นอน ฿1,500 กรุงเทพฯ | Smile Clean"), `balcony-cleaning` ("ล้างระเบียง ขจัดมูลนก ฿1,400 & ตาข่ายกันนก | Smile Clean"), and `airbnb-turnover` ("ทำความสะอาดห้อง Airbnb กรุงเทพฯ ฿850 | Smile Clean").
- [ ] **Step 2:** Polish `th` descriptions on `weekly-cleaning`, `condo-cleaning`, `office-cleaning` to include CTR hooks ("ไม่ต้องโหลดแอป", "จองผ่าน LINE", "ออกใบกำกับภาษีได้") within ≤ 155 chars.
- [ ] **Step 3:** Run `npm run lint` → 0 errors.

---

### Task 2: Fix Area `og:title`, Breadcrumb, and Title Length

**Files:**
- Modify: `src/app/[lang]/areas/[slug]/page.tsx`
- Modify: `src/lib/areas.ts`
- Modify: `src/lib/areas.test.ts`

- [ ] **Step 1:** Add failing test in `src/lib/areas.test.ts` asserting `a.th.title.length <= 65 && a.en.title.length <= 65` for every area.
- [ ] **Step 2:** Run `npm test` → observe failure on long titles (e.g. `sukhumvit-asok-phrom-phong` at 74–75 chars).
- [ ] **Step 3:** Tighten long titles in `src/lib/areas.ts` to ≤ 65 chars (keeping primary keyword + area name + `| Smile Clean`), fix `openGraph: { ...baseMeta.openGraph, title: t.title }` and omit duplicate `"/"` crumb in `breadcrumbSchema` in `src/app/[lang]/areas/[slug]/page.tsx`.
- [ ] **Step 4:** Run `npm test` → PASS.

---

### Task 3: Expand `AREAS` from 6 to 10 Zones (100% `dict.areas.list` coverage)

**Files:**
- Modify: `src/lib/areas.ts`
- Modify: `src/lib/areas.test.ts`

- [ ] **Step 1:** Update `src/lib/areas.test.ts` to expect `AREAS.length === 10` and `UNMAPPED_AREAS.length === 0`.
- [ ] **Step 2:** Run `npm test` → FAIL (currently 6 areas, 8 unmapped strings).
- [ ] **Step 3:** Add `lat-phrao` (ลาดพร้าว), `bang-kapi` (บางกะปิ), `suan-luang` (สวนหลวง), and `samut-prakan` (สมุทรปราการ) to `AREAS` with distinct `th`/`en` intro, buildings, travel from Soi On Nut 10, `featuredServices` starting with `"weekly-cleaning"`, 3 local FAQs, and `title.length <= 65`; set `UNMAPPED_AREAS = []`.
- [ ] **Step 4:** Run `npm test` → PASS.

---

### Task 4: Add 3 High-Intent Problem/Price Thai Blog Posts

**Files:**
- Modify: `src/data.ts`

- [ ] **Step 1:** Add 3 posts (`date: "2026-12-18"`, existing `public/services/*.webp` images, `relatedServices` set, ending with LINE `@smileclean` CTA):
  1. `bird-poop-balcony-netting-bangkok` (`/services/balcony-cleaning.webp`, `["balcony-cleaning", "condo-cleaning"]`)
  2. `mattress-sofa-steam-cleaning-bangkok` (`/services/upholstery-cleaning.webp`, `["upholstery-cleaning", "condo-cleaning"]`)
  3. `condo-move-out-deposit-checklist` (`/services/move-in-move-out.webp`, `["move-in-move-out", "deep-cleaning"]`)
- [ ] **Step 2:** Run `npm test` (`assets.test.ts` verifies all images exist).

---

### Task 5: Full Verification & Push

- [ ] **Step 1:** Run `npm test`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` (verify 202 static pages build cleanly).
- [ ] **Step 2:** Commit on `dev` and push to `origin/dev`.

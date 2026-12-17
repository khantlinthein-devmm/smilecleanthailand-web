import { test } from "node:test";
import assert from "node:assert/strict";
import { computeQuote, quoteMessage, hourChoices, contactMessage, type QuoteInput } from "./quote";
import { channelHref, messengerHref } from "./channels";
import { LINE_URL } from "./site";

test("condo weekly 3h = 840", () =>
  assert.deepEqual(computeQuote({ property: "condo", focus: "weekly", hours: 3 }), {
    price: 840,
    isFrom: false,
    isEstimate: false,
    serviceSlug: "weekly-cleaning",
  }));
test("office weekly 3h = 900", () => assert.equal(computeQuote({ property: "office", focus: "weekly", hours: 3 }).price, 900));
test("office weekly 4h = 1200", () => assert.equal(computeQuote({ property: "office", focus: "weekly", hours: 4 }).price, 1200));
test("house weekly uses condo rate, flagged estimate", () => {
  const q = computeQuote({ property: "house", focus: "weekly", hours: 3 });
  assert.equal(q.price, 840);
  assert.equal(q.isEstimate, true);
});
test("hours below minimum clamp to 3", () => assert.equal(computeQuote({ property: "condo", focus: "weekly", hours: 1 }).price, 840));
test("condo basic = from 1000", () =>
  assert.deepEqual(computeQuote({ property: "condo", focus: "basic", hours: 0 }), {
    price: 1000,
    isFrom: true,
    isEstimate: false,
    serviceSlug: "condo-cleaning",
  }));
test("condo deep = from 1400", () => assert.equal(computeQuote({ property: "condo", focus: "deep", hours: 0 }).price, 1400));
test("house basic = from 1100 (house-cleaning)", () => {
  const q = computeQuote({ property: "house", focus: "basic", hours: 0 });
  assert.equal(q.serviceSlug, "house-cleaning");
  assert.equal(q.price, 1100);
});
test("office basic/deep = from 1500 (office-cleaning)", () => {
  const q = computeQuote({ property: "office", focus: "deep", hours: 0 });
  assert.equal(q.price, 1500);
  assert.equal(q.serviceSlug, "office-cleaning");
});
test("hourChoices: weekly gives 3-6, others none", () => {
  assert.deepEqual(hourChoices("weekly"), [3, 4, 5, 6]);
  assert.deepEqual(hourChoices("deep"), []);
});
test("th message mentions service, hours, price, area", () => {
  const i: QuoteInput = { property: "condo", focus: "weekly", hours: 4, area: "อ่อนนุช" };
  const m = quoteMessage(i, computeQuote(i), "th");
  for (const s of ["แม่บ้านรายสัปดาห์", "คอนโด", "4 ชั่วโมง", "฿1,120", "อ่อนนุช"]) assert.ok(m.includes(s), s);
});
test("estimate message says approx", () => {
  const i: QuoteInput = { property: "house", focus: "weekly", hours: 3 };
  assert.match(quoteMessage(i, computeQuote(i), "en"), /approx/i);
});
test("from-price message says from", () => {
  const i: QuoteInput = { property: "condo", focus: "deep", hours: 0 };
  assert.match(quoteMessage(i, computeQuote(i), "en"), /from ฿1,400/);
});
test("thai message survives URL round trip", () => {
  const i: QuoteInput = { property: "condo", focus: "weekly", hours: 3 };
  const m = quoteMessage(i, computeQuote(i), "th");
  assert.equal(decodeURIComponent(encodeURIComponent(m)), m);
});
test("contactMessage includes service title when provided and generic fallback otherwise", () => {
  assert.ok(contactMessage("th", "แม่บ้านรายสัปดาห์").includes("แม่บ้านรายสัปดาห์"));
  assert.ok(contactMessage("th").includes("ทำความสะอาด"));
  assert.ok(contactMessage("en", "Office Cleaning").includes("Office Cleaning"));
  assert.ok(contactMessage("en").includes("your cleaning service"));
});
test("messengerHref builds pre-filled Messenger URL for the business page", () => {
  const url = messengerHref("Hi, quote please");
  assert.equal(url, "https://m.me/61590753599073?text=Hi%2C%20quote%20please");
});
test("channelHref line returns official lin.ee short link (avoids desktop download redirect)", () => {
  assert.equal(channelHref("line", "สวัสดี", ""), LINE_URL);
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { fbEventFor, trackEvent } from "./pixel";

test("fbEventFor maps contact actions", () => {
  for (const a of ["click_line", "click_whatsapp", "click_call", "booking_chat_click", "quick_quote_click"]) {
    assert.equal(fbEventFor(a), "Contact");
  }
});

test("fbEventFor maps booking_submit to Lead and ignores unmapped", () => {
  assert.equal(fbEventFor("booking_submit"), "Lead");
  assert.equal(fbEventFor("page_scroll"), null);
});

test("trackEvent does not throw when fbq is absent and still calls gtag", () => {
  const calls: unknown[][] = [];
  (globalThis as unknown as { window: Record<string, unknown> }).window = {
    gtag: (...args: unknown[]) => calls.push(args),
  };
  trackEvent("click_line", "mobile_bar", "LINE Chat");
  assert.equal(calls.length, 1);
  assert.equal(calls[0][1], "click_line");
});

test("trackEvent calls fbq with mapped Contact/Lead event when present", () => {
  const fbCalls: unknown[][] = [];
  (globalThis as unknown as { window: Record<string, unknown> }).window = {
    fbq: (...args: unknown[]) => fbCalls.push(args),
  };
  trackEvent("click_line", "cta_band", "Weekly");
  trackEvent("booking_submit", "booking_wizard", "Condo");
  trackEvent("page_scroll", "ux");
  assert.deepEqual(fbCalls, [
    ["track", "Contact", { content_category: "cta_band", content_name: "Weekly" }],
    ["track", "Lead", { content_category: "booking_wizard", content_name: "Condo" }],
  ]);
});

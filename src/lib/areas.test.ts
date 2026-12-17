import { test } from "node:test";
import assert from "node:assert/strict";
import { AREAS, UNMAPPED_AREAS, areaForName } from "./areas";
import { SERVICES } from "../data";
import { getDictionary } from "../dictionaries";

test("AREAS has 6 unique slugs with weekly-cleaning first and valid service slugs", () => {
  assert.equal(AREAS.length, 6);
  const slugs = new Set(AREAS.map((a) => a.slug));
  assert.equal(slugs.size, 6);
  const validServices = new Set(SERVICES.map((s) => s.slug));
  for (const a of AREAS) {
    assert.equal(a.featuredServices[0], "weekly-cleaning");
    for (const s of a.featuredServices) assert.ok(validServices.has(s), `${a.slug}: unknown ${s}`);
  }
});

test("every area has distinct non-thin th/en content and >= 3 FAQs", () => {
  const thIntros = new Set<string>();
  const enIntros = new Set<string>();
  const thTravels = new Set<string>();
  for (const a of AREAS) {
    assert.ok(a.th.intro.length >= 2);
    assert.ok(a.en.intro.length >= 2);
    assert.ok(a.th.faqs.length >= 3);
    assert.ok(a.en.faqs.length >= 3);
    thIntros.add(a.th.intro[0]);
    enIntros.add(a.en.intro[0]);
    thTravels.add(a.th.travel);
  }
  assert.equal(thIntros.size, 6);
  assert.equal(enIntros.size, 6);
  assert.equal(thTravels.size, 6);
});

test("areaForName resolves TH/EN aliases case-insensitively and returns undefined for unknown", () => {
  assert.equal(areaForName("อ่อนนุช")?.slug, "on-nut-phra-khanong");
  assert.equal(areaForName("Sathorn")?.slug, "sathorn-silom");
  assert.equal(areaForName("sathorn")?.slug, "sathorn-silom");
  assert.equal(areaForName("Nowhere"), undefined);
});

test("every name in en and th dict.areas.list either resolves or is in UNMAPPED_AREAS", async () => {
  const en = await getDictionary("en");
  const th = await getDictionary("th");
  const unmapped = new Set(UNMAPPED_AREAS);
  for (const name of [...en.areas.list, ...th.areas.list]) {
    const resolved = areaForName(name);
    assert.ok(resolved || unmapped.has(name), `Area name "${name}" neither resolves nor is in UNMAPPED_AREAS`);
  }
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { POSTS, SERVICES } from "../data";

test("all SERVICES and POSTS image paths exist under public/", () => {
  const pub = join(process.cwd(), "public");
  for (const s of SERVICES) {
    assert.ok(existsSync(join(pub, s.image)), `Missing service image: ${s.image}`);
  }
  for (const p of POSTS) {
    assert.ok(existsSync(join(pub, p.image)), `Missing post image: ${p.image} (${p.slug})`);
  }
});

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { brands, brandOrder } from "../site-data.mjs";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const css = await readFile(new URL("../styles.css", import.meta.url), "utf8");
const vercel = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));

assert.equal(brandOrder.length, 5);
assert.match(html, /name="viewport"/);
assert.match(html, /noindex,nofollow/);
assert.ok(css.includes("@media(max-width:600px)"));
assert.equal(vercel.rewrites.length, 5);
for (const [slug, brand] of Object.entries(brands)) {
  assert.ok(brand.name && brand.hero && brand.phone && brand.image);
  assert.ok(vercel.rewrites.some(x => x.source === `/${slug}`));
  assert.ok(brand.services.length === 3);
}
console.log(`ok ${brandOrder.length} brand-specific first-look routes`);

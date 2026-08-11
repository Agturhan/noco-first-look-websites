import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { brands, brandOrder } from "../site-data.mjs";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const css = await readFile(new URL("../styles.css", import.meta.url), "utf8");
const app = await readFile(new URL("../app.mjs", import.meta.url), "utf8");
const vercel = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));

assert.equal(brandOrder.length, 5);
assert.match(html, /name="viewport"/);
assert.match(html, /noindex,nofollow/);
assert.match(css, /@media \(max-width:460px\)/);
assert.match(app, /FIRST LOOK SOURCE NOTE/);
assert.equal(vercel.rewrites.length, 5);

for (const [slug, brand] of Object.entries(brands)) {
  assert.ok(brand.name && brand.hero && brand.phone && brand.heroImage);
  assert.ok(brand.instagram && brand.instagramLabel);
  assert.ok(brand.offers.length === 3);
  assert.ok(brand.process.length === 3);
  assert.ok(brand.stats.length === 3);
  assert.ok(vercel.rewrites.some(x => x.source === `/${slug}`));
  for (const src of [brand.heroImage, brand.featureImage, ...brand.gallery]) {
    if (src?.startsWith("/assets/")) {
      await access(new URL(`..${src}`, import.meta.url));
    }
  }
}

console.log(`ok ${brandOrder.length} researched, brand-specific first-look routes`);

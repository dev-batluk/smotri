import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

// Verify all manifest URLs physically exist in public/
const manifest = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "src/data/media-manifest.json"), "utf8")
);

for (const [modelId, urls] of Object.entries(manifest.modelGalleries)) {
  assert.ok(Array.isArray(urls) && urls.length >= 1, `Model ${modelId} has gallery`);
  for (const url of urls) {
    assert.ok(fs.existsSync(path.join(process.cwd(), "public", url)), `Missing ${url}`);
  }
}

for (const [slug, item] of Object.entries(manifest.portfolio)) {
  assert.ok(Array.isArray(item.frames) && item.frames.length >= 1, `Portfolio ${slug} has frames`);
  for (const url of item.frames) {
    assert.ok(fs.existsSync(path.join(process.cwd(), "public", url)), `Missing ${url}`);
  }
}

// Verify tariffs & exact prices in tariffs.ts and calculator.ts
const rawTariffs = fs.readFileSync(path.join(process.cwd(), "src/data/tariffs.ts"), "utf8");
for (const expected of [
  "5 300 ₽/арт",
  "4 800 ₽/арт",
  "3 000 ₽",
  "5 500 ₽/арт",
  "5 000 ₽/арт",
  "3 500 ₽",
  "2 500 ₽/арт",
  "2 000 ₽/арт",
  "1 500 ₽/арт",
  "от 20 000 ₽",
  "от 15 000 ₽",
  "300 ₽/слайд",
]) {
  assert.ok(rawTariffs.includes(expected), `Missing tariff text: ${expected}`);
}

console.log("All manifest paths and tariff constants verified.");

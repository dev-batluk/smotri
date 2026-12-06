import assert from "node:assert/strict";
import {
  buildOrderText,
  buildTelegramUrl,
  calculateOrder,
  DEFAULT_CALCULATOR_STATE,
} from "../src/lib/calculator";
import { MODELS } from "../src/data/models";

const anastasia = MODELS.find((m) => m.id === "anastasia") ?? null;
const valeria = MODELS.find((m) => m.id === "valeria") ?? null;
assert.ok(anastasia && valeria, "Models must exist");

// 1. Catalog 1-4 vs 5+
const cat4 = calculateOrder(
  { ...DEFAULT_CALCULATOR_STATE, service: "catalog", skuCount: 4 },
  anastasia
);
assert.equal(cat4.total, 4 * 5300);

const cat5 = calculateOrder(
  { ...DEFAULT_CALCULATOR_STATE, service: "catalog", skuCount: 5 },
  anastasia
);
assert.equal(cat5.total, 5 * 4800);

// 2. Lifestyle 1-4 vs 5+ & mini
const life3 = calculateOrder(
  { ...DEFAULT_CALCULATOR_STATE, service: "lifestyle", skuCount: 3 },
  anastasia
);
assert.equal(life3.total, 3 * 5500);

const life5Mini = calculateOrder(
  {
    ...DEFAULT_CALCULATOR_STATE,
    service: "lifestyle",
    skuCount: 2,
    photoVariant: "mini",
  },
  anastasia
);
assert.equal(life5Mini.total, 2 * 3500);

// 3. Predmetka 15+ individual notice & complex composition "от"
const pred15 = calculateOrder(
  {
    ...DEFAULT_CALCULATOR_STATE,
    service: "predmetka",
    skuCount: 15,
    complexComposition: true,
  },
  anastasia
);
assert.equal(pred15.total, 15 * 2000 + 15 * 500);
assert.equal(pred15.isFromTotal, true);
assert.ok(pred15.notices.some((n) => n.includes("15 артикулов")));

// 4. Video standalone & volume notice + non-Anastasia soft notice on < 5 SKUs
const vidProduct5 = calculateOrder(
  {
    ...DEFAULT_CALCULATOR_STATE,
    service: "video-product",
    skuCount: 5,
    productVideoComplex: true,
    productVideoProCam: true,
  },
  valeria
);
assert.equal(vidProduct5.total, 5 * (3000 + 500 + 1000));
assert.equal(vidProduct5.isFromTotal, true);
assert.ok(vidProduct5.notices.some((n) => n.includes("скидка за объём")));

const cat2Valeria = calculateOrder(
  {
    ...DEFAULT_CALCULATOR_STATE,
    service: "catalog",
    skuCount: 2,
    garmentCategory: "lingerie",
    secondLook: true,
    infographicSlides: 4,
    wbReviewCount: 1,
  },
  valeria
);
// 2 * 5300 + 2 * 1000 (lingerie) + 2 * 1500 (secondLook) + 4 * 300 + 1000 = 10600 + 2000 + 3000 + 1200 + 1000 = 17800
assert.equal(cat2Valeria.total, 17800);
assert.ok(cat2Valeria.notices.some((n) => n.includes("минимальный объём")));

// 5. Packages mode + Telegram URL encoding
const pkg = calculateOrder(
  { ...DEFAULT_CALCULATOR_STATE, mode: "packages", packageKind: "content-factory" },
  null
);
assert.equal(pkg.total, 20000);
assert.equal(pkg.isFromTotal, true);

const txt = buildOrderText(DEFAULT_CALCULATOR_STATE, cat5, anastasia);
const url = buildTelegramUrl(txt);
assert.ok(url.startsWith("https://t.me/smotri_manager?text="));
assert.ok(txt.includes("Анастасия"));
assert.ok(txt.includes("AI-генерация 1-го фото: бесплатно"));

console.log("All pricing & edge-case assertions passed!");

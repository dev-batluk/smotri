import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";
import ffmpegPath from "ffmpeg-static";

const ROOT = process.cwd();
const OUT_MEDIA = path.join(ROOT, "public", "media");

if (!ffmpegPath || !fs.existsSync(ffmpegPath)) {
  throw new Error(`ffmpeg-static binary not found at: ${String(ffmpegPath)}`);
}

const DB_FILES = fs.readdirSync(path.join(ROOT, "db")).sort();

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function assertExists(relPath) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing required source file: ${relPath}`);
  }
  return full;
}

function findDbSeries(substring, excludeSubstring = null) {
  const matches = DB_FILES.filter(
    (name) =>
      name.includes(substring) &&
      (!excludeSubstring || !name.includes(excludeSubstring))
  );
  if (matches.length === 0) {
    throw new Error(`No db files matched series substring: "${substring}"`);
  }
  // Group by series name (without trailing " (N).jpg") and take the first matching series
  const firstSeries = matches[0].replace(/\.\w+$/, "").replace(/\s*\(\d+\)$/, "");
  const seriesFiles = matches
    .filter((f) => f.replace(/\.\w+$/, "").replace(/\s*\(\d+\)$/, "") === firstSeries)
    .sort((a, b) => {
      const na = Number((a.match(/\((\d+)\)\.\w+$/) || [0, 0])[1]);
      const nb = Number((b.match(/\((\d+)\)\.\w+$/) || [0, 0])[1]);
      return na - nb;
    });
  return seriesFiles.map((f) => path.join("db", f));
}

async function toWebp(srcRel, destRel, { width = 720, quality = 82, alpha = false } = {}) {
  const src = assertExists(srcRel);
  const dest = path.join(ROOT, destRel);
  ensureDir(path.dirname(dest));
  const img = sharp(src).rotate().resize({ width, withoutEnlargement: true });
  await img
    .webp({
      quality,
      alphaQuality: alpha ? 92 : 80,
      effort: 5,
    })
    .toFile(dest);
}

async function toAvif(srcRel, destRel, { width = 960, quality = 66 } = {}) {
  const src = assertExists(srcRel);
  const dest = path.join(ROOT, destRel);
  ensureDir(path.dirname(dest));
  await sharp(src)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .avif({ quality, effort: 5 })
    .toFile(dest);
}

async function prepareHero() {
  console.log("Preparing Hero assets...");
  const cutoutSrc = "models/photo_2026-01-19_16-27-00-Photoroom.png";
  await toWebp(cutoutSrc, "public/media/hero/anastasia-cutout.webp", {
    width: 960,
    quality: 86,
    alpha: true,
  });
  await toAvif(cutoutSrc, "public/media/hero/anastasia-cutout.avif", {
    width: 960,
    quality: 66,
  });

  const dirs = [
    ["hero/hero11.jpg", "public/media/hero/dir-catalog-1.webp"],
    ["hero/hero12.jpg", "public/media/hero/dir-catalog-2.webp"],
    ["hero/hero21.jpg", "public/media/hero/dir-lifestyle-1.webp"],
    ["hero/hero22.jpg", "public/media/hero/dir-lifestyle-2.webp"],
    ["hero/hero3.jpg", "public/media/hero/dir-sport-1.webp"],
    ["hero/hero31.jpg", "public/media/hero/dir-sport-2.webp"],
    ["hero/hero4.jpg", "public/media/hero/dir-predmetka-1.webp"],
    ["hero/hero41.jpg", "public/media/hero/dir-predmetka-2.webp"],
  ];
  for (const [s, d] of dirs) {
    await toWebp(s, d, { width: 720, quality: 82 });
  }
}

async function prepareTariffs() {
  console.log("Preparing Tariffs assets...");
  const map = [
    ["tariffs/catalog.jpg", "public/media/tariffs/catalog-1.webp"],
    ["tariffs/catalog2.jpg", "public/media/tariffs/catalog-2.webp"],
    ["tariffs/catalog3.jpg", "public/media/tariffs/catalog-3.webp"],
    ["tariffs/catalog4.jpg", "public/media/tariffs/catalog-4.webp"],
    ["tariffs/catalog5.jpg", "public/media/tariffs/catalog-5.webp"],
    ["tariffs/lifestyle.jpg", "public/media/tariffs/lifestyle-1.webp"],
    ["tariffs/lifestyle1.jpg", "public/media/tariffs/lifestyle-2.webp"],
    ["tariffs/lifestyle2.jpg", "public/media/tariffs/lifestyle-3.webp"],
    ["tariffs/lifestyle3.jpg", "public/media/tariffs/lifestyle-4.webp"],
    ["tariffs/lifestyle4.jpg", "public/media/tariffs/lifestyle-5.webp"],
    ["tariffs/predmetka.jpg", "public/media/tariffs/predmetka-1.webp"],
    ["tariffs/predmetka1.jpg", "public/media/tariffs/predmetka-2.webp"],
    ["tariffs/predmetka2.jpg", "public/media/tariffs/predmetka-3.webp"],
    ["tariffs/predmetka3.jpg", "public/media/tariffs/predmetka-4.webp"],
    ["tariffs/predmetka4.jpg", "public/media/tariffs/predmetka-5.webp"],
  ];
  for (const [s, d] of map) {
    await toWebp(s, d, { width: 720, quality: 82 });
  }
}

async function prepareModels() {
  console.log("Preparing Models assets...");
  const cutouts = [
    ["anastasia", "models/photo_2026-01-19_16-27-00-Photoroom.png"],
    ["elya", "models/photo_2026-01-16_20-15-01-Photoroom.png"],
    ["regina", "models/photo_2025-11-13_19-45-05-Photoroom.png"],
    ["irina", "models/photo_2025-12-29_09-17-49-Photoroom.png"],
    ["evgeniya", "models/photo_2025-08-01_19-23-25-Photoroom.png"],
    ["polina", "models/photo_2025-09-07_18-27-04-Photoroom.png"],
    ["sofiya", "models/photo_2026-04-26_20-42-17-Photoroom.png"],
    ["anton", "models/photo_2025-11-27_17-26-58-Photoroom.png"],
    ["alexander-ml", "models/photo_2025-09-24_23-36-29-Photoroom.png"],
    ["rizvan", "models/photo_2026-02-26_16-29-59-Photoroom.png"],
    ["rustam", "models/photo_2025-08-20_20-04-31-Photoroom.png"],
  ];
  for (const [id, src] of cutouts) {
    await toWebp(src, `public/media/models/${id}.webp`, {
      width: 720,
      quality: 84,
      alpha: true,
    });
  }

  // Studio portraits for the 5 models with dedicated db shots
  const studioModels = [
    ["valeria", findDbSeries("Белые вещи на тёмно-сером фоне")[0]],
    ["sveta", findDbSeries("Съёмка лонгов")[0]],
    ["daniil", findDbSeries("Каталог брюк")[0]],
    ["mikhail", findDbSeries("Мужское поло, каталог")[0]],
    ["rodi", findDbSeries("Модель Рони и Анастасия")[3]], // (4).jpg solo front portrait
  ];
  for (const [id, src] of studioModels) {
    await toWebp(src, `public/media/models/${id}.webp`, { width: 720, quality: 84 });
  }

  // Clean crop for Alexander L/XL from db/Мужчины-модели (5).jpg (600x800)
  const alexCardSrc = assertExists("db/Мужчины-модели (5).jpg");
  ensureDir(path.join(OUT_MEDIA, "models", "gallery"));
  await sharp(alexCardSrc)
    .extract({ left: 33, top: 67, width: 144, height: 189 })
    .resize({ width: 576, height: 756, kernel: "lanczos3" })
    .sharpen({ sigma: 0.7 })
    .webp({ quality: 88 })
    .toFile(path.join(OUT_MEDIA, "models", "alexander-lxl.webp"));

  // Crop his 3 right-column gallery frames too
  const alexThumbs = [
    { left: 194, top: 24, width: 82, height: 109, out: "alexander-lxl-1.webp" },
    { left: 194, top: 141, width: 82, height: 109, out: "alexander-lxl-2.webp" },
    { left: 194, top: 258, width: 82, height: 109, out: "alexander-lxl-3.webp" },
  ];
  for (const t of alexThumbs) {
    await sharp(alexCardSrc)
      .extract({ left: t.left, top: t.top, width: t.width, height: t.height })
      .resize({ width: 492, height: 654, kernel: "lanczos3" })
      .webp({ quality: 84 })
      .toFile(path.join(OUT_MEDIA, "models", "gallery", t.out));
  }

  // Build gallery frames (up to 4 frames per adult model from real db/ series)
  const modelGalleryQueries = {
    anastasia: ["Даже на тарифе «каталог»", "Уютная съёмка в домашнем интерьере"],
    valeria: ["Белые вещи на тёмно-сером фоне", "Съемка кружевного белья с нашей новой моделью"],
    elya: ["Съёмка футболок 🎀 — Модель Эля", "Делимся результатами со съемки футболок"],
    sveta: ["Съёмка лонгов🤍 — Модель Светлана", "Street сьемка панам"],
    regina: ["Блузки с воланами", "NEW локация — Модель Регина"],
    irina: ["Ботинки 🍂 — Модель Ира", "Мы отдаём вам большое разнообразие кадров"],
    evgeniya: ["Сьемка свитшота в новой интерьерной локации", "Белье для WB"],
    polina: ["Съёмка платья в стиле Pinterest", "Съёмка фитнес одежды"],
    sofiya: ["Съемка летнего комплекта с нашей новой моделью"],
    anton: ["Спортивное комбо из 5-ти предметов", "Водолазка для WB"],
    "alexander-ml": ["Съёмка мужских свитшотов", "Свитшот для WB"],
    rizvan: ["Штаны-джогеры в двух образах", "Базовые шорты для WB"],
    rustam: ["Рубашка 🏙️ — Модель Рустам", "Съёмка мужского нижнего белья"],
    daniil: ["Каталог брюк 📸 — Модель Даниил", "Съёмка молодежной коллекции футболок"],
    mikhail: ["Мужское поло, каталог", "Лето близко☀️ — Модель Михаил"],
    rodi: ["Модель Рони и Анастасия", "Картины 💸 — Модель Роди"],
  };

  const modelGalleryManifest = {
    "alexander-lxl": [
      "/media/models/alexander-lxl.webp",
      "/media/models/gallery/alexander-lxl-1.webp",
      "/media/models/gallery/alexander-lxl-2.webp",
      "/media/models/gallery/alexander-lxl-3.webp",
    ],
  };

  for (const [id, queries] of Object.entries(modelGalleryQueries)) {
    const picked = [];
    for (const q of queries) {
      const files = findDbSeries(q);
      for (const f of files.slice(0, 2)) {
        if (picked.length < 4) picked.push(f);
      }
    }
    const urls = [];
    for (let i = 0; i < picked.length; i++) {
      const url = `/media/models/gallery/${id}-${i + 1}.webp`;
      await toWebp(picked[i], `public${url}`, { width: 840, quality: 80 });
      urls.push(url);
    }
    modelGalleryManifest[id] = urls;
  }

  // Kids profiles (4 PNG cutouts + 5 studio JPGs from models/)
  const kidsAssets = [
    ["kid-1", "models/photo_2025-07-22_16-10-01-Photoroom.png", true],
    ["kid-2", "models/photo_2025-07-22_16-10-03-Photoroom.png", true],
    ["kid-3", "models/photo_2025-08-02_10-31-05-Photoroom.png", true],
    ["kid-4", "models/photo_2025-08-26_16-24-37-Photoroom.png", true],
    ["kid-5", "models/photo_2025-03-29_16-35-56.jpg", false],
    ["kid-6", "models/photo_2025-08-03_23-25-19.jpg", false],
    ["kid-7", "models/photo_2025-10-01_23-42-40.jpg", false],
    ["kid-8", "models/photo_2026-03-07_13-55-07.jpg", false],
    ["kid-9", "models/photo_2026-03-07_13-55-09.jpg", false],
  ];
  for (const [slug, src, alpha] of kidsAssets) {
    await toWebp(src, `public/media/models/kids/${slug}.webp`, {
      width: 680,
      quality: 82,
      alpha,
    });
  }

  // Paired shoots (4 cutouts from models/ + 3 real db paired shots)
  const pairedCutouts = [
    ["paired-1", "models/photo_2024-12-10_15-14-32-Photoroom.png", true],
    ["paired-2", "models/photo_2024-12-10_15-14-37-Photoroom.png", true],
    ["paired-3", "models/photo_2025-01-14_11-26-28-Photoroom.png", true],
    ["paired-4", "models/photo_2026-11-07_18-28-19-Photoroom.png", true],
  ];
  for (const [slug, src, alpha] of pairedCutouts) {
    await toWebp(src, `public/media/models/paired/${slug}.webp`, {
      width: 720,
      quality: 84,
      alpha,
    });
  }
  const pairedExtra = [
    ["paired-xs-xl", findDbSeries("Популярный запрос на создание фотографий")[0]],
    ["paired-couple", findDbSeries("Съёмка футболок на двух моделях")[0]],
    ["paired-mom-kid", "db/✔️Модели-дети — Модель дети (1).jpg"],
  ];
  for (const [slug, src] of pairedExtra) {
    await toWebp(src, `public/media/models/paired/${slug}.webp`, {
      width: 720,
      quality: 82,
    });
  }

  return modelGalleryManifest;
}

async function preparePortfolio() {
  console.log("Preparing Portfolio assets...");
  const portfolioSpecs = [
    // catalog
    ["cat-home-suits", "catalog", "Базовый каталог домашних костюмов"],
    ["cat-white-contrast", "catalog", "Белые вещи на тёмно-сером фоне"],
    ["cat-flare-trousers", "catalog", "Брюки клёш, каталог"],
    ["cat-editorial-cyclorama", "catalog", "Даже на тарифе «каталог»"],
    ["cat-mens-trousers", "catalog", "Каталог брюк 📸 — Модель Даниил"],
    ["cat-mens-polo", "catalog", "Мужское поло, каталог"],
    // lifestyle
    ["life-panama-street", "lifestyle", "Street сьемка панам"],
    ["life-cozy-home", "lifestyle", "Уютная съёмка в домашнем интерьере"],
    ["life-street-sweatshirt", "lifestyle", "Свитшот в уличной локации"],
    ["life-interior-sweatshirt", "lifestyle", "Сьемка свитшота в новой интерьерной локации"],
    ["life-pinterest-dress", "lifestyle", "Съёмка платья в стиле Pinterest"],
    ["life-mens-interior", "lifestyle", "Съёмка свитшота в интерьере — Модель Рустам"],
    // lingerie-sport
    ["ls-animal-lingerie", "lingerie-sport", "Белье для WB 🐅 — Модель Евгения"],
    ["ls-lace-lingerie", "lingerie-sport", "Съемка кружевного белья с нашей новой моделью"],
    ["ls-summer-lingerie", "lingerie-sport", "Ярко и сочно провожали лето съёмкой нижнего белья"],
    ["ls-fitness-polina", "lingerie-sport", "Съёмка фитнес одежды"],
    ["ls-mens-sport-combo", "lingerie-sport", "Спортивное комбо из 5-ти предметов"],
    ["ls-leggings-sculpt", "lingerie-sport", "Корректирующие леггинсы"],
    // predmetka
    ["pred-puffy-bags", "predmetka", "Дутые сумки для WB"],
    ["pred-mules-shoes", "predmetka", "Мюли ♥️ — Модель Анастасия"],
    ["pred-photochromic-glasses", "predmetka", "Очки с фотохромными линзами"],
    ["pred-nail-files", "predmetka", "Предметная сьемка пилок"],
    ["pred-steamer", "predmetka", "Предметная съёмка отпаривателя"],
    ["pred-lamps-interior", "predmetka", "Съёмка светильников в интерьере"],
  ];

  const manifest = {};
  for (const [slug, category, query] of portfolioSpecs) {
    const files = findDbSeries(query).slice(0, 4);
    const frames = [];
    for (let i = 0; i < files.length; i++) {
      const url = `/media/portfolio/${slug}-${i + 1}.webp`;
      await toWebp(files[i], `public${url}`, {
        width: i === 0 ? 720 : 960,
        quality: i === 0 ? 82 : 80,
      });
      frames.push(url);
    }
    manifest[slug] = { category, frames };
  }
  return manifest;
}

async function prepareVideos() {
  console.log("Preparing Videos (MP4 + WebM + WebP posters, stripped audio)...");
  ensureDir(path.join(OUT_MEDIA, "videos"));
  const jobs = [
    { src: "vids/IMG_6750.MOV", out: "vid-marketplace", posterSec: "00:00:01" },
    { src: "vids/IMG_4651.MOV", out: "vid-lookbook", posterSec: "00:00:02" },
    { src: "vids/IMG_8249.MOV", out: "vid-editorial", posterSec: "00:00:02" },
    { src: "vids/IMG_9277.MOV", out: "vid-review", posterSec: "00:00:02" },
  ];

  for (const job of jobs) {
    const srcPath = assertExists(job.src);
    const mp4Path = path.join(OUT_MEDIA, "videos", `${job.out}.mp4`);
    const webmPath = path.join(OUT_MEDIA, "videos", `${job.out}.webm`);
    const pngTmp = path.join(OUT_MEDIA, "videos", `${job.out}-poster.tmp.png`);
    const posterPath = path.join(OUT_MEDIA, "videos", `${job.out}-poster.webp`);

    console.log(`  Transcoding ${job.src} -> ${job.out}...`);
    execFileSync(
      ffmpegPath,
      [
        "-y",
        "-i",
        srcPath,
        "-an",
        "-vf",
        "scale=720:-2",
        "-c:v",
        "libx264",
        "-profile:v",
        "main",
        "-pix_fmt",
        "yuv420p",
        "-crf",
        "26",
        "-preset",
        "medium",
        "-movflags",
        "+faststart",
        mp4Path,
      ],
      { stdio: "pipe" }
    );

    execFileSync(
      ffmpegPath,
      [
        "-y",
        "-i",
        srcPath,
        "-an",
        "-vf",
        "scale=720:-2",
        "-c:v",
        "libvpx-vp9",
        "-crf",
        "35",
        "-b:v",
        "0",
        "-deadline",
        "good",
        "-cpu-used",
        "4",
        "-pix_fmt",
        "yuv420p",
        webmPath,
      ],
      { stdio: "pipe" }
    );

    execFileSync(
      ffmpegPath,
      [
        "-y",
        "-ss",
        job.posterSec,
        "-i",
        srcPath,
        "-frames:v",
        "1",
        "-vf",
        "scale=720:-2",
        pngTmp,
      ],
      { stdio: "pipe" }
    );

    await sharp(pngTmp).webp({ quality: 82 }).toFile(posterPath);
    fs.unlinkSync(pngTmp);
  }
}

async function prepareOgImage() {
  console.log("Generating Open Graph image (1200x630)...");
  const photoBuf = await sharp(assertExists("hero/hero11.jpg"))
    .rotate()
    .resize({ width: 472, height: 630, fit: "cover", position: "top" })
    .toBuffer();

  const svg = `
  <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#FAF8F5" />
    <rect x="0" y="0" width="728" height="630" fill="#FAF8F5" />
    <rect x="64" y="64" width="600" height="1" fill="#E2DDD6" />
    <text x="64" y="102" font-family="Segoe UI, Tahoma, sans-serif" font-size="16" font-weight="600" letter-spacing="3" fill="#6E6E6E">НИЖНИЙ НОВГОРОД • WILDBERRIES &amp; OZON</text>
    <text x="60" y="275" font-family="Impact, Arial Narrow, Segoe UI, sans-serif" font-size="172" font-weight="900" letter-spacing="-4" fill="#141414">SMOTRI</text>
    <rect x="64" y="315" width="320" height="34" fill="#D6C7B7" />
    <text x="76" y="338" font-family="Segoe UI, Tahoma, sans-serif" font-size="16" font-weight="700" letter-spacing="1.5" fill="#141414">СЪЁМКИ ПОД КЛЮЧ ОТ 1 АРТИКУЛА</text>
    <text x="64" y="405" font-family="Segoe UI, Tahoma, sans-serif" font-size="28" font-weight="600" fill="#141414">Каталог • Lifestyle + UGC • Предметка • Видео</text>
    <text x="64" y="448" font-family="Segoe UI, Tahoma, sans-serif" font-size="22" font-weight="400" fill="#6E6E6E">Всё включено в тариф • Готовность до 4 рабочих дней</text>
    <rect x="64" y="510" width="600" height="1" fill="#E2DDD6" />
    <text x="64" y="555" font-family="Segoe UI, Tahoma, sans-serif" font-size="18" font-weight="600" fill="#141414">@smotri_manager  •  AI-генерация 1-го фото бесплатно</text>
  </svg>`;

  await sharp(Buffer.from(svg))
    .composite([{ input: photoBuf, left: 728, top: 0 }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(path.join(ROOT, "public", "og-image.jpg"));
}

async function main() {
  ensureDir(OUT_MEDIA);
  await prepareHero();
  await prepareTariffs();
  const modelGalleries = await prepareModels();
  const portfolio = await preparePortfolio();
  await prepareVideos();
  await prepareOgImage();

  const manifestPath = path.join(ROOT, "src", "data", "media-manifest.json");
  ensureDir(path.dirname(manifestPath));
  fs.writeFileSync(
    manifestPath,
    JSON.stringify({ modelGalleries, portfolio }, null, 2),
    "utf8"
  );
  console.log("Media preparation complete! Manifest written to src/data/media-manifest.json");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

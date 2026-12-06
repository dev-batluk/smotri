# DESIGN.md — SMOTRI Boutique Editorial & Warm Liquid Glass System (v3.0)

## 1. Brand Identity & Aesthetic Direction
- **Brand Mark:** `SMOTRI` (uppercase condensed wordmark).
- **Domain:** Fashion & commercial content production studio in Nizhny Novgorod (photo & video for Wildberries, OZON, and brands).
- **Visual School:** Warm Boutique Fashion Editorial meets Apple-grade Warm Liquid Glass & Hardware-Accelerated CSS 3D Spatial Depth.
- **Core Principles:**
  - Sunlit cream and warm sand canvas with soft studio cyclorama lighting (`studio-cyclorama`) and deep warm espresso contrast stages (`espresso-stage`).
  - Balanced Liquid Glass (`backdrop-filter: blur(24px) saturate(175%)` + warm pearl/espresso tint + `1px` specular rim highlight) on floating navigation, photo badges/pills, tabs, calculator receipt, mobile floating island, and lightboxes; matte quartz cards (`quartz-card`) for dense interactive content.
  - Concentric rounded geometry: `28px` large glass panels & modals → `24px–26px` cards → `16px–18px` photo frames → `14px` controls & `999px` capsules/pills.
  - Zero tiny or faded semi-transparent text: every visible text element is `>= 14px` with full-opacity contrast (`#181614` / `#433E39` on light; `#FAF6F0` / `#DED5C8` on espresso).

---

## 2. Color Tokens (Warm Boutique Palette)
Tailwind v4 default palette is reset via `--color-*: initial;` inside `@theme inline`.

| Token | Hex | Role |
|---|---|---|
| `--color-canvas` | `#FAF7F2` | Primary sunlit cream background |
| `--color-canvas-alt` | `#F3EEE6` | Warm sand alternating background |
| `--color-studio` | `#ECE5DB` | Studio cyclorama base behind cutouts |
| `--color-surface` | `#FFFDF9` | Matte quartz card surface |
| `--color-white` | `#FFFFFF` | Pure specular highlight & pure white |
| `--color-ink` | `#181614` | Deep espresso-anthracite primary text & primary CTAs |
| `--color-ink-soft` | `#2A2520` | Hover state for primary ink |
| `--color-ink-secondary` | `#433E39` | Full-contrast secondary copy on light surfaces |
| `--color-espresso` | `#1E1B18` | Rich dark espresso stage base |
| `--color-espresso-soft` | `#2C2621` | Elevated espresso surface |
| `--color-espresso-warm` | `#3D342B` | Warm spotlight glow on espresso stage |
| `--color-espresso-text` | `#FAF6F0` | Primary light cream text on espresso |
| `--color-espresso-secondary` | `#DED5C8` | Secondary warm cream text on espresso |
| `--color-line` | `#E5DDD2` | Soft warm border on light surfaces |
| `--color-line-dark` | `#3F372E` | Subtle warm border on dark espresso surfaces |
| `--color-accent` | `#D6C7B7` | Signature taupe-sand brand accent |
| `--color-accent-soft` | `#EDE5DC` | Soft powder-sand highlight fill |
| `--color-accent-deep` | `#B59F87` | Deeper warm taupe for active borders |
| `--color-champagne` | `#E8D5BA` | Warm champagne specular highlight |

---

## 3. Typography & Scale
Loaded via `next/font/google` with Cyrillic & Latin subsets:
- **Editorial Serif (`--font-serif`):** `Cormorant Garamond` (weights 500, 600, 700, normal & italic) — boutique editorial section headings and hero display headline.
- **Body / UI (`--font-sans`):** `Golos Text` (weights 400, 500, 600, 700) — all UI controls, model specs, pricing lines, navigation, and body copy (`>= 14px` everywhere, `tabular-nums` for prices and measurements).
- **Condensed Wordmark & Numerals (`--font-display`):** `Sofia Sans Condensed` (weights 700, 800, 900) — giant `SMOTRI` architectural stamp, large numeric counters, and step numbers.

---

## 4. Anti-AI-Slop Guardrails
1. **NO** purple, blue, indigo, neon green, or rainbow gradients.
2. **NO** text smaller than `14px` and **NO** low-opacity washed-out grey captions.
3. **NO** nested card-inside-card boxes with harsh `1px` table gridlines everywhere.
4. **NO** emoji in UI — exclusively crisp `lucide-react` icons (`strokeWidth={1.5}`).
5. **GPU-Only 3D & Motion:** All spatial tilts, hover-scrubbing galleries, and scroll reveals animate `transform`, `opacity`, and `filter` inside `<MotionConfig reducedMotion="user">` with `m.*` under `LazyMotion strict`.

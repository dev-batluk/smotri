# SMOTRI — Контент-продакшен для Wildberries, OZON и брендов

Официальный лендинг и интерактивный калькулятор стоимости фото- и видеосъёмок под ключ от 1 артикула (Нижний Новгород, приём товара со всей РФ через WB, СДЭК, Яндекс и курьером).

## Стек

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + Warm Liquid Glass & Spatial 3D UI
- **Motion:** `motion` (`LazyMotion` strict mode) + touch-swipe галереи
- **Validation:** Zod
- **Media:** Оптимизированные AVIF/WebP-фото и H.264/VP9 видео в `public/media/`

## Локальная разработка

```bash
npm install
npm run dev
```

Проверки перед деплоем:

```bash
npm run typecheck
node scripts/test-calculator.mjs
npx tsx scripts/test-pricing.ts
npm run build
```

## Деплой на Vercel

Проект полностью готов к автоматическому деплою на Vercel:
- Не требует обязательных переменных окружения и внешних БД.
- Для кастомного домена опционально задайте `NEXT_PUBLIC_SITE_URL` (по умолчанию автоматически подхватывается `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` для OpenGraph, `robots.txt` и `sitemap.xml`).
- Исходники из `db/`, `hero/`, `models/`, `tariffs/`, `vids/` исключены из Git и Vercel через `.gitignore` и `.vercelignore` — в продакшен попадает только оптимизированный `public/media/`.

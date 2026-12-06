"use client";

import type { SkuServiceKind } from "@/data/types";

interface DirectionsStripProps {
  onSelectDirection: (service: SkuServiceKind) => void;
}

const MARQUEE_ITEMS: readonly {
  label: string;
  service: SkuServiceKind | null;
}[] = [
  { label: "Каталог от 4 800 ₽", service: "catalog" },
  { label: "Lifestyle + UGC от 5 000 ₽", service: "lifestyle" },
  { label: "Предметка от 2 000 ₽", service: "predmetka" },
  { label: "Видео и Reels от 1 500 ₽", service: "video-marketplace" },
  { label: "Готовность до 4 рабочих дней", service: null },
  { label: "AI-генерация 1-го фото бесплатно", service: null },
  { label: "Нижний Новгород • Wildberries и OZON", service: null },
];

export function DirectionsStrip({ onSelectDirection }: DirectionsStripProps) {
  return (
    <section
      aria-label="Ключевые направления продакшена"
      className="espresso-stage border-y border-line-dark py-4 text-espresso-text"
    >
      <div className="smotri-marquee-wrap overflow-hidden">
        <div className="smotri-marquee-track items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item.label}-${idx}`}
              className="mx-5 inline-flex items-center gap-6 text-[15px] font-medium tracking-[0.02em] text-espresso-text"
            >
              {item.service ? (
                <button
                  type="button"
                  onClick={() => onSelectDirection(item.service!)}
                  className="inline-flex min-h-[36px] items-center rounded-full px-2 transition-colors hover:text-champagne"
                >
                  {item.label}
                </button>
              ) : (
                <span>{item.label}</span>
              )}
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-champagne"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

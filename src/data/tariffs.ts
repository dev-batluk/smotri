import { z } from "zod";
import {
  PhotoTariffSchema,
  VideoTariffSchema,
  type PhotoTariff,
  type VideoTariff,
} from "./types";

export const PHOTO_TARIFFS: readonly PhotoTariff[] = z
  .array(PhotoTariffSchema)
  .parse([
    {
      id: "catalog",
      index: "01",
      title: "Каталог",
      minPriceLabel: "от 4 800 ₽/арт",
      summary: "Чистый фокус на посадке, цвете и деталях товара для высокой кликабельности карточки.",
      includedLabel: "12–15 фото в ретуши + обзорное видео",
      backgroundsLabel: "Белый, серый, тёмный градиент",
      benefitsLabel: "Фокус на товаре, универсально, идеально для AI-генерации обложки",
      pricingLines: [
        "1–4 арт: 5 300 ₽/арт",
        "от 5 арт (на 1 модель): 4 800 ₽/арт",
        "Мини-пакет 5 кадров: 3 000 ₽",
      ],
      images: [
        "/media/tariffs/catalog-1.webp",
        "/media/tariffs/catalog-2.webp",
        "/media/tariffs/catalog-3.webp",
        "/media/tariffs/catalog-4.webp",
        "/media/tariffs/catalog-5.webp",
      ],
      heroDirectionImages: [
        "/media/hero/dir-catalog-1.webp",
        "/media/hero/dir-catalog-2.webp",
      ],
    },
    {
      id: "lifestyle",
      index: "02",
      title: "Lifestyle + UGC",
      minPriceLabel: "от 5 000 ₽/арт",
      summary: "Живая нативная подача в интерьере, кафе или на улице — вещь хочется сразу надеть.",
      includedLabel: "12–15 фото в ретуши + видео",
      backgroundsLabel: "Студия с интерьером, кафе, улица (выезд +1 500 ₽/арт)",
      benefitsLabel: "Выглядит как реальная жизнь, нативный формат и высокая конверсия",
      pricingLines: [
        "1–4 арт: 5 500 ₽/арт",
        "от 5 арт (на 1 модель): 5 000 ₽/арт",
        "5 кадров (обновление под сезон): 3 500 ₽",
      ],
      images: [
        "/media/tariffs/lifestyle-1.webp",
        "/media/tariffs/lifestyle-2.webp",
        "/media/tariffs/lifestyle-3.webp",
        "/media/tariffs/lifestyle-4.webp",
        "/media/tariffs/lifestyle-5.webp",
      ],
      heroDirectionImages: [
        "/media/hero/dir-lifestyle-1.webp",
        "/media/hero/dir-lifestyle-2.webp",
      ],
    },
    {
      id: "predmetka",
      index: "03",
      title: "Предметка",
      minPriceLabel: "от 2 000 ₽/арт",
      summary: "Аксессуары, бьюти-продукты, обувь, товары для дома и электроника с акцентом на фактуру.",
      includedLabel: "5 фото + видео",
      backgroundsLabel: "Нейтральный, цветной, интерьерный",
      benefitsLabel: "Отдельно на фоне или с моделью/руками в кадре; сложные композиции от +500 ₽/арт",
      pricingLines: [
        "1–4 арт: 2 500 ₽/арт",
        "от 5 арт: 2 000 ₽/арт",
        "Съёмка с моделью (5–6 кадров): 3 000 ₽/арт",
        "Сложные композиции / составной товар: от +500 ₽/арт",
        "от 15 арт: индивидуальные условия",
      ],
      images: [
        "/media/tariffs/predmetka-1.webp",
        "/media/tariffs/predmetka-2.webp",
        "/media/tariffs/predmetka-3.webp",
        "/media/tariffs/predmetka-4.webp",
        "/media/tariffs/predmetka-5.webp",
      ],
      heroDirectionImages: [
        "/media/hero/dir-predmetka-1.webp",
        "/media/hero/dir-predmetka-2.webp",
      ],
    },
  ]);

export const VIDEO_TARIFFS: readonly VideoTariff[] = z
  .array(VideoTariffSchema)
  .parse([
    {
      id: "marketplace",
      index: "01",
      title: "Видео для маркетплейсов",
      mode: "per-sku",
      priceHeadline: "Входит в фото-тариф / 1 500 ₽ отдельно",
      pricingLines: [
        "Входит в любой фото-тариф",
        "Отдельно без фото: 1 500 ₽/арт",
      ],
      formats: "3×4 (видеообложка), 16×9 (rich-контент)",
      details: "Мобильная съёмка, 13–17 сек, без музыки, динамика, детали товара и монтаж.",
    },
    {
      id: "product-review",
      index: "02",
      title: "Товарные / обзорные видео",
      mode: "per-sku",
      priceHeadline: "2 500 ₽ с фото / 3 000 ₽ отдельно",
      pricingLines: [
        "При фотосъёмке: 2 500 ₽/арт",
        "Отдельно: 3 000 ₽/арт (от 5 арт скидка по объёму)",
        "Сложный товар: от +500 ₽",
        "Профессиональная камера: +1 000 ₽",
      ],
      formats: "3×4 или 16×9, до 60 сек",
      details: "Сценарий, музыка или озвучка, подписи по ТЗ, модель или руки в кадре, монтаж.",
    },
    {
      id: "content-factory",
      index: "03",
      title: "Контент-завод для брендов",
      mode: "package",
      priceHeadline: "от 20 000 ₽ за пакет",
      pricingLines: [
        "Пакет видео: от 20 000 ₽",
      ],
      formats: "Reels / Shorts / карточки бренда",
      details: "Отслеживание трендов, идеи и сценарии, мобильная съёмка, модель, образы, монтаж, возможность публикации у блогеров команды.",
    },
    {
      id: "business-reels",
      index: "04",
      title: "Видео / Reels для бизнеса",
      mode: "package",
      priceHeadline: "от 15 000 ₽ за пакет",
      pricingLines: [
        "Пакет видео: от 15 000 ₽",
        "Профессиональная камера под запрос",
      ],
      formats: "Вертикальный формат Reels 9:16 / 3:4",
      details: "Идеи и сценарии под нишу, мобильная съёмка, координация сотрудников на месте, модель при необходимости, монтаж.",
    },
  ]);

export interface ExtraOptionDisplay {
  title: string;
  price: string;
  note: string;
}

export const EXTRA_OPTIONS: readonly ExtraOptionDisplay[] = [
  {
    title: "AI-генерация 1-го фото",
    price: "Бесплатно",
    note: "В подарок при заказе съёмки",
  },
  {
    title: "Фото-видео отзыв на WB",
    price: "1 000 ₽",
    note: "Выкуп + 3 фото + видео",
  },
  {
    title: "Второй образ",
    price: "+1 500 ₽/арт",
    note: "Дополнительный комплект и стилизация на артикул",
  },
  {
    title: "Съёмка вне студии",
    price: "+1 500 ₽/арт",
    note: "Кафе / спортзал / улица",
  },
  {
    title: "Все исходники",
    price: "+500 ₽/арт",
    note: "Передача всех удачных сырых кадров со съёмки",
  },
  {
    title: "Инфографика",
    price: "300 ₽/слайд",
    note: "Оформление слайдов под преимущества товара",
  },
  {
    title: "Нижнее бельё",
    price: "+1 000 ₽/арт",
    note: "Наценка категории на артикул",
  },
  {
    title: "Купальники",
    price: "+500 ₽/арт",
    note: "Наценка категории на артикул",
  },
];

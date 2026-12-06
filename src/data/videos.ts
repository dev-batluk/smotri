import { z } from "zod";
import { VideoShowcaseItemSchema, type VideoShowcaseItem } from "./types";

export const VIDEO_SHOWCASE: readonly VideoShowcaseItem[] = z
  .array(VideoShowcaseItemSchema)
  .parse([
    {
      id: "vid-marketplace",
      title: "Видеообложка карточки маркетплейса",
      formatLabel: "3×4 • Без музыки • 14 сек",
      durationLabel: "0:14",
      mp4: "/media/videos/vid-marketplace.mp4",
      webm: "/media/videos/vid-marketplace.webm",
      poster: "/media/videos/vid-marketplace-poster.webp",
      note: "Динамика посадки и деталей платья для первого экрана карточки WB / OZON.",
    },
    {
      id: "vid-lookbook",
      title: "Зеркальный Lifestyle-ролик для бренда",
      formatLabel: "3×4 • Lifestyle + UGC",
      durationLabel: "0:20",
      mp4: "/media/videos/vid-lookbook.mp4",
      webm: "/media/videos/vid-lookbook.webm",
      poster: "/media/videos/vid-lookbook-poster.webp",
      note: "Нативная подача худи и посадки в интерьере — повышает вовлечённость и доверие.",
    },
    {
      id: "vid-editorial",
      title: "Товарный видеообзор техники",
      formatLabel: "3×4 • Демонстрация в деле",
      durationLabel: "0:24",
      mp4: "/media/videos/vid-editorial.mp4",
      webm: "/media/videos/vid-editorial.webm",
      poster: "/media/videos/vid-editorial-poster.webp",
      note: "Крупные планы работы отпаривателя — закрывает вопросы покупателей до заказа.",
    },
    {
      id: "vid-review",
      title: "Обзорный ролик с подписями по ТЗ",
      formatLabel: "3×4 • Rich-обзор с инфо-подписями",
      durationLabel: "0:31",
      mp4: "/media/videos/vid-review.mp4",
      webm: "/media/videos/vid-review.webm",
      poster: "/media/videos/vid-review-poster.webp",
      note: "Распаковка и акцент на ключевых характеристиках товара с текстовыми триггерами.",
    },
  ]);

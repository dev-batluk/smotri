import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import {
  Cormorant_Garamond,
  Manrope,
  Sofia_Sans_Condensed,
} from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

const serifFont = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-next-serif",
  display: "swap",
});

const sansFont = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-next-sans",
  display: "swap",
});

const displayFont = Sofia_Sans_Condensed({
  subsets: ["latin", "cyrillic"],
  weight: ["700", "800", "900"],
  variable: "--font-next-display",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://smotri-prod.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "SMOTRI — Контент-продакшен для Wildberries, OZON и брендов",
  description:
    "Фото- и видеосъёмки под ключ от 1 артикула в Нижнем Новгороде: Каталог, Lifestyle + UGC, Предметка, Видео и Reels. Всё включено в тариф, готовность до 4 рабочих дней.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    title: "SMOTRI — Контент-продакшен для WB, OZON и брендов",
    description:
      "Съёмки под ключ с воронкой продаж от 1 артикула. Всё включено в тариф • Готовность до 4 рабочих дней • AI-генерация 1-го фото бесплатно.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SMOTRI — Фото- и видеопродакшен для маркетплейсов и брендов",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SMOTRI — Контент-продакшен для WB, OZON и брендов",
    description:
      "Съёмки под ключ от 1 артикула • Каталог • Lifestyle + UGC • Предметка • Видео • Готовность до 4 рабочих дней",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF7F2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${serifFont.variable} ${sansFont.variable} ${displayFont.variable}`}
    >
      <body className="bg-canvas font-sans text-ink antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

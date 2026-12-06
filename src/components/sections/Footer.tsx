"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, ShieldCheck } from "lucide-react";
import { STUDIO_CONTACTS } from "@/data/content";
import { LiquidButton } from "@/components/motion/EditorialPrimitives";

interface FooterProps {
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  return (
    <footer className="espresso-stage border-t border-line-dark pt-16 pb-28 text-espresso-text sm:pt-20 lg:pb-14">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-line-dark pb-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="liquid-glass-dark inline-flex rounded-full px-4 py-1.5 text-[14px] font-medium text-champagne">
              {STUDIO_CONTACTS.city} • Wildberries, OZON & Brands
            </span>

            <p className="mt-5 font-display text-[clamp(4.4rem,10.5vw,8rem)] leading-[0.84] font-black tracking-[-0.04em] text-espresso-text uppercase">
              SMOTRI
            </p>

            <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.6] text-espresso-secondary">
              Фото- и видеосъёмки под ключ с воронкой продаж от 1 артикула.
              Приём товара через WB, СДЭК, Яндекс и курьером, готовность до 4
              рабочих дней.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-6">
            <div>
              <p className="text-[14px] font-semibold text-champagne">
                Связь и соцсети
              </p>
              <div className="mt-4 flex flex-col gap-3">
                <LiquidButton
                  variant="glass-dark"
                  href={STUDIO_CONTACTS.telegramManagerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!justify-between !px-5"
                >
                  <span>Менеджер: {STUDIO_CONTACTS.telegramManagerHandle}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                </LiquidButton>

                <LiquidButton
                  variant="glass-dark"
                  href={STUDIO_CONTACTS.telegramChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!justify-between !px-5"
                >
                  <span>Канал: {STUDIO_CONTACTS.telegramChannelHandle}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                </LiquidButton>

                <LiquidButton
                  variant="glass-dark"
                  href={STUDIO_CONTACTS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!justify-between !px-5"
                >
                  <span>Instagram: {STUDIO_CONTACTS.instagramHandle}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                </LiquidButton>
              </div>
            </div>

            <div>
              <p className="text-[14px] font-semibold text-champagne">
                Разделы
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-[15px]">
                {[
                  { href: "#tariffs", label: "Тарифы" },
                  { href: "#calculator", label: "Калькулятор" },
                  { href: "#models", label: "Модели" },
                  { href: "#video", label: "Видео" },
                  { href: "#portfolio", label: "Портфолио" },
                  { href: "#steps", label: "Этапы работы" },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-[44px] items-center text-espresso-secondary transition-colors hover:text-espresso-text"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-espresso-secondary">
            <p>
              © {new Date().getFullYear()} SMOTRI. Все материалы и фото — реальные
              работы продакшена.
            </p>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-champagne underline underline-offset-4 transition-colors hover:text-espresso-text"
            >
              <ShieldCheck className="h-4 w-4" strokeWidth={1.6} />
              <span>Политика конфиденциальности (152-ФЗ)</span>
            </button>
            <Link
              href="/privacy"
              className="inline-flex min-h-[44px] items-center text-espresso-secondary underline underline-offset-4 transition-colors hover:text-espresso-text"
            >
              Страница 152-ФЗ
            </Link>
          </div>

          <LiquidButton
            variant="glass-dark"
            href="#top"
            className="!min-h-[44px] !px-5 !py-2 !text-[14px]"
          >
            <span>Наверх</span>
            <ArrowUp className="h-4 w-4" strokeWidth={1.6} />
          </LiquidButton>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { STUDIO_CONTACTS } from "@/data/content";
import { PRIVACY_LAST_UPDATED, PRIVACY_SECTIONS } from "@/data/privacy";

export const metadata: Metadata = {
  title: "Политика обработки персональных данных (152-ФЗ) — SMOTRI",
  description:
    "Политика конфиденциальности и обработки персональных данных контент-продакшена SMOTRI в соответствии с 152-ФЗ.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-canvas px-4 py-10 text-ink sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[860px]">
        <Link
          href="/"
          className="liquid-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-[15px] font-semibold text-ink transition-transform hover:scale-[1.02]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
          <span>Вернуться на сайт</span>
        </Link>

        <article className="quartz-card mt-6 rounded-[28px] p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="liquid-glass-sand inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[14px] font-semibold text-ink">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.6} />
              <span>152-ФЗ «О персональных данных»</span>
            </span>
            <span className="rounded-full bg-canvas-alt px-3.5 py-1.5 text-[14px] font-medium text-ink-secondary">
              Редакция от {PRIVACY_LAST_UPDATED}
            </span>
          </div>

          <h1 className="mt-5 font-serif text-[clamp(2rem,4vw,3.1rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-ink">
            Политика конфиденциальности и обработки персональных данных
          </h1>

          <p className="mt-3 text-[16px] leading-[1.6] text-ink-secondary">
            Оператор: контент-продакшен {STUDIO_CONTACTS.brand} (
            {STUDIO_CONTACTS.city}). Связь с менеджером:{" "}
            <a
              href={STUDIO_CONTACTS.telegramManagerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink underline underline-offset-4"
            >
              {STUDIO_CONTACTS.telegramManagerHandle}
            </a>
            .
          </p>

          <div className="mt-8 space-y-7 border-t border-line pt-7">
            {PRIVACY_SECTIONS.map((section) => (
              <section key={section.title} className="space-y-3">
                <h2 className="text-[20px] font-semibold text-ink">
                  {section.title}
                </h2>
                {section.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-[15px] leading-[1.65] text-ink-secondary sm:text-[16px]"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}

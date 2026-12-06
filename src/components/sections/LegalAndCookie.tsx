"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Cookie, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { STUDIO_CONTACTS } from "@/data/content";
import { PRIVACY_LAST_UPDATED, PRIVACY_SECTIONS } from "@/data/privacy";

const COOKIE_STORAGE_KEY = "smotri_cookie_consent_v1";

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/75 p-3 backdrop-blur-md sm:p-6"
        >
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Политика обработки персональных данных (152-ФЗ)"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="quartz-card flex max-h-[85vh] w-full max-w-[780px] flex-col overflow-hidden rounded-[28px]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line p-6 pb-4">
              <div>
                <span className="liquid-glass-sand inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[14px] font-semibold text-ink">
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.6} />
                  <span>152-ФЗ • Редакция от {PRIVACY_LAST_UPDATED}</span>
                </span>
                <h2 className="mt-3 font-serif text-[28px] leading-tight font-semibold text-ink sm:text-[32px]">
                  Политика конфиденциальности
                </h2>
              </div>
              <button
                type="button"
                aria-label="Закрыть политику конфиденциальности"
                onClick={onClose}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-ink"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            <div className="space-y-6 overflow-y-auto p-6">
              {PRIVACY_SECTIONS.map((section) => (
                <section key={section.title} className="space-y-2">
                  <h3 className="text-[18px] font-semibold text-ink">
                    {section.title}
                  </h3>
                  {section.paragraphs.map((p) => (
                    <p
                      key={p}
                      className="text-[15px] leading-[1.6] text-ink-secondary"
                    >
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-canvas-alt px-6 py-4">
              <Link
                href="/privacy"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-ink underline underline-offset-4 hover:text-ink-soft"
              >
                <span>Открыть на отдельной странице</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-ink px-6 text-[14px] font-semibold text-espresso-text transition-colors hover:bg-ink-soft"
              >
                Понятно
              </button>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

interface CookieBannerProps {
  onOpenPrivacy: () => void;
  mobileCalcBarVisible: boolean;
}

export function CookieBanner({
  onOpenPrivacy,
  mobileCalcBarVisible,
}: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (saved === "accepted") return;
    } catch {
      // Ignore storage access errors
    }

    const timer = window.setTimeout(() => {
      setVisible(true);
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  const handleAccept = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, "accepted");
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <m.aside
          aria-label="Уведомление об использовании cookie"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed right-4 left-4 z-30 lg:right-auto lg:bottom-5 lg:left-5 lg:max-w-[440px] ${
            mobileCalcBarVisible
              ? "bottom-[96px]"
              : "bottom-[max(1rem,env(safe-area-inset-bottom))]"
          }`}
        >
          <div className="liquid-glass flex flex-col gap-3 rounded-[22px] p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-3.5">
            <div className="flex items-start gap-2.5">
              <Cookie
                className="mt-0.5 h-5 w-5 shrink-0 text-ink"
                strokeWidth={1.6}
              />
              <p className="text-[14px] leading-snug text-ink">
                Используем технические cookie для работы сайта (
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="font-semibold underline underline-offset-4 hover:text-ink-soft"
                >
                  Политика 152-ФЗ
                </button>
                ).
              </p>
            </div>

            <button
              type="button"
              onClick={handleAccept}
              aria-label={`Принять cookie и закрыть уведомление ${STUDIO_CONTACTS.brand}`}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-ink px-5 text-[14px] font-semibold text-espresso-text transition-colors hover:bg-ink-soft active:scale-[0.97]"
            >
              Хорошо
            </button>
          </div>
        </m.aside>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { STUDIO_CONTACTS } from "@/data/content";
import {
  LiquidButton,
  ScrollProgressBar,
} from "@/components/motion/EditorialPrimitives";

const NAV_LINKS = [
  { id: "tariffs", href: "#tariffs", label: "Тарифы" },
  { id: "calculator", href: "#calculator", label: "Калькулятор" },
  { id: "models", href: "#models", label: "Модели" },
  { id: "video", href: "#video", label: "Видео" },
  { id: "portfolio", href: "#portfolio", label: "Портфолио" },
  { id: "steps", href: "#steps", label: "Этапы" },
] as const;

interface HeaderProps {
  onJumpToCalculator: () => void;
}

export function Header({ onJumpToCalculator }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [showHeaderCta, setShowHeaderCta] = useState(false);

  const pillTargetId = hoveredId ?? activeId;

  useEffect(() => {
    const heroEl = document.getElementById("top");
    if (!heroEl) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setShowHeaderCta(!entry.isIntersecting && entry.boundingClientRect.top < 0);
        }
      },
      { threshold: 0.08 }
    );

    obs.observe(heroEl);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: 0.01,
      }
    );

    for (const sec of sections) {
      observer.observe(sec);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      <ScrollProgressBar />

      {/* Floating Warm Liquid Glass Navigation Dock */}
      <header className="sticky top-3 z-40 mx-auto max-w-[1380px] px-3 sm:px-6">
        <div className="liquid-glass flex h-[58px] items-center justify-between gap-3 rounded-full px-4 sm:h-[64px] sm:px-6">
          <a
            href="#top"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-full px-1 focus-visible:outline-2"
            aria-label="SMOTRI — наверх"
          >
            <span className="font-display text-[28px] leading-none font-black tracking-[-0.03em] text-ink uppercase sm:text-[30px]">
              SMOTRI
            </span>
          </a>

          <nav
            aria-label="Основная навигация"
            onMouseLeave={() => setHoveredId(null)}
            className="hidden items-center gap-0.5 lg:flex xl:gap-1"
          >
            {NAV_LINKS.map((item) => {
              const hasPill = pillTargetId === item.id;
              const isSectionActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId(null)}
                  className={`relative inline-flex min-h-[44px] items-center rounded-full px-2.5 text-[14px] font-semibold tracking-[-0.01em] transition-colors xl:px-4 xl:text-[15px] ${
                    hasPill || isSectionActive
                      ? "text-ink"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {hasPill && (
                    <m.span
                      layoutId="header-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="liquid-glass-sand absolute inset-0 rounded-full"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                  {isSectionActive && hoveredId && hoveredId !== item.id && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-ink"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <m.div
              layout
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="hidden sm:block"
            >
              <a
                href={STUDIO_CONTACTS.telegramManagerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-line bg-surface/85 px-3 text-[14px] font-semibold text-ink transition-colors hover:border-accent-deep hover:bg-accent-soft xl:px-4"
              >
                <span>{STUDIO_CONTACTS.telegramManagerHandle}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </m.div>

            <AnimatePresence initial={false}>
              {showHeaderCta && (
                <m.div
                  key="header-calc-cta"
                  initial={{ opacity: 0, scale: 0.9, x: 10 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9, x: 10 }}
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                >
                  <LiquidButton
                    onClick={onJumpToCalculator}
                    variant="primary"
                    className="!min-h-[44px] !px-4 !py-2 !text-[14px] sm:!px-5"
                  >
                    Рассчитать
                  </LiquidButton>
                </m.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface/90 text-ink transition-colors hover:border-ink lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Warm Espresso Frosted Overlay Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Мобильное меню"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="espresso-stage fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto p-4 text-espresso-text lg:hidden"
          >
            <div className="liquid-glass-dark flex flex-1 flex-col justify-between rounded-[28px] p-5">
              <div>
                <div className="mb-6 flex h-12 items-center justify-between border-b border-line-dark pb-4">
                  <span className="font-display text-3xl font-black tracking-[-0.03em] text-espresso-text uppercase">
                    SMOTRI
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Закрыть меню"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-champagne/30 bg-espresso-soft text-espresso-text transition-colors hover:border-champagne"
                  >
                    <X className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </div>

                <div className="space-y-1">
                  {NAV_LINKS.map((item, idx) => (
                    <m.a
                      key={item.href}
                      href={item.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.24,
                        delay: idx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[54px] items-center justify-between border-b border-line-dark/70 py-3 font-serif text-3xl font-semibold text-espresso-text transition-colors hover:text-champagne"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-5 w-5 text-champagne" strokeWidth={1.5} />
                    </m.a>
                  ))}
                </div>
              </div>

              <div className="mt-8 space-y-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onJumpToCalculator();
                  }}
                  className="flex min-h-[50px] w-full items-center justify-center rounded-full bg-accent px-5 text-[15px] font-semibold text-ink transition-colors hover:bg-champagne"
                >
                  Рассчитать стоимость
                </button>
                <a
                  href={STUDIO_CONTACTS.telegramManagerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-champagne/30 bg-espresso-soft/80 px-5 text-[15px] font-medium text-espresso-text"
                >
                  Написать {STUDIO_CONTACTS.telegramManagerHandle}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

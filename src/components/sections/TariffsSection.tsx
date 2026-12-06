"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  Building2,
  Camera,
  Check,
  ChevronDown,
  Clapperboard,
  FileText,
  Shirt,
  ShoppingBag,
  Sparkles,
  Wand2,
} from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { INCLUDED_ITEMS } from "@/data/content";
import { EXTRA_OPTIONS, PHOTO_TARIFFS, VIDEO_TARIFFS } from "@/data/tariffs";
import type { CalculatorPreset } from "@/components/SmotriApp";
import {
  HoverScrubGallery,
  LiquidButton,
  SpatialTiltCard,
} from "@/components/motion/EditorialPrimitives";

type TariffTab = "photo" | "video" | "extras";

interface TariffsSectionProps {
  onSelectPreset: (preset: CalculatorPreset) => void;
}

const TARIFF_TABS: readonly { id: TariffTab; label: string }[] = [
  { id: "photo", label: "Фотосъёмка" },
  { id: "video", label: "Видео и Reels" },
  { id: "extras", label: "Дополнительно" },
];

const INCLUDED_ICONS = [
  Camera,
  Building2,
  Sparkles,
  Shirt,
  FileText,
  ShoppingBag,
  Wand2,
  Clapperboard,
] as const;

export function TariffsSection({ onSelectPreset }: TariffsSectionProps) {
  const [activeTab, setActiveTab] = useState<TariffTab>("photo");
  const [expandedTariffId, setExpandedTariffId] = useState<string | null>(null);
  const [activeIncludedIdx, setActiveIncludedIdx] = useState<number>(0);

  const activeIncluded = INCLUDED_ITEMS[activeIncludedIdx] ?? INCLUDED_ITEMS[0]!;

  return (
    <section
      id="tariffs"
      aria-labelledby="tariffs-heading"
      className="relative overflow-hidden bg-canvas-alt py-16 sm:py-24"
    >
      {/* Subtle warm ambient light behind the Floating Glass strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[340px] w-[860px] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse, rgba(232, 213, 186, 0.45) 0%, rgba(243, 238, 230, 0) 72%)",
        }}
      />

      <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Floating Liquid Glass "Everything Included" Strip */}
        <div className="liquid-glass mb-14 rounded-[28px] p-5 sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-serif text-[28px] leading-tight font-semibold text-ink sm:text-[34px]">
                Всё уже включено в цену каждого тарифа
              </h2>
              <p className="mt-1.5 text-[15px] text-ink-secondary">
                Без доплат за студию, визажиста и отпаривание — наведите или
                нажмите на пункт, чтобы увидеть детали.
              </p>
            </div>
            <div className="flex min-h-[56px] items-center rounded-[18px] bg-accent-soft px-4 py-2.5 text-[14px] font-medium text-ink lg:max-w-[460px]">
              <AnimatePresence mode="wait">
                <m.div
                  key={activeIncluded.index}
                  initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <strong className="font-semibold">{activeIncluded.title}:</strong>{" "}
                  {activeIncluded.detail}
                </m.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {INCLUDED_ITEMS.map((item, idx) => {
              const Icon = INCLUDED_ICONS[idx % INCLUDED_ICONS.length]!;
              const isSelected = idx === activeIncludedIdx;
              return (
                <button
                  key={item.index}
                  type="button"
                  onMouseEnter={() => setActiveIncludedIdx(idx)}
                  onClick={() => setActiveIncludedIdx(idx)}
                  className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-[14px] font-medium transition-colors ${
                    isSelected
                      ? "border-transparent text-espresso-text"
                      : "border-line bg-surface/95 text-ink hover:border-accent-deep hover:bg-surface"
                  }`}
                >
                  {isSelected && (
                    <m.span
                      layoutId="included-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-ink shadow-sm"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4 shrink-0" strokeWidth={1.6} />
                  <span className="relative z-10">{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tariffs Header & Liquid Glass Tabs */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2
              id="tariffs-heading"
              className="font-serif text-[clamp(2.3rem,4.2vw,3.8rem)] leading-[1.0] font-semibold tracking-[-0.02em] text-ink"
            >
              Тарифы и форматы съёмки
            </h2>
            <p className="mt-2.5 text-[16px] text-ink-secondary">
              Свайпните или проведите мышкой по фото тарифа, чтобы посмотреть
              ракурсы.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Категории тарифов"
            className="liquid-glass flex w-full flex-wrap justify-start gap-1 rounded-[22px] p-1.5 sm:inline-flex sm:w-auto sm:rounded-full"
          >
            {TARIFF_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative min-h-[44px] shrink-0 rounded-full px-5 py-2 text-[15px] font-semibold transition-colors ${
                    isSelected ? "text-espresso-text" : "text-ink hover:text-ink-soft"
                  }`}
                >
                  {isSelected && (
                    <m.span
                      layoutId="tariffs-tab-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {activeTab === "photo" && (
              <m.div
                key="photo"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 gap-7 lg:grid-cols-3"
              >
                {PHOTO_TARIFFS.map((tariff) => {
                  const isExpanded = expandedTariffId === tariff.id;
                  return (
                    <SpatialTiltCard key={tariff.id} maxTilt={3.5}>
                      <article className="quartz-card flex h-full flex-col justify-between rounded-[26px] p-4">
                        <div>
                          <HoverScrubGallery
                            images={tariff.images}
                            alt={`${tariff.title} — пример кадра`}
                            autoPlayMs={4500}
                            showMobileNavArrows
                            badgeBottom={
                              <span className="liquid-glass-sand inline-flex items-center rounded-full px-4 py-2 text-[15px] font-bold text-ink tabular-nums">
                                {tariff.minPriceLabel}
                              </span>
                            }
                          />

                          <div className="px-2 pt-5 pb-3">
                            <h3 className="font-serif text-[32px] leading-tight font-semibold text-ink">
                              {tariff.title}
                            </h3>
                            <p className="mt-2 text-[15px] leading-[1.55] text-ink-secondary">
                              {tariff.summary}
                            </p>

                            {/* Exact pricing lines */}
                            <ul className="mt-4 space-y-2.5 rounded-[18px] bg-canvas-alt p-4">
                              {tariff.pricingLines.map((line) => (
                                <li
                                  key={line}
                                  className="flex items-start gap-2.5 text-[15px] font-medium text-ink tabular-nums"
                                >
                                  <Check
                                    className="mt-0.5 h-4 w-4 shrink-0 text-ink"
                                    strokeWidth={1.8}
                                  />
                                  <span>{line}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-4 flex flex-wrap items-center gap-2">
                              <span className="inline-flex rounded-full bg-accent-soft px-3.5 py-1.5 text-[14px] font-medium text-ink">
                                {tariff.includedLabel}
                              </span>
                            </div>

                            {/* Progressive disclosure for Backgrounds & Benefits */}
                            <div className="mt-3">
                              <button
                                type="button"
                                aria-expanded={isExpanded}
                                onClick={() =>
                                  setExpandedTariffId((curr) =>
                                    curr === tariff.id ? null : tariff.id
                                  )
                                }
                                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-ink-secondary transition-colors hover:text-ink"
                              >
                                <span>Фоны и особенности</span>
                                <ChevronDown
                                  className={`h-4 w-4 transition-transform duration-200 ${
                                    isExpanded ? "rotate-180" : ""
                                  }`}
                                  strokeWidth={1.6}
                                />
                              </button>

                              <AnimatePresence initial={false}>
                                {isExpanded && (
                                  <m.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.22 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="space-y-2.5 pt-2 pb-2 text-[14px] leading-[1.5] text-ink-secondary">
                                      <p>
                                        <strong className="font-semibold text-ink">
                                          Фоны и локации:{" "}
                                        </strong>
                                        {tariff.backgroundsLabel}
                                      </p>
                                      <p>
                                        <strong className="font-semibold text-ink">
                                          Особенности:{" "}
                                        </strong>
                                        {tariff.benefitsLabel}
                                      </p>
                                    </div>
                                  </m.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        </div>

                        <div className="px-2 pt-2 pb-2">
                          <LiquidButton
                            fullWidth
                            variant="primary"
                            onClick={() =>
                              onSelectPreset({
                                mode: "sku",
                                service: tariff.id,
                                photoVariant: "standard",
                              })
                            }
                          >
                            <span>Выбрать в калькуляторе</span>
                            <ArrowDownRight className="h-4 w-4" strokeWidth={1.6} />
                          </LiquidButton>
                        </div>
                      </article>
                    </SpatialTiltCard>
                  );
                })}
              </m.div>
            )}

            {activeTab === "video" && (
              <m.div
                key="video"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 gap-6 md:grid-cols-2"
              >
                {VIDEO_TARIFFS.map((video) => (
                  <SpatialTiltCard key={video.id} maxTilt={3}>
                    <article className="quartz-card flex h-full flex-col justify-between rounded-[26px] p-7">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="liquid-glass-sand inline-flex rounded-full px-3.5 py-1.5 text-[14px] font-semibold text-ink">
                            {video.formats}
                          </span>
                        </div>

                        <h3 className="mt-4 font-serif text-[30px] leading-tight font-semibold text-ink">
                          {video.title}
                        </h3>
                        <p className="mt-2 text-[18px] font-bold text-ink tabular-nums">
                          {video.priceHeadline}
                        </p>
                        <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-secondary">
                          {video.details}
                        </p>

                        <ul className="mt-5 space-y-2.5 rounded-[18px] bg-canvas-alt p-4">
                          {video.pricingLines.map((line) => (
                            <li
                              key={line}
                              className="flex items-start gap-2.5 text-[15px] font-medium text-ink tabular-nums"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-ink"
                                strokeWidth={1.8}
                              />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6">
                        <LiquidButton
                          fullWidth
                          variant="primary"
                          onClick={() => {
                            if (video.id === "marketplace") {
                              onSelectPreset({
                                mode: "sku",
                                service: "video-marketplace",
                              });
                            } else if (video.id === "product-review") {
                              onSelectPreset({
                                mode: "sku",
                                service: "video-product",
                              });
                            } else if (video.id === "content-factory") {
                              onSelectPreset({
                                mode: "packages",
                                packageKind: "content-factory",
                              });
                            } else {
                              onSelectPreset({
                                mode: "packages",
                                packageKind: "business-reels",
                              });
                            }
                          }}
                        >
                          <span>Выбрать в калькуляторе</span>
                          <ArrowDownRight className="h-4 w-4" strokeWidth={1.6} />
                        </LiquidButton>
                      </div>
                    </article>
                  </SpatialTiltCard>
                ))}
              </m.div>
            )}

            {activeTab === "extras" && (
              <m.div
                key="extras"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="quartz-card rounded-[28px] p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {EXTRA_OPTIONS.map((opt) => (
                    <div
                      key={opt.title}
                      className="flex items-start justify-between gap-4 rounded-[18px] border border-line bg-canvas p-5"
                    >
                      <div>
                        <h3 className="text-[17px] font-semibold text-ink">
                          {opt.title}
                        </h3>
                        <p className="mt-1 text-[14px] text-ink-secondary">
                          {opt.note}
                        </p>
                      </div>
                      <span className="liquid-glass-sand shrink-0 rounded-full px-3.5 py-1.5 text-[14px] font-bold text-ink tabular-nums">
                        {opt.price}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[20px] bg-canvas-alt p-5 sm:flex-row sm:items-center">
                  <p className="text-[15px] text-ink-secondary">
                    Все дополнительные опции можно мгновенно скомбинировать в
                    калькуляторе.
                  </p>
                  <LiquidButton
                    variant="primary"
                    onClick={() => onSelectPreset({ mode: "sku" })}
                  >
                    <span>Открыть калькулятор</span>
                    <ArrowDownRight className="h-4 w-4" strokeWidth={1.6} />
                  </LiquidButton>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Info,
  Minus,
  Plus,
  Send,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import {
  buildOrderText,
  buildTelegramUrl,
  calculateOrder,
  formatRub,
} from "@/lib/calculator";
import type {
  CalculatorMode,
  CalculatorState,
  GarmentCategory,
  ModelItem,
  PhotoFormatVariant,
  SkuServiceKind,
} from "@/data/types";
import {
  AnimatedNumber,
  LiquidButton,
} from "@/components/motion/EditorialPrimitives";

interface CalculatorSectionProps {
  state: CalculatorState;
  onChange: (updater: (prev: CalculatorState) => CalculatorState) => void;
  selectedModel: ModelItem | null;
  onJumpToModels: () => void;
  showMobileSticky: boolean;
  onMobileBarVisibleChange?: (visible: boolean) => void;
  onOpenPrivacy?: () => void;
}

const SKU_SERVICES: readonly {
  id: SkuServiceKind;
  label: string;
  priceHint: string;
}[] = [
  { id: "catalog", label: "Фото: Каталог", priceHint: "от 4 800 ₽/арт" },
  { id: "lifestyle", label: "Фото: Lifestyle + UGC", priceHint: "от 5 000 ₽/арт" },
  { id: "predmetka", label: "Фото: Предметка", priceHint: "от 2 000 ₽/арт" },
  {
    id: "video-marketplace",
    label: "Видео для маркетплейсов",
    priceHint: "1 500 ₽/арт",
  },
  {
    id: "video-product",
    label: "Товарное / обзорное видео",
    priceHint: "3 000 ₽/арт",
  },
];

export function CalculatorSection({
  state,
  onChange,
  selectedModel,
  onJumpToModels,
  showMobileSticky,
  onMobileBarVisibleChange,
  onOpenPrivacy,
}: CalculatorSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [extrasOpen, setExtrasOpen] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [sectionReached, setSectionReached] = useState(false);

  const result = useMemo(
    () => calculateOrder(state, selectedModel),
    [state, selectedModel]
  );
  const orderText = useMemo(
    () => buildOrderText(state, result, selectedModel),
    [state, result, selectedModel]
  );
  const telegramUrl = useMemo(() => buildTelegramUrl(orderText), [orderText]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setSectionReached(true);
        }
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const isMobileBarVisible = sectionReached || showMobileSticky;

  useEffect(() => {
    onMobileBarVisibleChange?.(isMobileBarVisible);
  }, [isMobileBarVisible, onMobileBarVisibleChange]);

  const isPhotoService =
    state.service === "catalog" ||
    state.service === "lifestyle" ||
    state.service === "predmetka";

  const activeExtrasCount = useMemo(() => {
    let count = 0;
    if (state.service === "predmetka" && state.complexComposition) count += 1;
    if (isPhotoService) {
      if (state.secondLook) count += 1;
      if (state.outsideStudio) count += 1;
      if (state.allRawSources) count += 1;
      if (state.addProductVideoWithPhoto) count += 1;
    }
    if (
      state.service === "video-product" ||
      (isPhotoService && state.addProductVideoWithPhoto)
    ) {
      if (state.productVideoComplex) count += 1;
      if (state.productVideoProCam) count += 1;
    }
    if (state.infographicSlides > 0) count += 1;
    if (state.wbReviewCount > 0) count += 1;
    return count;
  }, [state, isPhotoService]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = orderText;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      ta.style.top = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      window.getSelection()?.removeAllRanges();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const setMode = (mode: CalculatorMode) =>
    onChange((prev) => ({ ...prev, mode }));

  const setSkuCount = (next: number) =>
    onChange((prev) => ({
      ...prev,
      skuCount: Math.max(1, Math.min(50, next)),
    }));

  const setPhotoVariant = (photoVariant: PhotoFormatVariant) =>
    onChange((prev) => ({ ...prev, photoVariant }));

  const setGarmentCategory = (garmentCategory: GarmentCategory) =>
    onChange((prev) => ({ ...prev, garmentCategory }));

  return (
    <>
      <section
        id="calculator"
        ref={sectionRef}
        aria-labelledby="calculator-heading"
        className="relative overflow-x-clip bg-canvas py-16 sm:py-24"
      >
        {/* Warm studio sunlight wash behind the sticky Liquid Glass receipt */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 right-[-5%] h-[540px] w-[540px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(214, 199, 183, 0.44) 0%, rgba(250, 247, 242, 0) 70%)",
          }}
        />

        <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2
                id="calculator-heading"
                className="font-serif text-[clamp(2.3rem,4.2vw,3.8rem)] leading-[1.0] font-semibold tracking-[-0.02em] text-ink"
              >
                Калькулятор стоимости
              </h2>
              <p className="mt-2.5 text-[16px] text-ink-secondary">
                Рассчитайте ориентировочную смету за минуту и сразу отправьте
                менеджеру.
              </p>
            </div>

            {/* Mode switcher in Liquid Glass */}
            <div
              role="tablist"
              aria-label="Режим калькулятора"
              className="liquid-glass inline-flex w-full rounded-full p-1.5 md:w-auto"
            >
              {[
                { id: "sku" as const, label: "По артикулам" },
                { id: "packages" as const, label: "Пакеты видео" },
              ].map((tab) => {
                const active = state.mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMode(tab.id)}
                    className={`relative min-h-[44px] flex-1 rounded-full px-5 py-2 text-[15px] font-semibold transition-colors md:flex-initial ${
                      active ? "text-espresso-text" : "text-ink hover:text-ink-soft"
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId="calc-mode-pill"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-ink"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left controls column */}
            <div className="space-y-5 lg:col-span-7">
              {state.mode === "sku" ? (
                <>
                  {/* Step 1: Service selector */}
                  <div className="quartz-card rounded-[26px] p-6">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <h3 className="text-[17px] font-semibold text-ink">
                        1. Формат съёмки
                      </h3>
                      <span className="rounded-full bg-accent-soft px-3 py-1 text-[14px] font-medium text-ink">
                        Точный прайс
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {SKU_SERVICES.map((svc) => {
                        const active = state.service === svc.id;
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() =>
                              onChange((prev) => ({
                                ...prev,
                                service: svc.id,
                                photoVariant: "standard",
                              }))
                            }
                            className={`flex min-h-[60px] flex-col justify-center rounded-[16px] border px-4 py-3 text-left transition-all ${
                              active
                                ? "border-ink bg-ink text-espresso-text shadow-md"
                                : "border-line bg-canvas text-ink hover:border-accent-deep hover:bg-surface"
                            }`}
                          >
                            <span className="text-[15px] font-semibold">
                              {svc.label}
                            </span>
                            <span
                              className={`text-[14px] tabular-nums ${
                                active
                                  ? "text-champagne"
                                  : "text-ink-secondary"
                              }`}
                            >
                              {svc.priceHint}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {isPhotoService && (
                      <div className="mt-5 border-t border-line pt-5">
                        <p className="mb-3 text-[14px] font-medium text-ink-secondary">
                          Пакет внутри тарифа
                        </p>
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          <button
                            type="button"
                            onClick={() => setPhotoVariant("standard")}
                            className={`flex min-h-[48px] items-center justify-between rounded-[14px] border px-4 py-2.5 text-left text-[14px] font-semibold transition-all ${
                              state.photoVariant === "standard"
                                ? "border-ink bg-accent-soft text-ink"
                                : "border-line bg-surface text-ink hover:border-accent-deep"
                            }`}
                          >
                            <span>
                              {state.service === "predmetka"
                                ? "Стандарт (5 фото + видео)"
                                : "Полный (12–15 фото + видео)"}
                            </span>
                          </button>

                          {state.service !== "predmetka" ? (
                            <button
                              type="button"
                              onClick={() => setPhotoVariant("mini")}
                              className={`flex min-h-[48px] items-center justify-between rounded-[14px] border px-4 py-2.5 text-left text-[14px] font-semibold transition-all ${
                                state.photoVariant === "mini"
                                  ? "border-ink bg-accent-soft text-ink"
                                  : "border-line bg-surface text-ink hover:border-accent-deep"
                              }`}
                            >
                              <span>
                                Мини-пакет 5 кадров (
                                {state.service === "catalog"
                                  ? "3 000 ₽"
                                  : "3 500 ₽"}
                                )
                              </span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setPhotoVariant("withModel")}
                              className={`flex min-h-[48px] items-center justify-between rounded-[14px] border px-4 py-2.5 text-left text-[14px] font-semibold transition-all ${
                                state.photoVariant === "withModel"
                                  ? "border-ink bg-accent-soft text-ink"
                                  : "border-line bg-surface text-ink hover:border-accent-deep"
                              }`}
                            >
                              <span>С моделью 5–6 кадров (3 000 ₽/арт)</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Step 2: SKU Quantity & Selected Model */}
                  <div className="quartz-card rounded-[26px] p-6">
                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="sku-range"
                          className="text-[17px] font-semibold text-ink"
                        >
                          2. Количество артикулов
                        </label>
                        <div className="mt-3 flex items-center gap-2.5">
                          <button
                            type="button"
                            aria-label="Уменьшить количество артикулов"
                            onClick={() => setSkuCount(state.skuCount - 1)}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-ink active:scale-[0.96]"
                          >
                            <Minus className="h-4 w-4" strokeWidth={1.6} />
                          </button>

                          <div className="flex h-11 min-w-[78px] items-center justify-center overflow-hidden rounded-[14px] border border-ink bg-surface px-3 font-display text-3xl font-black text-ink tabular-nums">
                            <AnimatePresence mode="popLayout" initial={false}>
                              <m.span
                                key={state.skuCount}
                                initial={{ y: 8, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -8, opacity: 0 }}
                                transition={{ duration: 0.16 }}
                              >
                                {state.skuCount}
                              </m.span>
                            </AnimatePresence>
                          </div>

                          <button
                            type="button"
                            aria-label="Увеличить количество артикулов"
                            onClick={() => setSkuCount(state.skuCount + 1)}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-ink active:scale-[0.96]"
                          >
                            <Plus className="h-4 w-4" strokeWidth={1.6} />
                          </button>
                        </div>

                        <div className="mt-4">
                          <input
                            id="sku-range"
                            type="range"
                            min={1}
                            max={25}
                            value={Math.min(25, state.skuCount)}
                            onChange={(e) => setSkuCount(Number(e.target.value))}
                            className="smotri-range"
                          />
                          <div className="mt-2 flex justify-between text-[14px] font-medium text-ink-secondary">
                            <span>1 арт</span>
                            <span>5 арт — скидка</span>
                            <span>15+ арт</span>
                          </div>
                        </div>

                        {/* Live Volume Discount Progress / Badge */}
                        {isPhotoService && state.photoVariant === "standard" && (
                          <div className="mt-4 rounded-[16px] bg-canvas-alt p-3.5">
                            {state.skuCount < 5 ? (
                              <div>
                                <p className="text-[14px] font-medium text-ink">
                                  Добавьте ещё {5 - state.skuCount} арт. —
                                  включится скидка −500 ₽/арт
                                </p>
                                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-studio">
                                  <div
                                    className="h-full rounded-full bg-ink transition-all duration-300"
                                    style={{
                                      width: `${(state.skuCount / 5) * 100}%`,
                                    }}
                                  />
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2 text-[14px] font-semibold text-ink">
                                <Sparkles className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                                <span>
                                  Скидка за объём активна: экономия{" "}
                                  <AnimatedNumber value={state.skuCount * 500} />
                                </span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Model binding */}
                      <div>
                        <span className="text-[17px] font-semibold text-ink">
                          3. Модель для съёмки
                        </span>

                        {selectedModel ? (
                          <div className="mt-3 flex items-center justify-between gap-3 rounded-[18px] border border-ink/30 bg-canvas p-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={selectedModel.image}
                                alt={selectedModel.name}
                                width={52}
                                height={68}
                                className="h-16 w-12 shrink-0 rounded-[12px] bg-studio object-cover object-top"
                              />
                              <div>
                                <p className="text-[15px] font-semibold text-ink">
                                  {selectedModel.name}
                                </p>
                                <p className="text-[14px] text-ink-secondary tabular-nums">
                                  {selectedModel.size} • {selectedModel.heightCm} см
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              aria-label="Убрать выбранную модель"
                              onClick={() =>
                                onChange((prev) => ({
                                  ...prev,
                                  selectedModelId: null,
                                }))
                              }
                              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-secondary transition-colors hover:bg-surface hover:text-ink"
                            >
                              <X className="h-4 w-4" strokeWidth={1.6} />
                            </button>
                          </div>
                        ) : (
                          <div className="mt-3 rounded-[18px] border border-dashed border-accent-deep bg-canvas p-4 text-[14px] leading-relaxed text-ink-secondary">
                            Модель не выбрана — менеджер подберёт типаж под ваш
                            товар и ТЗ.
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={onJumpToModels}
                          className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-surface px-4 text-[14px] font-semibold text-ink transition-colors hover:border-ink"
                        >
                          <UserCheck className="h-4 w-4" strokeWidth={1.6} />
                          {selectedModel ? "Сменить модель" : "Выбрать из каталога"}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Garment Category */}
                  {isPhotoService && (
                    <div className="quartz-card rounded-[26px] p-6">
                      <h3 className="text-[17px] font-semibold text-ink">
                        4. Категория товара
                      </h3>
                      <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {[
                          {
                            id: "standard" as const,
                            label: "Одежда / базовый",
                            delta: "Базовый тариф",
                          },
                          {
                            id: "swimwear" as const,
                            label: "Купальники",
                            delta: "+500 ₽/арт",
                          },
                          {
                            id: "lingerie" as const,
                            label: "Нижнее бельё",
                            delta: "+1 000 ₽/арт",
                          },
                        ].map((cat) => {
                          const active = state.garmentCategory === cat.id;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => setGarmentCategory(cat.id)}
                              className={`flex min-h-[58px] flex-col justify-center rounded-[16px] border px-4 py-2.5 text-left transition-all ${
                                active
                                  ? "border-ink bg-accent-soft text-ink shadow-sm"
                                  : "border-line bg-canvas text-ink hover:border-accent-deep"
                              }`}
                            >
                              <span className="text-[15px] font-semibold">
                                {cat.label}
                              </span>
                              <span className="text-[14px] text-ink-secondary tabular-nums">
                                {cat.delta}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Step 4: Collapsible Smart Accordion for Extra Options */}
                  <div className="quartz-card overflow-hidden rounded-[26px]">
                    <button
                      type="button"
                      aria-expanded={extrasOpen}
                      onClick={() => setExtrasOpen((v) => !v)}
                      className="flex min-h-[76px] w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-canvas-alt/50"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-[17px] font-semibold text-ink">
                            Дополнительные опции
                          </h3>
                          {activeExtrasCount > 0 && (
                            <span className="liquid-glass-sand rounded-full px-3 py-0.5 text-[14px] font-semibold text-ink tabular-nums">
                              Выбрано: {activeExtrasCount}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[14px] text-ink-secondary">
                          Второй образ, выезд, исходники, инфографика, отзывы WB
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink"
                      >
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-200 ${
                            extrasOpen ? "rotate-180" : ""
                          }`}
                          strokeWidth={1.6}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {extrasOpen && (
                        <m.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden border-t border-line"
                        >
                          <div className="p-6 pt-5">
                            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                              {state.service === "predmetka" && (
                                <OptionToggle
                                  checked={state.complexComposition}
                                  onToggle={() =>
                                    onChange((p) => ({
                                      ...p,
                                      complexComposition: !p.complexComposition,
                                    }))
                                  }
                                  title="Сложные композиции / составной товар"
                                  price="от +500 ₽/арт"
                                />
                              )}

                              {isPhotoService && (
                                <>
                                  <OptionToggle
                                    checked={state.secondLook}
                                    onToggle={() =>
                                      onChange((p) => ({
                                        ...p,
                                        secondLook: !p.secondLook,
                                      }))
                                    }
                                    title="Второй образ"
                                    price="+1 500 ₽/арт"
                                  />
                                  <OptionToggle
                                    checked={state.outsideStudio}
                                    onToggle={() =>
                                      onChange((p) => ({
                                        ...p,
                                        outsideStudio: !p.outsideStudio,
                                      }))
                                    }
                                    title="Съёмка вне студии (кафе / зал / улица)"
                                    price="+1 500 ₽/арт"
                                  />
                                  <OptionToggle
                                    checked={state.allRawSources}
                                    onToggle={() =>
                                      onChange((p) => ({
                                        ...p,
                                        allRawSources: !p.allRawSources,
                                      }))
                                    }
                                    title="Все исходники"
                                    price="+500 ₽/арт"
                                  />
                                  <OptionToggle
                                    checked={state.addProductVideoWithPhoto}
                                    onToggle={() =>
                                      onChange((p) => ({
                                        ...p,
                                        addProductVideoWithPhoto:
                                          !p.addProductVideoWithPhoto,
                                      }))
                                    }
                                    title="Товарное / обзорное видео при фотосъёмке"
                                    price="+2 500 ₽/арт"
                                  />
                                </>
                              )}

                              {(state.service === "video-product" ||
                                (isPhotoService &&
                                  state.addProductVideoWithPhoto)) && (
                                <>
                                  <OptionToggle
                                    checked={state.productVideoComplex}
                                    onToggle={() =>
                                      onChange((p) => ({
                                        ...p,
                                        productVideoComplex:
                                          !p.productVideoComplex,
                                      }))
                                    }
                                    title="Сложный товар в видео"
                                    price="от +500 ₽/арт"
                                  />
                                  <OptionToggle
                                    checked={state.productVideoProCam}
                                    onToggle={() =>
                                      onChange((p) => ({
                                        ...p,
                                        productVideoProCam:
                                          !p.productVideoProCam,
                                      }))
                                    }
                                    title="Профессиональная камера для видео"
                                    price="+1 000 ₽/арт"
                                  />
                                </>
                              )}
                            </div>

                            <div className="mt-5 grid grid-cols-1 gap-5 border-t border-line pt-5 sm:grid-cols-2">
                              <CounterField
                                label="Инфографика (300 ₽/слайд)"
                                value={state.infographicSlides}
                                unit="сл."
                                onChange={(v) =>
                                  onChange((p) => ({
                                    ...p,
                                    infographicSlides: v,
                                  }))
                                }
                              />
                              <CounterField
                                label="Фото-видео отзыв на WB (1 000 ₽)"
                                value={state.wbReviewCount}
                                unit="шт."
                                onChange={(v) =>
                                  onChange((p) => ({ ...p, wbReviewCount: v }))
                                }
                              />
                            </div>
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              ) : (
                /* Package Mode */
                <div className="quartz-card space-y-5 rounded-[26px] p-6">
                  <h3 className="text-[17px] font-semibold text-ink">
                    Пакеты видео для брендов и бизнеса
                  </h3>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() =>
                        onChange((p) => ({
                          ...p,
                          packageKind: "content-factory",
                        }))
                      }
                      className={`flex min-h-[140px] flex-col justify-between rounded-[20px] border p-5 text-left transition-all ${
                        state.packageKind === "content-factory"
                          ? "border-ink bg-ink text-espresso-text shadow-md"
                          : "border-line bg-canvas text-ink hover:border-accent-deep"
                      }`}
                    >
                      <div>
                        <p className="font-serif text-[26px] leading-tight font-semibold">
                          Контент-завод для брендов
                        </p>
                        <p
                          className={`mt-2 text-[14px] leading-relaxed ${
                            state.packageKind === "content-factory"
                              ? "text-espresso-secondary"
                              : "text-ink-secondary"
                          }`}
                        >
                          Тренды, сценарии, модель, образы, монтаж + публикация у
                          блогеров команды
                        </p>
                      </div>
                      <p
                        className={`mt-4 text-[17px] font-bold tabular-nums ${
                          state.packageKind === "content-factory"
                            ? "text-champagne"
                            : "text-ink"
                        }`}
                      >
                        от 20 000 ₽
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onChange((p) => ({
                          ...p,
                          packageKind: "business-reels",
                        }))
                      }
                      className={`flex min-h-[140px] flex-col justify-between rounded-[20px] border p-5 text-left transition-all ${
                        state.packageKind === "business-reels"
                          ? "border-ink bg-ink text-espresso-text shadow-md"
                          : "border-line bg-canvas text-ink hover:border-accent-deep"
                      }`}
                    >
                      <div>
                        <p className="font-serif text-[26px] leading-tight font-semibold">
                          Видео / Reels для бизнеса
                        </p>
                        <p
                          className={`mt-2 text-[14px] leading-relaxed ${
                            state.packageKind === "business-reels"
                              ? "text-espresso-secondary"
                              : "text-ink-secondary"
                          }`}
                        >
                          Идеи и сценарии под нишу, координация сотрудников на
                          месте, монтаж
                        </p>
                      </div>
                      <p
                        className={`mt-4 text-[17px] font-bold tabular-nums ${
                          state.packageKind === "business-reels"
                            ? "text-champagne"
                            : "text-ink"
                        }`}
                      >
                        от 15 000 ₽
                      </p>
                    </button>
                  </div>

                  {state.packageKind === "business-reels" && (
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <OptionToggle
                        checked={state.packageNeedModel}
                        onToggle={() =>
                          onChange((p) => ({
                            ...p,
                            packageNeedModel: !p.packageNeedModel,
                          }))
                        }
                        title="Нужна модель команды"
                        price="Подбор"
                      />
                      <OptionToggle
                        checked={state.packageProCam}
                        onToggle={() =>
                          onChange((p) => ({
                            ...p,
                            packageProCam: !p.packageProCam,
                          }))
                        }
                        title="Профессиональная камера"
                        price="По запросу"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="package-comment"
                      className="block text-[14px] font-medium text-ink-secondary"
                    >
                      Ниша / комментарий к задаче (необязательно)
                    </label>
                    <textarea
                      id="package-comment"
                      rows={3}
                      value={state.packageComment}
                      onChange={(e) =>
                        onChange((p) => ({
                          ...p,
                          packageComment: e.target.value,
                        }))
                      }
                      placeholder="Например: женская одежда, 10 Reels в месяц или съёмка в салоне..."
                      className="mt-2 w-full rounded-[16px] border border-line bg-canvas px-4 py-3 text-[15px] text-ink placeholder:text-ink-secondary focus:border-ink focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Right column: Floating Sticky Liquid Glass Receipt */}
            <aside className="lg:sticky lg:top-24 lg:col-span-5">
              <div className="liquid-glass rounded-[28px] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                  <span className="font-serif text-[28px] leading-none font-semibold text-ink">
                    Ваша смета
                  </span>
                  <span className="liquid-glass-sand inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[14px] font-semibold text-ink">
                    <Sparkles className="h-4 w-4" strokeWidth={1.6} />
                    AI 1-е фото 0 ₽
                  </span>
                </div>

                {/* Animated receipt breakdown */}
                <ul className="mt-4 space-y-3 border-b border-line pb-5">
                  <AnimatePresence initial={false}>
                    {result.lines.map((line) => (
                      <m.li
                        key={line.label}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="flex items-start justify-between gap-4 text-[15px]"
                      >
                        <div>
                          <p className="font-medium text-ink">{line.label}</p>
                          {line.note && (
                            <p className="mt-0.5 text-[14px] text-ink-secondary">
                              {line.note}
                            </p>
                          )}
                        </div>
                        <span className="shrink-0 font-semibold text-ink tabular-nums">
                          {line.isFree
                            ? "Бесплатно"
                            : `${line.isFromPrefix ? "от " : ""}${formatRub(
                                line.amount
                              )}`}
                        </span>
                      </m.li>
                    ))}
                  </AnimatePresence>
                </ul>

                {result.notices.length > 0 && (
                  <div className="mt-4 space-y-2 border-b border-line pb-4">
                    {result.notices.map((notice) => (
                      <div
                        key={notice}
                        className="flex items-start gap-2.5 rounded-[16px] bg-accent-soft/85 p-3.5 text-[14px] leading-[1.45] text-ink"
                      >
                        <Info
                          className="mt-0.5 h-4 w-4 shrink-0 text-ink"
                          strokeWidth={1.6}
                        />
                        <span>{notice}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Total */}
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-[14px] font-medium text-ink-secondary">
                      Итого ориентировочно
                    </p>
                    {result.perSkuEffective !== null && state.skuCount > 1 && (
                      <p className="mt-0.5 text-[14px] font-medium text-ink-secondary tabular-nums">
                        ~ <AnimatedNumber value={result.perSkuEffective} suffix=" ₽ / арт" />
                      </p>
                    )}
                  </div>
                  <div className="font-display text-4xl font-black tracking-[-0.02em] text-ink sm:text-5xl">
                    <AnimatedNumber
                      value={result.total}
                      prefix={result.isFromTotal ? "от " : ""}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 space-y-3">
                  <LiquidButton
                    fullWidth
                    sheen
                    variant="primary"
                    href={telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Send className="h-4 w-4" strokeWidth={1.6} />
                    <span>Отправить в @smotri_manager</span>
                  </LiquidButton>

                  <LiquidButton
                    fullWidth
                    variant="glass"
                    onClick={handleCopy}
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" strokeWidth={1.8} />
                        <span>Расчёт скопирован</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" strokeWidth={1.5} />
                        <span>Скопировать расчёт</span>
                      </>
                    )}
                  </LiquidButton>

                  <p className="pt-1 text-center text-[14px] leading-snug text-ink-secondary">
                    Нажимая кнопку, вы соглашаетесь с{" "}
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="font-medium text-ink underline underline-offset-4 transition-colors hover:text-ink-soft"
                    >
                      политикой обработки персональных данных (152-ФЗ)
                    </button>
                    .
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Mobile Floating Liquid Glass Island */}
      <AnimatePresence>
        {isMobileBarVisible && (
          <m.div
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-x-4 bottom-[max(0.85rem,env(safe-area-inset-bottom))] z-30 lg:hidden"
          >
            <div className="liquid-glass mx-auto flex max-w-[540px] items-center justify-between gap-3 rounded-full px-4 py-2.5">
              <button
                type="button"
                onClick={() => setMobileSheetOpen(true)}
                className="flex min-h-[44px] flex-col items-start justify-center pl-1 text-left"
              >
                <span className="inline-flex items-center gap-1 text-[14px] font-medium text-ink-secondary">
                  Итого <ChevronUp className="h-4 w-4" strokeWidth={1.6} />
                </span>
                <span className="font-display text-2xl leading-none font-black text-ink tabular-nums">
                  <AnimatedNumber
                    value={result.total}
                    prefix={result.isFromTotal ? "от " : ""}
                  />
                </span>
              </button>

              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-5 text-[14px] font-semibold text-espresso-text active:scale-[0.98]"
              >
                <Send className="h-4 w-4" strokeWidth={1.6} />
                <span>В Telegram</span>
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Mobile Expandable Liquid Glass Receipt Sheet */}
      <AnimatePresence>
        {mobileSheetOpen && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end bg-espresso/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileSheetOpen(false)}
          >
            <m.div
              role="dialog"
              aria-modal="true"
              aria-label="Детали расчёта"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass max-h-[84vh] w-full overflow-y-auto rounded-t-[32px] p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
            >
              <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
                <span className="font-serif text-[24px] font-semibold text-ink">
                  Детализация расчёта
                </span>
                <button
                  type="button"
                  aria-label="Закрыть чек"
                  onClick={() => setMobileSheetOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>

              <ul className="space-y-2.5 border-b border-line pb-4">
                {result.lines.map((line) => (
                  <li
                    key={line.label}
                    className="flex items-start justify-between gap-3 text-[15px]"
                  >
                    <span className="text-ink">{line.label}</span>
                    <span className="shrink-0 font-semibold text-ink tabular-nums">
                      {line.isFree
                        ? "0 ₽"
                        : `${line.isFromPrefix ? "от " : ""}${formatRub(
                            line.amount
                          )}`}
                    </span>
                  </li>
                ))}
              </ul>

              {result.notices.length > 0 && (
                <div className="mt-3 space-y-2">
                  {result.notices.map((n) => (
                    <p
                      key={n}
                      className="rounded-[14px] bg-accent-soft p-3 text-[14px] text-ink"
                    >
                      {n}
                    </p>
                  ))}
                </div>
              )}

              <div className="mt-4 flex items-baseline justify-between border-t border-line pt-3">
                <span className="text-[14px] font-medium text-ink-secondary">
                  Итого ориентировочно
                </span>
                <span className="font-display text-3xl font-black text-ink tabular-nums">
                  <AnimatedNumber
                    value={result.total}
                    prefix={result.isFromTotal ? "от " : ""}
                  />
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-5 text-[15px] font-semibold text-espresso-text"
                >
                  <Send className="h-4 w-4" strokeWidth={1.6} />
                  Отправить в @smotri_manager
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 text-[14px] font-semibold text-ink"
                >
                  {copied ? "Скопировано" : "Скопировать текст расчёта"}
                </button>
                <p className="pt-1 text-center text-[14px] leading-snug text-ink-secondary">
                  Нажимая кнопку, вы соглашаетесь с{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileSheetOpen(false);
                      onOpenPrivacy?.();
                    }}
                    className="font-medium text-ink underline underline-offset-4"
                  >
                    политикой обработки персональных данных (152-ФЗ)
                  </button>
                  .
                </p>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

interface OptionToggleProps {
  checked: boolean;
  onToggle: () => void;
  title: string;
  price: string;
}

function OptionToggle({ checked, onToggle, title, price }: OptionToggleProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onToggle}
      className={`flex min-h-[56px] items-center justify-between gap-3 rounded-[16px] border px-4 py-3 text-left transition-all ${
        checked
          ? "border-ink bg-accent-soft text-ink shadow-sm"
          : "border-line bg-canvas text-ink hover:border-accent-deep"
      }`}
    >
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
            checked ? "border-ink bg-ink text-espresso-text" : "border-ink-secondary bg-surface"
          }`}
        >
          {checked && <Check className="h-3.5 w-3.5" strokeWidth={2} />}
        </span>
        <span className="text-[14px] font-medium leading-snug">{title}</span>
      </div>
      <span className="shrink-0 text-[14px] font-semibold text-ink-secondary tabular-nums">
        {price}
      </span>
    </button>
  );
}

interface CounterFieldProps {
  label: string;
  value: number;
  unit: string;
  onChange: (next: number) => void;
}

function CounterField({ label, value, unit, onChange }: CounterFieldProps) {
  return (
    <div>
      <span className="block text-[14px] font-medium text-ink">{label}</span>
      <div className="mt-2.5 flex items-center gap-2.5">
        <button
          type="button"
          aria-label={`Уменьшить: ${label}`}
          onClick={() => onChange(Math.max(0, value - 1))}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-ink"
        >
          <Minus className="h-4 w-4" strokeWidth={1.6} />
        </button>
        <span className="inline-flex h-11 min-w-[74px] items-center justify-center rounded-[14px] border border-line bg-canvas px-3 text-[15px] font-semibold text-ink tabular-nums">
          {value} {unit}
        </span>
        <button
          type="button"
          aria-label={`Увеличить: ${label}`}
          onClick={() => onChange(Math.min(50, value + 1))}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-ink"
        >
          <Plus className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}

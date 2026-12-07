"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Expand,
  Heart,
  Info,
  X,
} from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import {
  KIDS_PROFILES,
  MODELS,
  PAIRED_SCENARIOS,
} from "@/data/models";
import type { ModelItem, ModelTab } from "@/data/types";
import {
  HoverScrubGallery,
  LiquidButton,
  SpatialTiltCard,
} from "@/components/motion/EditorialPrimitives";

interface ModelsSectionProps {
  selectedModelId: string | null;
  onSelectModel: (modelId: string) => void;
  onJumpToCalculator: () => void;
}

const MODEL_TABS: readonly { id: ModelTab; label: string; count?: number }[] = [
  { id: "all", label: "Все", count: MODELS.length },
  {
    id: "female",
    label: "Девушки",
    count: MODELS.filter((m) => m.category === "female").length,
  },
  {
    id: "male",
    label: "Мужчины",
    count: MODELS.filter((m) => m.category === "male").length,
  },
  { id: "kids", label: "Дети" },
  { id: "paired", label: "Парные съёмки" },
];

export function ModelsSection({
  selectedModelId,
  onSelectModel,
  onJumpToCalculator,
}: ModelsSectionProps) {
  const [activeTab, setActiveTab] = useState<ModelTab>("all");
  const [lingerieOnly, setLingerieOnly] = useState(false);
  const [showAllModels, setShowAllModels] = useState(false);
  const [lightboxModel, setLightboxModel] = useState<ModelItem | null>(null);
  const [lightboxFrameIdx, setLightboxFrameIdx] = useState(0);
  const [lightboxDir, setLightboxDir] = useState<1 | -1>(1);
  const lightboxTouchX = useRef(0);
  const lightboxTouchY = useRef(0);
  const lightboxTouchActive = useRef(false);

  const filteredAdultModels = useMemo(() => {
    if (activeTab === "kids" || activeTab === "paired") return [];
    return MODELS.filter((model) => {
      if (activeTab === "female" && model.category !== "female") return false;
      if (activeTab === "male" && model.category !== "male") return false;
      if (lingerieOnly && !model.shootsLingerie) return false;
      return true;
    });
  }, [activeTab, lingerieOnly]);

  const visibleAdultModels = useMemo(() => {
    if (activeTab === "all" && !showAllModels) {
      return filteredAdultModels.slice(0, 8);
    }
    return filteredAdultModels;
  }, [activeTab, filteredAdultModels, showAllModels]);

  const showExpandButton =
    activeTab === "all" && !showAllModels && filteredAdultModels.length > 8;

  const showLingerieToggle = activeTab !== "kids" && activeTab !== "paired";

  useEffect(() => {
    if (!lightboxModel) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxModel(null);
      } else if (e.key === "ArrowRight") {
        setLightboxFrameIdx((i) => (i + 1) % lightboxModel.gallery.length);
      } else if (e.key === "ArrowLeft") {
        setLightboxFrameIdx(
          (i) =>
            (i - 1 + lightboxModel.gallery.length) %
            lightboxModel.gallery.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxModel]);

  const openLightbox = (model: ModelItem) => {
    setLightboxModel(model);
    setLightboxFrameIdx(0);
  };

  return (
    <section
      id="models"
      aria-labelledby="models-heading"
      className="bg-canvas-alt py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6">
          <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
            <div>
              <h2
                id="models-heading"
                className="font-serif text-[clamp(2.3rem,4.2vw,3.8rem)] leading-[1.0] font-semibold tracking-[-0.02em] text-ink"
              >
                Модели продакшена
              </h2>
              <p className="mt-2.5 text-[16px] text-ink-secondary">
                Свайпните или наведите курсор на фото модели, чтобы пролистать
                образы.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {/* Liquid Glass category tabs */}
              <div
                role="tablist"
                aria-label="Фильтр моделей"
                className="liquid-glass flex w-full flex-wrap justify-start gap-1 rounded-[22px] p-1.5 sm:w-fit sm:rounded-full"
              >
              {MODEL_TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative min-h-[44px] shrink-0 rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${
                      active ? "text-espresso-text" : "text-ink hover:text-ink-soft"
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId="models-tab-pill"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-ink"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>{tab.label}</span>
                      {tab.count !== undefined && (
                        <span
                          className={`text-[14px] tabular-nums ${
                            active ? "text-champagne" : "text-ink-secondary"
                          }`}
                        >
                          {tab.count}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Lingerie / Swimwear switch pill */}
            {showLingerieToggle && (
              <button
                type="button"
                role="switch"
                aria-checked={lingerieOnly}
                onClick={() => setLingerieOnly((v) => !v)}
                className={`inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-full border px-4 text-[14px] font-medium transition-all ${
                  lingerieOnly
                    ? "border-ink bg-accent-soft text-ink shadow-sm"
                    : "border-line bg-surface text-ink hover:border-accent-deep"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                    lingerieOnly
                      ? "border-ink bg-ink text-espresso-text"
                      : "border-ink-secondary bg-canvas"
                  }`}
                >
                  {lingerieOnly && <Check className="h-3.5 w-3.5" strokeWidth={2} />}
                </span>
                <span>Снимает бельё / купальники</span>
              </button>
            )}
            </div>
          </div>
        </div>

        {/* Adult models uniform grid */}
        {(activeTab === "all" || activeTab === "female" || activeTab === "male") && (
          <>
            <m.div
              layout
              className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {visibleAdultModels.map((model) => {
                  const isSelected = selectedModelId === model.id;
                  return (
                    <m.article
                      layout
                      key={model.id}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.24 }}
                      className="h-full"
                    >
                      <SpatialTiltCard maxTilt={3.5}>
                        <div
                          className={`quartz-card flex h-full flex-col justify-between rounded-[24px] p-3.5 ${
                            isSelected ? "ring-2 ring-ink" : ""
                          }`}
                        >
                          <div>
                            <HoverScrubGallery
                              images={[model.image, ...model.gallery]}
                              alt={`${model.name} — модель SMOTRI (${model.size}, ${model.heightCm} см)`}
                              isCutout={model.isCutout}
                              showMobileNavArrows
                              badgeTopLeft={
                                model.badge ? (
                                  <span className="liquid-glass-sand inline-flex items-center rounded-full px-3 py-1 text-[14px] font-bold text-ink">
                                    TOP
                                  </span>
                                ) : undefined
                              }
                              badgeTopRight={
                                <button
                                  type="button"
                                  onClick={() => openLightbox(model)}
                                  aria-label={`Смотреть кадры работ: ${model.name}`}
                                  className="liquid-glass inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-transform hover:scale-105"
                                >
                                  <Expand className="h-4 w-4" strokeWidth={1.6} />
                                </button>
                              }
                            />

                            {/* Clean Name & Open Readable Measurements (>= 14px) */}
                            <div className="px-1.5 pt-4 pb-2">
                              <div className="flex items-center justify-between gap-2">
                                <h3 className="font-serif text-[28px] leading-none font-semibold text-ink">
                                  {model.name}
                                </h3>
                                <span className="rounded-full bg-accent-soft px-3 py-1 text-[14px] font-bold text-ink tabular-nums">
                                  {model.size}
                                </span>
                              </div>

                              {(model.badge || model.shootsLingerie) && (
                                <div className="mt-2.5 flex flex-wrap gap-1.5">
                                  {model.badge && (
                                    <span className="liquid-glass-sand inline-flex items-center rounded-full px-3 py-1 text-[14px] font-semibold text-ink">
                                      {model.badge}
                                    </span>
                                  )}
                                  {model.shootsLingerie && (
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-[14px] font-medium text-ink">
                                      <Heart className="h-3.5 w-3.5 fill-accent text-ink" strokeWidth={1.5} />
                                      <span>Бельё / купальники</span>
                                    </span>
                                  )}
                                </div>
                              )}

                              <dl className="mt-3.5 grid grid-cols-2 gap-x-3 gap-y-2 rounded-[16px] bg-canvas-alt p-3.5 text-[14px] tabular-nums">
                                <div>
                                  <dt className="text-ink-secondary">Рост</dt>
                                  <dd className="font-semibold text-ink">
                                    {model.heightCm} см
                                  </dd>
                                </div>
                                <div>
                                  <dt className="text-ink-secondary">Обувь</dt>
                                  <dd className="font-semibold text-ink">
                                    {model.shoeSize}
                                  </dd>
                                </div>
                                <div className="col-span-2 border-t border-line pt-2">
                                  <dt className="text-ink-secondary">
                                    {model.measurementLabel}
                                  </dt>
                                  <dd className="font-semibold text-ink">
                                    {model.measurements}
                                  </dd>
                                </div>
                              </dl>

                              <p className="mt-2.5 text-[14px] text-ink-secondary">
                                {model.minSkuNote}
                              </p>
                            </div>
                          </div>

                          <div className="grid grid-cols-[1fr_auto] items-center gap-2 px-1.5 pt-3 pb-1">
                            <LiquidButton
                              fullWidth
                              variant={isSelected ? "accent" : "primary"}
                              onClick={() => onSelectModel(model.id)}
                              className="!min-h-[44px] !px-4 !py-2 !text-[14px]"
                            >
                              {isSelected ? (
                                <>
                                  <Check className="h-4 w-4" strokeWidth={2} />
                                  <span>В расчёте</span>
                                </>
                              ) : (
                                <span>Выбрать модель</span>
                              )}
                            </LiquidButton>

                            <button
                              type="button"
                              onClick={() => openLightbox(model)}
                              className="min-h-[44px] rounded-full border border-line bg-surface px-4 text-[14px] font-semibold text-ink transition-colors hover:border-ink"
                            >
                              Кадры
                            </button>
                          </div>
                        </div>
                      </SpatialTiltCard>
                    </m.article>
                  );
                })}
              </AnimatePresence>
            </m.div>

            {/* Smart 8-of-16 expand button */}
            {showExpandButton && (
              <div className="mt-9 flex justify-center">
                <LiquidButton
                  variant="glass"
                  onClick={() => setShowAllModels(true)}
                >
                  Показать все модели ({filteredAdultModels.length})
                </LiquidButton>
              </div>
            )}

            {/* Teasers for Kids & Paired shoots */}
            {activeTab === "all" && (
              <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("kids")}
                  className="quartz-card flex items-center justify-between gap-4 rounded-[24px] p-6 text-left"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-[14px] font-medium text-ink">
                      Отдельный раздел
                    </span>
                    <h3 className="mt-3 font-serif text-[26px] leading-tight font-semibold text-ink">
                      Модели-дети (от малышей до подростков)
                    </h3>
                    <p className="mt-1.5 text-[15px] text-ink-secondary">
                      Подбираем возраст, рост, типаж и настроение под запрос
                    </p>
                  </div>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-canvas-alt text-ink">
                    <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("paired")}
                  className="quartz-card flex items-center justify-between gap-4 rounded-[24px] p-6 text-left"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-[14px] font-medium text-ink">
                      Совместные съёмки
                    </span>
                    <h3 className="mt-3 font-serif text-[26px] leading-tight font-semibold text-ink">
                      Парные съёмки (девушка + парень, XS + XL)
                    </h3>
                    <p className="mt-1.5 text-[15px] text-ink-secondary">
                      Показ товара на разных типажах, размерах и сценариях жизни
                    </p>
                  </div>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-canvas-alt text-ink">
                    <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                </button>
              </div>
            )}
          </>
        )}

        {/* Kids tab */}
        {activeTab === "kids" && (
          <div className="mt-10 space-y-6">
            <div className="quartz-card flex flex-col justify-between gap-4 rounded-[24px] p-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-serif text-[28px] leading-tight font-semibold text-ink">
                  Дети — от самых маленьких до подростков
                </h3>
                <p className="mt-1.5 text-[15px] text-ink-secondary">
                  Индивидуально подбираем возраст и рост (от 68 до 158 см), типаж
                  и стиль бренда.
                </p>
              </div>
              <LiquidButton variant="primary" onClick={onJumpToCalculator}>
                Рассчитать детскую съёмку
              </LiquidButton>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {KIDS_PROFILES.map((kid) => (
                <SpatialTiltCard key={kid.id} maxTilt={3.5}>
                  <article className="quartz-card h-full rounded-[24px] p-3.5">
                    <div className="studio-cyclorama relative aspect-[3/4] overflow-hidden rounded-[18px]">
                      <img
                        src={kid.image}
                        alt={`${kid.title} — ${kid.ageRange}`}
                        width={680}
                        height={907}
                        loading="lazy"
                        className={`h-full w-full ${
                          kid.isCutout
                            ? "object-contain object-bottom pt-3"
                            : "object-cover object-top"
                        }`}
                      />
                    </div>
                    <div className="px-2 pt-4 pb-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[14px] font-medium text-ink-secondary">
                        <span>{kid.ageRange}</span>
                        <span className="rounded-full bg-accent-soft px-3 py-0.5 text-ink">
                          {kid.heightRange}
                        </span>
                      </div>
                      <h4 className="mt-2 font-serif text-[26px] leading-tight font-semibold text-ink">
                        {kid.title}
                      </h4>
                      <p className="mt-1.5 text-[15px] text-ink-secondary">
                        {kid.note}
                      </p>
                    </div>
                  </article>
                </SpatialTiltCard>
              ))}
            </div>
          </div>
        )}

        {/* Paired shoots tab */}
        {activeTab === "paired" && (
          <div className="mt-10 space-y-6">
            <div className="quartz-card flex flex-col justify-between gap-4 rounded-[24px] p-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-serif text-[28px] leading-tight font-semibold text-ink">
                  Парные съёмки — разные типажи и размеры в одном кадре
                </h3>
                <p className="mt-1.5 text-[15px] text-ink-secondary">
                  Девушка + парень, брюнетка + блондинка, «мама» + ребёнок, XS +
                  XL и любые сочетания под ваш запрос.
                </p>
              </div>
              <LiquidButton variant="primary" onClick={onJumpToCalculator}>
                Рассчитать парную съёмку
              </LiquidButton>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PAIRED_SCENARIOS.map((pair) => (
                <SpatialTiltCard key={pair.id} maxTilt={3.5}>
                  <article className="quartz-card h-full rounded-[24px] p-3.5">
                    <div className="studio-cyclorama relative aspect-[3/4] overflow-hidden rounded-[18px]">
                      <img
                        src={pair.image}
                        alt={pair.title}
                        width={720}
                        height={960}
                        loading="lazy"
                        className={`h-full w-full ${
                          pair.isCutout
                            ? "object-contain object-bottom pt-3"
                            : "object-cover object-top"
                        }`}
                      />
                    </div>
                    <div className="px-2 pt-4 pb-2">
                      <h4 className="font-serif text-[24px] leading-tight font-semibold text-ink">
                        {pair.title}
                      </h4>
                      <p className="mt-1.5 text-[15px] font-medium text-ink">
                        {pair.subtitle}
                      </p>
                      <p className="mt-1 text-[14px] text-ink-secondary">
                        {pair.note}
                      </p>
                    </div>
                  </article>
                </SpatialTiltCard>
              ))}
            </div>
          </div>
        )}

        {/* Footnote */}
        <div className="quartz-card mt-10 flex items-start gap-3.5 rounded-[22px] p-5 sm:p-6">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-ink" strokeWidth={1.6} />
          <p className="text-[15px] leading-[1.55] text-ink-secondary">
            Бесплатный подбор редких типажей и моделей{" "}
            <strong className="font-semibold text-ink">+SIZE</strong> вне
            основной базы. Модель{" "}
            <strong className="font-semibold text-ink">Анастасия</strong>{" "}
            снимает от 1 артикула; для части моделей действует минимальный объём
            артикулов — доступность уточнит менеджер.
          </p>
        </div>
      </div>

      {/* 70/30 Frosted Glass Model Lightbox */}
      <AnimatePresence>
        {lightboxModel && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxModel(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/75 p-3 backdrop-blur-md sm:p-6"
          >
            <m.div
              role="dialog"
              aria-modal="true"
              aria-label={`Портфолио модели ${lightboxModel.name}`}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="quartz-card grid max-h-[90vh] w-full max-w-[940px] grid-cols-1 overflow-y-auto rounded-[28px] md:grid-cols-12 md:overflow-hidden"
            >
              {/* Left 70%: Real studio frames with mobile touch swipe */}
              <div className="studio-cyclorama relative flex flex-col justify-between md:col-span-7">
                <div
                  onTouchStart={(e) => {
                    if (
                      e.touches.length !== 1 ||
                      (e.target as HTMLElement).closest("button")
                    ) {
                      lightboxTouchActive.current = false;
                      return;
                    }
                    const t = e.touches[0];
                    if (!t) return;
                    lightboxTouchX.current = t.clientX;
                    lightboxTouchY.current = t.clientY;
                    lightboxTouchActive.current = true;
                  }}
                  onTouchEnd={(e) => {
                    if (!lightboxTouchActive.current) return;
                    lightboxTouchActive.current = false;
                    const t = e.changedTouches[0];
                    if (!t || lightboxModel.gallery.length <= 1) return;
                    const dx = t.clientX - lightboxTouchX.current;
                    const dy = t.clientY - lightboxTouchY.current;
                    if (Math.abs(dx) >= 32 && Math.abs(dx) > Math.abs(dy) * 1.15) {
                      const dir = dx < 0 ? 1 : -1;
                      setLightboxDir(dir);
                      setLightboxFrameIdx(
                        (i) =>
                          (i + dir + lightboxModel.gallery.length) %
                          lightboxModel.gallery.length
                      );
                    }
                  }}
                  onTouchCancel={() => {
                    lightboxTouchActive.current = false;
                  }}
                  className="relative flex h-[360px] w-full touch-pan-y items-center justify-center overflow-hidden sm:h-[440px] md:h-[min(64vh,520px)]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <m.img
                      key={lightboxFrameIdx}
                      src={
                        lightboxModel.gallery[lightboxFrameIdx] ??
                        lightboxModel.image
                      }
                      alt={`${lightboxModel.name} — кадр ${lightboxFrameIdx + 1}`}
                      width={840}
                      height={1120}
                      initial={{ opacity: 0, x: lightboxDir * 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: lightboxDir * -24 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-contain object-center"
                    />
                  </AnimatePresence>

                  {lightboxModel.gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Предыдущий кадр"
                        onClick={() => {
                          setLightboxDir(-1);
                          setLightboxFrameIdx(
                            (i) =>
                              (i - 1 + lightboxModel.gallery.length) %
                              lightboxModel.gallery.length
                          );
                        }}
                        className="liquid-glass absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-ink"
                      >
                        <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
                      </button>
                      <button
                        type="button"
                        aria-label="Следующий кадр"
                        onClick={() => {
                          setLightboxDir(1);
                          setLightboxFrameIdx(
                            (i) => (i + 1) % lightboxModel.gallery.length
                          );
                        }}
                        className="liquid-glass absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-ink"
                      >
                        <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnails */}
                {lightboxModel.gallery.length > 1 && (
                  <div
                    className={`grid gap-2 border-t border-line bg-canvas p-2.5 ${
                      lightboxModel.gallery.length === 2
                        ? "grid-cols-2"
                        : lightboxModel.gallery.length === 3
                          ? "grid-cols-3"
                          : "grid-cols-4"
                    }`}
                  >
                    {lightboxModel.gallery.map((frame, i) => (
                      <button
                        key={frame}
                        type="button"
                        onClick={() => setLightboxFrameIdx(i)}
                        aria-label={`Показать кадр ${i + 1}`}
                        className={`h-20 overflow-hidden rounded-[12px] border-2 transition-all sm:h-24 ${
                          i === lightboxFrameIdx
                            ? "border-ink shadow-sm"
                            : "border-transparent hover:border-accent-deep"
                        }`}
                      >
                        <img
                          src={frame}
                          alt={`${lightboxModel.name} миниатюра ${i + 1}`}
                          width={210}
                          height={280}
                          className="h-full w-full object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right 30%: Parameters & CTA */}
              <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-5">
                <div>
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                    <div>
                      <p className="text-[14px] font-medium text-ink-secondary">
                        Карточка модели
                      </p>
                      <h3 className="mt-1 font-serif text-[36px] leading-none font-semibold text-ink">
                        {lightboxModel.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      aria-label="Закрыть окно модели"
                      onClick={() => setLightboxModel(null)}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-ink"
                    >
                      <X className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                  </div>

                  {lightboxModel.badge && (
                    <span className="liquid-glass-sand mt-4 inline-flex rounded-full px-3.5 py-1.5 text-[14px] font-bold text-ink">
                      {lightboxModel.badge}
                    </span>
                  )}

                  <dl className="mt-5 divide-y divide-line border-y border-line text-[15px] tabular-nums">
                    <div className="flex justify-between py-3">
                      <dt className="text-ink-secondary">Размер одежды</dt>
                      <dd className="font-semibold text-ink">
                        {lightboxModel.size}
                      </dd>
                    </div>
                    <div className="flex justify-between py-3">
                      <dt className="text-ink-secondary">Рост</dt>
                      <dd className="font-semibold text-ink">
                        {lightboxModel.heightCm} см
                      </dd>
                    </div>
                    <div className="flex justify-between py-3">
                      <dt className="text-ink-secondary">Размер обуви</dt>
                      <dd className="font-semibold text-ink">
                        {lightboxModel.shoeSize}
                      </dd>
                    </div>
                    <div className="flex justify-between py-3">
                      <dt className="text-ink-secondary">
                        Параметры ({lightboxModel.measurementLabel})
                      </dt>
                      <dd className="font-semibold text-ink">
                        {lightboxModel.measurements}
                      </dd>
                    </div>
                    <div className="flex justify-between py-3">
                      <dt className="text-ink-secondary">Бельё / купальники</dt>
                      <dd className="font-semibold text-ink">
                        {lightboxModel.shootsLingerie ? "Да" : "Нет"}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-[14px] text-ink-secondary">
                    {lightboxModel.minSkuNote}
                  </p>
                </div>

                <div className="mt-6">
                  <LiquidButton
                    fullWidth
                    variant="primary"
                    onClick={() => {
                      onSelectModel(lightboxModel.id);
                      setLightboxModel(null);
                    }}
                  >
                    Выбрать модель в калькулятор
                  </LiquidButton>
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}

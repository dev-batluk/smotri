"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  Pause,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { PORTFOLIO_FILTERS } from "@/data/content";
import { PORTFOLIO_CASES } from "@/data/portfolio";
import { VIDEO_SHOWCASE } from "@/data/videos";
import type { PortfolioCase, PortfolioFilter } from "@/data/types";
import {
  AutoPauseVideo,
  HoverScrubGallery,
  LiquidButton,
  SpatialTiltCard,
} from "@/components/motion/EditorialPrimitives";

export function VideoAndPortfolioSection() {
  // Video mockup state
  const [activeVideoId, setActiveVideoId] = useState(VIDEO_SHOWCASE[0]!.id);
  const [pausedByUser, setPausedByUser] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [phoneHovered, setPhoneHovered] = useState(false);

  // Portfolio state
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>("all");
  const [showAllPortfolio, setShowAllPortfolio] = useState(false);
  const [lightboxCase, setLightboxCase] = useState<PortfolioCase | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const [lightboxDir, setLightboxDir] = useState<1 | -1>(1);
  const lightboxTouchX = useRef(0);
  const lightboxTouchY = useRef(0);
  const lightboxTouchActive = useRef(false);

  const videoSectionRef = useRef<HTMLElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress: videoScroll } = useScroll({
    target: videoSectionRef,
    offset: ["start end", "center center"],
  });
  const phoneRotateY = useTransform(videoScroll, [0, 1], [-10, -4]);
  const phoneRotateX = useTransform(videoScroll, [0, 1], [4, 1]);

  const { scrollYProgress: portfolioScroll } = useScroll({
    target: portfolioRef,
    offset: ["start end", "end start"],
  });
  const colShiftDown = useTransform(portfolioScroll, [0, 1], [0, 20]);
  const colShiftUp = useTransform(portfolioScroll, [0, 1], [0, -16]);

  const activeVideo =
    VIDEO_SHOWCASE.find((v) => v.id === activeVideoId) ?? VIDEO_SHOWCASE[0]!;

  const filteredCases = useMemo(() => {
    if (activeFilter === "all") return PORTFOLIO_CASES;
    if (activeFilter === "video") return [];
    return PORTFOLIO_CASES.filter((c) => c.category === activeFilter);
  }, [activeFilter]);

  // Curated 6 diverse cases on initial "all" view (2 catalog, 2 lifestyle, 1 lingerie-sport, 1 predmetka)
  const visibleCases = useMemo(() => {
    if (activeFilter !== "all" || showAllPortfolio) {
      return filteredCases;
    }
    const pick = (cat: PortfolioCase["category"], count: number) =>
      PORTFOLIO_CASES.filter((c) => c.category === cat).slice(0, count);

    return [
      ...pick("catalog", 2),
      ...pick("lifestyle", 2),
      ...pick("lingerie-sport", 1),
      ...pick("predmetka", 1),
    ];
  }, [activeFilter, filteredCases, showAllPortfolio]);

  const showExpandPortfolioButton =
    activeFilter === "all" &&
    !showAllPortfolio &&
    PORTFOLIO_CASES.length > visibleCases.length;

  useEffect(() => {
    if (!lightboxCase) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxCase(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i + 1) % lightboxCase.frames.length);
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx(
          (i) => (i - 1 + lightboxCase.frames.length) % lightboxCase.frames.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxCase]);

  const openCase = (item: PortfolioCase) => {
    setLightboxCase(item);
    setLightboxIdx(0);
  };

  return (
    <>
      {/* PART A: 3D Smartphone Video Stage */}
      <section
        id="video"
        ref={videoSectionRef}
        aria-labelledby="video-heading"
        className="espresso-stage relative overflow-hidden border-y border-line-dark py-16 text-espresso-text sm:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left: Editorial Copy + 4 Dark Glass Reels Switcher */}
            <div className="lg:col-span-6">
              <h2
                id="video-heading"
                className="font-serif text-[clamp(2.3rem,4.3vw,3.9rem)] leading-[1.0] font-semibold tracking-[-0.02em] text-espresso-text"
              >
                Видеообложки и товарные обзоры в деле
              </h2>
              <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.6] text-espresso-secondary">
                Короткие вертикальные ролики 3×4 (13–17 сек) уже включены в
                каждый фото-тариф: показывают ткань в движении, посадку и
                ключевые детали прямо на первом экране карточки маркетплейса.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {VIDEO_SHOWCASE.map((vid) => {
                  const active = vid.id === activeVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => {
                        setActiveVideoId(vid.id);
                        setPausedByUser(false);
                        setVideoProgress(0);
                      }}
                      className={`liquid-glass-dark flex min-h-[86px] items-center gap-3.5 rounded-[20px] p-3 text-left transition-all duration-200 ${
                        active
                          ? "!border-champagne/80 shadow-[0_18px_36px_-14px_rgba(232,213,186,0.28)]"
                          : "hover:!border-champagne/45"
                      }`}
                    >
                      <img
                        src={vid.poster}
                        alt={vid.title}
                        width={96}
                        height={128}
                        loading="lazy"
                        className="h-16 w-12 shrink-0 rounded-[12px] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[15px] leading-snug font-semibold text-espresso-text">
                          {vid.title}
                        </p>
                        <p className="mt-1 text-[14px] font-medium text-champagne">
                          {vid.durationLabel} • 3×4
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: 3D Tilted Smartphone Showcase */}
            <div
              style={{ perspective: "1200px" }}
              className="relative flex flex-col items-center py-6 lg:col-span-6 lg:items-end"
            >
              {/* Floating Liquid Glass Callout Chips (desktop/tablet positioned outside phone bezel) */}
              <div className="liquid-glass-dark smotri-float-slow pointer-events-none absolute -top-1 left-2 z-20 hidden items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium text-espresso-text sm:flex lg:left-6">
                <Sparkles className="h-4 w-4 text-champagne" strokeWidth={1.6} />
                <span>Входит в фото-тариф 0 ₽</span>
              </div>

              <div className="liquid-glass-dark smotri-float-delayed pointer-events-none absolute right-2 -bottom-1 z-20 hidden items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium text-espresso-text sm:flex lg:-right-2">
                <span>3×4 • Удержание в выдаче</span>
              </div>

              <m.div
                onMouseEnter={() => setPhoneHovered(true)}
                onMouseLeave={() => setPhoneHovered(false)}
                style={
                  reduced
                    ? {}
                    : phoneHovered
                      ? { rotateY: 0, rotateX: 0, scale: 1.02 }
                      : { rotateY: phoneRotateY, rotateX: phoneRotateX }
                }
                transition={{ type: "spring", stiffness: 200, damping: 24 }}
                className="w-full max-w-[330px] rounded-[42px] border border-champagne/25 bg-[#141210] p-3 shadow-[0_32px_70px_-16px_rgba(0,0,0,0.65)] transition-transform duration-300 sm:max-w-[350px]"
              >
                {/* Top Dynamic Island Speaker */}
                <div
                  aria-hidden="true"
                  className="mx-auto mb-2.5 h-5 w-24 rounded-full bg-[#24201C]"
                />

                {/* 3:4 Video Screen */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[30px] bg-espresso">
                  <AutoPauseVideo
                    key={activeVideo.id}
                    mp4={activeVideo.mp4}
                    webm={activeVideo.webm}
                    poster={activeVideo.poster}
                    title={activeVideo.title}
                    pausedByUser={pausedByUser}
                    onProgress={setVideoProgress}
                    className="h-full w-full object-cover"
                  />

                  <span className="liquid-glass-dark pointer-events-none absolute top-3 left-3 rounded-full px-3.5 py-1.5 text-[14px] font-medium text-espresso-text">
                    Видеообложка • {activeVideo.durationLabel}
                  </span>

                  <button
                    type="button"
                    onClick={() => setPausedByUser((p) => !p)}
                    aria-label={
                      pausedByUser
                        ? "Воспроизвести видео"
                        : "Поставить видео на паузу"
                    }
                    className="liquid-glass-dark absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full text-espresso-text transition-transform hover:scale-105"
                  >
                    {pausedByUser ? (
                      <Play className="h-4 w-4" strokeWidth={1.6} />
                    ) : (
                      <Pause className="h-4 w-4" strokeWidth={1.6} />
                    )}
                  </button>

                  {/* Live playback progress bar */}
                  <div
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 left-3 h-1.5 overflow-hidden rounded-full bg-espresso/60"
                  >
                    <div
                      className="h-full rounded-full bg-champagne transition-[width] duration-150"
                      style={{ width: `${Math.round(videoProgress * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Marketplace card UI bottom bar inside phone */}
                <div className="mt-3 rounded-[22px] bg-espresso-soft px-4 py-3.5">
                  <p className="text-[15px] font-semibold text-espresso-text">
                    {activeVideo.title}
                  </p>
                  <p className="mt-1 text-[14px] leading-snug text-espresso-secondary">
                    {activeVideo.note}
                  </p>
                </div>
              </m.div>

              {/* Mobile callout pills neatly below the 3D phone */}
              <div className="mt-4 flex flex-wrap justify-center gap-2 sm:hidden">
                <span className="liquid-glass-dark inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[14px] font-medium text-espresso-text">
                  <Sparkles className="h-4 w-4 text-champagne" strokeWidth={1.6} />
                  <span>Входит в фото-тариф 0 ₽</span>
                </span>
                <span className="liquid-glass-dark inline-flex items-center rounded-full px-3.5 py-1.5 text-[14px] font-medium text-espresso-text">
                  3×4 • Удержание в выдаче
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART B: 3D Photo-Stack Portfolio Gallery */}
      <section
        id="portfolio"
        ref={portfolioRef}
        aria-labelledby="portfolio-heading"
        className="bg-canvas py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
            <div>
              <h2
                id="portfolio-heading"
                className="font-serif text-[clamp(2.3rem,4.2vw,3.8rem)] leading-[1.0] font-semibold tracking-[-0.02em] text-ink"
              >
                Портфолио работ
              </h2>
              <p className="mt-2.5 text-[16px] text-ink-secondary">
                Свайпните или проведите мышкой по карточке, либо откройте серию в
                полном размере.
              </p>
            </div>

            {/* Liquid Glass filter strip */}
            <div
              role="tablist"
              aria-label="Фильтр портфолио"
              className="liquid-glass flex w-full flex-wrap justify-start gap-1 rounded-[22px] p-1.5 sm:w-fit sm:rounded-full"
            >
              {PORTFOLIO_FILTERS.map((flt) => {
                const active = activeFilter === flt.id;
                return (
                  <button
                    key={flt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(flt.id)}
                    className={`relative min-h-[44px] shrink-0 rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${
                      active ? "text-espresso-text" : "text-ink hover:text-ink-soft"
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId="portfolio-tab-pill"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-ink"
                      />
                    )}
                    <span className="relative z-10">{flt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeFilter === "video" ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {VIDEO_SHOWCASE.map((vid) => (
                <SpatialTiltCard key={vid.id} maxTilt={3.5}>
                  <article className="quartz-card h-full rounded-[24px] p-3.5">
                    <div className="aspect-[3/4] w-full overflow-hidden rounded-[18px] bg-espresso">
                      <AutoPauseVideo
                        mp4={vid.mp4}
                        webm={vid.webm}
                        poster={vid.poster}
                        title={vid.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="px-1.5 pt-4 pb-2">
                      <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-[14px] font-medium text-ink">
                        {vid.formatLabel}
                      </span>
                      <h3 className="mt-2.5 text-[17px] font-semibold text-ink">
                        {vid.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.5] text-ink-secondary">
                        {vid.note}
                      </p>
                    </div>
                  </article>
                </SpatialTiltCard>
              ))}
            </div>
          ) : (
            <>
              <m.div
                layout
                className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {visibleCases.map((item, idx) => {
                    const parallaxStyle =
                      reduced || activeFilter !== "all"
                        ? {}
                        : idx % 3 === 1
                          ? { y: colShiftDown }
                          : idx % 3 === 2
                            ? { y: colShiftUp }
                            : {};

                    return (
                      <m.article
                        layout
                        key={item.id}
                        style={parallaxStyle}
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.25 }}
                        className="group relative"
                      >
                        {/* 3D Photo-Stack layers behind card that fan out on hover (desktop/tablet) */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-1 hidden rounded-[24px] border border-line bg-accent-soft transition-transform duration-300 ease-out group-hover:-translate-x-2 group-hover:-rotate-2 sm:block"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-1 hidden rounded-[24px] border border-line bg-studio transition-transform duration-300 ease-out group-hover:translate-x-2 group-hover:rotate-2 sm:block"
                        />

                        <SpatialTiltCard maxTilt={3.5}>
                          <button
                            type="button"
                            onClick={() => openCase(item)}
                            className="quartz-card relative block w-full rounded-[24px] p-3.5 text-left"
                          >
                            <HoverScrubGallery
                              images={item.frames}
                              alt={`${item.title} — ${item.modelName}`}
                              showMobileNavArrows={false}
                              badgeTopLeft={
                                <span className="liquid-glass inline-flex rounded-full px-3.5 py-1 text-[14px] font-semibold text-ink">
                                  {item.categoryLabel}
                                </span>
                              }
                              badgeTopRight={
                                <span
                                  aria-hidden="true"
                                  className="liquid-glass inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-transform duration-200 group-hover:scale-105"
                                >
                                  <Expand className="h-4 w-4" strokeWidth={1.6} />
                                </span>
                              }
                            />

                            <div className="px-1.5 pt-4 pb-2">
                              <h3 className="text-[17px] font-semibold text-ink">
                                {item.title}
                              </h3>
                              <p className="mt-1 text-[14px] text-ink-secondary">
                                {item.modelName} • {item.frames.length} кадра
                              </p>
                            </div>
                          </button>
                        </SpatialTiltCard>
                      </m.article>
                    );
                  })}
                </AnimatePresence>
              </m.div>

              {showExpandPortfolioButton && (
                <div className="mt-10 flex justify-center">
                  <LiquidButton
                    variant="glass"
                    onClick={() => setShowAllPortfolio(true)}
                  >
                    Смотреть все {PORTFOLIO_CASES.length} кейса
                  </LiquidButton>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Frosted Glass Portfolio Lightbox */}
      <AnimatePresence>
        {lightboxCase && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxCase(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/75 p-3 backdrop-blur-md sm:p-6"
          >
            <m.div
              role="dialog"
              aria-modal="true"
              aria-label={lightboxCase.title}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="quartz-card grid max-h-[90vh] w-full max-w-[940px] grid-cols-1 overflow-y-auto rounded-[28px] md:grid-cols-12 md:overflow-hidden"
            >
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
                    if (!t || lightboxCase.frames.length <= 1) return;
                    const dx = t.clientX - lightboxTouchX.current;
                    const dy = t.clientY - lightboxTouchY.current;
                    if (Math.abs(dx) >= 32 && Math.abs(dx) > Math.abs(dy) * 1.15) {
                      const dir = dx < 0 ? 1 : -1;
                      setLightboxDir(dir);
                      setLightboxIdx(
                        (i) =>
                          (i + dir + lightboxCase.frames.length) %
                          lightboxCase.frames.length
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
                      key={lightboxIdx}
                      src={
                        lightboxCase.frames[lightboxIdx] ?? lightboxCase.coverImage
                      }
                      alt={`${lightboxCase.title} — кадр ${lightboxIdx + 1}`}
                      width={960}
                      height={1280}
                      initial={{ opacity: 0, x: lightboxDir * 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: lightboxDir * -24 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-contain object-center"
                    />
                  </AnimatePresence>

                  {lightboxCase.frames.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Предыдущий кадр"
                        onClick={() => {
                          setLightboxDir(-1);
                          setLightboxIdx(
                            (i) =>
                              (i - 1 + lightboxCase.frames.length) %
                              lightboxCase.frames.length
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
                          setLightboxIdx(
                            (i) => (i + 1) % lightboxCase.frames.length
                          );
                        }}
                        className="liquid-glass absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-ink"
                      >
                        <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                      </button>
                    </>
                  )}
                </div>

                <div className="grid grid-cols-4 gap-2 border-t border-line bg-canvas p-2.5">
                  {lightboxCase.frames.map((frame, i) => (
                    <button
                      key={frame}
                      type="button"
                      onClick={() => setLightboxIdx(i)}
                      aria-label={`Кадр ${i + 1}`}
                      className={`h-20 overflow-hidden rounded-[12px] border-2 transition-all sm:h-24 ${
                        i === lightboxIdx
                          ? "border-ink shadow-sm"
                          : "border-transparent hover:border-accent-deep"
                      }`}
                    >
                      <img
                        src={frame}
                        alt={`${lightboxCase.title} миниатюра ${i + 1}`}
                        width={220}
                        height={293}
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-5">
                <div>
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                    <div>
                      <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-[14px] font-semibold text-ink">
                        {lightboxCase.categoryLabel}
                      </span>
                      <h3 className="mt-2.5 font-serif text-[28px] leading-tight font-semibold text-ink">
                        {lightboxCase.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      aria-label="Закрыть просмотр кейса"
                      onClick={() => setLightboxCase(null)}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-ink"
                    >
                      <X className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                  </div>

                  <dl className="mt-5 divide-y divide-line border-y border-line text-[15px]">
                    <div className="flex justify-between gap-3 py-3">
                      <dt className="text-ink-secondary">Модель / локация</dt>
                      <dd className="text-right font-semibold text-ink">
                        {lightboxCase.modelName}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 py-3">
                      <dt className="text-ink-secondary">Формат</dt>
                      <dd className="text-right font-semibold text-ink">
                        {lightboxCase.formatNote}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 py-3">
                      <dt className="text-ink-secondary">Кадров в серии</dt>
                      <dd className="font-semibold text-ink tabular-nums">
                        {lightboxCase.frames.length}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6">
                  <LiquidButton
                    fullWidth
                    variant="primary"
                    href="#calculator"
                    onClick={() => setLightboxCase(null)}
                  >
                    Рассчитать похожую съёмку
                  </LiquidButton>
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

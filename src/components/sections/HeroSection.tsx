"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  LiquidButton,
  SpatialTiltCard,
} from "@/components/motion/EditorialPrimitives";
import type { SkuServiceKind } from "@/data/types";

interface HeroDirectionOption {
  label: string;
  price: string;
  service: SkuServiceKind;
  images: [string, string];
}

const HERO_DIRECTIONS: readonly HeroDirectionOption[] = [
  {
    label: "Каталог",
    price: "от 4 800 ₽",
    service: "catalog",
    images: ["/media/hero/dir-catalog-1.webp", "/media/hero/dir-catalog-2.webp"],
  },
  {
    label: "Lifestyle + UGC",
    price: "от 5 000 ₽",
    service: "lifestyle",
    images: ["/media/hero/dir-lifestyle-1.webp", "/media/hero/dir-lifestyle-2.webp"],
  },
  {
    label: "Спорт и форма",
    price: "от 4 800 ₽",
    service: "catalog",
    images: ["/media/hero/dir-sport-1.webp", "/media/hero/dir-sport-2.webp"],
  },
  {
    label: "Предметка",
    price: "от 2 000 ₽",
    service: "predmetka",
    images: ["/media/hero/dir-predmetka-1.webp", "/media/hero/dir-predmetka-2.webp"],
  },
];

interface HeroSectionProps {
  onJumpToCalculator: () => void;
  onJumpToModels: () => void;
  onSelectDirection: (service: SkuServiceKind) => void;
}

export function HeroSection({
  onJumpToCalculator,
  onJumpToModels,
  onSelectDirection,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [hoveredCardIdx, setHoveredCardIdx] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const wordmarkScrollY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const modelScrollY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const wordmarkMouseX = useTransform(springX, [-1, 1], [-12, 12]);
  const wordmarkMouseY = useTransform(springY, [-1, 1], [-7, 7]);
  const modelMouseX = useTransform(springX, [-1, 1], [7, -7]);
  const modelMouseY = useTransform(springY, [-1, 1], [4, -4]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse" || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden bg-canvas pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20"
    >
      {/* Subtle passive sunlit gobo studio illumination */}
      <div
        aria-hidden="true"
        className="gobo-sunlight pointer-events-none absolute -top-24 right-[-10%] h-[560px] w-[560px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(232, 213, 186, 0.38) 0%, rgba(250, 247, 242, 0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left 50%: Spacious Boutique Offer */}
          <div className="relative z-20 lg:col-span-6">
            <div className="liquid-glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium text-ink">
              <MapPin className="h-4 w-4 shrink-0 text-ink" strokeWidth={1.5} />
              <span>Нижний Новгород • Приём товара по РФ (WB, СДЭК, Яндекс)</span>
            </div>

            <h1 className="mt-5 font-serif text-[clamp(2.55rem,4.8vw,4.6rem)] leading-[0.98] font-semibold tracking-[-0.02em] text-ink">
              Съёмки под ключ с воронкой продаж от 1 артикула
            </h1>

            <p className="mt-4 max-w-[44ch] text-[17px] leading-[1.55] text-ink-secondary sm:text-[18px]">
              Фото и видео для Wildberries, OZON и брендов — от идеи и
              стилизации до ретуши и обзорного ролика.
            </p>

            {/* 3 crisp compact benefit chips */}
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {[
                "Всё включено в тариф",
                "До 4 рабочих дней",
                "1-е AI-фото — 0 ₽",
              ].map((trigger) => (
                <li
                  key={trigger}
                  className="quartz-card inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[14px] font-semibold text-ink sm:px-4 sm:py-2.5 sm:text-[15px]"
                >
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-ink">
                    <Check className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                  <span>{trigger}</span>
                </li>
              ))}
            </ul>

            {/* 2 tactile Liquid Glass / Espresso CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <LiquidButton
                onClick={onJumpToCalculator}
                variant="primary"
                sheen
              >
                Рассчитать стоимость
              </LiquidButton>

              <LiquidButton onClick={onJumpToModels} variant="glass">
                Выбрать модель
              </LiquidButton>
            </div>
          </div>

          {/* Right 50%: Pure Centered Spatial 3D Studio Stage (zero overlap on Anastasia) */}
          <div
            style={{ perspective: "1200px" }}
            className="relative lg:col-span-6"
          >
            <div className="studio-cyclorama relative flex min-h-[440px] items-end justify-center overflow-hidden rounded-[32px] border border-white/85 shadow-[0_28px_64px_-22px_rgba(36,28,20,0.16)] sm:min-h-[520px] lg:min-h-[560px]">
              {/* Centered warm soft studio spotlight behind Anastasia */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 70%)",
                }}
              />

              {/* Centered Giant Architectural SMOTRI Backdrop (immediate LCP opacity: 1) */}
              <m.div
                aria-hidden="true"
                style={
                  reduced
                    ? {}
                    : {
                        y: wordmarkScrollY,
                        x: wordmarkMouseX,
                        translateY: wordmarkMouseY,
                      }
                }
                className="pointer-events-none absolute inset-x-0 top-5 z-10 flex select-none justify-center px-4"
              >
                <span className="font-display text-[clamp(5.2rem,14vw,9.4rem)] leading-[0.82] font-black tracking-[-0.04em] text-ink uppercase">
                  SMOTRI
                </span>
              </m.div>

              {/* Centered Foreground Anastasia Cutout (LCP protected) */}
              <m.div
                style={
                  reduced
                    ? {}
                    : {
                        y: modelScrollY,
                        x: modelMouseX,
                        translateY: modelMouseY,
                      }
                }
                className="relative z-20 mx-auto w-[80%] max-w-[390px]"
              >
                <picture>
                  <source
                    srcSet="/media/hero/anastasia-cutout.avif"
                    type="image/avif"
                  />
                  <img
                    src="/media/hero/anastasia-cutout.webp"
                    alt="Анастасия — ТОП-модель и основатель продакшена SMOTRI"
                    width={960}
                    height={1280}
                    fetchPriority="high"
                    decoding="sync"
                    className="block aspect-[3/4] h-auto w-full object-contain object-bottom"
                  />
                </picture>

                {/* Physical studio floor contact shadow beneath shoes */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[18%] bottom-1.5 left-[18%] h-4 rounded-full bg-ink/20 blur-md"
                />
              </m.div>

              {/* Floating Liquid Glass Founder Pill anchored cleanly at bottom center */}
              <div className="liquid-glass smotri-float-slow absolute bottom-4 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-semibold text-ink">
                Анастасия • ТОП-модель • от 1 арт
              </div>
            </div>
          </div>
        </div>

        {/* Unified Spatial 4-Card Glass Dock Directly Beneath Hero Grid */}
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {HERO_DIRECTIONS.map((dir, idx) => {
            const isHovered = hoveredCardIdx === idx;
            return (
              <SpatialTiltCard key={dir.label} maxTilt={3.5}>
                <button
                  type="button"
                  onClick={() => onSelectDirection(dir.service)}
                  onMouseEnter={() => setHoveredCardIdx(idx)}
                  onMouseLeave={() => setHoveredCardIdx(null)}
                  className="liquid-glass group flex min-h-[72px] w-full items-center gap-3 rounded-[20px] p-2.5 text-left transition-all hover:border-accent-deep/80 active:scale-[0.98] sm:p-3"
                >
                  <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-[12px] bg-studio sm:h-16 sm:w-12">
                    <img
                      src={isHovered ? dir.images[1] : dir.images[0]}
                      alt={dir.label}
                      width={120}
                      height={160}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] leading-tight font-semibold text-ink sm:text-[15px]">
                      {dir.label}
                    </p>
                    <p className="mt-0.5 text-[14px] font-semibold text-ink-secondary tabular-nums">
                      {dir.price}
                    </p>
                  </div>

                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-ink transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-ink group-hover:text-espresso-text sm:inline-flex">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                </button>
              </SpatialTiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

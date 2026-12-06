"use client";

import {
  Award,
  Clock,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { WHY_US_ITEMS } from "@/data/content";
import {
  SpatialReveal,
  SpatialTiltCard,
} from "@/components/motion/EditorialPrimitives";

const WHY_US_ICONS = [
  TrendingUp,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Award,
  Clock,
] as const;

export function ValueSection() {
  return (
    <section
      id="why-us"
      aria-labelledby="value-heading"
      className="relative bg-canvas py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-[680px]">
          <h2
            id="value-heading"
            className="font-serif text-[clamp(2.3rem,4.2vw,3.8rem)] leading-[1.0] font-semibold tracking-[-0.02em] text-ink"
          >
            Почему нас выбирают
          </h2>
          <p className="mt-3 text-[17px] leading-[1.55] text-ink-secondary">
            Прозрачный продакшен с фокусом на кликабельность и конверсию
            карточек на маркетплейсах.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_US_ITEMS.map((item, idx) => {
            const Icon = WHY_US_ICONS[idx % WHY_US_ICONS.length]!;
            return (
              <SpatialReveal key={item.index} delay={idx * 0.05}>
                <SpatialTiltCard maxTilt={3.5}>
                  <article className="quartz-card flex h-full flex-col justify-between rounded-[24px] p-7">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] bg-accent-soft text-ink">
                          <Icon className="h-5 w-5" strokeWidth={1.5} />
                        </span>
                        <span className="font-display text-2xl font-bold text-accent-deep tabular-nums">
                          {item.index}
                        </span>
                      </div>

                      <h3 className="mt-5 text-[20px] leading-snug font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-secondary">
                        {item.detail}
                      </p>
                    </div>
                  </article>
                </SpatialTiltCard>
              </SpatialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

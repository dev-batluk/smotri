"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { FAQ_ITEMS, WORK_STEPS } from "@/data/content";
import {
  SpatialReveal,
  SpatialTiltCard,
} from "@/components/motion/EditorialPrimitives";

export function StepsAndFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0]!.id);
  const stepsContainerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stepsContainerRef,
    offset: ["start 82%", "center 45%"],
  });
  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="steps"
      aria-labelledby="steps-heading"
      className="bg-canvas-alt py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* 4 Work Steps with Scroll-Driven Progress Track */}
        <div className="max-w-[680px]">
          <h2
            id="steps-heading"
            className="font-serif text-[clamp(2.3rem,4.2vw,3.8rem)] leading-[1.0] font-semibold tracking-[-0.02em] text-ink"
          >
            Как проходит работа — 4 шага
          </h2>
          <p className="mt-3 text-[17px] leading-[1.55] text-ink-secondary">
            От отправки расчёта до готовых фотографий и видео — без лишних
            созвонов и скрытых этапов.
          </p>
        </div>

        <div ref={stepsContainerRef} className="relative mt-10">
          {/* Desktop Scroll-Linked Horizontal Progress Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 right-[12%] left-[12%] z-0 hidden h-[2px] overflow-hidden rounded-full bg-line lg:block"
          >
            {reduced ? (
              <div className="h-full w-full bg-ink" />
            ) : (
              <m.div
                style={{ scaleX: lineScaleX }}
                className="h-full w-full origin-left bg-gradient-to-r from-accent-deep via-ink to-ink"
              />
            )}
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORK_STEPS.map((item, idx) => (
              <SpatialReveal key={item.step} delay={idx * 0.06}>
                <SpatialTiltCard maxTilt={3}>
                  <article className="quartz-card flex h-full flex-col justify-between rounded-[24px] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink font-display text-2xl font-black text-espresso-text">
                          {item.step}
                        </span>
                        <span className="rounded-full bg-accent-soft px-3.5 py-1 text-[14px] font-medium text-ink">
                          {item.meta}
                        </span>
                      </div>

                      <h3 className="mt-5 text-[20px] leading-snug font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-secondary">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </SpatialTiltCard>
              </SpatialReveal>
            ))}
          </div>
        </div>

        {/* FAQ Floating Capsules */}
        <div id="faq" className="mt-20 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] leading-[1.0] font-semibold tracking-[-0.02em] text-ink">
              Частые вопросы
            </h2>
            <p className="mt-3 max-w-[38ch] text-[16px] leading-[1.6] text-ink-secondary">
              Коротко о доставке товара в Нижний Новгород, сроках готовности и
              условиях работы с моделями.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className={`quartz-card overflow-hidden rounded-[22px] transition-all duration-200 ${
                    isOpen ? "ring-1 ring-accent-deep/60" : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaqId((curr) => (curr === item.id ? "" : item.id))
                    }
                    className="flex min-h-[68px] w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="text-[17px] leading-snug font-semibold text-ink sm:text-[18px]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-ink bg-ink text-espresso-text"
                          : "border-line bg-canvas text-ink"
                      }`}
                    >
                      <m.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 26,
                        }}
                        className="inline-flex items-center justify-center"
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.7} />
                      </m.span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[70ch] px-6 pb-6 text-[15px] leading-[1.65] text-ink-secondary sm:text-[16px]">
                          {item.answer}
                        </p>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

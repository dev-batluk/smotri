"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <m.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-accent via-ink to-accent-deep"
      style={{ scaleX }}
    />
  );
}

interface SpatialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function SpatialReveal({
  children,
  className = "",
  delay = 0,
}: SpatialRevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial={{ opacity: 0.92, y: 16, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.4,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface SpatialTiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  dark?: boolean;
}

export function SpatialTiltCard({
  children,
  className = "",
  maxTilt = 4.5,
  glare = true,
  dark = false,
}: SpatialTiltCardProps) {
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springX = useSpring(rotX, { stiffness: 220, damping: 24 });
  const springY = useSpring(rotY, { stiffness: 220, damping: 24 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const nx = px - 0.5;
    const ny = py - 0.5;

    rotY.set(nx * maxTilt * 2);
    rotX.set(-ny * maxTilt * 2);

    if (glare) {
      cardRef.current.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
      cardRef.current.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
      cardRef.current.style.setProperty("--glare-opacity", "1");
    }
  };

  const handlePointerLeave = () => {
    rotX.set(0);
    rotY.set(0);
    if (cardRef.current && glare) {
      cardRef.current.style.setProperty("--glare-opacity", "0");
    }
  };

  return (
    <div style={{ perspective: "1000px" }} className="h-full">
      <m.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          reduced
            ? {}
            : {
                rotateX: springX,
                rotateY: springY,
              }
        }
        className={`relative h-full ${className}`}
      >
        {children}

        {glare && !reduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: "var(--glare-opacity, 0)",
              background: dark
                ? "radial-gradient(380px circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(232, 213, 186, 0.14), transparent 65%)"
                : "radial-gradient(380px circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255, 250, 240, 0.42), transparent 65%)",
            }}
          />
        )}
      </m.div>
    </div>
  );
}

export type LiquidButtonVariant = "primary" | "glass" | "glass-dark" | "accent";

interface LiquidButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
  variant?: LiquidButtonVariant;
  sheen?: boolean;
  strength?: number;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<LiquidButtonVariant, string> = {
  primary:
    "bg-ink text-espresso-text border border-ink hover:bg-ink-soft shadow-[0_14px_28px_-12px_rgba(24,22,20,0.45)] hover:shadow-[0_18px_36px_-12px_rgba(24,22,20,0.55)]",
  glass:
    "liquid-glass text-ink hover:bg-surface/95 hover:border-accent-deep/60",
  "glass-dark":
    "liquid-glass-dark text-espresso-text hover:border-champagne/60",
  accent:
    "liquid-glass-sand text-ink hover:border-ink/40",
};

export function LiquidButton({
  children,
  className = "",
  onClick,
  href,
  target,
  rel,
  type = "button",
  ariaLabel,
  variant = "primary",
  sheen = false,
  strength = 5,
  fullWidth = false,
}: LiquidButtonProps) {
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24 });
  const springY = useSpring(y, { stiffness: 320, damping: 24 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse" || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    x.set((px - 0.5) * strength * 2);
    y.set((py - 0.5) * strength * 2);

    if (glowRef.current) {
      glowRef.current.style.setProperty("--btn-gx", `${(px * 100).toFixed(1)}%`);
      glowRef.current.style.setProperty("--btn-gy", `${(py * 100).toFixed(1)}%`);
      glowRef.current.style.opacity = "1";
    }
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
    if (glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
  };

  const baseClass = `group relative inline-flex min-h-[48px] items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-[15px] font-semibold tracking-[0.01em] transition-all duration-200 active:scale-[0.97] ${
    fullWidth ? "w-full" : ""
  } ${VARIANT_CLASSES[variant]} ${sheen && !reduced ? "liquid-sheen" : ""} ${className}`;

  const innerContent = (
    <>
      {!reduced && (
        <span
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
          style={{
            background:
              variant === "primary" || variant === "glass-dark"
                ? "radial-gradient(120px circle at var(--btn-gx, 50%) var(--btn-gy, 50%), rgba(232, 213, 186, 0.34), transparent 70%)"
                : "radial-gradient(120px circle at var(--btn-gx, 50%) var(--btn-gy, 50%), rgba(214, 199, 183, 0.45), transparent 70%)",
          }}
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );

  return (
    <m.div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={reduced ? {} : { x: springX, y: springY }}
      className={fullWidth ? "block w-full" : "inline-block"}
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          onClick={onClick}
          className={baseClass}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          aria-label={ariaLabel}
          onClick={onClick}
          className={baseClass}
        >
          {innerContent}
        </button>
      )}
    </m.div>
  );
}

export const MagneticButton = LiquidButton;

interface HoverScrubGalleryProps {
  images: readonly string[];
  alt: string;
  isCutout?: boolean;
  autoPlayMs?: number;
  showMobileNavArrows?: boolean;
  className?: string;
  badgeTopLeft?: ReactNode;
  badgeTopRight?: ReactNode;
  badgeBottom?: ReactNode;
  onFrameChange?: (idx: number) => void;
}

export function HoverScrubGallery({
  images,
  alt,
  isCutout = false,
  autoPlayMs = 0,
  showMobileNavArrows = true,
  className = "",
  badgeTopLeft,
  badgeTopRight,
  badgeBottom,
  onFrameChange,
}: HoverScrubGalleryProps) {
  const reduced = useReducedMotion();
  const uniqueImages = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const src of images) {
      if (src && !seen.has(src)) {
        seen.add(src);
        list.push(src);
      }
    }
    return list;
  }, [images]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchStartTime = useRef(0);
  const touchAxis = useRef<"idle" | "pending" | "x" | "y">("idle");
  const didSwipeRef = useRef(false);

  const safeIdx = activeIdx < uniqueImages.length ? activeIdx : 0;

  useEffect(() => {
    onFrameChange?.(safeIdx);
  }, [safeIdx, onFrameChange]);

  useEffect(() => {
    if (
      !autoPlayMs ||
      uniqueImages.length <= 1 ||
      isHovering ||
      isTouching ||
      reduced
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIdx((curr) => (curr + 1) % uniqueImages.length);
    }, autoPlayMs);
    return () => window.clearInterval(timer);
  }, [autoPlayMs, isHovering, isTouching, reduced, uniqueImages.length]);

  const stepFrame = useCallback(
    (delta: number) => {
      if (uniqueImages.length <= 1) return;
      setHasInteracted(true);
      setActiveIdx(
        (curr) => (curr + delta + uniqueImages.length) % uniqueImages.length
      );
    },
    [uniqueImages.length]
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || uniqueImages.length <= 1) return;
    if ((e.target as HTMLElement).closest("button")) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const relX = Math.max(0, Math.min(0.999, (e.clientX - rect.left) / rect.width));
    const nextIdx = Math.floor(relX * uniqueImages.length);
    if (nextIdx !== safeIdx) {
      setHasInteracted(true);
      setActiveIdx(nextIdx);
    }
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      setIsHovering(true);
      setHasInteracted(true);
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    setIsHovering(false);
    if (autoPlayMs === 0) {
      setActiveIdx(0);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    if ((e.target as HTMLElement).closest("button")) return;
    const touch = e.touches[0];
    if (!touch) return;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
    touchStartTime.current = Date.now();
    touchAxis.current = "pending";
    didSwipeRef.current = false;
    setIsTouching(true);
    setHasInteracted(true);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (
      touchAxis.current === "idle" ||
      touchAxis.current === "y" ||
      e.touches.length !== 1 ||
      uniqueImages.length <= 1
    ) {
      return;
    }
    const touch = e.touches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartX.current;
    const dy = touch.clientY - touchStartY.current;

    if (touchAxis.current === "pending") {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.1) {
        touchAxis.current = "x";
        setIsDragging(true);
      } else {
        touchAxis.current = "y";
        setDragX(0);
        setIsDragging(false);
        return;
      }
    }

    const width = containerRef.current?.clientWidth || 320;
    const atStart = safeIdx === 0 && dx > 0;
    const atEnd = safeIdx === uniqueImages.length - 1 && dx < 0;
    const damped = atStart || atEnd ? dx * 0.28 : dx;
    const clamped = Math.max(-width, Math.min(width, damped));
    setDragX(clamped);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.changedTouches[0];
    if (touch && touchAxis.current === "x" && uniqueImages.length > 1) {
      const dx = touch.clientX - touchStartX.current;
      const elapsed = Math.max(1, Date.now() - touchStartTime.current);
      const velocity = Math.abs(dx) / elapsed;
      if (Math.abs(dx) >= 34 || (Math.abs(dx) >= 18 && velocity >= 0.35)) {
        if (dx < 0) {
          setActiveIdx(Math.min(uniqueImages.length - 1, safeIdx + 1));
        } else {
          setActiveIdx(Math.max(0, safeIdx - 1));
        }
      }
      if (Math.abs(dx) >= 12) {
        didSwipeRef.current = true;
        window.setTimeout(() => {
          didSwipeRef.current = false;
        }, 320);
      }
    }
    touchAxis.current = "idle";
    setDragX(0);
    setIsDragging(false);
    setIsTouching(false);
  };

  const handleTouchCancel = () => {
    touchAxis.current = "idle";
    setDragX(0);
    setIsDragging(false);
    setIsTouching(false);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (didSwipeRef.current) {
      e.preventDefault();
      e.stopPropagation();
      didSwipeRef.current = false;
    }
  };

  const trackTransitionClass =
    isDragging || reduced
      ? "transition-none"
      : isHovering
        ? "transition-transform duration-200 ease-out"
        : "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
      onClickCapture={handleClickCapture}
      className={`group/scrub relative aspect-[3/4] w-full touch-pan-y select-none overflow-hidden rounded-[18px] studio-cyclorama ${className}`}
    >
      <div
        style={{
          transform: `translate3d(calc(${-safeIdx * 100}% + ${dragX}px), 0, 0)`,
        }}
        className={`flex h-full w-full ${trackTransitionClass}`}
      >
        {uniqueImages.map((src, idx) => {
          const isActive = idx === safeIdx;
          const showAsCutout = isCutout && idx === 0;
          return (
            <div
              key={src}
              className="relative h-full w-full shrink-0 overflow-hidden"
            >
              {/* Physical contact shadow behind cutout models */}
              {showAsCutout && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[20%] bottom-2 left-[20%] h-4 rounded-full bg-ink/15 blur-md"
                />
              )}
              <img
                src={src}
                alt={`${alt} — кадр ${idx + 1}`}
                width={720}
                height={960}
                loading={hasInteracted ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                className={`h-full w-full transition-transform duration-300 ease-out ${
                  showAsCutout
                    ? "object-contain object-bottom pt-4"
                    : "object-cover object-top"
                } ${
                  isActive && autoPlayMs && !isHovering && !isTouching && !reduced
                    ? "scale-[1.03]"
                    : "scale-100"
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* WB/OZON-style frame scrub indicator bars */}
      {uniqueImages.length > 1 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 right-3 left-3 z-20 flex gap-1.5"
        >
          {uniqueImages.map((src, idx) => {
            const active = idx === safeIdx;
            return (
              <span
                key={src}
                className={`h-1 flex-1 rounded-full transition-all duration-200 ${
                  active
                    ? "bg-white shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
                    : "bg-ink/25"
                }`}
              />
            );
          })}
        </div>
      )}

      {/* Mobile touch tap controls & slide counter */}
      {uniqueImages.length > 1 && showMobileNavArrows && (
        <>
          <button
            type="button"
            aria-label="Предыдущее фото"
            onTouchStart={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            onTouchEnd={(e) => e.stopPropagation()}
            onPointerMove={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              stepFrame(-1);
            }}
            className="liquid-glass absolute top-1/2 left-2.5 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-ink sm:hidden active:scale-95"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label="Следующее фото"
            onTouchStart={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            onTouchEnd={(e) => e.stopPropagation()}
            onPointerMove={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              stepFrame(1);
            }}
            className="liquid-glass absolute top-1/2 right-2.5 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-ink sm:hidden active:scale-95"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </>
      )}

      {uniqueImages.length > 1 && (
        <span
          aria-hidden="true"
          className="liquid-glass pointer-events-none absolute right-3 bottom-3 z-20 inline-flex items-center rounded-full px-2.5 py-1 text-[14px] font-semibold text-ink tabular-nums sm:hidden"
        >
          {safeIdx + 1}/{uniqueImages.length}
        </span>
      )}

      {badgeTopLeft && (
        <div className="absolute top-6 left-3 z-20">{badgeTopLeft}</div>
      )}
      {badgeTopRight && (
        <div className="absolute top-6 right-3 z-20">{badgeTopRight}</div>
      )}
      {badgeBottom && (
        <div className="pointer-events-none absolute right-3 bottom-3 left-3 z-20 [&>*]:pointer-events-auto">
          {badgeBottom}
        </div>
      )}
    </div>
  );
}

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
}

export function AnimatedNumber({
  value,
  prefix = "",
  suffix = " ₽",
}: AnimatedNumberProps) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState<number>(value);
  const [pulseId, setPulseId] = useState<number>(0);
  const prevRef = useRef<number>(value);

  useEffect(() => {
    if (reduced) {
      prevRef.current = value;
      setDisplay(value);
      return;
    }

    const from = prevRef.current;
    const to = value;
    if (from === to) return;

    setPulseId((n) => n + 1);
    const start = performance.now();
    const duration = 440;
    let rafId = 0;

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(from + (to - from) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        prevRef.current = to;
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [value, reduced]);

  return (
    <m.span
      key={pulseId}
      initial={reduced || pulseId === 0 ? false : { scale: 1.045 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="inline-block tabular-nums"
    >
      {prefix}
      {new Intl.NumberFormat("ru-RU").format(display)}
      {suffix}
    </m.span>
  );
}

interface AutoPauseVideoProps {
  mp4: string;
  webm: string;
  poster: string;
  title: string;
  className?: string;
  pausedByUser?: boolean;
  onProgress?: (ratio: number) => void;
}

export function AutoPauseVideo({
  mp4,
  webm,
  poster,
  title,
  className = "",
  pausedByUser = false,
  onProgress,
}: AutoPauseVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [isInView, setIsInView] = useState<boolean>(false);

  const tryPlay = useCallback(() => {
    const el = videoRef.current;
    if (!el || reduced || pausedByUser || !isInView) return;
    const playPromise = el.play();
    if (playPromise) {
      playPromise.catch(() => {
        // Autoplay blocked by browser policy; poster stays cleanly visible
      });
    }
  }, [isInView, pausedByUser, reduced]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (reduced || pausedByUser || !isInView) {
      el.pause();
    } else {
      tryPlay();
    }
  }, [isInView, pausedByUser, reduced, mp4, tryPlay]);

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el || !onProgress || !el.duration) return;
    onProgress(Math.min(1, Math.max(0, el.currentTime / el.duration)));
  };

  return (
    <video
      ref={videoRef}
      aria-label={title}
      poster={poster}
      muted
      loop
      playsInline
      preload={isInView ? "auto" : "none"}
      onCanPlay={tryPlay}
      onTimeUpdate={handleTimeUpdate}
      className={className}
    >
      <source src={webm} type="video/webm" />
      <source src={mp4} type="video/mp4" />
    </video>
  );
}

"use client";

import { startTransition, useEffect, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type HeroMessage = {
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
  href: string;
};

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 16 16" fill="none">
      <path
        d="M4 8h7M8.5 3.5 13 8l-4.5 4.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export function RotatingHeroCopy({
  items,
  align = "left",
  layout = "standard",
}: {
  items: HeroMessage[];
  align?: "left" | "center";
  layout?: "standard" | "immersive";
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (items.length < 2 || paused || prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      startTransition(() => {
        setActiveIndex((currentIndex) => (currentIndex + 1) % items.length);
      });
    }, 5500);

    return () => window.clearInterval(intervalId);
  }, [items.length, paused, prefersReducedMotion]);

  const activeItem = items[activeIndex];
  const isCentered = align === "center";
  const isImmersive = layout === "immersive";
  const wrapperClassName = isCentered
    ? "mx-auto max-w-[760px] text-center pt-0"
    : isImmersive
      ? "mx-auto max-w-[760px] text-center pt-0 lg:mx-0 lg:text-left"
      : "mx-auto max-w-[760px] text-center pt-10 sm:pt-12 lg:mx-0 lg:pt-24 lg:text-left";
  const contentAlignClassName = isCentered
    ? "mx-auto"
    : isImmersive
      ? "mx-auto lg:mx-0"
      : "mx-auto lg:mx-0";
  const ctaAlignClassName = isCentered
    ? "justify-center"
    : isImmersive
      ? "justify-center lg:justify-start"
      : "justify-start";

  return (
    <div className={wrapperClassName}>
      <h1
        key={`title-${activeIndex}`}
        className={`type-display max-w-[15ch] text-[clamp(2.25rem,5.5vw,4.5rem)] text-white ${contentAlignClassName} animate-in fade-in duration-500`}
      >
        {activeItem.title}
      </h1>

      {/* Body Copy */}
      <p
        key={`body-${activeIndex}`}
        className={`type-body mt-5 max-w-[32rem] text-[1.05rem] leading-relaxed text-slate-200/90 sm:mt-6 sm:text-[1.15rem] ${contentAlignClassName} animate-in fade-in duration-700`}
      >
        {activeItem.body}
      </p>

      {/* Dual CTA Group */}
      <div className={`mt-8 flex flex-wrap items-center gap-4 sm:mt-10 ${ctaAlignClassName}`}>
        <a
          href={activeItem.href}
          className="btn-primary shadow-[0_4px_20px_rgba(244,63,94,0.4)]"
        >
          {activeItem.ctaLabel}
          <ArrowIcon />
        </a>
        <a
          href="/services"
          className="btn-secondary border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
        >
          Explore all services
        </a>
      </div>

      {/* Slide Navigation Dots */}
      {items.length > 1 && !prefersReducedMotion ? (
        <div className={`mt-8 flex items-center gap-2.5 ${ctaAlignClassName}`}>
          {items.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-8 bg-[var(--cyan)] shadow-[0_0_8px_rgba(6,182,212,0.8)]"
                  : "w-2 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
          <button
            type="button"
            onClick={() => setPaused((isPaused) => !isPaused)}
            className="ml-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50 transition hover:text-white/90"
          >
            {paused ? "Resume" : "Pause"}
          </button>
        </div>
      ) : null}
    </div>
  );
}

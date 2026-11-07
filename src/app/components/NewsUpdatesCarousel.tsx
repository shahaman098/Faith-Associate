"use client";

import Link from "next/link";
import { startTransition, useEffect, useEffectEvent, useRef, useState } from "react";
import { EditableImage } from "./cms/EditableImage";
import { EditableText } from "./cms/EditableText";
import { useEdit } from "./cms/EditProvider";

export type NewsUpdateItem = {
  title: string;
  image: string;
  meta: string;
  href: string;
};

type NewsUpdatesCarouselProps = {
  items: NewsUpdateItem[];
};

export function NewsUpdatesCarousel({ items }: NewsUpdatesCarouselProps) {
  const { editing } = useEdit();
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobileRail, setIsMobileRail] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches,
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const syncActiveIndex = useEffectEvent(() => {
    const rail = railRef.current;
    if (!rail) return;

    const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-news-slide='true']"));
    if (cards.length === 0) return;

    const leadingEdge = rail.scrollLeft;
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - leadingEdge);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    startTransition(() => {
      setActiveIndex((current) => (current === nearestIndex ? current : nearestIndex));
    });
  });

  const autoAdvance = useEffectEvent(() => {
    const rail = railRef.current;
    if (!rail) return;

    const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-news-slide='true']"));
    if (cards.length <= 1) return;

    const targetIndex = activeIndex >= cards.length - 1 ? 0 : activeIndex + 1;
    rail.scrollTo({
      left: cards[targetIndex].offsetLeft - cards[0].offsetLeft,
      behavior: "smooth",
    });

    startTransition(() => {
      setActiveIndex(targetIndex);
    });
  });

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const handleReducedMotion = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    const handleMobile = (event: MediaQueryListEvent) => {
      setIsMobileRail(event.matches);
    };

    reducedMotion.addEventListener("change", handleReducedMotion);
    mobileQuery.addEventListener("change", handleMobile);

    return () => {
      reducedMotion.removeEventListener("change", handleReducedMotion);
      mobileQuery.removeEventListener("change", handleMobile);
    };
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    syncActiveIndex();

    const handleScroll = () => {
      syncActiveIndex();
    };

    rail.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      rail.removeEventListener("scroll", handleScroll);
    };
  }, [items.length]);

  useEffect(() => {
    if (!isMobileRail || items.length <= 1 || isPaused || prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      autoAdvance();
    }, 4000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [items.length, isMobileRail, isPaused, prefersReducedMotion]);

  return (
    <div
      ref={railRef}
      className="-mx-6 mt-8 flex snap-x snap-mandatory items-stretch gap-3 overflow-x-auto scroll-smooth px-5 pb-1 [scrollbar-width:none] md:mx-0 md:mt-10 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
      onPointerEnter={() => setIsPaused(true)}
      onPointerLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        const nextFocusedElement = event.relatedTarget;
        if (!(nextFocusedElement instanceof Node) || !railRef.current?.contains(nextFocusedElement)) {
          setIsPaused(false);
        }
      }}
    >
      {items.map((item, index) => {
        const body = (
          <div className="group flex h-full flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-[var(--blue)]/40 hover:shadow-[0_20px_35px_-8px_rgba(15,23,42,0.12)]">
            <div>
              <div className="media-frame relative aspect-[16/10] overflow-hidden rounded-2xl">
                <EditableImage
                  src={item.image}
                  alt={item.title || "News image"}
                  path={`newsCarousel.items.${index}.image`}
                  positionPath={`newsCarousel.items.${index}.imagePosition`}
                  fill
                  sizes="(max-width: 768px) 85vw, 33vw"
                  className="media-zoom object-cover"
                />
              </div>
              <div className={`flex flex-1 flex-col pt-5 text-left ${editing ? "pointer-events-none" : ""}`}>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[var(--blue-subtle)] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--blue)]">
                    <EditableText value={item.meta} path={`newsCarousel.items.${index}.meta`} />
                  </span>
                </div>
                <h3 className="type-title mt-3 line-clamp-2 text-[1.125rem] text-slate-800 transition duration-200 group-hover:text-[var(--blue)] md:text-[1.25rem]">
                  <EditableText value={item.title} path={`newsCarousel.items.${index}.title`} />
                </h3>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[var(--blue)]">
              <span>Read article</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </div>
          </div>
        );

        if (editing) {
          return (
            <div
              key={item.title}
              data-news-slide="true"
              className="flex min-h-full w-[calc(100vw-2.75rem)] shrink-0 snap-center flex-col md:min-w-0 md:w-auto md:shrink md:snap-none"
            >
              {body}
            </div>
          );
        }

        return (
          <Link
            key={item.title}
            href={item.href || "/news"}
            data-news-slide="true"
            className="flex min-h-full w-[calc(100vw-2.75rem)] shrink-0 snap-center flex-col md:min-w-0 md:w-auto md:shrink md:snap-none"
          >
            {body}
          </Link>
        );
      })}
    </div>
  );
}

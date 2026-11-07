"use client";

import Link from "next/link";
import { startTransition, useEffect, useEffectEvent, useMemo, useRef, useState } from "react";
import { featuredPublications, publicationTabs } from "@/app/data/featured-publications";
import type { HomeBlocks } from "@/lib/cms/types";
import { EditableImage } from "./cms/EditableImage";
import { EditableText } from "./cms/EditableText";
import { useEdit } from "./cms/EditProvider";

type Publication = HomeBlocks["featuredPublications"]["items"][number];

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

function PublicationCard({ publication, index }: { publication: Publication; index: number }) {
  const { editing } = useEdit();

  const body = (
    <div className="group flex h-full flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-[var(--blue)]/40 hover:shadow-[0_20px_35px_-8px_rgba(15,23,42,0.12)]">
      <div>
        <div className="rounded-2xl bg-[var(--soft)] p-3">
          <div className="relative aspect-[210/297] w-full">
            <EditableImage
              src={publication.image}
              alt={publication.title || "Publication cover"}
              path={`featuredPublications.items.${index}.image`}
              positionPath={`featuredPublications.items.${index}.imagePosition`}
              fill
              unoptimized
              sizes="(max-width: 640px) 78vw, (max-width: 1024px) 50vw, 25vw"
              defaultPosition="50% 50%"
              className="!object-contain"
            />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[var(--blue-subtle)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--blue)]">
            {publication.category}
          </span>
          <span className="text-xs font-semibold text-slate-400">
            {publication.date}
          </span>
        </div>

        <h3 className="type-title mt-3 line-clamp-2 text-[1.05rem] text-slate-800 transition duration-200 group-hover:text-[var(--blue)] sm:text-[1.125rem]">
          <EditableText value={publication.title} path={`featuredPublications.items.${index}.title`} />
        </h3>
      </div>

      <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[var(--blue)]">
        <span>Read document</span>
        <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
      </div>
    </div>
  );

  if (editing) {
    return (
      <div id={publication.id} className="flex h-full w-full flex-col">
        {body}
      </div>
    );
  }

  return (
    <Link
      id={publication.id}
      href={publication.href}
      className="flex h-full w-full flex-col"
      aria-label={`Read ${publication.title}`}
    >
      {body}
    </Link>
  );
}

export function FeaturedPublications({ content }: { content?: HomeBlocks["featuredPublications"] }) {
  const data = content ?? {
    eyebrow: "Featured publication",
    title: "Standards, toolkits and reports.",
    tabs: publicationTabs,
    items: featuredPublications,
  };
  const railRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobileRail, setIsMobileRail] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches,
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const visiblePublications = useMemo(() => {
    if (activeTab === "all") {
      const byCategory = (data.tabs ?? publicationTabs)
        .filter((tab) => tab.id !== "all")
        .map((tab) => data.items.find((publication) => publication.category === tab.id))
        .filter((publication): publication is (typeof data.items)[number] => Boolean(publication));
      return byCategory.slice(0, 4);
    }

    return data.items.filter((publication) => publication.category === activeTab).slice(0, 4);
  }, [activeTab, data.items, data.tabs]);

  const syncActiveIndex = useEffectEvent(() => {
    const rail = railRef.current;
    if (!rail) return;

    const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-publication-slide='true']"));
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

    const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-publication-slide='true']"));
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
    const mobileQuery = window.matchMedia("(max-width: 639px)");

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

    startTransition(() => {
      setActiveIndex(0);
    });
    rail.scrollTo({ left: 0 });
    syncActiveIndex();

    const handleScroll = () => {
      syncActiveIndex();
    };

    rail.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      rail.removeEventListener("scroll", handleScroll);
    };
  }, [visiblePublications.length, activeTab]);

  useEffect(() => {
    if (!isMobileRail || visiblePublications.length <= 1 || isPaused || prefersReducedMotion) {
      return;
    }

    const intervalId = window.setInterval(() => {
      autoAdvance();
    }, 4000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [visiblePublications.length, isMobileRail, isPaused, prefersReducedMotion, activeTab]);

  return (
    <section id="publications" className="py-16 sm:py-20 lg:py-24 bg-slate-50/50">
      <div className="section-shell">
        <div className="mb-10 flex flex-col items-center gap-4 text-center md:mb-12">
          <div>
            <span className="type-eyebrow text-[var(--blue)]">
              <EditableText value={data.eyebrow} path="featuredPublications.eyebrow" as="span" />
            </span>
            <h2 className="type-display mt-3 text-[clamp(2rem,3.6vw,3rem)] text-[var(--ink)]">
              <EditableText value={data.title} path="featuredPublications.title" />
            </h2>
          </div>
          <Link
            href="/publications"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--blue)] hover:underline underline-offset-4"
          >
            Browse all publications <ArrowIcon />
          </Link>
        </div>

        {/* Modern Filter Pills */}
        <div
          className="mb-8 flex justify-center gap-2 overflow-x-auto pb-2"
          role="group"
          aria-label="Filter featured publications by category"
        >
          {data.tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-[var(--blue)] text-white shadow-md shadow-blue-500/25"
                  : "bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          ref={railRef}
          id="publication-grid"
          className="-mx-6 flex scroll-mt-24 snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-smooth px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:items-start sm:gap-6 sm:overflow-visible sm:px-0 sm:py-8 lg:py-12 [&::-webkit-scrollbar]:hidden"
          onPointerEnter={() => setIsPaused(true)}
          onPointerLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            const nextFocusedElement = event.relatedTarget;
            if (!(nextFocusedElement instanceof Node) || !railRef.current?.contains(nextFocusedElement)) {
              setIsPaused(false);
            }
          }}
        >
          {visiblePublications.map((publication, position) => {
            const index = data.items.findIndex((item) => item.id === publication.id);
            const zigzag =
              position % 2 === 0
                ? "sm:-translate-y-8 lg:-translate-y-10"
                : "sm:translate-y-8 lg:translate-y-10";
            return (
              <div
                key={publication.id}
                data-publication-slide="true"
                className={`flex h-full w-[calc(100vw-2.75rem)] shrink-0 snap-center transition-transform duration-300 sm:block sm:h-auto sm:w-auto sm:flex-none sm:snap-none ${zigzag}`}
              >
                <PublicationCard publication={publication} index={Math.max(index, 0)} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

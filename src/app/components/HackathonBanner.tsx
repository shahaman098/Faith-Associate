"use client";

import Image from "next/image";
import Link from "next/link";
import { startTransition, useEffect, useRef, useState } from "react";
import { ArrowIcon } from "./icons";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type InitiativeItem = {
  id: string;
  num: string;
  badge: string;
  title: string;
  tagline: string;
  summary: string;
  tags: string[];
  image: string;
  imageAlt: string;
  primaryLink: { label: string; href: string; external?: boolean };
  secondaryLink: { label: string; href: string; external?: boolean };
  accentColor: string;
};

const initiatives: InitiativeItem[] = [
  {
    id: "hackathon",
    num: "01",
    badge: "Registration Open • London 2026",
    title: "Mosque & Madrassah Hackathon",
    tagline: "72-Hour National Innovation Sprint",
    summary:
      "Bringing developers, designers, and community leaders together to build practical open-source digital tools for mosques, madrassahs, and Islamic charities.",
    tags: ["27–29 November 2026", "London, UK", "In-Person & Hybrid"],
    image: "/assets/mosque-madrassah-hackathon-official-banner.png",
    imageAlt: "Mosque and Madrassah Hackathon official banner, 27 to 29 November in London",
    primaryLink: { label: "Register interest on Luma", href: "https://luma.com/bgovi683", external: true },
    secondaryLink: { label: "View hackathon page", href: "https://mosqueexpo.com/hackathon/", external: true },
    accentColor: "var(--blue)",
  },
  {
    id: "expo",
    num: "02",
    badge: "Flagship Convention • 2026",
    title: "Mosque & Madrassah Expo 2026",
    tagline: "Europe's Largest Sector Marketplace",
    summary:
      "A national gathering connecting 3,000+ mosque trustees, volunteers, designers, and 100+ suppliers shaping modern 21st-century faith institutions.",
    tags: ["National Gathering", "100+ Suppliers", "3,000+ Delegates"],
    image: "/assets/mosque-expo-2026.png",
    imageAlt: "Mosque and Madrassah Expo 2026 exhibition hall",
    primaryLink: { label: "Explore Mosque Expo", href: "/projects/mosque-expo" },
    secondaryLink: { label: "Visit Expo website", href: "https://mosqueexpo.com", external: true },
    accentColor: "#1d63ed",
  },
  {
    id: "bbma",
    num: "03",
    badge: "9th Annual Gala • UK Recognition",
    title: "British Beacon Mosque Awards",
    tagline: "Celebrating Excellence in Governance",
    summary:
      "The premier national awards recognising mosques, imams, and volunteer teams setting outstanding standards of governance, youth engagement, and community service.",
    tags: ["10 Award Categories", "National UK Reach", "Beacon Standard"],
    image: "/assets/beacon-awards-2026.png",
    imageAlt: "Ninth annual British Beacon Mosque Awards 2026",
    primaryLink: { label: "Explore the Awards", href: "/projects/british-beacon-mosque-awards" },
    secondaryLink: { label: "Visit BeaconMosque.com", href: "https://beaconmosque.com", external: true },
    accentColor: "#d97706",
  },
  {
    id: "security",
    num: "04",
    badge: "Martyn's Law Readiness",
    title: "Mosque Security Programme",
    tagline: "Protective Security & Risk Resilience",
    summary:
      "Specialist security training, physical vulnerability audits, and emergency incident guidance helping places of worship remain open, welcoming, and compliant with UK Protect Duty.",
    tags: ["30+ UK Cities", "Protect Duty Audits", "Incident Protocols"],
    image: "/assets/real/security-training-session.jpg",
    imageAlt: "Faith Associates delivering a mosque security training session",
    primaryLink: { label: "Explore Mosque Security", href: "/projects/mosque-security" },
    secondaryLink: { label: "View Safety Services", href: "/services/protect-duty-training" },
    accentColor: "#059669",
  },
];

export function HackathonBanner() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const DURATION_MS = 6500;
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const currentItem = initiatives[activeIndex];

  const goToItem = (index: number) => {
    startTransition(() => {
      setActiveIndex((index + initiatives.length) % initiatives.length);
      setProgress(0);
      startTimeRef.current = Date.now();
    });
  };

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;

    startTimeRef.current = Date.now();
    const interval = 50;

    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min(100, (elapsed / DURATION_MS) * 100);
      setProgress(pct);

      if (elapsed >= DURATION_MS) {
        startTransition(() => {
          setActiveIndex((current) => (current + 1) % initiatives.length);
          setProgress(0);
          startTimeRef.current = Date.now();
        });
      }
    };

    timerRef.current = setInterval(tick, interval);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeIndex, isPaused, prefersReducedMotion]);

  return (
    <section
      aria-label="Featured flagship initiatives"
      className="py-16 sm:py-20 lg:py-24 bg-slate-50 border-b border-slate-200/80"
      onPointerEnter={() => setIsPaused(true)}
      onPointerLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
      }}
    >
      <div className="section-shell">
        {/* Section Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200/80 pb-8">
          <div>
            <span className="type-eyebrow text-[var(--blue)]">
              Flagship Initiatives
            </span>
            <h2 className="type-display mt-3 text-[clamp(2.15rem,3.8vw,3.25rem)] text-[var(--ink)]">
              Pioneering National Programmes
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-slate-400">
              0{activeIndex + 1} / 0{initiatives.length}
            </span>
            <button
              type="button"
              aria-label="Previous programme"
              onClick={() => goToItem(activeIndex - 1)}
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-slate-300 hover:text-slate-900"
            >
              <ArrowIcon className="size-3.5 rotate-180" />
            </button>
            <button
              type="button"
              aria-label="Next programme"
              onClick={() => goToItem(activeIndex + 1)}
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-slate-300 hover:text-slate-900"
            >
              <ArrowIcon className="size-3.5" />
            </button>
          </div>
        </div>

        {/* Interactive Split Showcase Grid */}
        <div className="mt-10 lg:mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:items-center">
          {/* Left: 4 Vertical Interactive Tabs */}
          <div className="flex flex-col gap-3" role="tablist" aria-label="Flagship Programmes">
            {initiatives.map((item, index) => {
              const isSelected = index === activeIndex;

              return (
                <div
                  key={item.id}
                  role="tab"
                  aria-selected={isSelected}
                  tabIndex={0}
                  onClick={() => goToItem(index)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      goToItem(index);
                    }
                  }}
                  className={`group relative cursor-pointer rounded-2xl border transition-all duration-300 ${
                    isSelected
                      ? "border-slate-300/90 bg-white p-6 shadow-md"
                      : "border-transparent bg-transparent p-4 hover:bg-white/60 hover:border-slate-200"
                  }`}
                >
                  {/* Active Timer Indicator Line */}
                  {isSelected && !isPaused ? (
                    <div
                      aria-hidden="true"
                      className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-2xl bg-[var(--blue)]"
                    >
                      <div
                        className="h-full bg-blue-600 transition-all duration-75"
                        style={{ height: `${progress}%` }}
                      />
                    </div>
                  ) : null}

                  <div className="flex items-start gap-4">
                    <span
                      className={`font-mono text-sm font-bold transition-colors ${
                        isSelected ? "text-[var(--blue)]" : "text-slate-400 group-hover:text-slate-600"
                      }`}
                    >
                      {item.num}
                    </span>

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className={`text-base sm:text-lg font-bold transition-colors ${
                            isSelected ? "text-[var(--ink)]" : "text-slate-700 group-hover:text-slate-950"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <ArrowIcon
                          className={`size-3.5 transition-transform duration-300 ${
                            isSelected
                              ? "text-[var(--blue)] translate-x-0"
                              : "text-slate-300 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
                          }`}
                        />
                      </div>

                      <p className="text-xs font-medium text-slate-500 mt-0.5">
                        {item.tagline}
                      </p>

                      {/* Expandable active details */}
                      {isSelected ? (
                        <div className="mt-4 pt-4 border-t border-slate-100 animate-in fade-in duration-300">
                          <p className="text-sm leading-relaxed text-slate-600">
                            {item.summary}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="mt-5 flex flex-wrap items-center gap-4">
                            {item.primaryLink.external ? (
                              <a
                                href={item.primaryLink.href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex min-h-10 items-center justify-center rounded-full bg-[var(--blue)] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-blue-600"
                              >
                                <span>{item.primaryLink.label}</span>
                                <ArrowIcon className="ml-2 size-3.5" />
                              </a>
                            ) : (
                              <Link
                                href={item.primaryLink.href}
                                className="inline-flex min-h-10 items-center justify-center rounded-full bg-[var(--blue)] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-blue-600"
                              >
                                <span>{item.primaryLink.label}</span>
                                <ArrowIcon className="ml-2 size-3.5" />
                              </Link>
                            )}

                            {item.secondaryLink.external ? (
                              <a
                                href={item.secondaryLink.href}
                                target="_blank"
                                rel="noreferrer"
                                className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[var(--blue)] transition"
                              >
                                {item.secondaryLink.label} →
                              </a>
                            ) : (
                              <Link
                                href={item.secondaryLink.href}
                                className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[var(--blue)] transition"
                              >
                                {item.secondaryLink.label} →
                              </Link>
                            )}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Cinematic Large Editorial Media Frame */}
          <div className="relative">
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-900 shadow-2xl">
              <Image
                key={currentItem.id}
                src={currentItem.image}
                alt={currentItem.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 650px"
                className="object-cover transition-transform duration-700 group-hover:scale-105 animate-in fade-in duration-500"
                priority
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

              {/* Floating Top Badge */}
              <div className="absolute top-5 left-5">
                <span className="rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-900 backdrop-blur-md shadow-sm">
                  {currentItem.badge}
                </span>
              </div>

              {/* Floating Bottom Info */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                    Initiative {currentItem.num}
                  </p>
                  <p className="text-base sm:text-lg font-bold text-white leading-snug mt-0.5">
                    {currentItem.title}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

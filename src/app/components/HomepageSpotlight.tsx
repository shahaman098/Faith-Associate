"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

type SpotlightHighlight = {
  title: string;
  body: string;
};

export type SpotlightProgramme = {
  label: string;
  eyebrow: string;
  title: string;
  body: string;
  href: string;
  externalHref?: string;
  externalLabel?: string;
  image: string;
  imageAlt: string;
  badges: string[];
  highlights: SpotlightHighlight[];
};

type HomepageSpotlightProps = {
  items: SpotlightProgramme[];
};

export function HomepageSpotlight({ items }: HomepageSpotlightProps) {
  const [activeLabel, setActiveLabel] = useState(items[0]?.label ?? "");

  const activeItem = useMemo(
    () => items.find((item) => item.label === activeLabel) ?? items[0],
    [activeLabel, items],
  );

  if (!activeItem) return null;

  return (
    <section className="bg-[#020b19] py-10 text-white sm:py-12 lg:py-14">
      <div className="section-shell">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(0,209,194,0.16),transparent_34%),linear-gradient(180deg,#08101e_0%,#030915_100%)] p-5 shadow-[0_28px_80px_rgba(2,11,25,0.35)] sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,420px)] lg:gap-10">
            <div className="min-w-0">
              <div className="flex flex-wrap gap-3">
                {items.map((item) => {
                  const active = item.label === activeItem.label;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveLabel(item.label)}
                      className={`inline-flex min-h-11 items-center justify-center rounded-full border px-4 py-2 text-sm font-semibold transition duration-300 ${
                        active
                          ? "border-[#18d6d1] bg-[#18d6d1] text-[#03101c]"
                          : "border-white/14 bg-white/5 text-white/76 hover:border-white/30 hover:text-white"
                      }`}
                      aria-pressed={active}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <p className="type-eyebrow mt-6 text-[#18d6d1]">{activeItem.eyebrow}</p>
              <h2 className="type-display mt-3 max-w-3xl text-[clamp(2.2rem,4vw,4rem)] uppercase text-white">
                {activeItem.title}
              </h2>
              <p className="type-body mt-5 max-w-2xl text-[1.02rem] text-white/82 lg:text-[1.06rem]">
                {activeItem.body}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {activeItem.badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center rounded-full border border-[#18d6d1]/35 bg-[#18d6d1]/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#b7f8f0] sm:text-sm"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {activeItem.highlights.map((highlight) => (
                  <div
                    key={highlight.title}
                    className="rounded-[1.25rem] border border-white/10 bg-white/[0.04] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                  >
                    <p className="type-meta text-[#18d6d1]">{highlight.title}</p>
                    <p className="mt-2 text-sm font-semibold leading-6 text-white/92">{highlight.body}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href={activeItem.href}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#18d6d1] px-5 py-3 text-sm font-bold uppercase tracking-[0.06em] text-[#03101c] transition duration-300 hover:bg-white"
                >
                  Explore programme
                </Link>
                {activeItem.externalHref ? (
                  <a
                    href={activeItem.externalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-cta inline-flex items-center gap-2 text-white underline underline-offset-4 transition duration-300 hover:text-[#18d6d1]"
                  >
                    {activeItem.externalLabel ?? "Visit programme site"}
                    <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M4 8h7M8.5 3.5 13 8l-4.5 4.5"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.7"
                      />
                    </svg>
                  </a>
                ) : null}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[420px]">
              <div className="rounded-[1.9rem] border border-white/10 bg-white/[0.04] p-3 shadow-[0_24px_60px_rgba(2,11,25,0.45)] backdrop-blur-sm">
                <div className="relative overflow-hidden rounded-[1.45rem] border border-white/10 bg-[#06101d]">
                  <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-[#020b19]/55 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#020b19]/28 via-transparent to-transparent" />
                  <Image
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    width={720}
                    height={900}
                    className="h-auto w-full object-cover"
                  />
                  <div className="absolute inset-x-4 top-4 z-20 rounded-[1.1rem] border border-white/10 bg-[#03101c]/78 p-4 backdrop-blur-sm">
                    <p className="type-eyebrow text-[#18d6d1]">{activeItem.label}</p>
                    <p className="mt-2 text-[1.35rem] font-black uppercase leading-none text-white">
                      {activeItem.title}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

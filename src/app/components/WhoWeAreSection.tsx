import Link from "next/link";
import type { HomeBlocks } from "@/lib/cms/types";
import { EditableImage } from "./cms/EditableImage";
import { EditableText } from "./cms/EditableText";
import { ArrowIcon } from "./icons";

const missionSlides = [
  {
    title: "Our mission",
    body: "We help faith institutions turn complexity into capability by combining specialist knowledge, partnership working and grounded sector understanding.",
  },
  {
    title: "Our approach",
    body: "We work alongside mosque, madrassah and charity leaders with practical frameworks that strengthen governance, safeguarding, security and community impact.",
  },
  {
    title: "Our commitment",
    body: "Since 2004 we have supported institutions with research, training and advice that is culturally informed, operationally useful and built for real-world pressure.",
  },
];

const defaultStats = [
  { value: "5000+", label: "Mosques supported" },
  { value: "3467+", label: "Madrassahs engaged" },
  { value: "20+", label: "Years of impact" },
];

/**
 * Who we are — two movements.
 *
 * 1. A white band: full-bleed photography against the claim and the routes into
 *    the About family.
 * 2. A thick navy band carrying the proof figures and all three positioning
 *    statements at once. Showing mission, approach and commitment together is
 *    denser than a tab switcher and gives the dark band a job.
 */
export function WhoWeAreSection({ content }: { content?: HomeBlocks["whoWeAre"] }) {
  const data = content ?? {
    eyebrow: "Who we are",
    title: "We work with you to raise standards in faith institutions.",
    body: [
      "Faith Associates is a specialist consultancy helping mosques, madrassahs and community organisations overcome critical challenges and seize their greatest opportunities.",
      "Our work is rooted in deep collaboration across a global network of practitioners dedicated to building capable, resilient and trusted faith institutions every day.",
    ],
    image: "/assets/real/who-we-are-roundtable.jpg",
    imageAlt: "Faith Associates roundtable with community leaders at Al Manaar",
    ctaLabel: "More about us",
    ctaHref: "/about",
    secondaryCtaLabel: "Our history since 2004",
    secondaryCtaHref: "/about/history",
    statValue: "5000+",
    statLabel: "Mosques",
    statSublabel: "Supported across communities",
    stats: defaultStats,
    slides: missionSlides,
  };

  const stats = data.stats?.length
    ? data.stats
    : [{ value: data.statValue, label: data.statLabel }, ...defaultStats.slice(1)];
  const slides = data.slides?.length ? data.slides : missionSlides;

  return (
    <section id="who-we-are" className="scroll-mt-24">
      {/* Movement 1 — photography against the claim */}
      <div className="grid items-stretch lg:grid-cols-[0.92fr_1.08fr]">
        <div className="relative order-2 min-h-[360px] overflow-hidden sm:min-h-[460px] lg:order-none lg:min-h-[660px]">
          <EditableImage
            src={data.image}
            alt={data.imageAlt}
            path="whoWeAre.image"
            positionPath="whoWeAre.imagePosition"
            fill
            sizes="(max-width: 1024px) 100vw, 46vw"
            quality={90}
            defaultPosition="50% 42%"
            className="object-cover"
            priority
          />
        </div>

        <div className="order-1 flex flex-col justify-center px-6 py-14 sm:px-10 sm:py-16 lg:order-none lg:px-14 lg:py-24 xl:px-20">
          <div className="max-w-[40rem]">
            <p className="type-eyebrow text-[var(--blue)]">
              <EditableText value={data.eyebrow} path="whoWeAre.eyebrow" />
            </p>
            <h2 className="type-display mt-5 max-w-[16ch] text-[clamp(2rem,4vw,3.4rem)] text-[var(--ink)]">
              <EditableText value={data.title} path="whoWeAre.title" />
            </h2>
            <div className="rule-red mt-7" />

            <div className="type-body mt-7 space-y-5 text-[1.02rem] text-[var(--muted)] sm:text-[1.08rem]">
              <EditableText value={data.body[0] ?? ""} path="whoWeAre.body.0" as="p" multiline />
              <EditableText value={data.body[1] ?? ""} path="whoWeAre.body.1" as="p" multiline />
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={data.ctaHref || "/about"} className="btn-primary w-full sm:w-auto">
                <EditableText value={data.ctaLabel ?? "More about us"} path="whoWeAre.ctaLabel" />
                <ArrowIcon />
              </Link>
              <Link
                href={data.secondaryCtaHref ?? "/about/history"}
                className="btn-secondary w-full border-[var(--navy)] text-[var(--navy)] hover:bg-[var(--navy)] hover:text-white sm:w-auto"
              >
                <EditableText
                  value={data.secondaryCtaLabel ?? "Our history since 2004"}
                  path="whoWeAre.secondaryCtaLabel"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Movement 2 — proof story & institutional principles */}
      <div className="band band-navy py-16 sm:py-20 lg:py-24">
        <div className="section-shell">
          {/* 1. Horizontal Proof Strip (large numbers, quiet labels, no card chrome) */}
          <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-12 text-center sm:grid-cols-3 sm:gap-12 sm:pb-16">
            {stats.map((stat, index) => (
              <div key={stat.label || index} className="flex flex-col items-center">
                <p className="stat-figure whitespace-nowrap text-[clamp(2.75rem,5vw,4.25rem)] font-bold tracking-tight text-white leading-none">
                  <EditableText value={stat.value} path={`whoWeAre.stats.${index}.value`} />
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  <EditableText value={stat.label} path={`whoWeAre.stats.${index}.label`} />
                </p>
              </div>
            ))}
          </div>

          {/* 2. Editorial Story Grid (Asymmetric Consulting House Composition) */}
          <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_1.9fr] lg:gap-16 lg:items-start">
            {/* Left: Anchor Headline & Single Clear CTA Flow */}
            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[var(--blue-light)]">
                Our Foundation
              </p>
              <h3 className="type-display mt-4 text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-tight text-white">
                Twenty years of practical work with faith institutions.
              </h3>
              <p className="type-body mt-5 text-[1rem] leading-relaxed text-slate-400">
                Since 2004, Faith Associates has operated at the intersection of governance, security, and community development across the UK and internationally.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link href="/about/team" className="btn-primary">
                  <span>Meet the team</span>
                  <ArrowIcon />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors duration-200"
                >
                  <span>About Faith Associates</span>
                  <ArrowIcon className="size-3" />
                </Link>
              </div>
            </div>

            {/* Right: Numbered Editorial Principles List */}
            <div className="divide-y divide-white/10">
              {slides.map((slide, index) => (
                <div
                  key={slide.title || index}
                  className={`grid gap-4 sm:grid-cols-[60px_1fr] sm:gap-6 ${
                    index > 0 ? "pt-8 sm:pt-9" : "pb-8 sm:pb-9"
                  }`}
                >
                  <span className="font-mono text-xl font-bold tracking-tight text-slate-500">
                    0{index + 1}
                  </span>
                  <div>
                    <h4 className="type-title text-[1.25rem] font-bold text-white sm:text-[1.35rem]">
                      <EditableText value={slide.title} path={`whoWeAre.slides.${index}.title`} />
                    </h4>
                    <p className="type-body mt-2.5 text-[0.98rem] leading-relaxed text-slate-300">
                      <EditableText value={slide.body} path={`whoWeAre.slides.${index}.body`} multiline />
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

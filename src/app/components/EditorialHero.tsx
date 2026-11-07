"use client";

import Link from "next/link";
import { EditableImage } from "./cms/EditableImage";
import { EditableText } from "./cms/EditableText";
import { ArrowIcon } from "./icons";

type EditorialHeroProps = {
  eyebrow: string;
  title: string;
  summary: string;
  image: string;
  imagePath?: string;
  eyebrowPath?: string;
  titlePath?: string;
  summaryPath?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Metadata chips under the summary — duration, cost, status. */
  chips?: string[];
  /** Optional third link, e.g. an outbound partner site. */
  tertiaryLabel?: string;
  tertiaryHref?: string;
  /** Selectable hero treatment. See docs/design/editorial-hero-templates.md. */
  template?: EditorialHeroTemplate;
};

export type EditorialHeroTemplate = "balanced" | "image-led" | "compact";

const heroTemplates: Record<
  EditorialHeroTemplate,
  {
    section: string;
    image: string;
    overlay: string;
    shell: string;
    title: string;
    summary: string;
  }
> = {
  balanced: {
    section: "relative isolate min-h-[460px] overflow-hidden bg-[#070d18] text-white lg:min-h-[540px]",
    image: "object-cover opacity-70 saturate-[1.08] contrast-[1.04] transition duration-700",
    overlay:
      "pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(7,13,24,0.88)_0%,rgba(7,13,24,0.56)_46%,rgba(7,13,24,0.16)_100%)]",
    shell: "section-shell relative z-10 flex min-h-[460px] items-end pb-12 pt-28 lg:min-h-[540px] lg:pb-16 lg:pt-36",
    title: "type-display mt-5 max-w-[17ch] text-[clamp(2.15rem,4.7vw,4rem)] text-white",
    summary: "type-body mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg",
  },
  "image-led": {
    section: "relative isolate min-h-[500px] overflow-hidden bg-[#070d18] text-white lg:min-h-[600px]",
    image: "object-cover opacity-85 saturate-[1.12] contrast-[1.06] transition duration-700",
    overlay:
      "pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(7,13,24,0.86)_0%,rgba(7,13,24,0.42)_42%,rgba(7,13,24,0.04)_100%)]",
    shell: "section-shell relative z-10 flex min-h-[500px] items-end pb-12 pt-32 lg:min-h-[600px] lg:pb-16 lg:pt-40",
    title: "type-display mt-5 max-w-[16ch] text-[clamp(2.2rem,5vw,4.35rem)] text-white",
    summary: "type-body mt-5 max-w-2xl text-base leading-relaxed text-white/86 sm:text-lg",
  },
  compact: {
    section: "relative isolate min-h-[400px] overflow-hidden bg-[#070d18] text-white lg:min-h-[470px]",
    image: "object-cover opacity-64 saturate-[1.06] contrast-[1.04] transition duration-700",
    overlay:
      "pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(7,13,24,0.9)_0%,rgba(7,13,24,0.6)_48%,rgba(7,13,24,0.18)_100%)]",
    shell: "section-shell relative z-10 flex min-h-[400px] items-end pb-10 pt-28 lg:min-h-[470px] lg:pb-14 lg:pt-32",
    title: "type-display mt-5 max-w-[18ch] text-[clamp(2rem,4.2vw,3.55rem)] text-white",
    summary: "type-body mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-[1.05rem]",
  },
};

function PrimaryCta({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  const className = "btn-primary";
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {label} <ArrowIcon />
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {label} <ArrowIcon />
    </Link>
  );
}

export function EditorialHero({
  eyebrow,
  title,
  summary,
  image,
  imagePath = "hero.image",
  eyebrowPath = "hero.eyebrow",
  titlePath = "hero.title",
  summaryPath = "hero.summary",
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  chips,
  tertiaryLabel,
  tertiaryHref,
  template = "balanced",
}: EditorialHeroProps) {
  const heroTemplate = heroTemplates[template];

  return (
    <section className={heroTemplate.section}>
      <EditableImage
        src={image}
        alt=""
        path={imagePath}
        fill
        priority
        sizes="100vw"
        className={heroTemplate.image}
      />
      <div className={heroTemplate.overlay} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 z-[2] size-[520px] rounded-full bg-[radial-gradient(circle,rgba(29,99,237,0.18)_0%,transparent_70%)] blur-3xl"
      />

      <div className={heroTemplate.shell}>
        <div className="max-w-4xl">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-cyan-300 backdrop-blur-md">
              <EditableText value={eyebrow} path={eyebrowPath} />
            </span>
          </div>

          <h1 className={heroTemplate.title}>
            <EditableText value={title} path={titlePath} />
          </h1>

          <p className={heroTemplate.summary}>
            <EditableText value={summary} path={summaryPath} multiline />
          </p>

          {chips?.length ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-medium text-slate-200 backdrop-blur-md"
                >
                  {chip}
                </span>
              ))}
            </div>
          ) : null}

          {(primaryLabel && primaryHref) || (secondaryLabel && secondaryHref) || (tertiaryLabel && tertiaryHref) ? (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {primaryLabel && primaryHref ? (
                <PrimaryCta href={primaryHref} label={primaryLabel} />
              ) : null}
              {secondaryLabel && secondaryHref ? (
                <Link
                  href={secondaryHref}
                  className="btn-secondary border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
                >
                  {secondaryLabel}
                </Link>
              ) : null}
              {tertiaryLabel && tertiaryHref ? (
                <a
                  href={tertiaryHref}
                  target={tertiaryHref.startsWith("http") ? "_blank" : undefined}
                  rel={tertiaryHref.startsWith("http") ? "noreferrer" : undefined}
                  className="btn-secondary border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
                >
                  {tertiaryLabel}
                  <ArrowIcon />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

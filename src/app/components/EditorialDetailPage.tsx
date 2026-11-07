import Link from "next/link";
import type { EditorialPageData } from "../data/site-content";
import type { Publication } from "../data/publications";
import { EditorialHero } from "./EditorialHero";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { ZohoFormEmbed } from "./ZohoFormEmbed";
import { EditableImage } from "./cms/EditableImage";
import { EditableText } from "./cms/EditableText";
import { ArrowIcon, CertificateIcon, CheckIcon } from "./icons";
import type { SiteSettingsData } from "@/lib/cms/types";

export type RelatedItem = {
  title: string;
  href: string;
  summary?: string;
  image?: string;
};

/**
 * Template C — course / service / project / editorial detail page.
 *
 * Hero (photo, eyebrow, title, promise, chips, CTA) -> sticky "At a glance" rail
 * beside the full body -> numbered agenda -> navy outcomes band -> framed booking
 * panel -> related items in the same family.
 */
export function EditorialDetailPage({
  data,
  relatedPublications,
  relatedItems = [],
  relatedLabel = "Related services",
  settings,
}: {
  data: EditorialPageData;
  relatedPublications: Publication[];
  relatedItems?: RelatedItem[];
  relatedLabel?: string;
  settings?: SiteSettingsData | null;
}) {
  const related = relatedPublications
    .filter((publication) => {
      const words = `${data.title} ${data.summary}`
        .toLowerCase()
        .split(/\W+/)
        .filter((word) => word.length > 5);
      const haystack = `${publication.title} ${publication.category}`.toLowerCase();
      return words.some((word) => haystack.includes(word));
    })
    .slice(0, 3);
  const fallbackRelated = related.length === 3 ? related : relatedPublications.slice(0, 3);

  const hasBooking = Boolean(data.zohoFormUrl);
  const primaryHref = hasBooking ? "#booking-form" : (data.externalUrl ?? "/contact");
  const primaryLabel = data.ctaLabel ?? (hasBooking ? "Book / enquire" : "Start a conversation");

  // Chips only ever show published facts. A course with no published price says so.
  const chips = [
    data.duration,
    data.cost,
    ...(data.chips ?? []),
    data.certificate ? "Certificate on completion" : undefined,
  ].filter((chip): chip is string => Boolean(chip));

  // Where a page has no authored facts, derive them from what the record actually
  // states. Nothing here is inferred beyond the data — no invented price or duration.
  const derivedFacts: { label: string; value: string }[] = [
    { label: "Service type", value: data.eyebrow },
    {
      label: "Next step",
      value: hasBooking ? "Book or enquire online" : "Talk to the team",
    },
  ];
  if (data.ctaLabel && data.externalUrl) {
    derivedFacts.push({ label: "Related site", value: data.ctaLabel });
  }
  const quickFacts = data.quickFacts?.length ? data.quickFacts : derivedFacts;
  const agenda = data.agenda ?? [];
  const materials = data.materials ?? [];
  const audience = data.audience ?? [];
  const benefits = data.benefits ?? [];

  return (
    <main id="main-content" className="min-h-screen bg-white text-[var(--ink)]">
      <SiteHeader settings={settings} />
      <EditorialHero
        eyebrow={data.eyebrow}
        title={data.title}
        summary={data.summary}
        image={data.image}
        imagePath="image"
        eyebrowPath="eyebrow"
        titlePath="title"
        summaryPath="summary"
        chips={chips}
        primaryLabel={primaryLabel}
        primaryHref={primaryHref}
        secondaryLabel="All services"
        secondaryHref="/services"
        tertiaryLabel={data.secondaryCtaLabel}
        tertiaryHref={data.secondaryCtaHref}
      />

      {/* Body: sticky "At a glance" rail + full copy */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.38fr_0.62fr] lg:items-start lg:gap-16">
          <div className="sticky-rail">
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-50/60 p-6 shadow-sm">
              <div className="border-b border-slate-200/70 pb-4">
                <span className="type-eyebrow text-[var(--blue)]">
                  At a glance
                </span>
              </div>
              <dl className="divide-y divide-slate-200/70">
                {quickFacts.map((fact, index) => (
                  <div key={fact.label} className="py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      <EditableText value={fact.label} path={`quickFacts.${index}.label`} />
                    </dt>
                    <dd className="type-title mt-1 text-[1.05rem] text-slate-800">
                      <EditableText value={fact.value} path={`quickFacts.${index}.value`} multiline />
                    </dd>
                  </div>
                ))}
                {data.stat ? (
                  <div className="py-4">
                    <p className="stat-figure text-[clamp(2rem,3vw,2.75rem)] text-[var(--blue)]">
                      <EditableText value={data.stat.value} path="stat.value" />
                    </p>
                    <p className="type-body mt-1 text-xs font-medium text-slate-500">
                      <EditableText value={data.stat.label} path="stat.label" multiline />
                    </p>
                  </div>
                ) : null}
              </dl>

              {data.certificate ? (
                <div className="mt-4 flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                  <span className="icon-tile icon-tile-sm shrink-0">
                    <CertificateIcon />
                  </span>
                  <p className="type-body text-xs font-medium leading-relaxed text-slate-600">
                    <EditableText value={data.certificate} path="certificate" multiline />
                  </p>
                </div>
              ) : null}

              <div className="mt-6 pt-4 border-t border-slate-200/70">
                <a href={primaryHref} className="btn-primary w-full justify-center">
                  {primaryLabel} <ArrowIcon />
                </a>
              </div>
            </div>

            {audience.length ? (
              <div className="mt-6 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <span className="type-eyebrow text-[var(--blue)]">
                  Who it is for
                </span>
                <ul className="mt-4 space-y-3">
                  {audience.map((item, index) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--blue-subtle)] text-[var(--blue)]">
                        <CheckIcon className="size-3" />
                      </span>
                      <span className="text-sm font-medium text-slate-700">
                        <EditableText value={item} path={`audience.${index}`} multiline />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div>
            <span className="type-eyebrow text-[var(--blue)]">
              <EditableText value="The opportunity" path="opportunityEyebrow" />
            </span>
            <div className="rule-red mt-4" />
            <div className="mt-6">
              {data.intro.map((paragraph, index) => (
                <div
                  key={`${index}-${paragraph}`}
                  className={
                    index === 0
                      ? "type-title text-[1.35rem] leading-relaxed text-[var(--ink)] sm:text-[1.65rem]"
                      : "type-body mt-5 text-[1.02rem] leading-relaxed text-slate-600"
                  }
                >
                  <EditableText value={paragraph} path={`intro.${index}`} multiline />
                </div>
              ))}
            </div>

            {/* Agenda / training content as a real numbered list */}
            {agenda.length ? (
              <div className="mt-12 border-t border-slate-200/80 pt-10">
                <h2 className="type-display text-[clamp(1.6rem,2.8vw,2.25rem)] text-[var(--ink)]">
                  <EditableText
                    value={data.agendaTitle ?? "Training content"}
                    path="agendaTitle"
                  />
                </h2>
                <ol className="mt-6 space-y-3">
                  {agenda.map((item, index) => (
                    <li key={item.title} className="flex gap-4 rounded-2xl border border-slate-200/70 bg-slate-50/50 p-5">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--blue-subtle)] font-bold text-[var(--blue)] text-sm" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 pt-0.5">
                        <h3 className="type-title text-[1.1rem] text-[var(--ink)] sm:text-[1.18rem]">
                          <EditableText value={item.title} path={`agenda.${index}.title`} />
                        </h3>
                        {item.body ? (
                          <p className="type-body mt-1.5 text-[0.95rem] leading-relaxed text-slate-500">
                            <EditableText value={item.body} path={`agenda.${index}.body`} multiline />
                          </p>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}

            {/* Materials delegates take away */}
            {materials.length ? (
              <div className="mt-12">
                <h2 className="type-display text-[clamp(1.6rem,2.8vw,2.25rem)] text-[var(--ink)]">
                  <EditableText
                    value={data.materialsTitle ?? "Materials included"}
                    path="materialsTitle"
                  />
                </h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {materials.map((item, index) => (
                    <li key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200/70 bg-white p-4 shadow-xs">
                      <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <CheckIcon className="size-3.5" />
                      </span>
                      <span className="text-sm font-medium text-slate-700">
                        <EditableText value={item} path={`materials.${index}`} multiline />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* How we help — dense numbered cluster */}
      {data.highlights.length ? (
        <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
          <div className="section-shell">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
              <div>
                <span className="type-eyebrow text-[var(--blue)]">
                  <EditableText value="What this covers" path="howWeHelpEyebrow" />
                </span>
                <h2 className="type-display mt-4 max-w-[15ch] text-[clamp(1.9rem,3.4vw,2.8rem)] text-[var(--ink)]">
                  <EditableText
                    value="Practical modules with visible outcomes."
                    path="howWeHelpTitle"
                  />
                </h2>
                <div className="rule-red mt-6" />
              </div>
              <p className="type-body max-w-[38rem] text-[1.05rem] leading-relaxed text-slate-600">
                <EditableText
                  value="Every engagement begins with context. We adapt the scope, delivery and level of support to the organisation, its people and the outcome required."
                  path="howWeHelpBody"
                  multiline
                />
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data.highlights.map((highlight, index) => (
                <article key={highlight.title} className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[var(--blue)]/40 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="icon-tile icon-tile-sm">
                        <CheckIcon />
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-400" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="type-title mt-4 text-[1.15rem] text-[var(--ink)]">
                      <EditableText value={highlight.title} path={`highlights.${index}.title`} />
                    </h3>
                    <p className="type-body mt-2 text-[0.92rem] leading-relaxed text-slate-500">
                      <EditableText value={highlight.body} path={`highlights.${index}.body`} multiline />
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Benefits, where the source page names them */}
      {benefits.length ? (
        <section className="py-16 bg-white">
          <div className="section-shell">
            <h2 className="type-display max-w-[16ch] text-[clamp(1.85rem,3.4vw,2.8rem)] text-[var(--ink)]">
              <EditableText value="Benefits" path="benefitsTitle" />
            </h2>
            <div className="rule-red mt-5" />
            <div className="mt-9 grid gap-6 md:grid-cols-3">
              {benefits.map((benefit, index) => (
                <article key={benefit.title} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-400" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3 className="type-title mt-4 text-[1.2rem] text-[var(--ink)]">
                    <EditableText value={benefit.title} path={`benefits.${index}.title`} />
                  </h3>
                  <p className="type-body mt-2.5 text-[0.95rem] leading-relaxed text-slate-500">
                    <EditableText value={benefit.body} path={`benefits.${index}.body`} multiline />
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Outcomes — dense navy band with photography */}
      {data.outcomes.length ? (
        <section className="relative isolate overflow-hidden bg-[#070d18] text-white py-16 sm:py-20">
          <div className="absolute inset-y-0 right-0 hidden w-[42%] lg:block">
            <EditableImage
              src={data.image}
              alt=""
              path="image"
              fill
              sizes="42vw"
              className="object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#070d18_0%,rgba(7,13,24,0.85)_45%,rgba(7,13,24,0.4)_100%)]" />
          </div>
          <div className="section-shell relative z-10">
            <div className="lg:max-w-[62%]">
              <span className="type-eyebrow text-cyan-300">
                <EditableText value="What you leave with" path="outcomesEyebrow" />
              </span>
              <h2 className="type-display mt-4 max-w-[15ch] text-[clamp(2rem,3.8vw,3.1rem)] text-white">
                <EditableText value="Outcomes you can evidence." path="outcomesTitle" />
              </h2>
              <div className="rule-red mt-6" />
              <ol className="mt-9 grid gap-3 sm:grid-cols-2">
                {data.outcomes.map((outcome, index) => (
                  <li key={outcome} className="flex items-start gap-4 rounded-2xl border border-white/12 bg-white/5 p-5 backdrop-blur-md">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-cyan-400/20 text-xs font-bold text-cyan-300" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium text-slate-200">
                      <EditableText value={outcome} path={`outcomes.${index}`} multiline />
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      ) : null}

      {/* Closing pull-quote where the source page has one */}
      {data.quote ? (
        <section className="py-14 bg-slate-50 border-y border-slate-200/80">
          <div className="section-shell max-w-[60rem] text-center mx-auto">
            <blockquote className="type-title text-[clamp(1.3rem,2.4vw,1.9rem)] leading-snug text-slate-800 italic">
              “<EditableText value={data.quote.text} path="quote.text" multiline />”
            </blockquote>
            {data.quote.attribution ? (
              <p className="type-meta mt-5 text-[var(--blue)] font-bold">
                — <EditableText value={data.quote.attribution} path="quote.attribution" />
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* Booking / enquiry — always in a framed panel, never a bare iframe */}
      <section id="booking-form" className="py-16 sm:py-20 bg-slate-50/70 scroll-mt-28">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.4fr_0.6fr] lg:items-start lg:gap-14">
          <div>
            <span className="type-eyebrow text-[var(--blue)]">
              {hasBooking ? "Book or enquire" : "Talk to the team"}
            </span>
            <h2 className="type-display mt-4 max-w-[14ch] text-[clamp(1.85rem,3.4vw,2.8rem)] text-[var(--ink)]">
              <EditableText value="Ready to discuss delivery?" path="bookingTitle" />
            </h2>
            <div className="rule-red mt-6" />
            <p className="type-body mt-6 max-w-[32rem] text-[1.02rem] leading-relaxed text-slate-600">
              <EditableText
                value="Register your details and the Faith Associates team will confirm suitability, format, dates and next steps."
                path="bookingBody"
                multiline
              />
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">
                Contact the team
              </Link>
              {data.externalUrl ? (
                <a
                  href={data.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary text-slate-700 border-slate-300 hover:bg-slate-100"
                >
                  {data.ctaLabel ?? "Visit site"} <ArrowIcon />
                </a>
              ) : null}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl">
            <div className="border-b border-slate-100 bg-slate-50/80 px-6 py-4">
              <span className="type-eyebrow text-[var(--blue)]">
                {hasBooking ? "Booking form" : "Enquiry"}
              </span>
              <p className="type-title mt-1 text-[1.15rem] text-[var(--ink)]">{data.title}</p>
            </div>
            {hasBooking ? (
              <>
                <ZohoFormEmbed src={data.zohoFormUrl as string} title={`${data.title} booking form`} height={760} />
                <p className="border-t border-slate-100 px-6 py-4 text-xs text-slate-500">
                  Form not loading?{" "}
                  <a
                    href={data.zohoFormUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[var(--blue)] underline underline-offset-4"
                  >
                    Open the booking form in a new tab
                  </a>
                  .
                </p>
              </>
            ) : (
              <div className="p-6">
                <p className="type-body text-slate-600">
                  Tell us about your institution, the dates you have in mind and how many people need
                  to attend. We will come back with availability and a quote.
                </p>
                <Link href="/contact" className="btn-primary mt-6 w-full justify-center">
                  Send an enquiry <ArrowIcon />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related items in the same family */}
      {relatedItems.length ? (
        <section className="py-16 bg-white border-t border-slate-200/80">
          <div className="section-shell">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="type-display max-w-[16ch] text-[clamp(1.7rem,3vw,2.4rem)] text-[var(--ink)]">
                {relatedLabel}
              </h2>
              <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--blue)] hover:underline underline-offset-4">
                All services <ArrowIcon />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedItems.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-md hover:border-[var(--blue)]/40"
                >
                  <div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-400" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <h3 className="type-title mt-4 text-[1.18rem] text-[var(--ink)] transition group-hover:text-[var(--blue)]">
                      {item.title}
                    </h3>
                    {item.summary ? (
                      <p className="type-body mt-2 text-[0.92rem] leading-relaxed text-slate-500">{item.summary}</p>
                    ) : null}
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold uppercase tracking-wider text-[var(--blue)]">
                    <span>Learn more</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Related publications */}
      {fallbackRelated.length ? (
        <section className="py-16 bg-slate-50 border-t border-slate-200/80">
          <div className="section-shell">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="type-display max-w-[16ch] text-[clamp(1.7rem,3vw,2.4rem)] text-[var(--ink)]">
                Related publications
              </h2>
              <Link href="/publications" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--blue)] hover:underline underline-offset-4">
                All publications <ArrowIcon />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {fallbackRelated.map((publication) => (
                <Link
                  key={publication.slug}
                  href={`/publications/${publication.slug}`}
                  className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-md hover:border-[var(--blue)]/40"
                >
                  <div>
                    <div className="media-frame relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                      <EditableImage
                        src={publication.image}
                        alt=""
                        path={`relatedPublications.${publication.slug}.image`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="media-zoom object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col pt-4">
                      <span className="rounded-full bg-[var(--blue-subtle)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--blue)] w-fit">
                        {publication.category}
                      </span>
                      <h3 className="type-title mt-2.5 text-[1.1rem] text-[var(--ink)] transition group-hover:text-[var(--blue)]">
                        {publication.title}
                      </h3>
                    </div>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold uppercase tracking-wider text-[var(--blue)]">
                    <span>Read publication</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <SiteFooter settings={settings} />
    </main>
  );
}

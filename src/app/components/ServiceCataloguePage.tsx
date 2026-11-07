import Link from "next/link";
import type { EditorialPageData } from "../data/site-content";
import { services } from "../data/site-content";
import type { CatalogueLink, CatalogueSection, ServiceCatalogue } from "../data/service-catalogues";
import { EditorialHero } from "./EditorialHero";
import { SectionNav } from "./SectionNav";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { EditableImage } from "./cms/EditableImage";
import { EditableText } from "./cms/EditableText";
import { ArrowIcon, CheckIcon, TrainingIcon } from "./icons";
import type { SiteSettingsData } from "@/lib/cms/types";

const proofStats = [
  { value: "5000+", label: "Mosques supported" },
  { value: "3467+", label: "Madrassahs engaged" },
  { value: "20+", label: "Years of impact" },
];

function CardLink({
  link,
  children,
  className,
}: {
  link: CatalogueLink;
  children: React.ReactNode;
  className?: string;
}) {
  if (link.external || link.href.startsWith("http")) {
    return (
      <a href={link.href} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {children}
    </Link>
  );
}

/** Photo card — used when the offering has artwork. */
function OfferingCard({
  link,
  index,
  sectionIndex,
}: {
  link: CatalogueLink;
  index: number;
  sectionIndex: number;
}) {
  const path = `catalogue.sections.${sectionIndex}.links.${index}`;
  return (
    <article className="group relative flex h-full flex-col">
      {link.image ? (
        <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-[0_16px_34px_-22px_rgba(15,23,42,0.45)]">
          <EditableImage
            src={link.image}
            alt=""
            path={`${path}.image`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 28vw"
            className="object-cover transition duration-500 group-hover:scale-[1.035]"
          />
          <span className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-xl bg-[var(--navy)] text-xs font-bold text-white shadow-lg">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      ) : null}
      <div className="flex flex-1 flex-col justify-between pt-6">
        <div>
          <span className="block h-1 w-16 rounded-full bg-[var(--blue)]" aria-hidden="true" />
          <h3 className="type-title mt-5 text-[1.28rem] leading-tight text-[var(--ink)] transition duration-300 group-hover:text-[var(--blue)] sm:text-[1.42rem]">
            <CardLink link={link}>
              <span className="absolute inset-0" aria-hidden="true" />
              <EditableText value={link.title} path={`${path}.title`} />
            </CardLink>
          </h3>
          {link.summary ? (
            <p className="type-body mt-3 line-clamp-3 text-[0.96rem] text-[var(--muted)]">
              <EditableText value={link.summary} path={`${path}.summary`} multiline />
            </p>
          ) : null}
        </div>
        <span
          aria-hidden="true"
          className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--ink)] transition duration-300 group-hover:text-[var(--blue)]"
        >
          Read more <ArrowIcon className="size-4" />
        </span>
      </div>
    </article>
  );
}

/** Dense list row — used when the offering has no artwork. */
function DirectoryRow({
  link,
  index,
  sectionIndex,
}: {
  link: CatalogueLink;
  index: number;
  sectionIndex: number;
}) {
  const path = `catalogue.sections.${sectionIndex}.links.${index}`;
  return (
    <article className="group relative flex items-start gap-4 border-t border-[var(--line)] bg-white py-6 sm:gap-5">
      <span className="icon-tile">
        <TrainingIcon />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="type-title text-[1.05rem] text-[var(--ink)] transition duration-300 group-hover:text-[var(--blue)] sm:text-[1.1rem]">
          <CardLink link={link}>
            <span className="absolute inset-0" aria-hidden="true" />
            <EditableText value={link.title} path={`${path}.title`} />
          </CardLink>
        </h3>
        {link.summary ? (
          <p className="type-body mt-2 line-clamp-2 text-[0.9rem] text-[var(--muted)]">
            <EditableText value={link.summary} path={`${path}.summary`} multiline />
          </p>
        ) : null}
      </div>
      <span
        aria-hidden="true"
        className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--soft)] text-[var(--blue)] transition duration-300 group-hover:bg-[var(--red)] group-hover:text-white"
      >
        <ArrowIcon />
      </span>
    </article>
  );
}

function SectionHead({
  section,
  sectionIndex,
  total,
}: {
  section: CatalogueSection;
  sectionIndex: number;
  total: number;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
      <div className="min-w-0">
        <p className="type-eyebrow text-[var(--blue)]">
          {String(sectionIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
        <h2 className="type-display mt-3 max-w-[16ch] text-[clamp(1.55rem,2.6vw,2.2rem)] text-[var(--ink)]">
          <EditableText value={section.title} path={`catalogue.sections.${sectionIndex}.title`} />
        </h2>
        <div className="rule-red mt-4" />
      </div>
      {section.summary ? (
        <p className="type-body max-w-[28rem] text-[0.98rem] text-[var(--muted)]">
          <EditableText
            value={section.summary}
            path={`catalogue.sections.${sectionIndex}.summary`}
            multiline
          />
        </p>
      ) : null}
    </div>
  );
}

function CatalogueRail({
  sections,
  currentSlug,
  quote,
}: {
  sections: { id: string; title: string }[];
  currentSlug: string;
  quote?: ServiceCatalogue["quote"];
}) {
  const siblings = services.filter((service) => service.slug !== currentSlug);

  return (
    <aside className="sticky-rail flex flex-col gap-9 lg:pt-1">
      {sections.length > 1 ? (
        <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_40px_-28px_rgba(15,23,42,0.55)] lg:block">
          <p className="type-eyebrow border-b border-slate-200 bg-slate-50 px-5 py-4 text-[var(--blue)]">On this page</p>
          <nav aria-label="Catalogue sections" className="divide-y divide-slate-200">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="type-title flex items-center justify-between gap-3 bg-white px-5 py-4 text-[0.95rem] text-[var(--ink)] transition duration-300 hover:bg-[var(--blue-subtle)] hover:text-[var(--blue)]"
              >
                {section.title}
                <ArrowIcon className="size-3.5 shrink-0 text-[var(--muted)]" />
              </a>
            ))}
          </nav>
        </div>
      ) : null}

      {siblings.length ? (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_40px_-28px_rgba(15,23,42,0.55)]">
          <p className="type-eyebrow border-b border-slate-200 bg-slate-50 px-5 py-4 text-[var(--blue)]">Other services</p>
          <nav aria-label="Other service catalogues" className="divide-y divide-slate-200">
            {siblings.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="type-title flex items-center justify-between gap-3 bg-white px-5 py-4 text-[0.95rem] text-[var(--ink)] transition duration-300 hover:bg-[var(--blue-subtle)] hover:text-[var(--blue)]"
              >
                {service.eyebrow}
                <ArrowIcon className="size-3.5 shrink-0 text-[var(--muted)]" />
              </Link>
            ))}
          </nav>
        </div>
      ) : null}

      <div className="rounded-2xl bg-[var(--blue)] p-6 text-white shadow-[0_18px_44px_-24px_rgba(29,99,237,0.75)]">
        <p className="type-eyebrow text-white/75">How can we help you?</p>
        <p className="type-title mt-3 text-[1.15rem] leading-snug">
          Tell us what your institution needs and we will point you to the right next step.
        </p>
        <Link href="/contact" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[var(--blue)] transition duration-200 hover:bg-[var(--navy)] hover:text-white">
          Contact <ArrowIcon />
        </Link>
      </div>

      {quote ? (
        <blockquote className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.45)]">
          <p className="type-title text-[1.02rem] leading-relaxed text-[var(--ink)]">
            “<EditableText value={quote.text} path="catalogue.quote.text" multiline />”
          </p>
          {quote.attribution ? (
            <footer className="type-meta mt-4 text-[var(--blue)]">
              <EditableText value={quote.attribution} path="catalogue.quote.attribution" />
            </footer>
          ) : null}
        </blockquote>
      ) : null}
    </aside>
  );
}

/**
 * Service category page — a modern catalogue of offerings in one family.
 * Same information architecture as the WordPress directory (grouped sections,
 * offering grid, useful rail) with the shared Faith Associates visual system.
 */
export function ServiceCataloguePage({
  category,
  catalogue,
  settings,
}: {
  category: EditorialPageData;
  catalogue: ServiceCatalogue;
  settings?: SiteSettingsData | null;
}) {
  const sections = catalogue.sections ?? [];
  const navSections = sections
    .filter((section) => section.links.length || section.body?.length || section.bullets?.length)
    .map((section) => ({ id: section.id, title: section.title }));
  const introParagraphs = catalogue.intro ?? category.intro;
  const closingTitle =
    category.slug === "mosque-services"
      ? "Looking to improve the standard of your mosque?"
      : "Tell us what your institution needs.";

  return (
    <main id="main-content" className="min-h-screen bg-white text-[var(--ink)]">
      <SiteHeader settings={settings} />

      <EditorialHero
        eyebrow={category.eyebrow}
        title={category.title}
        summary={category.summary}
        image={category.image}
        imagePath="image"
        eyebrowPath="eyebrow"
        titlePath="title"
        summaryPath="summary"
        primaryLabel="Enquire"
        primaryHref="/contact"
        secondaryLabel="Browse below"
        secondaryHref={`#${sections[0]?.id ?? "catalogue"}`}
        template="image-led"
      />

      <SectionNav sections={navSections} />

      {introParagraphs.length || catalogue.policyHref ? (
        <section className="band-tight band-soft">
          <div className="section-shell grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end lg:gap-16">
            <div>
              <p className="type-eyebrow text-[var(--blue)]">
                <EditableText value="Overview" path="overviewEyebrow" />
              </p>
              {category.stat ? (
                <div className="mt-7 border-t border-[var(--line)] pt-6">
                  <p className="stat-figure text-[var(--blue)]">
                    <EditableText value={category.stat.value} path="stat.value" />
                  </p>
                  <p className="type-body mt-3 max-w-xs text-sm text-[var(--muted)]">
                    <EditableText value={category.stat.label} path="stat.label" multiline />
                  </p>
                </div>
              ) : null}
            </div>
            <div>
              {introParagraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? "type-title text-[1.3rem] leading-snug text-[var(--ink)] sm:text-[1.55rem]"
                      : "type-body mt-5 text-[1.02rem] text-[var(--muted)]"
                  }
                >
                  <EditableText
                    value={paragraph}
                    path={catalogue.intro ? `catalogue.intro.${index}` : `intro.${index}`}
                    multiline
                  />
                </p>
              ))}
              {catalogue.policyHref ? (
                <a
                  href={catalogue.policyHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary mt-8 inline-flex border-[var(--navy)] text-[var(--navy)] hover:bg-[var(--navy)] hover:text-white"
                >
                  <EditableText
                    value={catalogue.policyLabel ?? "Read our policy"}
                    path="catalogue.policyLabel"
                  />{" "}
                  <ArrowIcon />
                </a>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      <div id="catalogue" className="band band-white">
        <div className="section-shell grid gap-14 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-20">
          <div className="order-2 min-w-0 lg:order-1">
            {sections.map((section, sectionIndex) => {
              const hasCards = section.links.some((link) => link.image);
              const hasBody = Boolean(section.body?.length);
              const hasBullets = Boolean(section.bullets?.length);

              return (
                <section
                  key={section.id}
                  id={section.id}
                  className={`scroll-mt-28 ${sectionIndex === 0 ? "" : "mt-14 border-t border-[var(--line)] pt-14 sm:mt-16 sm:pt-16"}`}
                >
                  <SectionHead section={section} sectionIndex={sectionIndex} total={sections.length} />

                  {hasBody || hasBullets || section.image ? (
                    <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-10">
                      <div>
                        {(section.body ?? []).map((paragraph, index) => (
                          <p
                            key={paragraph}
                            className={
                              index === 0
                                ? "type-body text-[1.05rem] text-[var(--ink)]"
                                : "type-body mt-4 text-[1rem] text-[var(--muted)]"
                            }
                          >
                            <EditableText
                              value={paragraph}
                              path={`catalogue.sections.${sectionIndex}.body.${index}`}
                              multiline
                            />
                          </p>
                        ))}

                        {hasBullets ? (
                          <ul className="mt-6 grid gap-px bg-[var(--line)]">
                            {(section.bullets ?? []).map((bullet, index) => (
                              <li key={bullet} className="flex items-start gap-4 bg-white p-4">
                                <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center bg-[var(--blue)] text-white">
                                  <CheckIcon className="size-4" />
                                </span>
                                <span className="type-body text-[0.95rem] text-[var(--ink)]">
                                  <EditableText
                                    value={bullet}
                                    path={`catalogue.sections.${sectionIndex}.bullets.${index}`}
                                    multiline
                                  />
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : null}

                        {section.ctaLabel && section.ctaHref ? (
                          <Link href={section.ctaHref} className="btn-primary mt-7 w-full sm:w-auto">
                            {section.ctaLabel} <ArrowIcon />
                          </Link>
                        ) : null}
                      </div>

                      {section.image ? (
                        <div className="media-frame relative aspect-[4/3] w-full overflow-hidden">
                          <EditableImage
                            src={section.image}
                            alt=""
                            path={`catalogue.sections.${sectionIndex}.image`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 36vw"
                            className="object-cover"
                          />
                        </div>
                      ) : null}
                    </div>
                  ) : null}

                  {section.links.length ? (
                    <div
                      className={`mt-10 grid ${
                        hasCards
                          ? "gap-x-8 gap-y-14 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-16 xl:grid-cols-3 xl:gap-x-12"
                          : "gap-5 sm:grid-cols-1"
                      }`}
                    >
                      {section.links.map((link, index) =>
                        hasCards && link.image ? (
                          <OfferingCard
                            key={link.href + link.title}
                            link={link}
                            index={index}
                            sectionIndex={sectionIndex}
                          />
                        ) : (
                          <DirectoryRow
                            key={link.href + link.title}
                            link={link}
                            index={index}
                            sectionIndex={sectionIndex}
                          />
                        ),
                      )}
                    </div>
                  ) : null}
                </section>
              );
            })}
          </div>

          <div className="order-1 lg:order-2">
            <CatalogueRail sections={navSections} currentSlug={category.slug} quote={catalogue.quote} />
          </div>
        </div>
      </div>

      {category.outcomes.length ? (
        <section className="band band-navy">
          <div className="section-shell">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <p className="type-eyebrow">What changes</p>
                <h2 className="type-display mt-4 max-w-[16ch] text-[clamp(2rem,3.6vw,3rem)] text-white">
                  {closingTitle}
                </h2>
                <div className="rule-red mt-6" />
              </div>
              <div className="grid gap-px bg-white/14 sm:grid-cols-3 lg:justify-self-end">
                {proofStats.map((stat) => (
                  <div key={stat.label} className="bg-[var(--navy)] px-2 py-5 sm:px-5">
                    <p className="stat-figure text-[clamp(1.6rem,2.6vw,2.4rem)] text-white">
                      {stat.value}
                    </p>
                    <p className="type-meta mt-2 text-[10px] leading-tight sm:text-[11px]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <ol className="mt-11 grid gap-px bg-white/14 sm:grid-cols-2">
              {category.outcomes.map((outcome, index) => (
                <li key={outcome} className="flex items-start gap-4 bg-[var(--navy)] p-5 lg:p-6">
                  <span className="index-number index-number--on-navy" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="type-title pt-1 text-[1.05rem] text-white lg:text-[1.15rem]">
                    <EditableText value={outcome} path={`outcomes.${index}`} multiline />
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-12 flex flex-col gap-3 border-t border-white/14 pt-12 sm:flex-row lg:justify-end">
              <Link href="/contact" className="btn-primary w-full sm:w-auto">
                Start a conversation <ArrowIcon />
              </Link>
              <Link
                href="/services"
                className="btn-secondary w-full border-white text-white hover:bg-white hover:text-[var(--navy)] sm:w-auto"
              >
                All services
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <SiteFooter settings={settings} />
    </main>
  );
}

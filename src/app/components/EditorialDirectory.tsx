import Link from "next/link";
import type { EditorialPageData } from "../data/site-content";
import { EditorialHero } from "./EditorialHero";
import { SectionNav } from "./SectionNav";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { EditableImage } from "./cms/EditableImage";
import { EditableText } from "./cms/EditableText";
import { ArrowIcon } from "./icons";
import type { SiteSettingsData } from "@/lib/cms/types";

export type DirectoryCluster = {
  id: string;
  title: string;
  summary?: string;
  items: EditorialPageData[];
};

type EditorialDirectoryProps = {
  eyebrow: string;
  title: string;
  summary: string;
  image: string;
  introTitle: string;
  introBody: string;
  items: EditorialPageData[];
  basePath: "/services" | "/projects";
  settings?: SiteSettingsData;
  footerCta?: { eyebrow: string; title: string; label: string };
  /** Optional clusters. When present the page gets a sticky in-page nav. */
  clusters?: DirectoryCluster[];
  /** Proof figures for the closing navy band. */
  proof?: { value: string; label: string }[];
};

const defaultProof = [
  { value: "5000+", label: "Mosques supported" },
  { value: "3467+", label: "Madrassahs engaged" },
  { value: "20+", label: "Years of impact" },
];

function DirectoryCard({
  item,
  index,
  basePath,
  pathPrefix,
}: {
  item: EditorialPageData;
  index: number;
  basePath: string;
  pathPrefix: string;
}) {
  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-[var(--blue)]/40 hover:shadow-[0_20px_35px_-8px_rgba(15,23,42,0.12)]">
      <div>
        <div className="media-frame relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
          <EditableImage
            src={item.image}
            alt=""
            path={`${pathPrefix}.${index}.image`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="media-zoom object-cover"
          />
          <span className="absolute left-3 top-3 flex items-center justify-center rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="flex flex-1 flex-col pt-5">
          <span className="rounded-full bg-[var(--blue-subtle)] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--blue)] w-fit">
            <EditableText value={item.eyebrow} path={`${pathPrefix}.${index}.eyebrow`} />
          </span>
          <h3 className="type-title mt-3 text-[1.25rem] text-[var(--ink)] transition duration-200 group-hover:text-[var(--blue)] sm:text-[1.35rem]">
            <Link href={`${basePath}/${item.slug}`}>
              <span className="absolute inset-0" aria-hidden="true" />
              <EditableText value={item.title} path={`${pathPrefix}.${index}.title`} />
            </Link>
          </h3>
          <p className="type-body mt-2.5 line-clamp-2 text-[0.95rem] leading-relaxed text-slate-500">
            <EditableText value={item.summary} path={`${pathPrefix}.${index}.summary`} multiline />
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold uppercase tracking-wider text-[var(--blue)]">
        <span>View details</span>
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition duration-200 group-hover:bg-[var(--blue)] group-hover:text-white">
          <ArrowIcon className="size-3.5" />
        </span>
      </div>
    </article>
  );
}

/**
 * Template B — category / directory page.
 * Full-bleed hero + two CTAs, sticky in-page nav when there are clusters,
 * numbered photo cards linking straight to the detail page, closing navy proof band.
 */
export function EditorialDirectory({
  eyebrow,
  title,
  summary,
  image,
  introTitle,
  introBody,
  items,
  basePath,
  settings,
  footerCta,
  clusters,
  proof = defaultProof,
}: EditorialDirectoryProps) {
  const cta = footerCta ?? {
    eyebrow: "Work with us",
    title: "Tell us what your institution needs.",
    label: "Start a conversation",
  };
  const hasClusters = Boolean(clusters?.length);

  return (
    <main id="main-content" className="min-h-screen bg-white text-[var(--ink)]">
      <SiteHeader settings={settings} />
      <EditorialHero
        eyebrow={eyebrow}
        title={title}
        summary={summary}
        image={image}
        primaryLabel="Enquire"
        primaryHref="/contact"
        secondaryLabel="Browse below"
        secondaryHref="#directory"
      />

      {hasClusters ? (
        <SectionNav
          sections={(clusters ?? []).map((cluster) => ({ id: cluster.id, title: cluster.title }))}
        />
      ) : null}

      {/* Intro — split, not a lonely centred column */}
      <section className="py-14 sm:py-16 bg-slate-50 border-b border-slate-200/80">
        <div className="section-shell grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-16">
          <div>
            <h2 className="type-display max-w-[16ch] text-[clamp(1.9rem,3.6vw,3rem)] text-[var(--ink)]">
              <EditableText value={introTitle} path="introTitle" />
            </h2>
            <div className="rule-red mt-6" />
          </div>
          <p className="type-body max-w-[40rem] text-[1.05rem] leading-relaxed text-slate-600 lg:text-[1.125rem]">
            <EditableText value={introBody} path="introBody" multiline />
          </p>
        </div>
      </section>

      {hasClusters ? (
        (clusters ?? []).map((cluster, clusterIndex) => (
          <section
            key={cluster.id}
            id={cluster.id}
            className={`py-14 sm:py-18 scroll-mt-24 ${clusterIndex % 2 === 0 ? "bg-white" : "bg-slate-50/50"}`}
          >
            <div className="section-shell">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="type-eyebrow text-[var(--blue)]">
                    {String(clusterIndex + 1).padStart(2, "0")} / {String((clusters ?? []).length).padStart(2, "0")}
                  </span>
                  <h2 className="type-display mt-3 max-w-[18ch] text-[clamp(1.85rem,3.2vw,2.65rem)] text-[var(--ink)]">
                    {cluster.title}
                  </h2>
                </div>
                {cluster.summary ? (
                  <p className="type-body max-w-[32rem] text-[1rem] leading-relaxed text-slate-500">
                    {cluster.summary}
                  </p>
                ) : null}
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {cluster.items.map((item, index) => (
                  <DirectoryCard
                    key={item.slug}
                    item={item}
                    index={index}
                    basePath={basePath}
                    pathPrefix={`clusters.${clusterIndex}.items`}
                  />
                ))}
              </div>
            </div>
          </section>
        ))
      ) : (
        <section id="directory" className="py-14 sm:py-18 bg-white scroll-mt-24">
          <div className="section-shell">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, index) => (
                <DirectoryCard
                  key={item.slug}
                  item={item}
                  index={index}
                  basePath={basePath}
                  pathPrefix="items"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Closing navy band: proof, then enquire */}
      <section className="relative isolate overflow-hidden bg-[#070d18] py-16 text-white sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(29,99,237,0.2)_0%,transparent_70%)] blur-3xl"
        />

        <div className="section-shell">
          <div className="grid gap-4 sm:grid-cols-3">
            {proof.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/12 bg-white/5 p-6 text-center backdrop-blur-md">
                <p className="stat-figure text-[clamp(2rem,3.5vw,3rem)] text-white">{stat.value}</p>
                <p className="text-xs font-bold uppercase tracking-wider text-cyan-300 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-8 border-t border-white/12 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <span className="type-eyebrow text-cyan-300">
                <EditableText value={cta.eyebrow} path="footerCta.eyebrow" />
              </span>
              <h2 className="type-display mt-4 max-w-[16ch] text-[clamp(2.15rem,4vw,3.35rem)] text-white">
                <EditableText value={cta.title} path="footerCta.title" />
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:justify-end">
              <Link href="/contact" className="btn-primary">
                <EditableText value={cta.label} path="footerCta.label" />
                <ArrowIcon />
              </Link>
              <Link
                href={basePath === "/services" ? "/projects" : "/services"}
                className="btn-secondary border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
              >
                {basePath === "/services" ? "See our projects" : "See our services"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter settings={settings} />
    </main>
  );
}

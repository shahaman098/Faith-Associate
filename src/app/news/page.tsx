import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EditorialHero } from "../components/EditorialHero";
import { SiteFooter } from "../components/SiteFooter";
import { ProofCtaBand } from "../components/ProofCtaBand";
import { SiteHeader } from "../components/SiteHeader";
import { ArrowIcon } from "../components/icons";
import { newsItems } from "../data/site-content";
import { CmsPage } from "../components/cms/CmsPage";
import { loadCmsPage } from "@/lib/cms/page-helpers";
import { getEntries } from "@/lib/cms/queries";

export const metadata: Metadata = {
  title: "News & Events | Faith Associates",
  description: "Latest news, events, programme updates and announcements from Faith Associates.",
};

export default async function NewsPage() {
  const { settings, page, preferDraft } = await loadCmsPage("/news");
  const blocks = page?.blocks as Record<string, unknown> | undefined;
  const hero = blocks?.hero as
    | Partial<{
        eyebrow: string;
        title: string;
        summary: string;
        image: string;
      }>
    | undefined;
  const entries = await getEntries("news", { preferDraft });
  const items = entries.length ? (entries.map((entry) => ({ slug: entry.slug, ...entry.data })) as typeof newsItems) : newsItems;
  return (
    <CmsPage path="/news" blocks={page?.blocks}>
    <main id="main-content" className="min-h-screen bg-white text-[var(--ink)]">
      <SiteHeader settings={settings} />
      <EditorialHero
        eyebrow={hero?.eyebrow ?? "News & events"}
        title={hero?.title ?? "What we are learning, building and convening."}
        summary={hero?.summary ?? "Updates from Faith Associates programmes, partnerships, events and publications."}
        image={hero?.image ?? "/assets/real/mosque-expo-2024-hall.jpg"}
        primaryLabel="Enquire"
        primaryHref="/contact"
        secondaryLabel="Browse updates"
        secondaryHref="#updates"
      />
      <section className="py-14 sm:py-16 bg-slate-50 border-b border-slate-200/80">
        <div className="section-shell grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-16">
          <div>
            <h2 className="type-display max-w-[16ch] text-[clamp(1.9rem,3.6vw,3rem)] text-[var(--ink)]">
              Programme updates, partnerships and announcements.
            </h2>
            <div className="rule-red mt-5" />
          </div>
          <p className="type-body max-w-[40rem] text-[1.05rem] leading-relaxed text-slate-600 lg:text-[1.125rem]">
            News from across the Faith Associates programme — training delivery, standards work,
            partnerships and the events that bring institutions together. For dated listings see the
            <Link href="/events" className="ml-1 font-semibold text-[var(--blue)] underline underline-offset-4">
              events programme
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="updates" className="py-16 sm:py-20 bg-white scroll-mt-24">
        <div className="section-shell">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <article key={item.slug} className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--blue)]/40 hover:shadow-xl">
                <div>
                  <div className="media-frame relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="media-zoom object-cover"
                    />
                    <span className="absolute left-3 top-3 flex items-center justify-center rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col pt-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[var(--blue-subtle)] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--blue)]">
                        {item.category}
                      </span>
                      <span className="text-xs font-medium text-slate-400">{item.date}</span>
                    </div>
                    <h2 className="type-title mt-3 text-[1.25rem] text-[var(--ink)] transition duration-200 group-hover:text-[var(--blue)] sm:text-[1.35rem]">
                      <Link href={`/news/${item.slug}`}>
                        <span className="absolute inset-0" aria-hidden="true" />
                        {item.title}
                      </Link>
                    </h2>
                    <p className="type-body mt-2.5 line-clamp-2 text-[0.95rem] leading-relaxed text-slate-500">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold uppercase tracking-wider text-[var(--blue)]">
                  <span>Read update</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProofCtaBand
        eyebrow="News & events"
        title="Want to hear about the next event?"
        primaryLabel="Contact the team"
        secondaryLabel="See upcoming events"
        secondaryHref="/events"
      />
      <SiteFooter settings={settings} />
    </main>
    </CmsPage>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EditorialHero } from "../components/EditorialHero";
import { SiteFooter } from "../components/SiteFooter";
import { ProofCtaBand } from "../components/ProofCtaBand";
import { SiteHeader } from "../components/SiteHeader";
import { ArrowIcon, CalendarIcon } from "../components/icons";
import { EditableText } from "../components/cms/EditableText";
import { eventPages } from "../data/events";
import { CmsPage } from "../components/cms/CmsPage";
import { loadCmsPage } from "@/lib/cms/page-helpers";
import { getEntries } from "@/lib/cms/queries";

export const metadata: Metadata = {
  title: "Events | Faith Associates",
  description:
    "Explore Faith Associates conferences, security briefings and sector gatherings.",
};

export default async function EventsPage() {
  const { settings, page, preferDraft } = await loadCmsPage("/events");
  const blocks = page?.blocks as Record<string, unknown> | undefined;
  const eventBlocks = blocks as
    | Partial<{
        hero: { eyebrow: string; title: string; summary: string; image: string };
        cta: { eyebrow: string; title: string; label: string };
      }>
    | undefined;
  const hero = blocks?.hero as
    | Partial<{
        eyebrow: string;
        title: string;
        summary: string;
        image: string;
      }>
    | undefined;
  const entries = await getEntries("event", { preferDraft });
  const events = entries.length ? (entries.map((entry) => ({ slug: entry.slug, ...entry.data })) as typeof eventPages) : eventPages;
  return (
    <CmsPage path="/events" blocks={page?.blocks}>
    <main id="main-content" className="min-h-screen bg-white text-[var(--ink)]">
      <SiteHeader settings={settings} />
      <EditorialHero
        eyebrow={hero?.eyebrow ?? "Events"}
        title={hero?.title ?? "Events built around practical action."}
        summary={hero?.summary ?? "Current Faith Associates events, conferences and briefings that help leaders, teachers and institutions respond to real operational challenges."}
        image={hero?.image ?? events[0]?.heroImage ?? "/assets/real/mosque-expo-2024-hall.jpg"}
        primaryLabel="Enquire"
        primaryHref="/contact"
        secondaryLabel="See the programme"
        secondaryHref="#events"
      />
      <section id="events" className="py-16 sm:py-20 bg-slate-50/50 scroll-mt-24">
        <div className="section-shell">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-16">
            <div>
              <span className="type-eyebrow text-[var(--blue)]">
                <EditableText value="Event schedule" path="eventsLabel" />
              </span>
              <h2 className="type-display mt-4 max-w-[16ch] text-[clamp(1.9rem,3.6vw,3rem)] text-[var(--ink)]">
                What is coming up.
              </h2>
              <div className="rule-red mt-5" />
            </div>
            <p className="type-body max-w-[40rem] text-[1.05rem] leading-relaxed text-slate-600 lg:text-[1.125rem]">
              Conferences, briefings and convenings that bring mosque leaders, teachers, statutory
              partners and specialists into the same room to work on live operational problems.
            </p>
          </div>

          <div className="mt-12 space-y-6">
            {events.map((event, index) => (
              <article
                key={event.slug}
                className="group relative grid gap-8 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--blue)]/40 hover:shadow-xl md:grid-cols-[0.8fr_1.2fr] md:p-8 lg:gap-12 lg:items-center"
              >
                <div className="media-frame relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={event.posterImage}
                    alt={event.posterAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="media-zoom object-cover"
                  />
                  <span className="absolute left-3 top-3 flex items-center justify-center rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-3">
                    <span className="icon-tile icon-tile-sm rounded-xl">
                      <CalendarIcon />
                    </span>
                    <span className="rounded-full bg-[var(--blue-subtle)] px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-[var(--blue)]">
                      {event.category} / {event.date}
                    </span>
                  </div>
                  <h3 className="type-title mt-4 text-[1.5rem] text-[var(--ink)] transition duration-200 group-hover:text-[var(--blue)] sm:text-[1.85rem]">
                    <Link href={`/events/${event.slug}`}>
                      <span className="absolute inset-0" aria-hidden="true" />
                      {event.title}
                    </Link>
                  </h3>
                  <p className="type-body mt-3 max-w-[42rem] text-[0.98rem] leading-relaxed text-slate-500">
                    {event.cardSummary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">{event.location}</span>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">{event.time}</span>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">Registration open</span>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--blue)]">
                    <span>View event details</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProofCtaBand
        eyebrow={eventBlocks?.cta?.eyebrow ?? "Bring an event to your network"}
        title={eventBlocks?.cta?.title ?? "Talk to our events and programmes team."}
        primaryLabel={eventBlocks?.cta?.label ?? "Start a conversation"}
        secondaryLabel="Latest news"
        secondaryHref="/news"
      />

      <SiteFooter settings={settings} />
    </main>
    </CmsPage>
  );
}

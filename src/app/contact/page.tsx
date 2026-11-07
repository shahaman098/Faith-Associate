import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "../components/ContactForm";
import { EditorialHero } from "../components/EditorialHero";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { CmsPage } from "../components/cms/CmsPage";
import { EditableText } from "../components/cms/EditableText";
import { loadCmsPage } from "@/lib/cms/page-helpers";

export const metadata: Metadata = {
  title: "Contact | Faith Associates",
  description:
    "Contact Faith Associates about consultancy, training, publications, partnerships and programme delivery.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ publication?: string | string[] }>;
}) {
  const { publication } = await searchParams;
  const requestedPublication = typeof publication === "string" ? publication : undefined;
  const { settings, page } = await loadCmsPage("/contact");
  const blocks = page?.blocks as Record<string, unknown> | undefined;
  const contactBlocks = blocks as
    | Partial<{
        hero: { eyebrow: string; title: string; summary: string; image: string };
        addressLines: string[];
        telephone: string;
        email: string;
        hours: string;
        publicationHint: string;
        linksTitle: string;
        links: string[][];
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

  return (
    <CmsPage path="/contact" blocks={page?.blocks}>
    <main id="main-content" className="min-h-screen bg-white text-[var(--ink)]">
      <SiteHeader settings={settings} />
      <EditorialHero
        eyebrow={hero?.eyebrow ?? "Contact"}
        title={hero?.title ?? "Start with the challenge. We will help find the next step."}
        summary={hero?.summary ?? "Contact the team about consultancy, training, resources, events or partnership opportunities."}
        image={hero?.image ?? "/assets/real/faith-training-speaker.jpg"}
        primaryLabel="Send an enquiry"
        primaryHref="#enquiry-form"
        secondaryLabel="Browse services"
        secondaryHref="/services"
      />
      <section id="enquiry-form" className="py-16 sm:py-20 bg-slate-50/50 scroll-mt-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:items-start">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-9 shadow-sm">
            <span className="type-eyebrow text-[var(--blue)]">
              <EditableText value="Get in touch" path="contactLabel" />
            </span>
            <h2 className="type-display mt-4 text-[clamp(1.85rem,3.4vw,2.5rem)] text-[var(--ink)] leading-snug">
              <EditableText value={contactBlocks?.addressLines?.[0] ?? "Faith Associates"} path="addressLines.0" />
              <br />
              <span className="text-slate-600 font-normal text-[clamp(1.25rem,2.5vw,1.75rem)]">
                <EditableText value={contactBlocks?.addressLines?.[1] ?? "41 Baker Street"} path="addressLines.1" />,{" "}
                <EditableText value={contactBlocks?.addressLines?.[2] ?? "High Wycombe"} path="addressLines.2" />{" "}
                <EditableText value={contactBlocks?.addressLines?.[3] ?? "HP11 2RZ"} path="addressLines.3" />
              </span>
            </h2>
            <div className="rule-red mt-5" />

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Telephone</p>
                <a
                  href={`tel:${(contactBlocks?.telephone ?? "+44 (0) 1494 416202").replace(/[^\d+]/g, "")}`}
                  className="type-title mt-1 inline-block text-[1.1rem] text-slate-800 transition hover:text-[var(--blue)]"
                >
                  <EditableText value={contactBlocks?.telephone ?? "+44 (0) 1494 416202"} path="telephone" />
                </a>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Email</p>
                <a
                  href={`mailto:${contactBlocks?.email ?? "info@faithassociates.co.uk"}`}
                  className="type-title mt-1 inline-block text-[1.1rem] text-slate-800 transition hover:text-[var(--blue)]"
                >
                  <EditableText value={contactBlocks?.email ?? "info@faithassociates.co.uk"} path="email" />
                </a>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Office hours</p>
                <p className="type-title mt-1 text-[1rem] text-slate-800">
                  <EditableText value={contactBlocks?.hours ?? "9:30–18:00, Monday to Friday"} path="hours" />
                </p>
              </div>
            </div>

            {requestedPublication ? (
              <div className="mt-6 rounded-2xl border-l-4 border-[var(--blue)] bg-[var(--blue-subtle)] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--blue)]">Publication request</p>
                <p className="type-title mt-1 text-[1.05rem] text-[var(--ink)]">{requestedPublication}</p>
                <p className="type-body mt-1 text-xs text-slate-500">
                  This title is already included in the message form.
                </p>
              </div>
            ) : (
              <p className="mt-6 text-xs leading-relaxed text-slate-400">
                <EditableText
                  value={contactBlocks?.publicationHint ?? "For publication requests, include the publication title in your message so the team can respond quickly."}
                  path="publicationHint"
                  multiline
                />
              </p>
            )}
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl">
            <ContactForm publicationTitle={requestedPublication} />
          </div>
        </div>
      </section>

      <section className="py-10 bg-white border-t border-slate-200/80">
        <div className="section-shell flex flex-wrap items-center justify-between gap-5 text-sm">
          <p className="type-title text-[1.2rem] text-[var(--ink)]">
            <EditableText value="Looking for a specific service?" path="linksTitle" />
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/services"
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-100 transition"
            >
              <EditableText value={contactBlocks?.links?.[0]?.[0] ?? "Browse services"} path="links.0.0" />
            </Link>
            <Link
              href="/projects"
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-100 transition"
            >
              <EditableText value={contactBlocks?.links?.[1]?.[0] ?? "View projects"} path="links.1.0" />
            </Link>
            <Link
              href="/publications"
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-100 transition"
            >
              <EditableText value={contactBlocks?.links?.[2]?.[0] ?? "Find a publication"} path="links.2.0" />
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter settings={settings} />
    </main>
    </CmsPage>
  );
}

import type { Metadata } from "next";
import { EditorialHero } from "../components/EditorialHero";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { CmsPage } from "../components/cms/CmsPage";
import { EditableText } from "../components/cms/EditableText";
import { loadCmsPage } from "@/lib/cms/page-helpers";

export const metadata: Metadata = {
  title: "Privacy Policy | Faith Associates",
  description: "Faith Associates privacy policy and information about how personal data is handled.",
};

type LegalSection = {
  title: string;
  body: string;
};

const sections: LegalSection[] = [
  {
    title: "Information we collect",
    body: "We may collect information you provide through enquiry, event, training or publication forms, including your name, organisation, contact details and the nature of your request.",
  },
  {
    title: "How information is used",
    body: "Information is used to respond to enquiries, deliver requested services, administer training or events, maintain appropriate records and—where you have opted in—share relevant updates.",
  },
  {
    title: "Cookies and analytics",
    body: "The website may use essential cookies and privacy-conscious analytics to understand site use, maintain security and improve the experience. Browser controls can be used to manage cookies.",
  },
  {
    title: "Service providers",
    body: "Trusted form, email, analytics and technology providers may process information on our behalf. They are expected to handle it securely and only for the agreed purpose.",
  },
  {
    title: "Data sharing",
    body: "We do not sell personal data. Information is shared only where necessary to deliver a requested programme, meet a legal obligation, protect legitimate interests or where you have given permission.",
  },
  {
    title: "Security and retention",
    body: "Reasonable organisational and technical measures are used to protect information. Records are retained only for as long as needed for the purpose collected, legal requirements or legitimate operational needs.",
  },
  {
    title: "Your rights",
    body: "Depending on the applicable law, you may ask to access, correct, restrict or delete personal information, object to certain processing or withdraw consent.",
  },
  {
    title: "Contact",
    body: "Privacy questions and requests can be sent to info@faithassociates.co.uk or to Faith Associates, 41 Baker Street, High Wycombe, HP11 2RZ.",
  },
];

export default async function PrivacyPage() {
  const { settings, page } = await loadCmsPage("/privacy");
  const blocks = page?.blocks as Record<string, unknown> | undefined;
  const legalBlocks = blocks as
    | Partial<{
        lastReviewed: string;
        sections: Array<LegalSection | [string, string]>;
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
  const visibleSections: Array<LegalSection & { titlePath: string; bodyPath: string }> =
    Array.isArray(legalBlocks?.sections) && legalBlocks.sections.length
      ? legalBlocks.sections.map((section, index) => {
          if (Array.isArray(section)) {
            return {
              title: String(section[0] ?? ""),
              body: String(section[1] ?? ""),
              titlePath: `sections.${index}.0`,
              bodyPath: `sections.${index}.1`,
            };
          }

          return {
            title: String(section.title ?? ""),
            body: String(section.body ?? ""),
            titlePath: `sections.${index}.title`,
            bodyPath: `sections.${index}.body`,
          };
        })
      : sections.map((section, index) => ({
          ...section,
          titlePath: `sections.${index}.title`,
          bodyPath: `sections.${index}.body`,
        }));
  return (
    <CmsPage path="/privacy" blocks={page?.blocks}>
    <main id="main-content" className="min-h-screen bg-white text-[var(--ink)]">
      <SiteHeader settings={settings} />
      <EditorialHero
        eyebrow={hero?.eyebrow ?? "Legal"}
        title={hero?.title ?? "Privacy policy"}
        summary={hero?.summary ?? "How Faith Associates collects, uses and protects personal information."}
        image={hero?.image ?? "/assets/real/about-fa-training-room.png"}
      />
      <section className="py-16 sm:py-20 bg-slate-50/50">
        <div className="section-shell max-w-4xl">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-8 sm:p-12 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-6">
              <span className="type-eyebrow text-[var(--blue)]">
                Compliance &amp; Governance
              </span>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Last reviewed: <EditableText value={legalBlocks?.lastReviewed ?? "16 July 2026."} path="lastReviewed" />
              </p>
            </div>

            <div className="mt-8 divide-y divide-slate-100">
              {visibleSections.map((section, index) => (
                <section
                  key={`${section.title}-${index}`}
                  className="grid gap-4 py-8 sm:grid-cols-[0.1fr_0.9fr] sm:gap-6"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--blue-subtle)] text-xs font-bold text-[var(--blue)]" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div>
                    <h2 className="type-title text-[1.25rem] text-slate-900">
                      <EditableText value={section.title} path={section.titlePath} />
                    </h2>
                    <p className="type-body mt-3 text-[1rem] leading-relaxed text-slate-600">
                      <EditableText value={section.body} path={section.bodyPath} multiline />
                    </p>
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
      <SiteFooter settings={settings} />
    </main>
    </CmsPage>
  );
}

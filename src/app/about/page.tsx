import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EditorialHero } from "../components/EditorialHero";
import { RotatingImageBox } from "../components/RotatingImageBox";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { CmsPage } from "../components/cms/CmsPage";
import { loadCmsPage } from "@/lib/cms/page-helpers";

export const metadata: Metadata = {
  title: "About Us | Faith Associates",
  description:
    "Learn how Faith Associates builds governance, resilience, leadership and practical standards across faith institutions.",
};

const milestones = [
  {
    year: "Since 2004",
    title: "A purposeful start",
    body: "Faith Associates was established to support ethnic minority faith-based communities with practical, non-theological consultancy.",
  },
  {
    year: "2008 - 2016",
    title: "Standards development",
    body: "Governance, leadership and institutional development programmes expanded across mosques, madrassahs and community organisations.",
  },
  {
    year: "2017 - 2022",
    title: "Security and resilience",
    body: "Training, research, safeguarding and risk guidance strengthened how places of worship respond to evolving threats.",
  },
  {
    year: "2023 - 2026",
    title: "Global partnerships",
    body: "Events, sector networks and flagship platforms connected national work to wider international learning and collaboration.",
  },
];

const coreFocusAreas = [
  "Governance and standards",
  "Security and resilience",
  "Leadership and training",
];

const valueCards = [
  {
    title: "Experience and expertise",
    body: "Two decades of sector-specific consultancy focused on faith institutions, governance and service delivery.",
    icon: "experience" as const,
  },
  {
    title: "Strategic guidance",
    body: "From risk planning to programme design, we help institutions move from uncertainty to clear action.",
    icon: "strategy" as const,
  },
  {
    title: "Community focused",
    body: "Our work is grounded in the realities of mosques, madrassahs, charities and local leadership teams.",
    icon: "community" as const,
  },
  {
    title: "Safeguarding leadership",
    body: "Policies, training and practical implementation support that strengthens everyday safety and accountability.",
    icon: "safeguarding" as const,
  },
  {
    title: "Research and insight",
    body: "We combine field learning, partner perspectives and evidence to shape stronger institutional decisions.",
    icon: "research" as const,
  },
  {
    title: "Global networks",
    body: "Faith Associates connects leaders, practitioners and sector partners across the UK and internationally.",
    icon: "networks" as const,
  },
];

const impactStats = [
  { value: "5000+", label: "mosques supported" },
  { value: "3467+", label: "madrassahs engaged" },
  { value: "20000+", label: "people trained" },
  { value: "20+", label: "years of impact" },
];

/** Partner and client logos as shown on faithassociates.co.uk/about-us/ */
const partnerLogos = [
  { src: "/assets/clients/united-nations.jpg", alt: "United Nations" },
  { src: "/assets/clients/undp.png", alt: "United Nations Development Programme" },
  { src: "/assets/clients/google-org.jpg", alt: "Google.org" },
  { src: "/assets/clients/facebook-meta.jpg", alt: "Facebook / Meta" },
  { src: "/assets/clients/muslim-peace-forum.jpg", alt: "Muslim Peace Forum" },
  { src: "/assets/clients/lancashire-council-of-mosques.jpg", alt: "Lancashire Council of Mosques" },
  { src: "/assets/clients/bradford-council-for-mosques.jpg", alt: "Bradford Council for Mosques" },
  { src: "/assets/clients/islamic-relief.jpg", alt: "Islamic Relief" },
  { src: "/assets/clients/gpp.jpg", alt: "Global Peace and Prosperity" },
  { src: "/assets/clients/hillingdon-council.jpg", alt: "Hillingdon Council" },
  { src: "/assets/clients/wandsworth-council.jpg", alt: "Wandsworth Council" },
  { src: "/assets/clients/lbbd.jpg", alt: "London Borough of Barking and Dagenham" },
];

const trustMarks = [
  "Beacon Mosque",
  "Mosque Security",
  "Faith Associates Academy",
  "Mosque Expo",
  "MEET",
  "Eco Mosque",
];

const networkImages = [
  {
    src: "/assets/real/fa-20-years-collage.jpg",
    alt: "Faith Associates collage of community programmes and sector events",
  },
  {
    src: "/assets/real/faith-training-speaker.jpg",
    alt: "Faith Associates speaking at a partner event",
  },
  {
    src: "/assets/real/mosque-expo-awards-hall.jpg",
    alt: "Faith Associates event audience and sector gathering",
  },
];

const archiveImages = [
  {
    src: "/assets/wp-about/MG_2346.jpg",
    alt: "Faith Associates audience attending a community leadership presentation",
  },
  {
    src: "/assets/wp-about/Faith-Associates-2005-2025-scaled-e1750413022356.jpg",
    alt: "Faith Associates 2005 to 2025 collage of programmes, partnerships and community events",
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 16 16" fill="none">
      <path
        d="M4 8h7M8.5 3.5 13 8l-4.5 4.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function MiniCheckIcon() {
  return (
    <svg aria-hidden="true" className="size-3.5" viewBox="0 0 16 16" fill="none">
      <path d="m3 8 3 3 7-7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

function ValueIcon({ type }: { type: (typeof valueCards)[number]["icon"] }) {
  const common = {
    className: "size-4",
    viewBox: "0 0 16 16",
    fill: "none" as const,
    "aria-hidden": true as const,
  };

  let mark = (
    <path
      d="M8 3.25 11.75 5v3c0 2.2-1.5 4.1-3.75 4.85C5.75 12.1 4.25 10.2 4.25 8V5L8 3.25Z"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.3"
    />
  );

  if (type === "experience") {
    mark = (
      <>
        <path d="M4 13V6.5L8 4l4 2.5V13" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M6.5 13v-3h3v3" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      </>
    );
  } else if (type === "strategy") {
    mark = (
      <>
        <path d="M3.5 11.5 6 9l2.2 2.2L12.5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9.5 5H12.5V8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </>
    );
  } else if (type === "community") {
    mark = (
      <>
        <circle cx="6" cy="5.5" r="1.6" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="10.5" cy="5.5" r="1.6" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M3.2 12c.5-1.8 1.8-2.8 2.8-2.8S8.3 10.2 8.8 12M8.5 12c.5-1.8 1.8-2.8 2.8-2.8s2.3 1 2.8 2.8"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </>
    );
  } else if (type === "safeguarding") {
    mark = (
      <>
        <path
          d="M8 2.75 12.25 4.5v3.1c0 2.4-1.7 4.5-4.25 5.3C5.45 12.1 3.75 10 3.75 7.6V4.5L8 2.75Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="m6.2 7.6 1.3 1.3 2.4-2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </>
    );
  } else if (type === "research") {
    mark = (
      <>
        <circle cx="7" cy="7" r="3.25" stroke="currentColor" strokeWidth="1.3" />
        <path d="m9.4 9.4 3.1 3.1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </>
    );
  } else {
    mark = (
      <>
        <circle cx="8" cy="8" r="4.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M3.5 8h9M8 3.5c1.4 1.3 2.1 2.8 2.1 4.5S9.4 11.2 8 12.5C6.6 11.2 5.9 9.7 5.9 8S6.6 4.8 8 3.5Z" stroke="currentColor" strokeWidth="1.3" />
      </>
    );
  }

  return (
    <span className="inline-flex size-9 shrink-0 items-center justify-center border border-[var(--line)] text-[var(--blue)]">
      <svg {...common}>{mark}</svg>
    </span>
  );
}

export default async function AboutPage() {
  const { settings, page } = await loadCmsPage("/about");
  const blocks = page?.blocks as Record<string, unknown> | undefined;
  const hero = blocks?.hero as
    | Partial<{
        eyebrow: string;
        title: string;
        summary: string;
        image: string;
      }>
    | undefined;
  return (
    <CmsPage path="/about" blocks={page?.blocks}>
    <main id="main-content" className="min-h-screen bg-white text-[var(--ink)]">
      <SiteHeader settings={settings} />

      <EditorialHero
        eyebrow={hero?.eyebrow ?? "About Faith Associates"}
        title={hero?.title ?? "Two decades of practical faith institution support."}
        summary={hero?.summary ?? "Governance, security, leadership and sector partnerships shaped around real community needs."}
        image={hero?.image ?? "/assets/real/hero-law-society-poster.jpg"}
        primaryLabel="Explore our story"
        primaryHref="#mission"
        secondaryLabel="Contact the team"
        secondaryHref="/contact"
      />

      <section id="mission" className="grid scroll-mt-8 lg:grid-cols-2 border-b border-slate-200/80">
        <div className="flex flex-col justify-center bg-slate-50/70 px-6 py-14 sm:px-10 sm:py-18 lg:px-14 lg:py-24 xl:px-20">
          <div className="max-w-xl">
            <span className="type-eyebrow text-[var(--blue)]">
              Welcome to Faith Associates
            </span>
            <h2 className="type-display mt-4 text-[clamp(2rem,3.8vw,2.85rem)] text-[var(--ink)]">
              Our focus is on helping faith institutions lead with confidence.
            </h2>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link href="/contact" className="btn-primary">
                Let&apos;s develop together <ArrowIcon />
              </Link>
              <Link
                href="/services"
                className="btn-secondary text-slate-700 border-slate-300 hover:bg-slate-100"
              >
                View all services
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center bg-white px-6 py-14 sm:px-10 sm:py-18 lg:px-14 lg:py-24 xl:px-20">
          <div className="max-w-xl">
            <p className="type-body text-[1.05rem] leading-relaxed text-slate-600">
              Faith Associates was set up in 2004 as a non-theological consultancy to meet the needs of
              ethnic minority faith-based communities. We work in a culturally sensitive, multidisciplinary
              way to provide research, training, advice and guidance to support and influence the challenges
              faced by these communities. A key area of focus is developing institutional governance,
              improving strategic choices, and developing effective communication strategies.
            </p>
            <p className="type-body mt-5 text-[1.05rem] leading-relaxed text-slate-600">
              Faith Associates recognises the key roles places of worship play in providing guidance. We also
              recognise the difficulties faced by faith leaders and other key members of community
              institutions when providing guidance, sound thinking and educational experiences. With our years
              of experience and expertise in multifaceted teams located in various parts of the world, we know
              we can help.
            </p>

            <div className="mt-10 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6">
              <h3 className="type-title text-[1.3rem] text-[var(--ink)]">Our mission</h3>
              <p className="type-body mt-2.5 text-[0.98rem] leading-relaxed text-slate-600">
                Working with agencies concerned with business, education and government at local, regional,
                national and international levels has enabled us to identify the misconceptions that face
                faith-based communities and to work towards challenging these. Our work has focused on the
                greater inclusion of all members of faith-based communities, and we are working towards
                increasing the confidence and skills of women and young people.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="history" className="scroll-mt-8 bg-[#070d18] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="section-shell">
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <span className="type-eyebrow text-cyan-300">
              Our Timeline
            </span>
            <h2 className="type-display mt-3 text-[clamp(2rem,3.8vw,3rem)] text-white">
              Two decades of continuous impact
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((item) => (
              <article key={item.title} className="rounded-3xl border border-white/12 bg-white/5 p-6 backdrop-blur-md">
                <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-bold text-cyan-300">
                  {item.year}
                </span>
                <h3 className="type-title mt-4 text-[1.15rem] text-white">{item.title}</h3>
                <p className="type-body mt-2.5 text-sm text-slate-300 leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50/70 py-18 lg:py-24">
        <div className="section-shell">
          <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div className="media-frame relative min-h-[420px] rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/assets/real/about-fa-training-room.png"
                alt="Faith Associates training session"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="max-w-2xl">
              <span className="type-eyebrow text-[var(--blue)]">
                Why choose Faith Associates
              </span>
              <h2 className="type-display mt-4 max-w-[32ch] text-[clamp(1.85rem,3.4vw,2.65rem)] text-[var(--ink)]">
                We build practical solutions for faith institutions.
              </h2>
              <p className="type-body mt-5 max-w-xl text-[1.05rem] leading-relaxed text-slate-600">
                Our consultancy combines policy understanding, community trust, programme delivery and sector
                experience. That lets us design responses that are credible on paper and workable in practice.
              </p>

              <div className="mt-8 space-y-3">
                {coreFocusAreas.map((item, index) => (
                  <div key={item} className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
                    <span className="flex size-8 items-center justify-center rounded-xl bg-[var(--blue-subtle)] text-xs font-bold text-[var(--blue)]">
                      0{index + 1}
                    </span>
                    <span className="type-title text-sm font-semibold text-slate-800">{item}</span>
                  </div>
                ))}
              </div>

              <Link href="/contact" className="btn-primary mt-8">
                Discover more
              </Link>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-slate-200/80">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {valueCards.map((item) => (
                <article key={item.title} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
                  <span className="icon-tile icon-tile-sm rounded-2xl">
                    <ValueIcon type={item.icon} />
                  </span>
                  <h3 className="type-title mt-4 text-[1.15rem] text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="type-body mt-2.5 text-sm leading-relaxed text-slate-500">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200/80 bg-white py-12">
        <div className="section-shell grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {impactStats.map((item) => (
            <article key={item.label} className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5 flex items-center gap-4">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <MiniCheckIcon />
              </span>
              <div>
                <p className="type-display text-[clamp(1.75rem,2.8vw,2.35rem)] text-[var(--ink)]">
                  {item.value}
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-0.5">
                  {item.label}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="network" className="scroll-mt-8 overflow-hidden bg-white py-20">
        <div>
          <div className="bg-[var(--navy)] py-12 text-white sm:py-14 lg:py-16">
            <div className="section-shell">
              <p className="type-eyebrow text-white/45">
                The Faith Associates network
              </p>
              <h2 className="type-display mt-4 max-w-[18ch] text-[clamp(1.75rem,4.8vw,2.85rem)] text-white">
                The people, partners and platforms behind our work.
              </h2>
              <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  href="/projects"
                  className="btn-primary bg-white text-[var(--navy)] hover:bg-[var(--red)] hover:text-white"
                >
                  View our programmes
                </Link>
                <Link
                  href="/contact"
                  className="btn-secondary border-white text-white hover:bg-white hover:text-[var(--navy)]"
                >
                  Become part of our story <ArrowIcon />
                </Link>
              </div>

              <div className="mt-10 grid gap-4 border-t border-white/10 pt-6 type-meta text-white/66 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                {[
                  "We are always dedicated to our work",
                  "Sector specialists with lived understanding",
                  "Practical standards you can trust",
                  "National and international reach",
                ].map((item) => (
                  <span key={item} className="inline-flex items-start gap-2.5">
                    <span className="mt-0.5 shrink-0 text-[#7fda9e]">
                      <MiniCheckIcon />
                    </span>
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="section-shell py-10 sm:py-12">
            <RotatingImageBox images={networkImages} />
          </div>
        </div>
      </section>

      {/* UN Sustainable Development Goals — restored from the live About page */}
      <section id="sdgs" className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200/80 scroll-mt-24">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
          <div>
            <span className="type-eyebrow text-[var(--blue)]">
              United Nations
            </span>
            <h2 className="type-display mt-4 max-w-[18ch] text-[clamp(1.85rem,3.4vw,2.8rem)] text-[var(--ink)]">
              Working towards the UN Sustainable Development Goals.
            </h2>
            <div className="rule-red mt-5" />
            <p className="type-body mt-5 max-w-[36rem] text-[1.02rem] leading-relaxed text-slate-600">
              Faith Associates, through some of its key strategic projects and programmes, has been working
              towards achieving the key United Nations Sustainable Development Goals shown here.
            </p>
            <Link href="/international" className="btn-primary mt-8">
              Our international work <ArrowIcon />
            </Link>
          </div>
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-md">
            <Image
              src="/assets/about/un-sdgs.png"
              alt="The United Nations Sustainable Development Goals that Faith Associates works towards"
              width={1200}
              height={640}
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </section>

      <section id="partners" className="py-16 sm:py-20 bg-white scroll-mt-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div className="media-frame relative min-h-[360px] rounded-3xl overflow-hidden shadow-xl">
            <Image
              src="/assets/real/law-24.jpg"
              alt="Faith Associates partner gathering"
              fill
              sizes="(max-width: 1024px) 100vw, 34vw"
              className="object-cover"
            />
            <span className="absolute bottom-4 right-4 inline-flex size-14 items-center justify-center rounded-2xl bg-[#070d18]/90 text-white font-bold text-sm backdrop-blur-md shadow-lg">
              20+
            </span>
          </div>

          <div className="pt-2">
            <span className="type-eyebrow text-[var(--blue)]">
              Collaborative Impact
            </span>
            <h2 className="type-display mt-3 text-[clamp(1.85rem,4vw,2.85rem)] text-[var(--ink)]">
              Partnership built around context.
            </h2>
            <div className="rule-red mt-5" />
            <p className="type-body mt-6 max-w-2xl text-[1.08rem] leading-relaxed text-slate-700 font-medium">
              Our strongest work is collaborative. We bring sector knowledge and a clear delivery method; partners bring the institutional context, lived experience and relationships that make change sustainable.
            </p>
            <p className="type-body mt-4 max-w-2xl text-[1rem] leading-relaxed text-slate-500">
              That approach has supported long-term relationships across faith institutions, civil society, government, technology, sport and international development.
            </p>
            <Link href="/about/clients" className="btn-secondary mt-8 text-slate-800 border-slate-300 hover:bg-slate-100">
              See our partners <ArrowIcon />
            </Link>
          </div>
        </div>

        <div className="section-shell mt-16">
          <span className="type-eyebrow text-[var(--blue)]">
            Partners and clients
          </span>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {partnerLogos.map((logo) => (
              <div
                key={logo.src}
                className="flex h-28 items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5 shadow-xs transition duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-md"
                title={logo.alt}
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={220}
                  height={120}
                  sizes="(max-width: 640px) 45vw, 16vw"
                  className="max-h-12 w-auto object-contain opacity-75 transition hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 border-t border-slate-200/80">
        <div className="section-shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="type-eyebrow text-[var(--blue)]">
                Platforms &amp; Initiatives
              </span>
              <h2 className="type-display mt-3 text-[clamp(1.85rem,4vw,2.85rem)] text-[var(--ink)]">
                Clients trust Faith Associates.
              </h2>
            </div>
            <p className="type-body max-w-md text-sm leading-relaxed text-slate-500">
              We support institutions with tailored consultancy, training, platform development and long-term
              partnership across the faith sector.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {trustMarks.map((item) => (
              <div
                key={item}
                className="flex min-h-[84px] items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 text-center text-xs font-bold uppercase tracking-wider text-slate-700 shadow-xs hover:bg-white hover:shadow-md transition duration-200"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-50 py-16 lg:py-24 border-t border-slate-200/80">
        <div className="section-shell relative grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-14">
          <div>
            <span className="type-eyebrow text-[var(--blue)]">
              Next step
            </span>
            <h2 className="type-display mt-4 max-w-[14ch] text-[clamp(1.85rem,3.6vw,2.65rem)] text-[var(--ink)]">
              Let&apos;s develop together.
            </h2>
            <p className="type-body mt-5 max-w-[36ch] text-slate-600 lg:text-[1.05rem]">
              From local institutional development to national sector platforms, Faith Associates helps communities
              act with greater confidence, structure and purpose.
            </p>
            <Link href="/contact" className="btn-primary mt-8">
              Start a conversation <ArrowIcon />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {archiveImages.map((image) => (
              <div
                key={image.src}
                className="media-frame relative aspect-[5/6] sm:aspect-[4/5] rounded-3xl overflow-hidden shadow-lg"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 45vw, 28vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070d18]/40 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter settings={settings} />
    </main>
    </CmsPage>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "./components/ContactForm";
import { FeaturedPublications } from "./components/FeaturedPublications";
import { GuidedSupportSection } from "./components/GuidedSupportSection";
import { HackathonBanner } from "./components/HackathonBanner";
import { NewsUpdatesCarousel } from "./components/NewsUpdatesCarousel";
import { RotatingHeroCopy } from "./components/RotatingHeroCopy";
import { ServicesCarousel, type ServiceSlide } from "./components/ServicesCarousel";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { WhatWeDoCarousel, type CapabilityItem } from "./components/WhatWeDoCarousel";
import { WhoWeAreSection } from "./components/WhoWeAreSection";
import { CmsPage } from "./components/cms/CmsPage";
import { ArrowDownIcon, ArrowIcon } from "./components/icons";
import { EditableHeroMedia } from "./components/cms/EditableHeroMedia";
import { EditableText } from "./components/cms/EditableText";
import type { HomeBlocks } from "@/lib/cms/types";
import { getHomeBlocks } from "@/lib/cms/queries";
import { loadCmsPage } from "@/lib/cms/page-helpers";

export default async function Home() {
  const { settings, preferDraft } = await loadCmsPage("/");
  const blocks = await getHomeBlocks({ preferDraft });
  const cmsHeroStories = blocks.hero.stories;
  const cmsHeroMessages = blocks.hero.messages;
  const cmsCapabilities = blocks.whatWeDo.capabilities.map((item) => ({
    ...item,
    icon:
      item.icon === "institution" ||
      item.icon === "security" ||
      item.icon === "cohesion" ||
      item.icon === "networks"
        ? item.icon
        : "institution",
  })) as CapabilityItem[];
  const cmsServices = blocks.servicesCarousel.items as ServiceSlide[];
  const cmsNews = blocks.newsCarousel.items as HomeBlocks["newsCarousel"]["items"];

  return (
    <CmsPage path="/" blocks={blocks}>
    <main id="main-content" className="min-h-screen bg-white text-[var(--ink)]">
      <SiteHeader settings={settings} />

      <section className="relative isolate h-[calc(100svh-76px)] overflow-hidden bg-[var(--navy)] text-white lg:h-[100svh]">
        <EditableHeroMedia video={blocks.hero.video} poster={blocks.hero.poster} />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(115deg,rgba(7,19,29,0.88)_0%,rgba(7,19,29,0.55)_48%,rgba(7,19,29,0.35)_100%)]" />
        <div className="relative z-10 flex h-full flex-col justify-center px-5 py-0 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
          <RotatingHeroCopy items={cmsHeroMessages} align="left" layout="immersive" />

          <div className="mt-8 hidden items-end justify-between gap-5 pt-4 text-center sm:mt-10 sm:gap-6 lg:absolute lg:inset-x-12 lg:bottom-8 lg:flex lg:text-left xl:inset-x-16 2xl:inset-x-20">
            <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-4 text-white/54 lg:grid-cols-4 lg:gap-8">
              {cmsHeroStories.map((story) => (
                <Link
                  key={story.label}
                  href={story.href || "/services"}
                  className={`group type-title border-t pt-3 text-sm transition duration-300 hover:text-white sm:text-[0.95rem] ${
                    story.active
                      ? "border-[var(--blue-light)] text-white"
                      : "border-white/20 text-white/55 hover:border-white/55"
                  }`}
                >
                  {story.label}
                </Link>
              ))}
            </div>
            <div className="hidden items-center gap-3 text-sm text-white/60 lg:flex">
              <span className="type-meta tracking-[0.18em] text-white/45">Scroll</span>
              <ArrowDownIcon className="size-3.5 text-white/45" />
            </div>
          </div>
        </div>
      </section>

      {/* Client & Partner Trust Marquee */}
      <section className="relative border-y border-slate-200/80 bg-slate-50 py-7 overflow-hidden">
        <div className="section-shell mb-3 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
            Trusted by global institutions, city councils &amp; 5,000+ places of worship
          </p>
        </div>
        <div className="relative flex overflow-x-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee flex items-center gap-12 sm:gap-16 py-2">
            {[
              { src: "/assets/clients/united-nations.jpg", alt: "United Nations" },
              { src: "/assets/clients/undp.png", alt: "United Nations Development Programme" },
              { src: "/assets/clients/google-org.jpg", alt: "Google.org" },
              { src: "/assets/clients/facebook-meta.jpg", alt: "Facebook / Meta" },
              { src: "/assets/clients/muslim-peace-forum.jpg", alt: "Muslim Peace Forum" },
              { src: "/assets/clients/lancashire-council-of-mosques.jpg", alt: "Lancashire Council of Mosques" },
              { src: "/assets/clients/bradford-council-for-mosques.jpg", alt: "Bradford Council for Mosques" },
              { src: "/assets/clients/islamic-relief.jpg", alt: "Islamic Relief" },
              { src: "/assets/clients/united-nations.jpg", alt: "United Nations" },
              { src: "/assets/clients/undp.png", alt: "United Nations Development Programme" },
              { src: "/assets/clients/google-org.jpg", alt: "Google.org" },
              { src: "/assets/clients/facebook-meta.jpg", alt: "Facebook / Meta" },
              { src: "/assets/clients/muslim-peace-forum.jpg", alt: "Muslim Peace Forum" },
              { src: "/assets/clients/lancashire-council-of-mosques.jpg", alt: "Lancashire Council of Mosques" },
              { src: "/assets/clients/bradford-council-for-mosques.jpg", alt: "Bradford Council for Mosques" },
              { src: "/assets/clients/islamic-relief.jpg", alt: "Islamic Relief" },
            ].map((logo, idx) => (
              <div key={idx} className="flex shrink-0 items-center justify-center grayscale opacity-60 transition duration-300 hover:grayscale-0 hover:opacity-100">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={140}
                  height={60}
                  className="h-9 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <HackathonBanner />

      <section id="what-we-do" className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="section-shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="type-eyebrow text-[var(--blue)]">
                Core Capabilities
              </span>
              <h2 className="type-display mt-4 text-[clamp(2.15rem,4vw,3.35rem)] text-[var(--ink)]">
                <EditableText value={blocks.whatWeDo.title} path="whatWeDo.title" />
              </h2>
              <div className="rule-red mt-5" />
            </div>
            <div className="max-w-md">
              <p className="type-body text-[1.05rem] leading-relaxed text-slate-600">
                <EditableText value={blocks.whatWeDo.body} path="whatWeDo.body" multiline />
              </p>
              <div className="mt-4">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--blue)] hover:text-blue-700 transition duration-200"
                >
                  <span>Browse full service directory</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
          <WhatWeDoCarousel items={cmsCapabilities} />
        </div>
      </section>

      <GuidedSupportSection content={blocks.guidedSupport} />

      <WhoWeAreSection content={blocks.whoWeAre} />

      <section id="services" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200/80">
        <div className="section-shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="type-eyebrow text-[var(--blue)]">
                <span className="size-2 rounded-full bg-[var(--blue)]" />
                <EditableText value={blocks.servicesCarousel.eyebrow ?? "Key strategic services"} path="servicesCarousel.eyebrow" />
              </span>
              <h2 className="type-display mt-4 text-[clamp(2.15rem,4vw,3.35rem)] text-[var(--ink)]">
                <EditableText value={blocks.servicesCarousel.title} path="servicesCarousel.title" />
              </h2>
              <div className="rule-red mt-5" />
            </div>
            <div className="max-w-md">
              <p className="type-body text-[1.05rem] leading-relaxed text-slate-600">
                <EditableText value={blocks.servicesCarousel.body} path="servicesCarousel.body" multiline />
              </p>
              <div className="mt-4">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--blue)] hover:text-blue-700 transition duration-200"
                >
                  <span>Browse all services</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
          <ServicesCarousel items={cmsServices} />
        </div>
      </section>

      <section id="projects" className="band band-soft scroll-mt-8">
        <div className="section-shell">
          <div className="flex flex-col items-center text-center">
            <p className="type-eyebrow text-[var(--blue)]">News &amp; events</p>
            <h2 className="type-display mt-4 max-w-[18ch] text-[clamp(1.9rem,3.6vw,3rem)] text-[var(--ink)]">
              <EditableText value={blocks.newsCarousel.title} path="newsCarousel.title" />
            </h2>
            <div className="rule-red mx-auto mt-6" />
            <Link
              href="/news"
              className="type-cta mt-6 inline-flex items-center gap-2 text-[var(--blue)] transition duration-300 hover:text-[var(--blue-dark)]"
            >
              View all news <ArrowIcon />
            </Link>
          </div>
          <NewsUpdatesCarousel items={cmsNews} />
        </div>
      </section>

      <FeaturedPublications content={blocks.featuredPublications} />

      {/* Dark closing band: proof + a real job (contact the team) */}
      <section id="contact" className="band band-navy">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.48fr_0.52fr] lg:items-start lg:gap-16">
            <div>
              <p className="type-eyebrow">Get in touch</p>
              <h2 className="type-display mt-4 max-w-[14ch] text-[clamp(2.1rem,4.4vw,3.5rem)] text-white">
                Start a conversation.
              </h2>
              <div className="rule-red mt-6" />
              <p className="type-body mt-6 max-w-[34rem] text-[1.05rem]">
                Tell us what your institution needs and the team will come back with the right next
                step.
              </p>

              <div className="mt-10 grid gap-px bg-white/12 sm:grid-cols-2">
                <div className="bg-[var(--navy)] py-5 pr-5 sm:px-5">
                  <p className="type-meta">Address</p>
                  <p className="type-body mt-2 text-[1rem]">
                    41 Baker Street
                    <br />
                    High Wycombe, HP11 2RZ
                  </p>
                </div>
                <div className="bg-[var(--navy)] py-5 pr-5 sm:px-5">
                  <p className="type-meta">Contact</p>
                  <p className="mt-2">
                    <a
                      href="tel:+441494416202"
                      className="type-title text-[1.15rem] text-white transition duration-300 hover:text-[var(--blue-light)]"
                    >
                      +44 (0)1494 416202
                    </a>
                  </p>
                  <p className="type-body mt-1 text-[0.95rem]">
                    Quotes, partnerships and consultations.
                  </p>
                </div>
              </div>

              <Link href="/contact" className="btn-secondary mt-8 w-full text-white hover:bg-white hover:text-[var(--navy)] sm:w-auto">
                Full contact details <ArrowIcon />
              </Link>
            </div>

            <div className="panel-frame w-full">
              <div className="panel-frame__head">
                <p className="type-eyebrow text-[var(--blue-light)]">Enquiry form</p>
                <p className="type-title mt-2 text-[1.25rem] text-white">
                  Tell us about your institution
                </p>
              </div>
              <div className="panel-frame__body bg-white p-0 text-[var(--ink)]">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter settings={settings} />
    </main>
    </CmsPage>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import type { SiteSettingsData } from "@/lib/cms/types";
import { EditableText } from "./cms/EditableText";
import { useEdit } from "./cms/EditProvider";
import { ArrowIcon } from "./icons";

const defaultFooterGroups: SiteSettingsData["footer"]["groups"] = [
  {
    title: "Services",
    links: [
      ["All services", "/services"],
      ["Mosque services", "/services/mosque-services"],
      ["Safeguarding", "/services/safeguarding"],
      ["Safety", "/services/safety"],
      ["Strategic services", "/services/strategic-services"],
    ],
  },
  {
    title: "Explore",
    links: [
      ["About us", "/about"],
      ["Projects", "/projects"],
      ["Publications", "/publications"],
      ["International", "/international"],
    ],
  },
  {
    title: "News & events",
    links: [
      ["Latest news", "/news"],
      ["Events", "/events"],
    ],
  },
];

export function SiteFooter({ settings }: { settings?: SiteSettingsData | null }) {
  const { settings: liveSettings } = useEdit();
  const footer = liveSettings?.footer ?? settings?.footer;
  const blurb =
    footer?.blurb ??
    "Building standards, resilience and leadership across faith institutions and communities worldwide.";
  const copyright = footer?.copyright ?? "© 2026 Faith Associates";
  const email = footer?.email ?? "info@faithassociates.co.uk";
  const phone = footer?.phone ?? "+44 (0) 1494 416202";
  const phoneTel = phone.replace(/[^\d+]/g, "") || "+441494416202";
  const groups = footer?.groups?.length ? footer.groups : defaultFooterGroups;

  return (
    <footer className="relative isolate overflow-hidden bg-[#070d18] text-white">
      {/* Background glow accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(29,99,237,0.18)_0%,transparent_70%)] blur-3xl"
      />

      <div className="section-shell py-12 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.75fr_0.75fr_0.75fr_1.1fr] lg:gap-8">
          {/* Brand Col */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <Link href="/" aria-label="Faith Associates home" className="inline-flex transition duration-200 hover:opacity-90">
              <Image
                src="/assets/faith-associates-logo.png"
                alt="Faith Associates"
                width={160}
                height={88}
                className="h-11 w-auto object-contain sm:h-12 lg:h-14"
              />
            </Link>
            <p className="mt-4 max-w-[22rem] text-sm leading-relaxed text-slate-400">
              <EditableText value={blurb} path="footer.blurb" scope="settings" as="span" multiline />
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="https://www.linkedin.com/company/faith-associates/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-300 transition duration-200 hover:border-[var(--blue-light)] hover:bg-[var(--blue)] hover:text-white"
              >
                <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V23h-4v-6.6c0-1.57-.03-3.59-2.19-3.59-2.19 0-2.53 1.71-2.53 3.48V23h-4V8.5z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/FaithAssociates1/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-300 transition duration-200 hover:border-[var(--blue-light)] hover:bg-[var(--blue)] hover:text-white"
              >
                <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.4V9.86c0-2.37 1.41-3.68 3.56-3.68 1.03 0 2.12.18 2.12.18v2.33h-1.2c-1.18 0-1.55.73-1.55 1.48v1.78h2.64l-.42 2.9h-2.22V22c4.78-.75 8.44-4.91 8.44-9.93z" />
                </svg>
              </a>
              <a
                href="https://x.com/faithassociates"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-300 transition duration-200 hover:border-[var(--blue-light)] hover:bg-[var(--blue)] hover:text-white"
              >
                <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2H21.5l-7.5 8.57L22.5 22h-6.57l-5.14-6.71L5.2 22H1.94l8.03-9.17L1.5 2h6.73l4.64 6.16L18.244 2zm-1.15 18h1.81L7.01 3.94H5.07L17.094 20z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Grouped Link Columns */}
          {groups.map((group) => (
            <div key={group.title} className="text-center sm:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--blue-light)]">
                {group.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {group.links.map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-[14px] text-slate-400 transition duration-200 hover:text-white hover:underline underline-offset-4"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Action Box */}
          <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 text-center backdrop-blur-md sm:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--blue-light)]">
              Start a conversation
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Tell us what your institution or partnership needs. We will help identify the right next step.
            </p>
            <Link
              href="/contact"
              className="btn-primary mt-4 w-full justify-center text-xs"
            >
              Contact the team <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#04070d]/80 py-6">
        <div className="section-shell flex flex-col items-center gap-3 text-center text-xs text-slate-500 sm:flex-row sm:justify-between sm:text-left">
          <EditableText value={copyright} path="footer.copyright" scope="settings" as="p" />
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <a href={`mailto:${email}`} className="transition hover:text-white">
              <EditableText value={email} path="footer.email" scope="settings" as="span" />
            </a>
            <a href={`tel:${phoneTel}`} className="transition hover:text-white">
              <EditableText value={phone} path="footer.phone" scope="settings" as="span" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

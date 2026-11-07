"use client";

import Link from "next/link";
import { EditableText } from "./cms/EditableText";
import { useEdit } from "./cms/EditProvider";
import { capabilityIcons } from "./icons";

export type CapabilityItem = {
  title: string;
  body: string;
  icon: "institution" | "security" | "cohesion" | "networks";
};

type WhatWeDoCarouselProps = {
  items: CapabilityItem[];
};

const capabilityLinks: Record<CapabilityItem["icon"], string> = {
  institution: "/services/mosque-services",
  security: "/services/safety",
  cohesion: "/sport",
  networks: "/international",
};

const capabilityIconOptions: Array<{ value: CapabilityItem["icon"]; label: string }> = [
  { value: "institution", label: "Institution" },
  { value: "security", label: "Security" },
  { value: "cohesion", label: "Cohesion" },
  { value: "networks", label: "Networks" },
];

function isCapabilityIcon(value: unknown): value is CapabilityItem["icon"] {
  return capabilityIconOptions.some((option) => option.value === value);
}

function CapabilityIcon({ type }: { type: CapabilityItem["icon"] }) {
  const Glyph = capabilityIcons[type] ?? capabilityIcons.institution;
  return <Glyph className="size-6" />;
}

export function WhatWeDoCarousel({ items }: WhatWeDoCarouselProps) {
  const { editing, setPageField } = useEdit();

  return (
    <div className="mt-14 sm:mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
      {items.map((item, index) => {
        const iconKey = isCapabilityIcon(item?.icon) ? item.icon : "institution";
        const href = (item as unknown as { href?: string })?.href || capabilityLinks[iconKey] || "/services";

        return (
          <Link
            key={index}
            href={href || "/services"}
            aria-label={`Learn more about ${item.title}`}
            className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--blue)]/40 hover:shadow-xl"
          >
            <div>
              {/* Clean Icon Squircle */}
              <div className="flex size-14 items-center justify-center rounded-2xl bg-slate-50 border border-slate-200/80 text-[var(--blue)] transition-all duration-300 group-hover:bg-[var(--blue)] group-hover:text-white group-hover:border-transparent group-hover:shadow-md group-hover:shadow-blue-500/20">
                <CapabilityIcon type={iconKey} />
              </div>

              {editing ? (
                <div className="mt-4" onClick={(e) => e.preventDefault()}>
                  <label className="flex flex-col items-start gap-1">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Icon
                    </span>
                    <select
                      value={iconKey}
                      onChange={(event) => {
                        setPageField(`whatWeDo.capabilities.${index}.icon`, event.currentTarget.value);
                      }}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-800"
                    >
                      {capabilityIconOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              ) : null}

              {/* Title */}
              <h3 className="type-title mt-6 text-[1.2rem] sm:text-[1.3rem] font-bold text-slate-900 leading-snug transition-colors duration-200 group-hover:text-[var(--blue)]">
                <EditableText value={item.title} path={`whatWeDo.capabilities.${index}.title`} />
              </h3>

              {/* Body Copy */}
              <p className="type-body mt-3 text-[0.92rem] leading-relaxed text-slate-500">
                <EditableText value={item.body} path={`whatWeDo.capabilities.${index}.body`} multiline />
              </p>
            </div>

            {/* Simple, Clean Text Action */}
            <div className="mt-8 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--blue)]" aria-hidden="true">
              <span>Learn more</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

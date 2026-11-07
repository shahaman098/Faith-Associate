"use client";

import Link from "next/link";
import { EditableImage } from "./cms/EditableImage";
import { EditableText } from "./cms/EditableText";
import { useEdit } from "./cms/EditProvider";
import { ArrowIcon } from "./icons";

export type ServiceIcon = "sport" | "security" | "leadership" | "environment";

export type ServiceSlide = {
  title: string;
  image: string;
  href: string;
  icon: ServiceIcon;
};

type ServicesCarouselProps = {
  items: ServiceSlide[];
};

const programmeCopy: Record<ServiceIcon, string> = {
  sport: "Opening sport and physical activity to faith communities.",
  security: "Protecting places of worship and the people who use them.",
  leadership: "Developing trustees, managers and imams to lead well.",
  environment: "Practical environmental standards for mosques and centres.",
};

function isServiceIcon(value: string): value is ServiceIcon {
  return value === "sport" || value === "security" || value === "leadership" || value === "environment";
}

function ServiceIconMark({ type }: { type: ServiceIcon }) {
  const common = {
    viewBox: "0 0 32 32",
    fill: "none",
    "aria-hidden": true as const,
    className: "size-5",
  };

  if (type === "sport") {
    return (
      <svg {...common}>
        <circle cx="11" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="21" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M6.5 22.5c.7-3.2 2.8-5 4.5-5s3.8 1.8 4.5 5M16.5 22.5c.7-3.2 2.8-5 4.5-5s3.8 1.8 4.5 5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="16" cy="15.5" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (type === "security") {
    return (
      <svg {...common}>
        <path
          d="M16 4.5 25 8v7.4c0 5.4-3.8 9.9-9 11.1-5.2-1.2-9-5.7-9-11.1V8l9-3.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="m12.4 15.8 2.4 2.4 4.8-5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "leadership") {
    return (
      <svg {...common}>
        <path
          d="M7 23V13.5M16 23V8.5M25 23V16"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M7 13.5h3.5L16 8.5 25 16"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="7" cy="13.5" r="1.6" fill="currentColor" />
        <circle cx="16" cy="8.5" r="1.6" fill="currentColor" />
        <circle cx="25" cy="16" r="1.6" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path
        d="M8 18.5c0-4.2 3.4-7.5 8-7.5s8 3.3 8 7.5c0 4.6-4.2 8.2-8 10.5-3.8-2.3-8-5.9-8-10.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M16 13.5c.9 1.1 1.4 2.3 1.4 3.5 0 1.8-1.4 3.2-1.4 3.2s-1.4-1.4-1.4-3.2c0-1.2.5-2.4 1.4-3.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M12.5 9.5 16 6l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Four programmes, four equal tiles.
 *
 * The previous layout promoted item 0 into a large hero and squeezed the other
 * three into thin image-plus-text rows, which read as an afterthought against a
 * headline that promises four flagship programmes. Each programme now gets the
 * same full-bleed portrait tile: photograph, icon tile, quiet numeral, title,
 * one line of copy and a route in.
 */
const tileClassName =
  "group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--blue)]/40 hover:shadow-xl";

export function ServicesCarousel({ items }: ServicesCarouselProps) {
  const { editing } = useEdit();
  if (!items.length) return null;

  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 xl:grid-cols-4">
      {items.map((service, index) => {
        const icon = isServiceIcon(service.icon) ? service.icon : "security";

        const tile = (
          <>
            {/* Top Media Frame */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
              <EditableImage
                src={service.image}
                alt={service.title || "Flagship programme"}
                path={`servicesCarousel.items.${index}.image`}
                positionPath={`servicesCarousel.items.${index}.imagePosition`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                defaultPosition="center 25%"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

              {/* Floating badges on photo */}
              <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between">
                <span className="flex size-9 items-center justify-center rounded-xl bg-white/90 text-slate-900 shadow-md backdrop-blur-md">
                  <ServiceIconMark type={icon} />
                </span>
                <span className="rounded-full bg-slate-950/70 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white shadow-md backdrop-blur-md">
                  0{index + 1}
                </span>
              </div>
            </div>

            {/* Card Body */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <span
                  aria-hidden="true"
                  className="block h-[3px] w-8 rounded-full bg-gradient-to-r from-red to-[#fb7185] transition-all duration-300 group-hover:w-14"
                />
                <h3 className="type-title mt-4 text-[1.2rem] font-bold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-[var(--blue)] sm:text-[1.3rem]">
                  <EditableText value={service.title} path={`servicesCarousel.items.${index}.title`} />
                </h3>
                <p className="type-body mt-2.5 text-[0.92rem] leading-relaxed text-slate-600">
                  {programmeCopy[icon]}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--blue)] transition duration-200">
                  Explore programme
                  <ArrowIcon className="size-3.5 transition duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </>
        );

        if (editing) {
          return (
            <div key={service.title || index} className={tileClassName}>
              {tile}
            </div>
          );
        }

        return (
          <Link key={service.title || index} href={service.href || "/services"} className={tileClassName}>
            {tile}
          </Link>
        );
      })}
    </div>
  );
}

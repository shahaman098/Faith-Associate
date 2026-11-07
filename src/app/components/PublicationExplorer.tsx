"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Publication, PublicationCategory } from "../data/publications";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="size-4" viewBox="0 0 16 16" fill="none">
      <path
        d="M3 8h9M8.5 3.5 13 8l-4.5 4.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" className="size-5" viewBox="0 0 20 20" fill="none">
      <path
        d="m14.5 14.5 3 3M8.75 15.25a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

type PublicationExplorerProps = {
  items: Publication[];
};

export function PublicationExplorer({ items }: PublicationExplorerProps) {
  const categories = useMemo<Array<"All" | PublicationCategory>>(
    () => [
      "All",
      ...Array.from(
        new Set(items.map((publication) => publication.category)),
      ).sort(),
    ],
    [items],
  );
  const [category, setCategory] = useState<"All" | PublicationCategory>("All");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return items.filter((publication) => {
      const categoryMatches = category === "All" || publication.category === category;
      const queryMatches =
        !normalizedQuery ||
        `${publication.title} ${publication.summary} ${publication.category} ${publication.year}`
          .toLowerCase()
          .includes(normalizedQuery);
      return categoryMatches && queryMatches;
    });
  }, [category, items, query]);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-slate-50/50">
      <div className="section-shell">
        <div className="sticky top-20 z-20 rounded-3xl border border-slate-200/80 bg-white/90 p-4 shadow-lg backdrop-blur-xl mb-8">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by publication category">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                    category === item
                      ? "bg-[var(--blue)] text-white shadow-md shadow-blue-500/25"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="relative flex h-11 w-full items-center rounded-2xl border border-slate-200 bg-white px-3.5 text-slate-500 xl:w-80 shadow-xs focus-within:border-[var(--blue)]">
              <SearchIcon />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="search"
                placeholder="Search publications..."
                className="ml-2.5 min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
          <p>
            Showing {visible.length} {visible.length === 1 ? "publication" : "publications"}
          </p>
          {category === "Legacy guidance" ? (
            <p className="text-amber-600 font-bold">⚠️ Archived guidance: verify before operational use</p>
          ) : null}
        </div>

        {visible.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((publication, index) => (
              <Link
                href={`/publications/${publication.slug}`}
                key={publication.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--blue)]/40 hover:shadow-xl"
              >
                <div>
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100/80 p-4 shadow-inner flex items-center justify-center">
                    <Image
                      src={publication.image}
                      alt=""
                      fill
                      unoptimized
                      loading={index < 3 ? "eager" : "lazy"}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-2 transition duration-500 group-hover:scale-105 drop-shadow-[0_8px_16px_rgba(0,0,0,0.15)]"
                    />
                    {publication.isLegacy ? (
                      <span className="absolute left-3 top-3 rounded-full bg-amber-500/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
                        Archived
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--blue-subtle)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--blue)]">
                      {publication.category}
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      {publication.year}
                    </span>
                  </div>

                  <h2 className="type-title mt-3 text-[1.15rem] text-slate-800 transition duration-200 group-hover:text-[var(--blue)] sm:text-[1.25rem]">
                    {publication.title}
                  </h2>
                  <p className="type-body mt-2 line-clamp-3 text-[0.92rem] leading-relaxed text-slate-500">{publication.summary}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold uppercase tracking-wider text-[var(--blue)]">
                  <span>View publication</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
            <h2 className="text-xl font-bold text-slate-800">No publications found matching your search.</h2>
            <p className="text-sm text-slate-500 mt-2">Try adjusting your filters or search keyword.</p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="btn-primary mt-6"
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

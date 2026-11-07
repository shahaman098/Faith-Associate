"use client";

import Link from "next/link";
import type { HomeBlocks } from "@/lib/cms/types";
import { EditableImage } from "./cms/EditableImage";
import { EditableText } from "./cms/EditableText";
import { useEdit } from "./cms/EditProvider";
import { guidedSupportContent, guidedSupportTopics as topics } from "../data/guided-support";

type Topic = HomeBlocks["guidedSupport"]["topics"][number];

const pillClassName =
  "inline-flex items-center gap-2 cursor-pointer rounded-full border border-slate-200 bg-white px-5 py-3 text-left text-[0.9375rem] font-medium text-slate-800 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:bg-[var(--blue-subtle)] hover:text-[var(--blue)] hover:shadow-md";

const legacyTitle = "We champion the bold to achieve the extraordinary.";
const funnelTitle = "Which service do you require?";
const funnelBody = "Choose the area you need and we will take you straight to the right page.";

const canonicalTopics = new Map(topics.map((topic) => [topic.label, topic]));

function topicHref(topic: Topic) {
  const canonicalTopic = canonicalTopics.get(topic.label);
  return canonicalTopic?.href ?? topic.href ?? topic.destinations?.[0]?.href ?? "/services";
}

export function GuidedSupportSection({ content }: { content?: HomeBlocks["guidedSupport"] }) {
  const { editing } = useEdit();
  const data = content ?? guidedSupportContent;
  const activeTopics = data.topics?.length ? data.topics : topics;
  const displayTitle = data.title === legacyTitle ? funnelTitle : data.title;
  const displayBody = data.body === guidedSupportContent.body || data.title === legacyTitle ? funnelBody : data.body;

  return (
    <section className="band band-soft relative isolate overflow-hidden">
      <div className="section-shell grid gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-16">
        <div className="relative">
          <div className="media-frame relative aspect-[16/10] w-full overflow-hidden rounded-3xl shadow-[0_20px_40px_-15px_rgba(15,23,42,0.15)] sm:aspect-[5/3] lg:aspect-auto lg:h-[500px] lg:max-w-[460px]">
            <EditableImage
              src={data.image}
              alt="Faith Associates trainer delivering a community workshop"
              path="guidedSupport.image"
              positionPath="guidedSupport.imagePosition"
              fill
              sizes="(max-width: 1024px) 100vw, 460px"
              quality={90}
              defaultPosition="62% 50%"
              className="object-cover"
            />
          </div>
          {/* Floating Experience Badge */}
          <div className="absolute -bottom-5 -right-2 sm:-right-4 rounded-2xl border border-white/80 bg-white/90 p-4 shadow-xl backdrop-blur-xl hidden sm:flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-[var(--blue)] text-white shadow-md">
              <span className="font-bold text-sm">20+</span>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Track Record</p>
              <p className="text-sm font-semibold text-slate-800">Years supporting faith leaders</p>
            </div>
          </div>
        </div>

        <div className="min-w-0 max-w-[720px] pt-0 text-center md:text-left lg:pt-1">
          <span className="type-eyebrow mb-3 text-[var(--blue)]">
            Guided support
          </span>
          <h2 className="type-display mx-auto max-w-[22ch] text-[clamp(1.85rem,3.4vw,2.85rem)] text-[var(--ink)] md:mx-0">
            {editing ? (
              <EditableText value={displayTitle} path="guidedSupport.title" />
            ) : (
              displayTitle
            )}
          </h2>
          <p className="type-body mx-auto mt-4 max-w-[32rem] text-[1rem] leading-relaxed text-slate-500 md:mx-0 lg:mt-5 lg:text-[1.08rem]">
            {editing ? (
              <EditableText value={displayBody} path="guidedSupport.body" multiline />
            ) : (
              displayBody
            )}
          </p>

          <div className="mt-8 pt-2 lg:mt-10 lg:pt-4">
            <h3 className="type-title text-[clamp(1.1rem,1.8vw,1.35rem)] text-[var(--ink)]">
              What do you need help with?
            </h3>

            <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
              {activeTopics.map((topic, index) => {
                const href = topicHref(topic);
                if (editing) {
                  return (
                    <span key={`${topic.label}-${index}`} className={pillClassName}>
                      <EditableText
                        value={topic.label}
                        path={`guidedSupport.topics.${index}.label`}
                      />
                    </span>
                  );
                }

                return (
                  <Link key={`${topic.label}-${index}`} href={href} className={pillClassName}>
                    <span>{topic.label}</span>
                    <span className="text-xs text-slate-400">→</span>
                  </Link>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <Link
                href="/services"
                className="btn-primary"
              >
                Browse all services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

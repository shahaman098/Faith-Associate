import Link from "next/link";
import { ArrowIcon } from "./icons";

const defaultProof = [
  { value: "5000+", label: "Mosques supported" },
  { value: "3467+", label: "Madrassahs engaged" },
  { value: "20+", label: "Years of impact" },
];

/**
 * Closing navy band shared by every directory page: proof first, then a real
 * next step. Dark sections always carry a job, never decorative grey.
 */
export function ProofCtaBand({
  eyebrow = "Work with us",
  title = "Tell us what your institution needs.",
  primaryLabel = "Start a conversation",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  proof = defaultProof,
}: {
  eyebrow?: string;
  title?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  proof?: { value: string; label: string }[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#070d18] py-16 sm:py-20 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(29,99,237,0.2)_0%,transparent_70%)] blur-3xl"
      />

      <div className="section-shell">
        <div className="grid gap-4 sm:grid-cols-3">
          {proof.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/12 bg-white/5 p-6 text-center backdrop-blur-md">
              <p className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-extrabold tracking-tight text-white whitespace-nowrap leading-none">{stat.value}</p>
              <p className="text-xs font-bold uppercase tracking-wider text-cyan-300 mt-2.5">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-8 border-t border-white/12 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <span className="type-eyebrow text-cyan-300">
              {eyebrow}
            </span>
            <h2 className="type-display mt-4 max-w-[16ch] text-[clamp(2.15rem,4vw,3.35rem)] text-white">
              {title}
            </h2>
            <div className="rule-red mt-5" />
          </div>
          <div className="flex flex-wrap items-center gap-4 lg:justify-end">
            <Link href={primaryHref} className="btn-primary">
              {primaryLabel} <ArrowIcon />
            </Link>
            {secondaryLabel && secondaryHref ? (
              <Link
                href={secondaryHref}
                className="btn-secondary border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
              >
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "@/config/store";
import { Language } from "@/config/language/languageSlice";
import {
  achievementsData,
  copyByLocale,
  educationData,
  experienceData,
  portfolioLinks,
  skillGroups,
} from "@/config/portfolioData";

export default function CvPage() {
  const { value: language } = useSelector((state: RootState) => state.language);
  const locale = language === Language.Spanish ? "spanish" : "english";
  const copy = copyByLocale[locale];
  const isSpanish = locale === "spanish";

  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-8 print:max-w-none print:p-0">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted hover:text-acid"
        >
          ← {isSpanish ? "Volver al portafolio" : "Back to portfolio"}
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-full bg-acid px-5 py-2.5 text-xs font-bold text-void transition-colors hover:bg-acid-dim"
        >
          {isSpanish ? "Imprimir / Guardar PDF" : "Print / Save PDF"}
        </button>
      </div>

      <article className="monolith-surface rounded-2xl p-7 sm:p-10 print:border-0 print:bg-white print:p-6 print:text-black print:shadow-none">
        <header className="flex flex-col justify-between gap-5 border-b border-white/15 pb-6 sm:flex-row sm:items-start print:border-black/20">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl print:text-black">
              Manuel Puente
            </h1>
            <p className="mt-1 font-display text-lg font-medium text-acid print:text-black">
              {copy.heroRole}
            </p>
            <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-ink-muted print:text-neutral-700">
              {copy.aboutBody1}
            </p>
          </div>

          <div className="shrink-0 space-y-1 font-mono text-xs text-ink-muted sm:text-right print:text-neutral-700">
            <p>{portfolioLinks.location}</p>
            <p>{portfolioLinks.phone}</p>
            <p>
              <a href={`mailto:${portfolioLinks.email}`} className="hover:text-acid print:text-black">
                {portfolioLinks.email}
              </a>
            </p>
            <p>
              <a href={portfolioLinks.github} target="_blank" rel="noreferrer" className="hover:text-acid print:text-black">
                github.com/Manuelp1345
              </a>
            </p>
            <p>
              <a href={portfolioLinks.linkedin} target="_blank" rel="noreferrer" className="hover:text-acid print:text-black">
                linkedin.com/in/manuel-puente
              </a>
            </p>
          </div>
        </header>

        <section className="mt-7">
          <h2 className="font-display text-lg font-bold text-ink print:text-black">
            {copy.experienceHeading}
          </h2>
          <div className="mt-4 space-y-5">
            {experienceData.map((exp) => (
              <div
                key={exp.id}
                className="border-b border-white/10 pb-5 last:border-b-0 print:border-black/15"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-ink print:text-black">
                    {exp.company} — {exp.role[locale]}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-acid print:text-neutral-700">
                    {exp.period[locale]}
                  </span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-muted print:text-neutral-700">
                  {exp.bullets[locale].map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
                <p className="mt-2 font-mono text-[11px] text-ink-subtle print:text-neutral-600">
                  {exp.stack}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-7 grid grid-cols-1 gap-7 border-t border-white/10 pt-7 sm:grid-cols-2 print:border-black/15">
          <section>
            <h2 className="font-display text-lg font-bold text-ink print:text-black">
              {isSpanish ? "Formación" : "Education"}
            </h2>
            <div className="mt-3 space-y-3.5">
              {educationData.map((edu) => (
                <div key={edu.id}>
                  <p className="font-display text-sm font-bold text-ink print:text-black">
                    {edu.degree[locale]}
                  </p>
                  <p className="text-xs text-ink-muted print:text-neutral-700">
                    {edu.institution} · {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-ink print:text-black">
              {copy.skillsHeading}
            </h2>
            <div className="mt-3 space-y-2.5">
              {skillGroups.map((group) => (
                <div key={group.id}>
                  <h3 className="font-mono text-xs font-semibold text-acid print:text-black">
                    {group.title[locale]}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted print:text-neutral-700">
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-7 border-t border-white/10 pt-7 print:border-black/15">
          <h2 className="font-display text-lg font-bold text-ink print:text-black">
            {isSpanish ? "Logros Destacados" : "Key Achievements"}
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {achievementsData.map((ach) => (
              <div key={ach.id}>
                <h3 className="font-display text-sm font-bold text-ink print:text-black">
                  {ach.title[locale]}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted print:text-neutral-700">
                  {ach.detail[locale]}
                </p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}

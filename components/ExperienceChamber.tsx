"use client";

import { useState } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "@/config/store";
import { Language } from "@/config/language/languageSlice";
import { copyByLocale, experienceData } from "@/config/portfolioData";

export function ExperienceChamber() {
  const { value: language } = useSelector((state: RootState) => state.language);
  const locale = language === Language.Spanish ? "spanish" : "english";
  const copy = copyByLocale[locale];

  const [activeId, setActiveId] = useState<string>(experienceData[0].id);

  return (
    <section
      id="experience"
      className="relative z-10 border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-ink sm:text-5xl">
              {copy.experienceHeading}
            </h2>
            <p className="mt-3 max-w-[60ch] font-mono text-xs text-ink-subtle">
              {copy.experienceNote}
            </p>
          </div>

          <Link
            href="/cv"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-acid/60 bg-acid/10 px-5 py-2.5 text-xs font-semibold text-acid transition-colors hover:bg-acid hover:text-void"
          >
            <span>{copy.downloadCvFull}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </Link>
        </div>

        {/* High-contrast interactive ledger rows */}
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {experienceData.map((entry) => {
            const isActive = activeId === entry.id;
            return (
              <div
                key={entry.id}
                onMouseEnter={() => setActiveId(entry.id)}
                onClick={() => setActiveId(entry.id)}
                className={`scroll-monolith-reveal cursor-pointer transition-colors duration-250 ${
                  isActive
                    ? "bg-acid text-void"
                    : "bg-transparent text-ink hover:bg-white/[0.03]"
                }`}
              >
                <div className="grid grid-cols-1 gap-3 px-4 py-6 sm:px-6 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-3">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isActive ? "font-semibold text-void/80" : "text-ink-muted"
                      }`}
                    >
                      {entry.period[locale]}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <h3 className="font-display text-lg font-bold">
                      {entry.company}
                    </h3>
                    <p
                      className={`mt-0.5 text-sm ${
                        isActive ? "text-void/85" : "text-ink-muted"
                      }`}
                    >
                      {entry.role[locale]}
                    </p>
                  </div>

                  <div className="md:col-span-5">
                    <p
                      className={`text-sm leading-relaxed ${
                        isActive ? "text-void/90" : "text-ink-muted"
                      }`}
                    >
                      {entry.summary[locale]}
                    </p>
                    <p
                      className={`mt-2 font-mono text-[11px] ${
                        isActive ? "font-medium text-void/75" : "text-ink-subtle"
                      }`}
                    >
                      {entry.stack}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/config/store";
import { Language } from "@/config/language/languageSlice";
import {
  ProjectCategory,
  copyByLocale,
  projectsData,
} from "@/config/portfolioData";

const filterKeys: ProjectCategory[] = ["all", "web", "commerce", "systems"];

export function WorksChamber() {
  const { value: language } = useSelector((state: RootState) => state.language);
  const locale = language === Language.Spanish ? "spanish" : "english";
  const copy = copyByLocale[locale];

  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const filteredProjects =
    activeFilter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section
      id="works"
      className="relative z-10 border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-ink sm:text-5xl">
              {copy.worksHeading}
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-ink-muted">
              {copy.worksSubheading}
            </p>
          </div>

          {/* Category filter pills */}
          <div
            role="tablist"
            aria-label={locale === "spanish" ? "Filtrar proyectos" : "Filter projects"}
            className="flex flex-wrap gap-2"
          >
            {filterKeys.map((key) => {
              const isSelected = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(key)}
                  className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                    isSelected
                      ? "bg-acid font-semibold text-void"
                      : "border border-white/15 bg-void-layer/60 text-ink-muted hover:border-white/35 hover:text-ink"
                  }`}
                >
                  {copy.filters[key]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Monolith project gallery */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const isSpotlight = activeFilter === "all" && index < 2;
            const flipSpotlight = isSpotlight && index === 1;
            return (
              <article
                key={project.id}
                className={`scroll-monolith-reveal monolith-surface monolith-surface-interactive group flex flex-col overflow-hidden rounded-2xl ${
                  isSpotlight ? "md:col-span-2 md:grid md:grid-cols-12" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-void-deep ${
                    isSpotlight
                      ? `aspect-[16/10] md:col-span-7 md:aspect-auto md:min-h-[340px] ${
                          flipSpotlight ? "md:order-2" : ""
                        }`
                      : "aspect-[16/10]"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent"
                  />
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                    isSpotlight ? "md:col-span-5" : ""
                  }`}
                >
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-acid">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {project.description[locale]}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                    {project.btnLive && (
                      <a
                        href={project.btnLive}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-acid px-4 py-2 text-xs font-bold text-void transition-colors hover:bg-acid-dim"
                      >
                        <span>{copy.liveLabel}</span>
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M7 17L17 7" />
                          <path d="M7 7h10v10" />
                        </svg>
                      </a>
                    )}
                    {project.btnGit && (
                      <a
                        href={project.btnGit}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-acid hover:text-acid"
                      >
                        <span>{copy.codeLabel}</span>
                      </a>
                    )}
                    {!project.btnLive && !project.btnGit && (
                      <span className="font-mono text-xs text-ink-subtle">
                        {copy.privateLabel}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/config/store";
import { Language } from "@/config/language/languageSlice";
import { copyByLocale, skillGroups } from "@/config/portfolioData";

export function CapabilitiesChamber() {
  const { value: language } = useSelector((state: RootState) => state.language);
  const locale = language === Language.Spanish ? "spanish" : "english";
  const copy = copyByLocale[locale];

  const [activeGroupId, setActiveGroupId] = useState<string>(skillGroups[0].id);

  return (
    <section
      id="capabilities"
      className="relative z-10 border-t border-white/10 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left narrative column */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
            {copy.aboutHeading}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink-muted">
            {copy.aboutBody1}
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            {copy.aboutBody2}
          </p>

          <div className="monolith-surface mt-7 rounded-2xl p-5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-acid">
              {copy.beyondHeading}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              {copy.beyondBody}
            </p>
          </div>
        </div>

        {/* Right: 4 interactive stack monoliths */}
        <div className="lg:col-span-7">
          <h3 className="font-display text-xl font-semibold text-ink">
            {copy.skillsHeading}
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {skillGroups.map((group) => {
              const isSelected = activeGroupId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onMouseEnter={() => setActiveGroupId(group.id)}
                  onFocus={() => setActiveGroupId(group.id)}
                  onClick={() => setActiveGroupId(group.id)}
                  className={`scroll-monolith-reveal monolith-surface monolith-surface-interactive flex flex-col justify-between rounded-2xl p-6 text-left ${
                    isSelected
                      ? "border-acid/70 bg-void-monolith/90"
                      : "opacity-90"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="font-display text-lg font-bold text-ink">
                        {group.title[locale]}
                      </h4>
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isSelected ? "bg-acid" : "bg-white/20"
                        }`}
                      />
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {group.summary[locale]}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                          isSelected
                            ? "border-acid/45 bg-acid/10 text-acid"
                            : "border-white/10 bg-white/5 text-ink-muted"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

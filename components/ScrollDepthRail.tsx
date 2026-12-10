"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/config/store";
import { Language } from "@/config/language/languageSlice";

const chapters = [
  { id: "void-hero", es: "Inicio", en: "Void" },
  { id: "capabilities", es: "Perfil", en: "Profile" },
  { id: "works", es: "Proyectos", en: "Works" },
  { id: "experience", es: "Trayectoria", en: "Ledger" },
  { id: "contact", es: "Contacto", en: "Signal" },
];

export function ScrollDepthRail() {
  const { value: language } = useSelector((state: RootState) => state.language);
  const isSpanish = language === Language.Spanish;
  const [activeId, setActiveId] = useState("void-hero");

  useEffect(() => {
    const sections = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Native CSS scroll-driven top progress hairline */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar fixed left-0 top-0 z-50 h-[2px] w-full bg-acid/90"
      />

      {/* Right-edge chapter depth rail (desktop only) */}
      <aside
        aria-label={isSpanish ? "Navegación de capítulos" : "Chapter depth navigation"}
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {chapters.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className="group flex items-center gap-2.5 py-1 text-right"
            >
              <span
                className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "text-acid"
                    : "text-ink-subtle opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                }`}
              >
                {isSpanish ? chapter.es : chapter.en}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  isActive
                    ? "w-7 bg-acid"
                    : "w-3 bg-white/25 group-hover:w-5 group-hover:bg-white/60"
                }`}
              />
            </a>
          );
        })}
      </aside>
    </>
  );
}

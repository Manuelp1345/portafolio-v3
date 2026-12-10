"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/config/store";
import { Language, changeLanguage } from "@/config/language/languageSlice";
import { copyByLocale, portfolioLinks } from "@/config/portfolioData";

export const Navbar = () => {
  const { value: language } = useSelector((state: RootState) => state.language);
  const dispatch = useDispatch();
  const locale = language === Language.Spanish ? "spanish" : "english";
  const copy = copyByLocale[locale];

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleLanguage = (target: Language) => {
    dispatch(changeLanguage(target));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-void/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#void-hero"
          className="font-display text-lg font-bold tracking-tight text-ink transition-colors hover:text-acid"
        >
          MP<span className="text-acid">_</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {copy.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div
            role="group"
            aria-label="Language switch"
            className="flex items-center rounded-full border border-white/15 bg-void-layer/70 p-0.5 font-mono text-xs"
          >
            <button
              type="button"
              onClick={() => toggleLanguage(Language.Spanish)}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === "spanish"
                  ? "bg-acid font-semibold text-void"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => toggleLanguage(Language.English)}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === "english"
                  ? "bg-acid font-semibold text-void"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="/cv"
            className="rounded-full border border-white/20 px-4 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:border-acid hover:text-acid"
          >
            {copy.cvButton}
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() =>
              toggleLanguage(
                locale === "spanish" ? Language.English : Language.Spanish
              )
            }
            className="rounded-full border border-white/15 bg-void-layer/80 px-2.5 py-1 font-mono text-xs text-ink"
          >
            {locale === "spanish" ? "EN" : "ES"}
          </button>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-void-layer/80 text-ink"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <>
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="border-b border-white/10 bg-void/95 px-6 py-5 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-4">
            {copy.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-lg font-medium text-ink hover:text-acid"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
              <Link
                href="/cv"
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-acid px-4 py-2 text-xs font-semibold text-void"
              >
                {copy.downloadCvFull}
              </Link>
              <a
                href={portfolioLinks.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-4 py-2 text-xs text-ink"
              >
                GitHub
              </a>
              <a
                href={portfolioLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-4 py-2 text-xs text-ink"
              >
                LinkedIn
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

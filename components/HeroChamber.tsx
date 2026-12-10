"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useSelector } from "react-redux";
import { RootState } from "@/config/store";
import { Language } from "@/config/language/languageSlice";
import { copyByLocale, portfolioLinks } from "@/config/portfolioData";

export function HeroChamber() {
  const { value: language } = useSelector((state: RootState) => state.language);
  const locale = language === Language.Spanish ? "spanish" : "english";
  const copy = copyByLocale[locale];

  const containerRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // GTA VI / Scroll World camera-glide transforms tied directly to scroll
  const textY = useTransform(scrollYProgress, [0, 1], [0, -72]);
  const textScale = useTransform(scrollYProgress, [0, 0.85], [1, 1.05]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.92, 0.15]);

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const portraitScale = useTransform(scrollYProgress, [0, 0.9], [1, 1.08]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  return (
    <section
      id="void-hero"
      ref={containerRef}
      className="relative z-10 min-h-[100svh] md:min-h-[118vh]"
    >
      <div className="sticky top-0 flex min-h-[100svh] items-center pt-20 pb-12">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Monumental thesis & primary actions */}
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : { y: textY, scale: textScale, opacity: textOpacity }
            }
            className="lg:col-span-7"
          >
            <h1 className="font-display text-[clamp(2.85rem,6.5vw,5.4rem)] font-extrabold leading-[0.96] tracking-[-0.035em] text-ink">
              MANUEL
              <br />
              <span className="text-acid">PUENTE</span>
            </h1>

            <p className="mt-5 font-display text-xl font-semibold text-ink sm:text-2xl">
              {copy.heroRole}
            </p>

            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-ink-muted sm:text-lg">
              {copy.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#works"
                className="inline-flex items-center gap-2 rounded-full bg-acid px-6 py-3 text-sm font-bold text-void transition-transform duration-200 hover:-translate-y-0.5 hover:bg-acid-dim"
              >
                <span>{copy.heroPrimaryCta}</span>
                <svg
                  width="16"
                  height="16"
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

              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-void-layer/60 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-acid hover:text-acid"
              >
                <span>{copy.heroSecondaryCta}</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </Link>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={portfolioLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-void-layer/50 text-ink-muted transition-colors hover:border-acid hover:text-acid"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                </a>
                <a
                  href={portfolioLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-void-layer/50 text-ink-muted transition-colors hover:border-acid hover:text-acid"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95V21h-4V9Z" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Atmospheric Portrait Monolith + Orbital Stack Satellites */}
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : { y: portraitY, scale: portraitScale }
            }
            className="relative mx-auto w-full max-w-[390px] lg:col-span-5 lg:max-w-none"
          >
            <div className="monolith-surface relative overflow-hidden rounded-2xl p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-void-deep">
                <img
                  src="/img/manuel-profile.jpg"
                  alt="Manuel Puente"
                  className="h-full w-full object-cover object-top"
                />
                {/* Subtle atmospheric vignette integrating photo into the void */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/15 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-ink">
                    React · Next.js · Node.js
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-void/80 px-2.5 py-1 font-mono text-[11px] text-acid backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-acid" />
                    {locale === "spanish" ? "Disponible" : "Available"}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quiet bottom scroll cue */}
        <motion.a
          href="#capabilities"
          style={shouldReduceMotion ? undefined : { opacity: cueOpacity }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-xs text-ink-muted transition-colors hover:text-acid md:flex"
        >
          <span>{copy.scrollCue}</span>
          <span className="inline-block h-4 w-[1px] bg-acid/80" />
        </motion.a>
      </div>
    </section>
  );
}

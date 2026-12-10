"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/config/store";
import { Language } from "@/config/language/languageSlice";
import { copyByLocale, portfolioLinks } from "@/config/portfolioData";

export function ContactChamber() {
  const { value: language } = useSelector((state: RootState) => state.language);
  const locale = language === Language.Spanish ? "spanish" : "english";
  const copy = copyByLocale[locale];
  const isSpanish = locale === "spanish";

  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioLinks.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback: mailto link remains directly clickable
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-5xl">
            {copy.contactHeading}
          </h2>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-ink-muted">
            {isSpanish
              ? "Escríbeme directamente por correo, LinkedIn o GitHub y te responderé lo antes posible."
              : "Reach out directly via email, LinkedIn, or GitHub and I'll get back to you as soon as possible."}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Primary direct email monolith */}
          <div className="monolith-surface monolith-surface-interactive flex flex-col justify-between rounded-2xl border-acid/45 p-6">
            <div>
              <p className="font-mono text-xs text-acid">EMAIL</p>
              <p className="mt-2 break-all font-display text-lg font-bold text-ink">
                {portfolioLinks.email}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${portfolioLinks.email}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-acid px-4 py-2 text-xs font-bold text-void transition-colors hover:bg-acid-dim"
              >
                <span>{isSpanish ? "Enviar correo" : "Send email"}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="rounded-full border border-white/20 px-3.5 py-2 font-mono text-xs text-ink-muted transition-colors hover:border-acid hover:text-acid"
              >
                {copied
                  ? isSpanish
                    ? "Copiado"
                    : "Copied"
                  : isSpanish
                    ? "Copiar"
                    : "Copy"}
              </button>
            </div>
          </div>

          <a
            href={portfolioLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="monolith-surface monolith-surface-interactive flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <p className="font-mono text-xs text-ink-subtle">LINKEDIN</p>
              <p className="mt-2 font-display text-lg font-bold text-ink">
                Manuel Puente
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                {isSpanish
                  ? "Perfil profesional y mensajes directos."
                  : "Professional profile and direct messages."}
              </p>
            </div>
            <span className="mt-6 font-mono text-xs text-acid">
              /in/manuel-puente ↗
            </span>
          </a>

          <a
            href={portfolioLinks.github}
            target="_blank"
            rel="noreferrer"
            className="monolith-surface monolith-surface-interactive flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <p className="font-mono text-xs text-ink-subtle">GITHUB</p>
              <p className="mt-2 font-display text-lg font-bold text-ink">
                @Manuelp1345
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                {isSpanish
                  ? "Repositorios públicos y contribuciones."
                  : "Public repositories and code activity."}
              </p>
            </div>
            <span className="mt-6 font-mono text-xs text-acid">
              github.com/Manuelp1345 ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

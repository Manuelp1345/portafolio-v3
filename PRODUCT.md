# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Tech recruiters & engineering managers**: Evaluating Manuel Puente for full-time Full Stack JavaScript roles (React, Next.js, Node.js, TypeScript), scanning technical depth, shipped work, work history, and downloadable CV.
- **Freelance & agency clients**: Looking for a reliable Full Stack developer who can ship production web apps, RESTful APIs, Shopify/Stripe integrations, and polished UIs, and reach out directly through the contact form.

## Product Purpose

Showcase Manuel Puente's Full Stack JavaScript engineering craft, real shipped projects, skills, and work trajectory in a memorable bilingual (ES/EN) portfolio experience that converts visitors into interview invitations or freelance inquiries.

## Positioning

A Full Stack JavaScript developer whose strongest edge is backend architecture (robust RESTful APIs, Node.js, Express, PostgreSQL, MongoDB, Shopify/Stripe integrations) paired with high-craft frontend engineering (React, Next.js, TypeScript) — demonstrated directly through an interactive, scroll-choreographed showcase rather than a static resume.

## Operating Context

- Desktop and mobile browsers (recruiters often open links from LinkedIn on desktop; freelance clients frequently open from mobile/social).
- Bilingual audience across Latin America, Spain, and international remote teams (Spanish default, seamless English toggle).
- Existing Next.js + Tailwind CSS + Framer Motion codebase deployed via Firebase Hosting (`firebase.json` / `.firebaserc`).

## Capabilities and Constraints

- **Bilingual (ES/EN)**: Preserve full Spanish and English switching across all sections, project descriptions, navigation, and form validation.
- **Contact Form**: Preserve working submission to `POST https://api-nest-nu.vercel.app/contact` (`{ name, email, message }`) with validation and clear success/error feedback.
- **Work Experience & CV Download**: Include a dedicated work experience section (timeline/table) and CV download CTA. Specific employer names, dates, and the final PDF resume file are not yet in the repo — author structured, clearly labeled placeholders ready for Manuel to drop in his real history and `/cv.pdf`.
- **Scroll-Choreographed Experience**: Incorporate smooth, cinematic scroll-driven storytelling (inspired by GTA VI / Scroll World chapter reveals) while respecting `prefers-reduced-motion` and keeping performance smooth on mobile and desktop.
- **Stack Cleanup**: Simplify legacy dual-UI dependencies (NextUI + MUI) in favor of clean Tailwind CSS + Framer Motion + modern CSS scroll-driven animations where appropriate, keeping the Next.js App Router project fast and maintainable.

## Brand Commitments

- **Name**: Manuel Puente (`Full Stack JavaScript Developer` / `Desarrollador JavaScript Full Stack`).
- **Links**: GitHub (`https://github.com/Manuelp1345`), LinkedIn (`https://www.linkedin.com/in/manuel-puente-148091142/`).
- **User-provided visual references**: Dark editorial/developer portfolios (`CodeCraft`, `Nikita Khvatov`, `Adrian Cole`) + scroll-driven cinematic reveals (GTA VI / Scroll World style).

## Evidence on Hand

- **Real portrait photos**: `public/img/Profile.jpg`, `public/img/Profile2.jpg`.
- **Background video asset**: `public/img/bg.mp4`.
- **8 Real Shipped Projects** (with screenshots in `public/img/` and bilingual descriptions in `components/Projects.tsx`):
  1. Certidigital (`img/cd.png`, live: `https://www.certidigital.com.co/index.php`)
  2. Pivot MKT — Shopify App (`img/pivot.webp`)
  3. Santos Manjares (`img/sm.jpg`, git + live)
  4. SolTech Group (`img/stg.jpg`)
  5. SolTech Group Re-Design (`img/stn.png`, live: `https://www.soltechgroup.net/`)
  6. Play-Trading (`img/pt.png`, live: `https://play-trading.com/`)
  7. U.E José Enrique Arias (`img/sistema.jpg`, git)
  8. U.E José Enrique Arias v2 (`img/sistema2.png`, git)
- **14 Confirmed Skills**: React.js, Next.js, Electron.js, Node.js, Express, MongoDB, PostgreSQL, TypeScript, JavaScript, Shopify, Material UI, Git, GitHub, Stripe.
- **Absences (do not fabricate as real)**: Verified client testimonials, exact work-history employer dates/roles (must be labeled editable/synthetic until Manuel fills them in), and actual CV PDF file.

## Product Principles

1. **Show real shipped work first**: Let the 8 real projects and live links carry credibility rather than generic buzzwords.
2. **Scroll is the stage, never a barrier**: Cinematic scroll choreography should heighten discovery without trapping, hiding, or delaying access to projects, CV, or contact.
3. **Bilingual parity**: Every label, project description, state, and error message works natively in both Spanish and English.
4. **Honest proof only**: Never invent fake testimonials or fake stats; clearly mark editable placeholders where Manuel still needs to drop in his CV or job history.

## Accessibility & Inclusion

- WCAG AA contrast across all text, borders, and interactive states.
- Full keyboard navigation and visible focus indicators.
- Respect `prefers-reduced-motion: reduce` for all scroll-driven and Framer Motion animations.

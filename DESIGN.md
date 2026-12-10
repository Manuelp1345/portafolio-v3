# Design System — Atmospheric Void Monoliths

## Visual World

Deep black-blue atmospheric void (`#05070e`) inspired by sixth-generation console dashboard atmosphere, fused with electric acid lime (`#c8ff00`) focus signals and scroll-choreographed chapter reveals (Scroll World / GTA VI camera progression). Translucent obsidian monoliths hold Manuel Puente's portrait, skills, shipped projects, and contact chamber in depth while floating particle motes drift softly across the background canvas.

## Color Tokens

| Role | Token | Value | Usage |
| --- | --- | --- | --- |
| Void Ground | `--void-ground` | `#05070e` | Page background, deep space canvas |
| Void Layer | `--void-layer` | `#0a0f1e` | Elevated controls, inputs, language switch |
| Monolith Surface | `--void-monolith` | `rgba(17, 23, 39, 0.62)` | Translucent architectural panels with `12px` blur |
| Hairline Border | `--void-border` | `rgba(226, 236, 255, 0.11)` | Subtle monolith edges & ledger dividers |
| Primary Ink | `--ink-primary` | `#f2f5fa` | Headings, primary copy |
| Secondary Ink | `--ink-secondary` | `#9aa7c0` | Descriptions, metadata (cool-tinted from void) |
| Subtle Ink | `--ink-subtle` | `#657491` | Secondary labels, editable notes |
| Active Accent | `--acid-lime` | `#c8ff00` | Primary CTA, active filter, selected monolith, scroll progress |
| Accent Dim | `--acid-dim` | `#a3d100` | Hover state on primary lime buttons |

## Typography

- **Display (`--font-display`)**: `Bricolage Grotesque` (400, 600, 700, 800) — monumental headlines (`clamp(2.85rem, 6.5vw, 5.4rem)`, tracking `-0.035em`).
- **Body (`--font-sans`)**: `Manrope` (400, 500, 600, 700) — 58–65ch line measure, relaxed leading.
- **Technical Metadata (`--font-mono`)**: `JetBrains Mono` (400, 500, 600) — strictly for stack tags, years (`tabular-nums`), scroll depth rail, and URLs.

## Motion Grammar

- **Camera-Glide Opening (`HeroChamber`)**: Sticky `100svh` stage over `155vh` scroll track; Framer Motion `useScroll`/`useTransform` smoothly scales and elevates headline, portrait monolith, and opposite-drifting stack satellites.
- **Progressive Scroll Reveals**: Native CSS Scroll-Driven Animations (`animation-timeline: view()` guarded by `@supports ((animation-timeline: scroll()) and (animation-range: 0% 100%))`) for section monoliths and top progress bar.
- **Reduced Motion**: Complete opt-out via `@media (prefers-reduced-motion: reduce)` and Framer Motion `<MotionConfig reducedMotion="user">`.

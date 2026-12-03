---
name: Developer portfolio
direction: "a personal sketchbook page": white paper, a hand-drawn portrait, bold name, serif voice
colors:
  bg: "#FFFFFF"
  bg-2: "#F7F7F5"
  card: "#F2F2EF"
  border: "#E6E5E1"
  border-strong: "#CFCDC7"
  text: "#111113"
  text-2: "#4F4F57"
  text-3: "#6B6B73"
  accent: "#1F4FD8"
  status-open: "#1F9D55"
typography:
  display: "Instrument Serif (OFL, @fontsource, self-hosted), Georgia fallback"
  sans: "Geist Sans (OFL, geist package, self-hosted)"
  mono: "Geist Mono"
  scale: [13, 14, 16, 18, 22, 28, 36, 46, 56, 72, 88]
spacing: [4, 8, 12, 16, 24, 32, 48, 64, 96, 128]
rounded: { sm: 4, md: 6, lg: 10, pill: 9999 }
motion: { in: 150ms, out: 120ms, ease: "cubic-bezier(.2,.8,.2,1)" }
---

# Design

## Point of view
Light and personal, after a reference the owner chose (2026-12-03): a white page, a big
sans greeting ("Hi, I'm Javier."), a serif line under it, and a hand-drawn portrait on
the right. Professional through restraint: near-black ink, almost no colour, hairlines.
The engineering depth lives further down: numbered figures with captions, spec lists
instead of skill bars, decisions written down with their trade-offs.

## Signature elements
- **The portrait.** An Open Peeps figure (Pablo Stanley, CC0), composed with react-peeps
  and saved as a static SVG at `public/illustrations/portrait.svg`. It is generic on
  purpose; the owner's own drawing can replace the file without code changes.
- **The floating pill nav.** Icons plus labels; the active section is a filled black pill.
- **Fig. 1, the live pipeline**, now on the project page (Solution): the real retrieval
  pipeline with a single pulse travelling through it. Static under reduced motion.

## Colour
95 % neutrals. Near-black (#111113) is the primary: buttons, active nav, monogram.
The single accent, ink blue #1F4FD8, is only for links, focus rings and the pipeline
pulse. Green appears once, as the availability dot. No gradients.

## Typography
| Role | Face | Size |
|---|---|---|
| Greeting (h1) | Geist Sans 600, tracking -0.045em | 56–88 |
| Hero line, section titles | Instrument Serif | 36–52 |
| Figure caption | Instrument Serif italic | 17–18 |
| Body | Geist Sans | 16–18, line 1.6 |
| Labels, tags, metadata | Geist Mono | 13 |
Sentence case. No tracked capitals. Nothing below 13 px.

## Layout
Max width 1120 px, 24 px gutters on mobile. Hero is two columns from 1024 px (text,
portrait), stacked below. Sections separated by a hairline and 96–128 px of space.
Header sticky and opaque, no hairline: the pill carries the structure. Below 768 px the
nav becomes a menu button with a full-width panel.

## Components
Buttons (primary near-black, secondary bordered, 6 px radius), pills (nav, contact
chips, availability), tag (mono, hairline), project card (one recipe), spec list
(skills), timeline, architecture diagram (data-driven SVG).

## Motion
One entrance for the hero (opacity + 8 px), the pipeline pulse, hover colour/border
changes on fine pointers. No scroll-reveal on every section.
`prefers-reduced-motion` turns all of it off.

## Content rules
- Profile, projects and skills live in `src/content/`. Nothing is hard-coded in pages.
- Never invent employers, dates, metrics or features. Entries marked
  `placeholder: true` render only in development (dashed, labelled) and are dropped from
  production builds.

## Known gaps
- LinkedIn is a placeholder (not in the resume).
- Only one finished project.

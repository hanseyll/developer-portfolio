---
name: Developer portfolio
direction: "a system design document": figures, captions, spec tables
colors:
  bg: "#09090B"
  bg-2: "#141418"
  card: "#18181B"
  border: "#27272A"
  border-strong: "#3F3F46"
  text: "#FAFAFA"
  text-2: "#A1A1AA"
  text-3: "#8A8A93"
  accent: "#8B5CF6"
  accent-text: "#A78BFA"
typography:
  display: "Instrument Serif (OFL, @fontsource, self-hosted), Georgia fallback"
  sans: "Geist Sans (OFL, geist package, self-hosted)"
  mono: "Geist Mono"
  scale: [13, 14, 16, 18, 22, 28, 40, 56, 72]
spacing: [4, 8, 12, 16, 24, 32, 48, 64, 96, 128]
rounded: { sm: 4, md: 6, lg: 10 }
motion: { in: 150ms, out: 120ms, ease: "cubic-bezier(.2,.8,.2,1)" }
---

# Design

## Point of view
An engineer's portfolio should read like a good **system design document**: numbered
figures with captions, spec tables instead of skill bars, decisions written down with
their trade-offs. Dark, quiet, precise. The editorial voice comes from a serif display
face (Instrument Serif) used only for headlines and figure captions; everything else is
Geist Sans and Geist Mono.

## Signature element
**Fig. 1, the live pipeline.** The hero shows the real retrieval pipeline of the featured
project (question → embed → hybrid retrieval → access filter → generation → cited
answer), with a single pulse travelling through it. It is the actual architecture, not an
abstract network, so it says what the engineer builds. Static under reduced motion.

## Colour
The palette was given by the owner. 95 % neutrals. The accent (#8B5CF6) is used
sparingly: the pipeline pulse, focus rings, the availability dot, link text (as the
lighter #A78BFA for 4.5:1 contrast). The primary button is near-white, not violet.
One very soft radial wash sits behind the hero figure; no other gradients.

Note: the `frontend-taste` skill warns that violet reads as "AI-made". The owner chose
it explicitly; it is one token (`--accent` in `globals.css`) if it is ever swapped.

## Typography
| Role | Face | Size |
|---|---|---|
| Hero headline | Instrument Serif | 56–72 |
| Section title | Instrument Serif | 40 |
| Figure caption | Instrument Serif italic | 18 |
| Body | Geist Sans | 16–18, line 1.6 |
| Labels, tags, metadata | Geist Mono | 13 |
Sentence case. No tracked capitals. Nothing below 13 px.

## Layout
Max width 1120 px, 24 px gutters on mobile. Sections separated by a hairline and 96–128
px of space. Header sticky, opaque, 1 px hairline, no blur.

## Components
Buttons (primary near-white, secondary bordered), tag (mono, hairline), project card
(one recipe), spec table (skills), timeline, architecture diagram (data-driven SVG).

## Motion
One entrance for the hero (opacity + 8 px), the pipeline pulse, hover colour/border
changes and a 2 px card lift on fine pointers. No scroll-reveal on every section.
`prefers-reduced-motion` turns all of it off.

## Content rules
- Profile, projects and skills live in `src/content/`. Nothing is hard-coded in pages.
- Never invent employers, dates, metrics or features. Entries marked
  `placeholder: true` render only in development (dashed, labelled) and are dropped from
  production builds.

## Known gaps
- No resume file yet (`profile.resume.available` is false).
- LinkedIn and email are placeholders.
- Only one finished project.

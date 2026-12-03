---
name: Developer portfolio
direction: "a dark personal page": bold greeting with the name in blue, a hand-drawn portrait, real product screenshots
colors:
  bg: "#0A0B0D"
  bg-2: "#111317"
  card: "#16181D"
  border: "#23262C"
  border-strong: "#343841"
  text: "#F4F5F7"
  text-2: "#A3A7B0"
  text-3: "#8A8F99"
  accent: "#3B82F6"
  accent-strong: "#2563EB"
  accent-text: "#5B9CF8"
  portrait-disc: "#DCE7F9"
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
Dark and confident, after a second reference the owner chose (2026-12-03), with a
professional blue instead of the reference's neon green. A big sans greeting with the
name in blue ("I'm Javier."), the role line with a blue divider, a serif line under it,
and the portrait on the right. Section titles end with an accented word ("About me.").
Sections alternate between the base and a slightly raised tone. Professional through
restraint: one hue, hairlines, no stock photos, no gradients on controls.

## Signature elements
- **The portrait disc.** An Open Peeps figure (Pablo Stanley, CC0), composed with
  react-peeps, drawn in near-black on a pale blue disc with a thin blue ring and a soft
  blue halo. File: `public/illustrations/portrait.svg`; replace it to change the drawing.
- **Real product screenshots in a browser frame** on project cards (captured from the
  live demo, `public/screenshots/`). Never mock-ups.
- **The floating pill nav.** Icons plus labels; the active section is a blue pill.
- **Fig. 1, the live pipeline**, on the project page (Solution). Static under reduced motion.

## Colour
95 % neutrals. Blue #2563EB fills the primary button, active nav and monogram (white
text, 5.2:1). #3B82F6 colours the name, accented title words and the pipeline pulse;
#5B9CF8 is link text. Green appears once, as the availability dot. The only gradient is
the soft halo behind the portrait.

## Typography
| Role | Face | Size |
|---|---|---|
| Greeting (h1) | Geist Sans 600, tracking -0.045em | 60–96 |
| Section titles | Geist Sans 600, last word in blue | 40–56 |
| Hero line, project and company names | Instrument Serif | 24–42 |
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

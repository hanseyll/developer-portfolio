# Developer portfolio

Personal site of Javier Gonzalez, Backend Engineer moving into AI & LLM engineering.
Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Motion,
Lucide. Fonts are self-hosted (Geist, Instrument Serif).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
npm run lint
```

## Editing content

Everything personal lives in `src/content/`:

| File | What it holds |
|---|---|
| `profile.ts` | name, headline, availability, links, resume, bio, timeline, "now" list, site URL |
| `projects.ts` | project cards and the full case-study data (`detail`) for `/projects/[slug]` |
| `skills.ts` | technical expertise groups |

Entries marked `placeholder: true` (LinkedIn, email, timeline, the "next project") show in
`npm run dev` with a dashed outline and a "Placeholder" note, and are **left out of
production builds**. Replace them with real data and remove the flag.

- Resume: put `resume.pdf` in `public/` and set `profile.resume.available` to `true`.
- New project: append to `projects` in `projects.ts`. With a `detail` object it gets a
  case-study page; without one it only appears in the list.
- Site URL for metadata: `profile.site.url`.

Design decisions and tokens: [DESIGN.md](DESIGN.md).

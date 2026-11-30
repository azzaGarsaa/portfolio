# Azza Garsaa — Portfolio

Personal portfolio website: **Senior Full Stack Engineer · Angular, NestJS, Node.js & Go**.

Static site built with **Astro 7**, **TypeScript**, **Tailwind CSS v4** and **Lucide** icons.
Zero client-side framework, ~130 KB of HTML and a few lines of inline JavaScript (theme toggle, mobile menu, scroll reveal).

## Quick start

```bash
nvm use            # Node 22 (see .nvmrc)
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build locally
```

## Updating content

**All content lives in one file: [`src/data/profile.ts`](src/data/profile.ts).**

| What                         | Where in `profile.ts`             |
| ---------------------------- | --------------------------------- |
| Name, title, tagline, intro  | `profile`                         |
| Email, LinkedIn, **GitHub**  | `profile.email / linkedin / github` (empty GitHub = hidden) |
| About text, focus areas      | `about`                           |
| Skills                       | `skillGroups`                     |
| Experience timeline          | `experience`                      |
| Projects + diagrams          | `projects`                        |
| Highlights / optional metrics| `achievements`, `metrics`         |
| Education, certs, languages  | `education`, `certifications`, `languages` |
| SEO title / description      | `profile.seo`                     |

Other updates:

- **CV download** — replace `public/cv/Azza_Garsaa_CV.pdf` (keep the file name, or update `profile.cv`).
- **Site URL** — `SITE_URL` in `astro.config.mjs` (or the `SITE_URL` env var) and the `Sitemap:` line in `public/robots.txt`.
- **Social preview image / favicons** — edit `scripts/generate-og.mjs` or `public/favicon.svg`, then run `npm run og` (requires Chrome locally) and commit the generated PNGs.

### Project diagrams

Each project can have an abstract diagram defined as data:

```ts
diagram: {
  caption: 'Accessible description',
  cols: 3, rows: 1,                       // grid size
  nodes: [{ id: 'a', label: 'API', sub: 'NestJS', col: 0, row: 0, kind: 'accent' }, ...],
  edges: [{ from: 'a', to: 'b', dashed: true }],
}
```

`kind`: `default` · `accent` (your work) · `external` (third-party, dashed) · `store` (data).
Fractional `row` values (e.g. `0.5`) center a node between rows.

## Structure

```
src/
  data/profile.ts       ← all content (single source of truth)
  data/types.ts         ← content types
  lib/icons.ts          ← Lucide icon registry (add icons here)
  layouts/Base.astro    ← <head>: SEO, Open Graph, JSON-LD, theme
  components/           ← page sections (Hero, About, Skills, Experience, Projects…)
  components/ui/        ← Icon, Diagram, Section primitives
  pages/index.astro     ← home page
  pages/404.astro       ← custom 404
  styles/global.css     ← Tailwind + design tokens (light/dark)
public/                 ← static files: CV, favicons, OG image, _headers, robots.txt
scripts/generate-og.mjs ← regenerates og-image.png and favicon PNGs
```

## Deployment

Hosted for free on **Cloudflare Pages**, deployed automatically on every push to `main`.
See **[DEPLOYMENT.md](DEPLOYMENT.md)**.

## Privacy

`_private/` (CV versions, cover letters, drafts) is git-ignored and never published.
Only `public/cv/Azza_Garsaa_CV.pdf` is served.

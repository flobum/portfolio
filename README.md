# Portfolio

A personal portfolio website built with [Next.js](https://nextjs.org), [TypeScript](https://www.typescriptlang.org), and [Tailwind CSS](https://tailwindcss.com).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Editing content

**Open [http://localhost:3000/keystatic](http://localhost:3000/keystatic)** — that's the content desk for projects, capabilities, and site details.

See **[content/EDITING.md](content/EDITING.md)** for a full guide.

| What to change | Where |
|----------------|-------|
| Case studies & work history | `/keystatic` → Projects |
| Capability cards | `/keystatic` → Capabilities |
| Name, email, links | `/keystatic` → Site details |
| Resume (1-page) | `/keystatic` → Resume, preview at `/resume` |
| Colors & fonts | `src/app/globals.css` |

## Deploy

```bash
npm run build
```

Or connect your GitHub repo to [Vercel](https://vercel.com) for automatic deploys on push.

## Project structure

```
content/
  site.json           ← site details (via Keystatic)
  projects/           ← case studies (via Keystatic)
  capabilities/       ← strength cards (via Keystatic)
  EDITING.md          ← editing guide
public/images/        ← uploaded project & capability images
src/
  app/work/[slug]     ← case study pages
  app/keystatic/      ← content admin UI
  components/         ← UI
  lib/content.ts      ← loads Keystatic content
```

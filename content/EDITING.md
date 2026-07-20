# Editing your portfolio

Open **[http://localhost:3000/keystatic](http://localhost:3000/keystatic)** while the site is running.

That’s the content desk — edit projects, capabilities, and site details there. No YAML required for day-to-day writing.

## Quick start

1. Run `npm run dev`
2. Open `/keystatic`
3. Edit a project (or create one)
4. Drop images into the case study where you want them
5. Save — refresh the site to see changes

## What lives where

| In Keystatic | What it is |
|--------------|------------|
| **Site details** | Name, title, email, LinkedIn, resume link |
| **Projects** | Timeline entries + full case studies (Leadership / Vision / Product design / Other) |
| **Capabilities** | Coloured strength cards + `/strengths/your-slug` pages |
| **Personal highlights** | Personal projects on the homepage + `/personal/your-slug` pages |
| **Career break (2024-25)** | Homepage lap section + `/lap` story |
| **Experience** | Company / role history on `/experience` (plus career break) |

## Writing a case study

Each project has:

- **Title** — outcome headline on the timeline
- **Group** — Leadership and org, Vision and strategy, Product design, or Other
- **Order** — lower numbers appear first in the group
- **Project goal** — short statement under the title on the case study page
- **Short summary** — hover preview on the timeline
- **Cover image** — optional hero image
- **Employer / role / period / tags / highlights** — meta
- **Case study** — the long story (Background, Challenge, Role, Strategy, Outcome, Reflection…)

In the case study editor:

- Prefer **Figure** / **Image pair** from the insert menu (better layout control than plain markdown images)
- **Figure** options: size (full / medium / small), fit (natural / cover crop), frame (subtle mat / none)
- **Image pair** places 2–3 figures side by side — good for UI sequences
- Use headings for each section
- Paste plain images only when you want a quick full-width drop-in

Clicking a project on the homepage opens `/work/your-project-slug`.

## Strengths, personal work & the lap

Capabilities, personal highlights, and the career break work the same way as projects:

- Click a strength card → `/strengths/your-capability-slug`
- Click a personal highlight → `/personal/your-slug`
- Click the career break → `/lap`
- Edit the body copy in Keystatic (Capabilities, Personal highlights, or Career break)

## Experience history

The homepage shows outcome highlights. For a chronological resume-style view, edit **Experience** in Keystatic — roles grouped by company, plus education. That page lives at `/experience` and is linked from the homepage header.

List roles most-recent first. Consecutive roles at the same company are grouped automatically. Add a **Career break** entry where it sits in the timeline (links to `/lap`).

## Images

Upload through Keystatic. Files land in:

- `public/images/projects/`
- `public/images/capabilities/`
- `public/images/personal/`
- `public/images/lap/`
## Resume

Edit **Resume (1-page PDF)** in Keystatic — curated companies, skills, and education for a single A4 page. Preview and download at `/resume` (Print → Save as PDF). List each role separately with bullet highlights; the full timeline stays on `/experience`.

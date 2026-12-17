# HABIB. — Habib Allah Boukhtache

> *"I build things worth using."*

A premium editorial portfolio for an AI engineering student and software
developer at ENSIA (Algeria). Dark, warm-neutral, serif-led design;
built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Motion.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
npm run lint
```

## Routes

| Route | What it is |
| --- | --- |
| `/` | Hero, Selected Work, Recognition (KOLAG ideathon win), About, Skills & Toolkit, Engineering Approach, Journey, Contact |
| `/projects` | Project archive, plus the ENSIA dormitory system |
| `/projects/[slug]` | Case studies: Locally, CodeLine, Job Hunter |
| `/about` | Long-form bio, principles, full skills & platforms |
| `/kolag` | Ideathon first-place story and concept visuals |
| `404` | Custom not-found page |

## Structure

```text
content/site.ts          ← every editable word, link, and skill lives here
public/images/           ← portrait, KOLAG photos & concept visuals, OG image
src/app/                 ← routes, layout, metadata, sitemap, robots
src/components/          ← header/footer, cards, portrait, skill tiles
src/components/sections/ ← hero, work, recognition, about, skills, approach…
src/components/ui/       ← reveal animations, icons, section labels
scripts/fetch-icons.mjs  ← regenerates the brand-icon registry
```

## Editing the content

Everything personal is in **`content/site.ts`** — name, email, social
links, projects, skills, recognition, journey. Replace these assets:

- `public/images/portrait.jpg` — your portrait (arch component crops it)
- `public/images/kolag-pitch.jpg`, `public/images/kolag-team.jpg` — event photos
- `public/images/kolag/` — KOLAG concept visuals from the pitch
- `public/og.jpg` — social-share image (1200×630)
- `src/app/icon.svg` — favicon (the H mark)

Project interface previews on the site are hand-built illustrative
studies, labelled as such — they are not screenshots, and no metrics
or user counts are claimed anywhere.

## Deployment

Static-friendly Next.js app. Deploy anywhere Node hosting runs
(Vercel recommended). Set `NEXT_PUBLIC_SITE_URL` to your public origin
for canonical/Open Graph URLs.

## License

MIT — see `LICENSE`.

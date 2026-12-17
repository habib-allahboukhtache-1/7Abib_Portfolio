# HABIB. — Habib Allah Boukhtache

> *"I build things worth using."*

A premium editorial portfolio for an AI engineering student and software
developer at ENSIA (Algeria). Dark, warm-neutral, serif-led design;
built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Motion.

**🌐 Live:** [7abib-portfolio.vercel.app](https://7abib-portfolio.vercel.app)

<p align="center">
  <a href="https://7abib-portfolio.vercel.app">
    <img src="https://raw.githubusercontent.com/habib-allahboukhtache-1/7Abib_Portfolio/main/public/images/portfolio-hero-dark.jpg" alt="Portfolio hero in dark mode — I build things worth using" width="100%" />
  </a>
</p>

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

Deployed on [Vercel](https://7abib-portfolio.vercel.app): every push to
`main` auto-deploys production, and other branches get preview URLs.
The canonical origin resolves automatically from Vercel's production
URL; when attaching a custom domain, set `NEXT_PUBLIC_SITE_URL` to it
(`src/lib/site-url.ts`) so canonical/Open Graph/sitemap/robots URLs
follow.

## License

MIT — see `LICENSE`.

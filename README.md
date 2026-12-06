# Shahriar Alam Robin — Portfolio

Personal portfolio for an iOS engineer. Static site built with [Astro 5](https://astro.build), plain CSS and custom properties. The build spec is kept locally (not committed).

## Scripts

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm install`     | Install dependencies (Node 20.3+, see `.nvmrc`) |
| `npm run dev`     | Dev server at http://localhost:4321            |
| `npm run build`   | Type-check (`astro check`) then build to `dist/` |
| `npm run preview` | Serve the production build locally             |

## Structure

```
src/
  components/
    layout/      Nav, Footer — site chrome shared by every page
    sections/    One component per home-page section (Hero, Projects, …)
    ui/          Small reusable pieces (Button, Badge, Marquee, ProjectCard, …)
  content/
    projects/    One Markdown file per project card / case study
  content.config.ts   Project collection schema (Zod)
  data/site.ts   All site copy and links — edit text here, not in markup
  layouts/       Base.astro — <head>, skip link, landmarks
  pages/         index.astro, work/[slug].astro
  scripts/       Client-side TypeScript
    motion/      GSAP + Lenis motion, one module per effect, booted from index.ts
  styles/        tokens.css (design tokens), fonts.css, base.css (reset + globals)
public/          Static files served as-is (favicon, images, cv.pdf)
```

Component styles are scoped inside each `.astro` file. Colors, type, spacing and motion values come only from `src/styles/tokens.css`.

## Editing content

- **Copy, links, stats, skills, services, timeline:** `src/data/site.ts`
- **Project cards / case studies:** `src/content/projects/*.md` (frontmatter is validated at build time)

## Owner TODOs

- [x] Headshot (`src/assets/img/robin.jpg`, backdrop recolored to terracotta)
- [ ] CV → `public/cv.pdf`
- [ ] Game name and link → `src/content/projects/mini-web-game.md`
- [ ] App Store stat (rating or downloads) for the 4th cube face → `cubeFaces` in `src/data/site.ts`
- [ ] GitHub, LinkedIn and App Store URLs → `socials` in `src/data/site.ts`
- [ ] Production domain → `site` in `astro.config.mjs`
- [ ] Choose Vercel or Netlify for deploys

## Build phases

1. ~~Static site~~
2. ~~Core motion (Lenis, hero SplitText, heading reveals, marquees, nav hide/show)~~
3. ~~Signature motion (stats cube, card parallax, cursor, magnetic buttons)~~ ← current
4. Case studies + view-transition morph
5. Contact physics
6. Polish (Lighthouse, axe, OG image, cross-browser)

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
    case/        Case-study page parts (hero, numbered section, next project)
    ui/          Small reusable pieces (Button, Badge, Marquee, ProjectCard, IPhoneFrame, …)
  content/
    projects/    One Markdown file per project card / case study
  content.config.ts   Project collection schema (Zod)
  data/site.ts   All site copy and links — edit text here, not in markup
  layouts/       Base.astro — <head>, skip link, landmarks
  lib/           projects.ts (ordering, next project), transitions.ts (view-transition names)
  pages/         index.astro, work/[slug].astro
  scripts/       Client-side TypeScript
    motion/      GSAP + Lenis motion, one module per effect, booted from index.ts
  styles/        tokens.css, fonts.css, base.css, tones.css (card/hero surfaces),
                 transitions.css (page-to-page morph)
public/          Static files served as-is (favicon, og.png, apple-touch-icon.png, cv.pdf)
tools/og/        HTML templates for og.png and apple-touch-icon.png (regenerate commands inside)
```

Component styles are scoped inside each `.astro` file. Colors, type, spacing and motion values come only from `src/styles/tokens.css`.

## Editing content

- **Copy, links, stats, skills, services, timeline:** `src/data/site.ts`
- **Contact app icons (colours, glyphs, letters):** `src/data/appIcons.ts`
- **Project cards / case studies:** `src/content/projects/*.md` (frontmatter is validated at build time).
  Each file holds the card copy plus the case study: `role`, `problem`, `built`, `result`,
  `metrics`, `media` (screenshots in `src/assets/projects/`, shown in iPhone frames) and `links`.
  Bracketed text is placeholder copy; set `draft: false` once a project is real.

## Owner TODOs

- [x] Headshot (`src/assets/img/robin.jpg`, backdrop recolored to terracotta)
- [ ] CV → `public/cv.pdf`
- [ ] Game name and link → `src/content/projects/mini-web-game.md`
- [ ] Case-study copy, numbers and screenshots for each project → `src/content/projects/*.md`
- [ ] App Store stat (rating or downloads) for the 4th cube face → `cubeFaces` in `src/data/site.ts`
- [ ] GitHub, LinkedIn and App Store URLs → `socials` in `src/data/site.ts`
- [ ] Production domain → `site` in `astro.config.mjs`
- [ ] Choose Vercel or Netlify for deploys

## Quality (Phase 6, local build)

| Check | Home | Case study |
| --- | --- | --- |
| Lighthouse mobile: Performance / Accessibility / Best practices / SEO | 96 / 100 / 100 / 100 | 97 / 100 / 100 / 100 |
| LCP · CLS | 2.4 s · 0 | 2.1 s · 0.007 |
| axe (WCAG 2.2 AA + best practice), desktop + phone, motion on + reduced | 0 violations | 0 violations |

Initial JS ≈ 59 KB gzipped (Matter.js, 27.5 KB, loads only near the contact section).
Checked in Chrome, Safari desktop (WebKit) and iPhone 15 emulation (WebKit). Not yet
checked: Firefox, and Safari on a physical iPhone.

## Build phases

1. ~~Static site~~
2. ~~Core motion (Lenis, hero SplitText, heading reveals, marquees, nav hide/show)~~
3. ~~Signature motion (stats cube, card parallax, cursor, magnetic buttons)~~
4. ~~Case studies + view-transition morph~~
5. ~~Contact physics~~
6. ~~Polish (Lighthouse, axe, OG image, cross-browser)~~ ← done

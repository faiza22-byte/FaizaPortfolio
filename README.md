# Portfolio — React + GSAP

A 3D-animated, Apple-style portfolio built with React, Vite, GSAP (ScrollTrigger) and React Router. Showcases nine projects with a LinkedIn-style image carousel on each card and a dedicated detail page per project (full overview, tech stack, pipeline, build notes and screenshot gallery with a lightbox).

## Stack

- **React 18 + Vite** — fast dev/build
- **GSAP** (`gsap`, `ScrollTrigger`) — page-load timelines, scroll reveals, parallax hero, animated network graphic
- **React Router** — `/` (home) and `/project/:id` (detail pages)
- Plain CSS with a design-token system in `src/styles/index.css`

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output directory `dist` (auto-filled).
4. Deploy — `vercel.json` is already included with the SPA rewrite rule for React Router.

## Editing content

All project content (titles, descriptions, tech stack, pipeline steps, links, screenshots) lives in **`src/data/projects.js`**. Edit that single file to update copy across the home grid and detail pages.

Images live in `src/assets/images/<project-folder>/img1.jpg ... imgN.jpg`. To add/remove images for a project, drop files into the folder and update the `imgs('folder', count)` call in `projects.js`.

## Structure

```
src/
  components/   Nav, Hero, Projects, ProjectCard, About, Gallery, Footer
  pages/        Home, ProjectDetail, NotFound
  data/         projects.js  (all project content)
  assets/images/<project>/   screenshots
  styles/       global design tokens & base styles
```

## Notes

- Reduced-motion is respected (`prefers-reduced-motion`).
- Images are pre-compressed JPGs for fast loads on Vercel.
- The hero's animated node graph and per-card 3D tilt are built with GSAP, following patterns from the [GSAP repo](https://github.com/greensock/GSAP).

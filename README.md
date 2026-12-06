# Vivek Palaparthy — Beyond the Build

An interactive DevOps / cloud / AI portfolio. Built with Vite, React, TypeScript, Tailwind v4, GSAP + ScrollTrigger, Lenis and Three.js.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve dist/
```

Deploy `dist/` to any static host (Vercel: framework preset "Vite").

## Editing content

All text comes from `src/data/content.ts`, which is transcribed from the 2026 resume. Edit that file to change anything that's said.

## Project screenshots

Real screenshots live in `public/assets/projects/` as WebP:

- `cloudpilot.webp`: CloudPilot overview
- `review-assistant.webp`: AI Engineering Review Assistant
- `aether.webp`: AETHER Climate Hazard Observatory

The E-Commerce Analytics card shows a designed concept mock (`EcommerceMock` in `src/scenes/Projects.tsx`) labelled "concept · sample data". To use a real screenshot instead, set `screenshot` and remove `mock` for that project in `content.ts`. If a screenshot file is missing, a styled placeholder is shown.

## Assets

- `public/assets/devops-loop.webp`: DevOps loop illustration at the centre of the About hub.
- `public/assets/vivek.png`: the original photograph, unedited. The dark backdrop and rim light are CSS overlays (`.portrait-*` in `src/index.css`).
- `public/Vivek_Palaparthy_Resume_2026.pdf`: the file served by the "Download Resume" buttons.

## Structure

```
src/
  App.tsx              scene order, boot gate, WebGL fallback
  data/content.ts      all resume content
  lib/motion.ts        GSAP/ScrollTrigger/Lenis setup, reduced-motion helpers
  components/          Boot terminal, Nav, Cursor, InfraField (Three.js), Portrait, Scene helpers
  scenes/              Hero, About, Pipeline, Infra, Cloud, Experience, Projects, Skills, Credentials, Contact
```

## Accessibility & performance

- `prefers-reduced-motion`: no boot sequence, no smooth scroll, no pinning, no WebGL; the pipeline shows completed.
- No WebGL: a CSS gradient background is used instead.
- Mobile / touch: native scroll, a vertical pipeline, flat infra layers, lighter particle field.
- Three.js loads lazily in its own chunk. Rendering pauses when the tab is hidden.
- The pipeline, build console and release flow are illustrations. They are labelled as such and are not connected to any infrastructure.

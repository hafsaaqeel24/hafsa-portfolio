# Hafsa Aqeel — Portfolio

A responsive React + TypeScript portfolio with a dark editorial technology aesthetic, restrained motion, five dedicated project case studies, the supplied project screenshots, and Hafsa's actual CV PDF. The site is static and does not require a backend, database, or environment variables.

## Requirements

- Node.js 20 or newer
- pnpm 10.12.1 (the pinned version is recorded in `package.json`)

## Local development

```bash
pnpm install
pnpm dev
```

Vite serves the site at `http://localhost:3000`.

## Production build

```bash
pnpm install --frozen-lockfile
pnpm build
```

The static site is emitted to `dist/`. No environment variables are required.

## Vercel deployment

Import the source project into Vercel and use these settings:

- Framework preset: **Other** (Vite)
- Install command: `pnpm install --frozen-lockfile`
- Build command: `pnpm build`
- Output directory: `dist`

The project routes are client-side paths. A Vercel rewrite for `/projects/:path*` is included in `vercel.json` so direct requests to project detail URLs serve the app shell.

## Routes

- `/` — portfolio home
- `/projects/productpulse`
- `/projects/safelens`
- `/projects/psyshield`
- `/projects/energy-aware-mtd`
- `/projects/carbon-aware-advisor`

The public route manifest is `public/manus-routes.json`.

## Asset organization

Project images are separated under `public/images/projects/` by project slug. Hafsa's supplied CV is served from `public/downloads/hafsa-cv.pdf` and downloads as `hafsa-cv.pdf`. The portfolio's contact actions use the CV-verified email and LinkedIn profile; no message form or backend is presented.

Project descriptions and statuses follow the supplied CV and repository documentation. ProductPulse and SafeLens use the supplied live and GitHub URLs. No public links are asserted for the other projects. Research statuses are stated as in the CV: the SDN paper is under review and the Carbon-Aware paper is submitted.

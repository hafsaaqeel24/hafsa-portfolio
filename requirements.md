# Requirements

## Product goal
Create a polished, responsive professional portfolio for Hafsa Aqeel that demonstrates real software product work, technical depth in AI/ML and cybersecurity, and an applied-research mindset to recruiters, engineering teams, and research supervisors.

## Content truth and supplied source material
- The provided CV is the source of truth for education, experience, skills, certifications, contact details, research, and project claims.
- Use only supplied project screenshots, each attached to its own correct project.
- Use only supplied live/demo and repository URLs: ProductPulse and SafeLens have both; do not imply the other projects have links.
- Preserve publication status: Energy-Aware Moving Target Defense paper is under review; Carbon-Aware Human Activity Advisor paper is submitted; PsyShield is a final-year design project (2026–2027). Never represent unpublished work as published.
- Do not invent capabilities, metrics, awards, testimonials, job experience, publication links, or product URLs.
- The visitor's real photograph must not be used or fabricated. Use an abstract, professionally styled animated visual identity.
- Bundle the actual supplied CV PDF and make it downloadable.

## Site structure
- Home route with hero, about, featured work, research, skills, experience/education, achievements, and contact.
- Dedicated project routes: `/projects/productpulse`, `/projects/safelens`, `/projects/psyshield`, `/projects/energy-aware-mtd`, `/projects/carbon-aware-advisor`.
- Project pages include project summary, problem, solution/contribution, verified features/technical context, relevant screenshots, correct supplied links when present, and navigation between projects.

## Interaction and accessibility
- Responsive desktop/mobile navigation, clear keyboard focus, semantic structure, descriptive image alt text, and reduced-motion support.
- Motion is restrained and performance-conscious; sections and cards may reveal on scroll/hover without blocking content.
- Contact paths use verified mailto and LinkedIn links. Do not show a fake contact form or fake submission state.
- CV download must resolve to the correct supplied PDF.

## Technical / quality requirements
- Maintainable React + TypeScript + Vite structure, reusable components, structured project data, clean routes, SEO metadata, favicon, route manifest, responsive layouts, and optimized/lazy-loaded visuals.
- No unnecessary backend or database.
- Validate the production build, asset/routes, CV download, contact links, mobile layout basics, and diagnostics before handoff.

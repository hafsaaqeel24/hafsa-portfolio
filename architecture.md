# Architecture and Design

## Architecture
- **Application:** React + TypeScript + Vite single-page application; static output with no server/database.
- **Routes:** `/` and five explicit `/projects/...` paths. A small route resolver chooses home, project detail, or not-found; navigation uses ordinary hrefs so direct links remain straightforward.
- **Content:** Project and profile facts live in structured TypeScript data rather than repeated markup. Shared site header, footer, motion-reveal, project card, chip, and screenshot-gallery components keep views consistent.
- **Assets:** Public assets organized by project under `public/images/projects/{productpulse,safelens,psyshield,energy-aware-mtd,carbon-aware-advisor}`. The actual CV is served from `public/downloads/`.
- **Libraries:** Framer Motion for restrained entrances/interactions and Lucide React for consistent icons. CSS provides the abstract hero artwork; no external generated portrait.
- **Contact:** Verified email `mailto:` and LinkedIn URL; no unsupported form or backend.
- **Delivery:** Vite dev server on platform preview port 3000; Vite static build to `dist`.

## Style exploration
- Precision Editorial Technology — dark research-led editorial composition with restrained luminous geometry (**0.06**).
- Quiet Lab Notebook — pale typographic research archive with monochrome diagrams (**0.04**).
- Modular Signal Brutalism — rigid high-contrast blocks with oversized technical labeling (**0.03**).

## Selected design direction: Precision Editorial Technology

- **Design Movement:** Contemporary digital editorial meets premium product-interface design.
- **Core Principles:** (1) precise hierarchy and generous negative space, (2) evidence-first storytelling with real product imagery, (3) motion as navigation and emphasis rather than spectacle, (4) technical atmosphere without gaming clichés.
- **Color Philosophy:** Midnight navy and ink charcoal anchor a composed, credible canvas; warm soft-white text improves readability; electric blue is the signature action color, with violet/cyan reserved for small signal accents.
- **Layout Paradigm:** Asymmetric editorial columns, overlapping but orderly hero layers, full-bleed project image moments, and a narrow vertical section index. Avoid repetitive centered card grids.
- **Signature Elements:** A fine coordinate/grid texture; a restrained orbit/signal motif in the abstract hero; numbered section markers and hairline dividers.
- **Interaction Philosophy:** Calm, predictable feedback. Navigation scrolls smoothly, cards lift subtly, and images reveal cleanly. Every interaction remains legible without animation.
- **Animation:** Brief staggered entrance and opacity/translate reveal, gentle ambient hero drift, restrained hover depth; respect `prefers-reduced-motion`, avoid perpetual high-motion effects, and never delay reading or navigation.
- **Typography System:** Space Grotesk-style display headings paired with a neutral sans-serif body and a compact monospace for metadata. Strong scale contrast, short line lengths, and visible heading hierarchy.
- **Brand Essence:** A precise, curious engineer translating security and intelligent-systems questions into practical software; personality: thoughtful, capable, forward-looking.
- **Brand Voice:** Direct, specific, human, and evidence-led. Examples: “Building intelligent experiences. Engineering a more secure digital future.” “From customer signal to usable product workflow.”
- **Wordmark & Logo:** Custom typographic wordmark “HA / HAFSA AQEEL” with a small electric-blue orbital dot/short line motif; use a compact monogram as favicon.
- **Signature Brand Color:** Electric azure `#6B8CFF`, used sparingly against midnight navy.

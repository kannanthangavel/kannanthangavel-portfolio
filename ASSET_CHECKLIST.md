# Portfolio 2026 — Asset, Font & Copy Checklist

All visual containers in the codebase automatically detect and bundle assets placed under `src/assets/portfolio/` (via Vite `import.meta.glob`) without code changes or broken `<img>` tags when missing.

## 1. Profile & Global Visuals (`src/assets/portfolio/`)
- `kannan-portrait.jpg` — Portrait inside About Me & Resume circular avatar
- `lets-talk-illustration.png` — Illustration inside the pale-green Let's Talk card
- `icons/figma.svg`, `webflow.svg`, `miro.svg`, `xd.svg`, `ai.svg`, `ps.svg`, `framer.svg`, `notion.svg`, `claude.svg` — Tool icons

## 2. Project Thumbnails (`src/assets/portfolio/projects/`)
- `careerconnect-ai.png`
- `san-technovation.png`
- `vpls-website.png`
- `mobile-motor-controller.png`
- `san-lms-landing.png`
- `careerconnect-identity.png`
- `sun-group-hero.png`
- `amazon-out-for-delivery.png`

## 3. Certificates (`src/assets/portfolio/certificates/`)
- `fortune-innovatives.png`
- `accenture-futurelearn.png`
- `ibm-skillsbuild.png`

## 4. CareerConnect AI Case Study (`src/assets/portfolio/case-study/`)
- `challenge-tablet.png`
- `goal-visual.png`
- `before-1.png` .. `before-4.png`
- `after-1.png` .. `after-4.png`

## 5. Resume PDF & Typography
- Place approved Resume PDF at `public/resume/Kannan-Thangavel-Resume.pdf` (auto-detected by `useResumeDownload` via `HEAD` content-type check).
- Place licensed `PP Mori` `.woff2` files under `src/assets/fonts/` and uncomment the `@font-face` rules in `src/styles/typography.css` (currently using `Plus Jakarta Sans` + `Geist` fallback).

## 6. High-Res Copy Verification Needed
- `src/data/experience.js`: Experience card #2 and #3 company names, roles, dates, and descriptions from About Me (`18:24`), which were illegible in the `216x1024` compressed thumbnail.
- `src/data/projects.js`: Exact paragraph descriptions for Projects `02`–`07`, which were illegible in the `228x1024` compressed thumbnail.
- `src/data/navigation.js`: Exact profile URLs for `Behance` and `LinkedIn`.

# Kannan Thangavel — UI/UX & Product Designer Portfolio

A premium Next.js 14 portfolio built with Tailwind CSS, Framer Motion, and production-level code quality.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS 3
- **Animations:** Framer Motion 11
- **Icons:** Lucide React
- **Smooth Scroll:** Lenis (@studio-freight/lenis)
- **Utilities:** clsx + tailwind-merge

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone or extract the project
cd kannan-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```
kannan-portfolio/
├── public/
│   ├── images/         # Profile photos, logos
│   ├── mockups/        # Case study screenshots — REPLACE THESE
│   ├── icons/          # Favicon, app icons
│   └── textures/       # Noise / grain textures if needed
│
├── src/
│   ├── app/
│   │   ├── case-study/page.jsx   # CareerConnect AI case study
│   │   ├── projects/page.jsx     # Other projects
│   │   ├── resume/page.jsx       # Resume + contact form
│   │   ├── globals.css           # Global styles + design tokens
│   │   ├── layout.jsx            # Root layout with fonts + providers
│   │   └── page.jsx              # Home page
│   │
│   ├── components/
│   │   ├── animations/Reveal.jsx     # Scroll reveal wrapper
│   │   ├── layout/Footer.jsx         # Shared footer
│   │   ├── navigation/Navigation.jsx # Nav + mobile drawer
│   │   └── ui/CustomCursor.jsx       # Custom cursor
│   │
│   ├── context/
│   │   └── SmoothScrollContext.jsx   # Lenis smooth scroll provider
│   │
│   ├── data/
│   │   └── portfolio.js              # All content — edit here
│   │
│   ├── hooks/
│   │   └── useReveal.js              # IntersectionObserver hook
│   │
│   ├── lib/
│   │   ├── motionVariants.js         # Framer Motion variants
│   │   └── utils.js                  # cn() utility
│   │
│   └── sections/
│       ├── AboutSection.jsx
│       ├── CertificationsSection.jsx
│       ├── ExperienceSection.jsx
│       ├── HeroSection.jsx
│       ├── PhilosophyAndContact.jsx
│       ├── SkillsSection.jsx
│       └── WorkSection.jsx
```

## Replacing Mockup Images

All image placeholders in the case study are clearly labeled. Replace them by:

1. Adding your design screenshots to `public/mockups/`
2. In `src/app/case-study/page.jsx`, replace each `<MockupPlaceholder />` with:

```jsx
import Image from 'next/image';

<Image
  src="/mockups/your-screenshot.png"
  alt="Dashboard design"
  width={900}
  height={500}
  className="rounded-2xl w-full"
/>
```

## Updating Content

All portfolio content lives in **one file**: `src/data/portfolio.js`

Edit these exported constants:
- `PERSONAL` — contact details
- `TIMELINE` — career history
- `SKILLS` — skill categories
- `CERTIFICATIONS` — certifications list
- `PROJECTS` — project cards
- `PHILOSOPHY` — design philosophy points
- `CASE_STUDY` — full case study content

## Fonts

The portfolio uses:
- **Syne** (display/headings) — loaded via `next/font/google`
- **Inter** (body text) — loaded via `next/font/google`
- **JetBrains Mono** (labels/code) — loaded via `next/font/google`

## Color System

```
Background:   #030610, #060816, #0B1020, #101828
Violet:       #7C5CFF, #8B5CF6, #A78BFA, #C4B5FD
Text:         #FFFFFF, #B6BDD1, #8A90A2, #505A72
Success:      #22C55E
Border:       rgba(255,255,255,0.08)
```

## Contact

**Kannan Thangavel**
UI/UX & Product Designer
kannanthangavel.work@gmail.com
+91 95146 98072
linkedin.com/in/kannanthangavel22
behance.net/kannanvel

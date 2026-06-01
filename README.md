# Mahesh — Gen AI Engineer Portfolio

Portfolio landing page built from the "Jack 3D Creator" template but reworked for a Gen AI Engineer profile.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · Lucide React · Kanit font

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

The production bundle goes to `dist/`. Deploy that directory to Vercel, Netlify, Cloudflare Pages, or any static host.

## Structure

```
src/
├── App.tsx                    # Section orchestrator
├── main.tsx                   # React entry
├── index.css                  # Tailwind + globals + .hero-heading
├── components/
│   ├── HeroSection.tsx        # Massive heading + magnetic portrait + nav
│   ├── MarqueeSection.tsx     # Scroll-driven tech-stack marquee
│   ├── AboutSection.tsx       # Corner decorations + character-by-character animated text
│   ├── CapabilitiesSection.tsx# 5 AI capabilities (Agentic / RAG / Fine-tuning / MLOps / Responsible AI)
│   ├── ProjectsSection.tsx    # Sticky-stacking project cards with scale-on-scroll
│   ├── ContactSection.tsx     # Email, Phone, LinkedIn, GitHub tiles
│   ├── ContactButton.tsx      # Reusable ghost button
│   ├── Magnet.tsx             # Mouse-following magnetic wrapper
│   └── FadeIn.tsx             # Framer Motion fade-in wrapper
└── assets/
    ├── portrait.svg           # Abstract AI neural orb (replaces missing photo)
    ├── project-1-*.svg        # Agent flow, terminal output, Neo4j graph
    └── project-2-*.svg        # RAG pipeline, RAGAS dashboard, chat UI
```

## What you should change before publishing

1. **Replace `src/assets/portrait.svg`** — it's an abstract neural orb because no photo was provided. If you want a real photo, drop it in `src/assets/`, import it in `HeroSection.tsx`, and swap the `src`. A 3D-rendered avatar or a high-contrast headshot works best for the magnetic-orb interaction.

2. **Project images (`src/assets/project-*.svg`)** — these are placeholder diagrams I generated from your resume descriptions. Replace with real screenshots/architecture diagrams from your actual systems when you can share them. The SVG files are easy to drop replacements into.

3. **Contact info** — already populated from your resume in `ContactSection.tsx`. Verify links work, especially LinkedIn (it had no trailing slash; some browsers redirect, some don't).

4. **Live project links** — `ProjectsSection.tsx` currently points all "View" buttons at your GitHub profile. If you have public repos for these systems, swap the individual `href` values.

5. **About paragraph** — `AboutSection.tsx` has a tight bio matching your resume. Re-read it before publishing; if anything is technically wrong, fix it.

6. **Nav link** — "Services" became "Capabilities" because you're an employed engineer, not a freelancer selling a services menu. If you decide to do freelance/consulting work, swap the wording back and add pricing tiers.

## Honest notes on what's missing vs the original brief

- **Only 2 project cards** instead of 3 — you have 2 real projects on your resume. Faking a third would undermine the rest. Add one when you ship something new.
- **Marquee replaced** — the original spec used 21 GIFs of unrelated motionsites.ai website previews. Kept the scroll-driven motion mechanic but swapped content for your tech stack so it's actually about you.
- **No 3D portrait** — without a Figma asset or a photo, you get an abstract neural-orb SVG. It's intentional, not a placeholder. Replace if you want.
- **Decorative About-section icons** — also custom SVGs (node cluster, isometric data cube, token stack, agent fan-out) instead of the unrelated 3D objects in the original brief.

## License

Code: yours. Kanit font: SIL Open Font License. Lucide icons: ISC.

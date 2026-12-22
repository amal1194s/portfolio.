# Amal Krishna A S — Noir Cinematic Portfolio

Personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion (`motion`)**, and **Three.js** (real-time GLSL gravitational lens & 3D orbital monolith hero).

## Highlights
- Alternating void black (`#050505`) and warm paper (`#F2F0EB`) bands with signal-red (`#E10600`) accents
- **Anton** + **Instrument Serif italic** + **Inter** + **JetBrains Mono** typography via `next/font`
- Custom film grain, cursor-tracked red spotlight, Cinema HUD reel progress bar, camera-iris mobile menu, preloader, 3D tilt cards, scroll-pinned horizontal film-strip gallery, and stacked Process deck
- Statically generated project detail pages (`/work/[slug]`) powered by `src/lib/data.ts`
- Full `prefers-reduced-motion` support

## Local Development
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Production build
```

## Notes
- Your Framer version lives directly inside Framer (`Amal Krishna — Noir Cinematic`). Framer projects are hosted on Framer's cloud and are not stored in Git.
- To update your portrait photo inside the Next.js version, place it under `public/images/` and set `profile.photo` in `src/lib/data.ts`.

# Muhammad Raza — Portfolio

A personal portfolio built with React, TypeScript, Vite, Tailwind CSS and Framer Motion. The design uses a warm editorial palette, responsive layouts, custom project visuals and a small Three.js companion.

## Stack
- React + TypeScript + Vite
- Tailwind CSS
- Framer Motion
- Three.js (dynamically loaded for the 3D companion)
- Lucide icons

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy
The project is configured for Netlify. Build command: `npm run build`. Publish directory: `dist`.

## Notes
- The 3D companion loads Three.js dynamically from esm.sh so the initial bundle stays light.
- The site respects reduced-motion preferences.
- Project details and metrics are based on the owner's CV and linked repositories.

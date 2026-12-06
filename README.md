# CarbonTrack — React + TypeScript

CarbonTrack is a frontend-only educational carbon-footprint tracker aligned with **UN Sustainable Development Goal 13: Climate Action**.

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Recharts
- Lucide React
- Framer Motion
- Lenis smooth scrolling
- Browser LocalStorage for demo persistence

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Type-check and production build

```bash
npm run typecheck
npm run build
```

## Project structure

```text
CarbonTrack/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── utils/
│   ├── App.tsx
│   ├── main.tsx
│   ├── types.ts
│   ├── vite-env.d.ts
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.js
└── tailwind.config.js
```

## Notes

- This is a frontend-only demo. It has no backend, authentication, or shared user accounts.
- Activities, theme, goal, and eco-action completion are saved in the browser's LocalStorage.
- Emission factors are illustrative educational estimates, not official universal values. Use appropriately sourced, region-specific factors for formal reporting.
- Vite's `base` is `/` for Vercel, Netlify, or root-domain deployment. For a GitHub Pages project site, set it to `'/YOUR-REPOSITORY-NAME/'` and configure Pages deployment.

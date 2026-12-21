# Dhiraj Jadhavrao — personal site

Magazine-style one-page portfolio. React 19 + TypeScript + Vite + Tailwind. No animation or icon libraries.

## Editing

- **All copy** is in `src/data/profile.ts` — name, intro, clients, numbers, work tiles, experience, side projects, toolbox, writing, contact.
- **Photo:** drop a portrait at `public/dhiraj.jpg` (portrait orientation, ~1200px tall). It replaces the green striped placeholder automatically. Change the path via `profile.photo` if needed.
- **Resume:** `public/Dhiraj_Jadhavrao_Resume.pdf`.
- **Colours / fonts:** `tailwind.config.js` (paper, ink, red, green, yellow; Anton + Inter).

## Scripts

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + build to dist/
npm run preview
npm run lint
```

## Files

```
src/App.tsx                 page order
src/components/Hero.tsx     top bar, hero with photo, client marquee
src/components/Sections.tsx work tiles, numbers, experience, side projects, toolbox, writing, contact, footer
src/data/profile.ts         content
```

Static output in `dist/` deploys to Vercel, Netlify, GitHub Pages or any static host.

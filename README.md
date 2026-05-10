# She Engineered It · Class of 2026

A mobile-first, animated graduation microsite for an NC State Biomedical Engineering
graduate. Built with React + Vite, Tailwind CSS, Framer Motion, and Lucide icons.

## Quick start

```bash
npm install
npm run dev      # Vite dev server at http://localhost:5173
npm run build    # production build
npm run preview  # preview the production build
```

## Swapping in the generated images

Placeholders live in `src/assets/images/` as SVGs with the exact base names
called out in the brief (e.g. `graduation-tower-anime.svg`,
`family-celebration-anime.svg`, ...).

To use the generated PNGs:

1. Drop the new files into `src/assets/images/` (any image extension works).
2. Open `src/assets/images/index.js` and update each import path to match
   your new filename, e.g.

   ```diff
   -import graduationTower from './graduation-tower-anime.svg';
   +import graduationTower from './graduation-tower-anime.png';
   ```

That's it — no component edits needed.

## Project structure

```
src/
  components/
    Hero.jsx
    GraduateStats.jsx
    Timeline.jsx
    LabTour.jsx
    ProjectShowcase.jsx
    FamilySection.jsx
    WolfpackSection.jsx
    LectureHall.jsx
    Guestbook.jsx
    FinalSection.jsx
    FloatingDecor.jsx
    SectionNav.jsx
    Toaster.jsx
  assets/
    images/      # placeholder SVGs + index.js asset map
  App.jsx
  main.jsx
  index.css
```

## Notes

- The guestbook stores entries in `localStorage` only (no backend).
- Animations respect `prefers-reduced-motion`.
- The site is mobile-first; sticky bottom nav appears on small screens, vertical
  rail nav appears from `sm` (640px) up.

# STILL. — Fjord Retreat

Concept website for a luxury boutique hotel on the shores of Aurlandsfjord, Norway.

**Live:** https://kkkaterrryna.github.io/still/

Concept, UX/UI design by **Kateryna** — [Upwork profile](https://www.upwork.com/freelancers/~016a5a615bec2bf40e?mp_source=share)

## What's inside

Every page is built 1:1 from the Figma file (1440 px frames, scaled to the browser width):

- **Home** — hero, philosophy, accommodation accordion, surroundings, experiences, invitation with map
- **Rooms** — the three rooms with jump links and room overviews
- **Room details** (Fjord Room · Panorama Suite · Signature Suite) — photo gallery, amenities, "good to know" accordion
- **About** — architecture, experience, location, getting here
- **Booking** — dates (calendar), guests, room choice with live price, guest details, terms checkbox, confirmation
- **Overlays** — Get in touch, Reservation confirmed

All prototype interactions from Figma are wired: navigation, scroll-to links, back to top, variant switches, overlays.

## Develop

```bash
npm install
npm run dev
```

## Build for GitHub Pages

```bash
BASE_PATH=/still/ npx vite build --outDir dist && cp dist/index.html dist/404.html
```

The `main` branch holds the built site (Pages serves it), the `source` branch holds this code.

Stack: React, React Router, Tailwind CSS, Vite · fonts: DM Sans, Manrope.

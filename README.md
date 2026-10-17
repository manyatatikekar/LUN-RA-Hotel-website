# LUNÉRA — Luxury Hotel Website

A cinematic, scroll-driven luxury hotel website: five connected hero scenes, editorial sections, a curated gallery, a journal and a reservation entry point.

**Live demo:** https://usman552.github.io/LUN-RA-Hotel-website/

**Topics:** `nextjs` `react` `typescript` `tailwindcss` `gsap` `scrolltrigger` `lenis` `hotel-website` `luxury` `creative-web` `scroll-animation` `landing-page`

## Features
- **Cinematic hero** — pinned, scrubbed 5-scene story (Arrival → Entrance → Interior → Experience → Destination) built from layered photography, masks and camera-style push-ins.
- **Welcome, Rooms & suites** (details dialog), **Experiences**, **Dining**, **Gallery** with an accessible lightbox (keyboard + swipe), **Location**, **Journal** (index + article pages).
- **Reservation form** — validated front-end prototype; clearly states nothing is booked until a booking engine is connected.
- Smooth scrolling (Lenis), masked image reveals, staggered text, parallax, hover zooms.
- Responsive layouts, mobile menu, keyboard focus states, `prefers-reduced-motion` fallback (hero becomes stacked sections).
- Content kept in typed files; no invented addresses, prices or awards.

## Tech
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Lenis · Cormorant Garamond & Manrope.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Customise
- Identity, contact, map and `bookingUrl`: `src/content/site.ts`
- Photography: `src/content/images.ts` (Unsplash photos — replace with your own)
- Rooms: `src/content/rooms.ts` · Journal: `src/content/journal.ts` (data access in `src/lib/journal.ts` — swap for a CMS there)
- Real bookings: set `bookingUrl` or POST to your engine in `src/components/booking/ReservationForm.tsx`

## Deploy
Pushes to `main` build a static export (`GITHUB_PAGES=true`) and deploy to GitHub Pages via `.github/workflows/deploy.yml`.

Photography: [Unsplash](https://unsplash.com) (Unsplash License).

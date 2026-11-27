# DriveLux — Premium Car Rental Platform

**Premium Mobility. Effortless Journeys.** A frontend portfolio demo of a luxury car rental, chauffeur and executive transportation brand serving Abuja, Lagos, Port Harcourt and Enugu.

## Stack
React 18 · Vite 5 · Tailwind CSS 3 · React Router 6 · Lucide icons. No backend: data is mocked and state persists in `localStorage`.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Features
- **Home**: editorial hero, validated search widget that leads to filtered fleet results, featured vehicles, services, how-it-works, testimonials, newsletter.
- **Fleet** (`/fleet`): 12 vehicles. Search, filters (location, category, price, transmission, seats) and sorting are stored in the URL, so result views can be shared. Mobile filter drawer and an empty state when nothing matches.
- **Vehicle details** (`/fleet/:id`): gallery, specs, features, availability by city, rental conditions, a live cost estimator (days × rate + service fee + one-way fee + 7.5% VAT) and similar vehicles.
- **Booking** (`/book`): 3-step validated flow (trip → personal details → review). Generates a unique `DLX-` reference and a confirmation page.
- **Dashboard** (`/dashboard`): overview stats, active/upcoming/history bookings with live status, details modal, cancellation, saved vehicles and an editable profile.
- **About, Services, Contact** (validated form plus FAQ accordion), **Sign In** (demo auth).

## Project structure
```
src/
  components/   Navbar, Footer, VehicleCard, BookingSearch, QuoteBreakdown, BookingSummary, ui (shared primitives)
  context/      AppContext: bookings, favourites, user, toasts (localStorage-backed)
  data/         vehicles.js, content.js (services, FAQs, testimonials, placeholders)
  pages/        one file per route
  utils/        pricing, dates, validation, storage helpers
```

## Notes
- All contact details are clearly marked placeholders. DriveLux is not a real business.
- No payment is processed.
- Vehicle photos are Unsplash stock images and do not show the exact models listed. Swap the `photos` IDs in `src/data/vehicles.js` to use real fleet photography.
- To reset demo data, clear the site's localStorage (`drivelux_*` keys).
- `public/_redirects` (Netlify) and `vercel.json` handle SPA routing when deployed.

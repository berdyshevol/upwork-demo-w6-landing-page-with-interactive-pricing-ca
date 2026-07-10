# GymStack — Pricing Calculator Landing Page (Demo)

## Live demo

https://upwork-demo-w6-landing-page-with-in.vercel.app


A single-page marketing site for a fictional multi-location gym management
SaaS, built as a 1–3 hour prototype. It demonstrates a polished,
production-quality landing page with a fully client-side interactive pricing
calculator:

- **Hero + 3 feature cards + 3 testimonials** — responsive on mobile and desktop.
- **Interactive pricing calculator** — shadcn/ui slider (1–50 gym locations),
  members-per-location dropdown (`<100 / 100–300 / 300+`), and a
  Monthly/Annual toggle with "2 months free" annual math. The price, volume
  discount tier, and per-location rate update live as you move the controls.
- **Transparent discount table** — the same seeded tier data the calculator
  uses, rendered statically below it.

All pricing data is seeded in `lib/pricing.ts` and computed client-side — no
backend, database, or API keys.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · Radix UI (shadcn-style
slider + select) · Playwright acceptance tests.

## Run locally

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Build & test

```bash
pnpm build        # production build
pnpm test         # Playwright acceptance tests (starts the dev server itself)
```

The test suite (`tests/acceptance.spec.ts`) covers every acceptance criterion:
page sections render, slider updates the price in real time, annual toggle
applies 2-months-free math, dropdown switches the member band, mobile/desktop
usability, plus edge cases for the max-locations discount tier and the static
discount table.

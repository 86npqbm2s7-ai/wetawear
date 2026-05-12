# Wētā Wear — Urban Luxury Streetwear

A premium streetwear e-commerce site built with TanStack Start, deployed on Netlify. The brand identity is inspired by Māori aesthetics and urban luxury fashion labels like Essentials and Corteiz.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | TanStack Start (SSR) |
| Routing | TanStack Router v1 (file-based) |
| Frontend | React 19 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS variables |
| Payments | Stripe Checkout |
| Deployment | Netlify |

## Features

- **Homepage** — Full-screen hero, animated marquee ticker, featured product grids, brand story section, Instagram grid, email signup
- **Shop page** — Full catalog with category filtering (Tracksuits / Hoodies / Sets) and sort controls
- **Product pages** — Image gallery with thumbnail navigation, size selector with availability states, colour swatches, quantity controls, accordion details, related products
- **Cart** — Persistent cart drawer with localStorage sync, quantity controls, cart count badge in nav
- **Stripe Checkout** — Single-product buy-now flow via Stripe hosted checkout
- **Responsive** — Mobile-first design, mobile nav overlay

## Running Locally

```bash
npm install
# Set your Stripe key (optional — checkout will be disabled without it):
cp .env.example .env  # then fill in STRIPE_SECRET_KEY
npm run dev
```

The dev server runs on `http://localhost:3000` (or `http://localhost:8888` via Netlify CLI for full platform emulation).

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `STRIPE_SECRET_KEY` | Optional | Enables Stripe checkout |
| `SITE_URL` | Optional | Override for Stripe redirect URLs (defaults to localhost) |

## Design System

Colors, typography, and animations are all defined as CSS custom properties in `src/styles.css`. The palette uses warm near-blacks (`--c-black`, `--c-dark`) with a gold accent (`--c-accent: #c4a46b`). Typography uses **Bebas Neue** (display) and **DM Sans** (body) from Google Fonts.

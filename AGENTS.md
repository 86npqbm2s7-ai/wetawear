# AGENTS.md

Architecture and coding guide for AI agents working on the MAKEA streetwear e-commerce codebase.

## Project Overview

Premium streetwear e-commerce site. Brand name: **MAKEA** (from Māori "makea" — iron). Built on TanStack Start (SSR React), deployed on Netlify with Stripe for payments.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + CSS custom properties |
| Payments | Stripe Checkout |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
├── components/
│   ├── BuyButton.tsx        # Stripe buy-now button (single product checkout)
│   ├── CartDrawer.tsx       # Slide-in cart sidebar (reads from CartContext)
│   ├── Nav.tsx              # Fixed nav with scroll transparency effect + mobile overlay
│   └── ProductCard.tsx      # Grid card with hover image swap + quick-add to cart
├── data/
│   └── products.ts          # Product catalog — source of truth for all 8 products
├── lib/
│   └── stripe.ts            # Server functions: getStripeEnabled, createCheckoutSession
├── routes/
│   ├── __root.tsx           # Shell: CartProvider, Nav, CartDrawer, grain overlay
│   ├── index.tsx            # Homepage: hero, grids, brand story, email signup, footer
│   ├── shop.tsx             # Shop page: category filtering + sort + full product grid
│   ├── products/$productId.tsx  # Product detail: gallery, size selector, cart, buy now
│   └── checkout/
│       ├── success.tsx      # Post-checkout success (clears cart via useCart)
│       └── cancel.tsx       # Post-checkout cancel
├── store/
│   └── cart.tsx             # React Context + useReducer cart; persists to localStorage
└── styles.css               # CSS variables, animation keyframes, Tailwind base + Google Fonts
```

## Key Conventions

### Routing
- TanStack Router file-based routing. Each route file exports `Route = createFileRoute(path)({...})`.
- Server functions live in `src/lib/` using `createServerFn` from `@tanstack/react-start`.
- New pages go in `src/routes/`. Server API endpoints use the `api.*.ts` naming pattern.

### Styling
- **Always reference CSS custom properties**, never hardcode colors. Use `text-[var(--c-accent)]` etc.
- All design tokens are defined in `src/styles.css` under `:root`.
- Animation utility classes (`.anim-fade-up`, `.anim-marquee`, etc.) are in `src/styles.css`.
- Product card image hover-swap uses CSS classes `.img-primary` / `.img-secondary` — no JS needed.
- Use `data-reveal` + `useReveal()` hook pattern for scroll-triggered entrance animations.

### Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--c-black` | `#0a0a09` | Page background |
| `--c-dark` | `#111110` | Section backgrounds |
| `--c-raised` | `#1a1a18` | Cart drawer, overlays |
| `--c-card` | `#161615` | Product card backgrounds |
| `--c-accent` | `#c4a46b` | Gold accent: CTAs, tags, active states |
| `--c-text` | `#edeae2` | Primary text |
| `--c-text-dim` | `#aca99a` | Secondary / body text |
| `--c-muted` | `#686864` | Labels, placeholders, disabled |
| `--font-display` | Bebas Neue | All headings — use `.font-display` class |
| `--font-body` | DM Sans | Body text — applied globally |

### Cart State
Cart state is in `src/store/cart.tsx` (React Context + useReducer). Persists to `localStorage` under key `makea-cart`. Provided at root level. Access anywhere with `useCart()`.

### Product Data
All products in `src/data/products.ts`. The `Product` interface includes:
- `images: string[]` — multiple Unsplash URLs; `[0]` is primary, `[1]` is the hover-swap image
- `sizes: ProductSize[]` — each with `available: boolean` (strikethrough + disabled when false)
- `colorSwatches: ColorSwatch[]` — `{ name, hex }` rendered as circular swatches
- `limited?: boolean` + `tag?: string` — optional badge text on product cards

### Stripe
`createCheckoutSession` in `src/lib/stripe.ts` takes a single `productId`. Cart checkout currently passes the first cart item's productId. To support full multi-item checkout, update the handler to accept `{ items: CartItem[] }` and build `line_items` array. Checkout gracefully degrades when `STRIPE_SECRET_KEY` is absent.

## Non-Obvious Decisions

- **React Context not Zustand** — cart uses React Context + useReducer because Zustand was not in `package.json` at build time. Add Zustand if global state grows more complex.
- **Māori geometric motifs** — decorative diamond/corner patterns in the UI use inline SVG and `border + transform: rotate(45deg)` CSS, keeping them purely presentational and scalable.
- **Grain overlay** — applied as `::after` pseudo-element on `<body class="grain-overlay">` with `position: fixed` and `pointer-events: none` to avoid scroll jank.
- **Image hover swap** — two absolutely positioned images in a relative container; CSS opacity transitions triggered on parent `:hover`. No JS. Defined in `styles.css` as `.img-primary` / `.img-secondary`.
- **Scroll-reveal** — `useReveal()` hook in `index.tsx` attaches one `IntersectionObserver` per container, watching `[data-reveal]` children. Copy this pattern for new sections.

## Environment Variables

```
STRIPE_SECRET_KEY=...  # Required for checkout; checkout UI degrades gracefully without it
SITE_URL=...           # Overrides localhost for Stripe redirect URLs in production
```

## Development Commands

```bash
npm run dev      # Vite dev server on port 3000
npm run build    # Production build
```

# Ember & Bean — Premium Coffee Ecommerce

A production-quality frontend demo for a specialty coffee brand. Built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Homepage** — Hero, featured coffees, best sellers, brand story, subscription CTA, testimonials, newsletter
- **Shop** — Product grid with category filters, search, and sorting
- **Product pages** — Gallery, details, flavor notes, roast level, reviews, add to cart
- **Cart** — Drawer + full cart page with quantity controls
- **Checkout** — Shipping, billing, payment placeholder, order summary
- **About** — Brand story, mission, sourcing process
- **Contact** — Contact form + FAQ accordion

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/              # Pages (App Router)
├── components/
│   ├── cart/         # CartDrawer
│   ├── home/         # Homepage sections
│   ├── layout/       # Navbar, Footer
│   ├── product/      # ProductCard, ProductGrid
│   ├── testimonials/
│   └── ui/           # Button, Input, Section
├── context/          # Cart state
├── data/             # Mock products & content
├── lib/              # Utilities
└── types/            # TypeScript interfaces
```

## Scripts

| Command       | Description          |
|---------------|----------------------|
| `npm run dev` | Start dev server     |
| `npm run build` | Production build   |
| `npm run start` | Start production   |
| `npm run lint`  | Run ESLint         |

## Notes

- Mock data only — no backend or payment processing
- Images served from Unsplash (configured in `next.config.ts`)
- Cart state is client-side (in-memory, resets on refresh)

## License

Demo project for portfolio use.

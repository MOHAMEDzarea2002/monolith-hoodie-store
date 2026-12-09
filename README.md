# MONOLITH® — oversized hoodie store

A one-page storefront for an oversized hoodie series: a 3D coverflow carousel of six colourways, size picker, bag drawer with quantities and subtotal, and a colour theme that follows the hoodie on screen.

## Stack

- **React 19 + TypeScript** — components in `src/components/`
- **Vite 8** — dev server and production build
- **Tailwind CSS 4** — utility classes (bag drawer, layout helpers) via `@tailwindcss/vite`
- **Framer Motion** — the bag drawer and scrim animation
- The carousel itself is hand-rolled: pointer drag, spring physics and the circular coverflow are plain TypeScript in `src/components/HoodieCarousel.tsx`, styled with the small CSS layer in `src/styles/app.css`

No UI kit, no icon package, no fonts loaded from the network.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # type-checks, then writes dist/
npm run preview  # serve the built output locally
```

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New Project** → import the repo.
3. Framework preset **Vite** (it is detected automatically). Build command `npm run build`, output directory `dist`.
4. Deploy.

Or from a terminal with the Vercel CLI: `vercel --prod`.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/data/products.ts` | the six products: name, colour, hex, price, copy, photo import |
| `src/assets/*.webp` | the hoodie photos |
| `src/components/HoodieCarousel.tsx` | the carousel: drag, spring, coverflow, keyboard arrows |
| `src/components/DetailPanel.tsx` | name, colour swatches, sizes, price, add to bag |
| `src/components/BagDrawer.tsx` | the bag drawer and its animation |
| `src/styles/app.css` | the bespoke styles for the carousel and layout (Tailwind component layer) |
| `src/lib/color.ts` | blends the background and glow colour between products |

## Customising

- **Name / prices / copy**: `src/data/products.ts`.
- **Photos**: replace the files in `src/assets/` (same filenames, portrait 3:4 works best).
- **Brand wordmark**: the `MONOLITH` text in `src/components/Header.tsx` and the big ghost wordmark that uses `product.name`.

## Notes

Demo store: the bag is client-side only, nothing is stored or charged, and there is no backend for orders or email signup.

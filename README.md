# TruGoods

A single-page React storefront for TruGoods, a seller of mobile accessories: wired earbuds, charging cables, adapters, and a complete retail display bundle. The whole shop — hero, category cards, product catalog with filters, cart slide-over, and testimonials — lives in `src/App.jsx`.

## What it does

- Catalog: six products defined in `src/App.jsx`, including Premium Wired Earbuds ($7.00), 5ft Lightning and USB-C cables ($3.00 each), Dual-USB car and house adapters ($3.00 each), and a Complete Retail Display ($585.00, marked down from $760.00).
- Filters: All, Audio, Accessories, and Retail Bundles.
- Cart: a slide-over cart with add, remove, and quantity controls, a running subtotal, and a cart-count badge.
- Sections: hero, category cards, a scrolling offers marquee, top-selling products, a "why choose us" section, the full catalog, testimonials, and a footer.
- Checkout is a demo only: clicking checkout shows a thank-you alert with the total and clears the cart. There is no backend and no real payment processing in this repo.

## Tech stack

- React 18 and Vite 5 (package name `trugoods-react` in `package.json`)
- Tailwind CSS with PostCSS and Autoprefixer for styling
- GSAP (`gsap` and `@gsap/react`) and Lucide React for icons
- Product images live under `public/` and are referenced as `/images/...`

## How to run

```bash
npm install
npm run dev
```

Build for production and preview the build:

```bash
npm run build
npm run preview
```

## Project structure

```
index.html              # Entry page
vite.config.js          # Vite configuration
tailwind.config.js      # Tailwind configuration
postcss.config.js       # PostCSS configuration
eslint.config.js        # ESLint configuration
package.json            # Scripts and dependencies (trugoods-react)
src/
  main.jsx              # App entry point
  App.jsx               # The entire storefront: catalog, filters, cart, sections
  App.css, index.css    # Styles
  assets/               # Assets
  components/           # Components directory
public/                 # Public files, including product images
script.js, styles.css  # Root-level script and stylesheet files
trucandy/               # Additional directory in the repo
earpods-bg1.mp4         # Background video file
Gemini_Generated_Image_*.png  # Generated product images
```

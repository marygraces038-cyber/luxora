# LUXORA — Modern Static E-Commerce Storefront

A refined, minimalist static shopping website built purely with **HTML5**, **CSS3**, and **Vanilla JavaScript** — zero frameworks, zero backend, zero build step required.

## Project Overview

LUXORA brings together six curated lifestyle departments (**Women's Fashion**, **Men's Fashion**, **Electronics**, **Beauty Products**, **Home & Living**, and **Shoes & Accessories**) in a calm editorial palette of obsidian black, warm ivory, sand beige, and soft brushed gold.

All interactive features run client-side and persist gracefully in the browser via `localStorage`.

## Features

- **Editorial Responsive Design**: Seamless desktop, tablet, and mobile layouts with smooth compositor-only animations and scroll reveals.
- **Sticky Navigation & Mobile Drawer**: Clean navigation covering Home, Shop, Categories, New Arrivals, Offers, About Us, and Contact, plus an expandable search bar.
- **Light & Dark Theme Toggle**: Persisted theme switcher respecting system preferences with no contrast flash on reload.
- **Live Product Search, Filtering & Sorting**: Search by product name or category, filter across 6 departments or New Arrivals, and sort by featured, popularity, price, or biggest discount.
- **Persistent Shopping Cart (`localStorage`)**: Add/remove items, update quantities, apply promo code `LUXORA20` (20% off), live subtotal/shipping/total calculation, empty cart state, and demo order confirmation.
- **Persistent Wishlist (`localStorage`)**: Save/remove favorite products and move items directly into the shopping cart.
- **Product Quick-View Modal**: Inspect full product details, choose size/finish variants, and add to cart or wishlist.
- **Promotional & Editorial Sections**: Seasonal offers event with one-click promo code copy, About Us brand pillars, customer testimonials, newsletter subscription validation, and client concierge contact form.
- **Accessibility & Polish**: Keyboard `Escape` handling, visible focus outlines, `prefers-reduced-motion` support, back-to-top button, loading curtain, and toast notifications.

## Static File Structure

```text
luxora/
├── index.html          # Semantic HTML5 markup & sections
├── css/
│   └── style.css       # Complete CSS3 design system, themes & responsive layout
├── js/
│   └── script.js       # Vanilla JS catalog, cart, wishlist, search & validation
├── images/             # High-resolution local product & editorial photography
├── README.md           # Documentation & deployment guide
└── .gitignore          # Git ignore rules
```

## Technologies Used

- **HTML5** (semantic landmarks, accessible forms, ARIA attributes)
- **CSS3** (custom properties, CSS Grid, Flexbox, dual themes, smooth transitions)
- **Vanilla JavaScript (ES6+)** (DOM rendering, event delegation, `localStorage`, IntersectionObserver)
- **Google Fonts** (`Cormorant Garamond` and `Plus Jakarta Sans`)

## Local Installation

No package manager or build tool is needed to run the static website:

1. Clone or download this repository.
2. Open `index.html` directly in any modern browser, or serve it with a simple local HTTP server (for example, the VS Code Live Server extension).

## Deploying to GitHub Pages

1. Push the repository contents (`index.html`, `css/`, `js/`, `images/`, `README.md`, `.gitignore`) to a GitHub repository.
2. Open your repository on GitHub and navigate to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose your default branch (typically `main`) and the `/ (root)` folder, then click **Save**.
5. Your LUXORA storefront will be live at `https://<your-username>.github.io/<repository-name>/`.

## Notes

- This is a **frontend-only static showcase**. Newsletter validation, contact submissions, and checkout confirmations run exclusively inside your browser and do not transmit data to a backend or process real payments.
- Sample promo code inside the shopping cart: **`LUXORA20`** (20% off subtotal).

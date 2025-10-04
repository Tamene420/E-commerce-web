# WOW Storefront

A modern, animated e‑commerce storefront built with React + Vite + Tailwind. Includes product catalog, product detail with variants, slide-in cart, multi‑step checkout, fake payment, order confirmation with receipt simulation, wishlist (IndexedDB), accounts (mock), search auto‑suggest, and dark/light mode.

## Tech
- React 18, React Router 6
- Vite
- Tailwind CSS
- Zustand stores (cart, wishlist, user)
- Framer Motion animations
- IndexedDB via `idb` for wishlist
- FakeStore API for products

## Getting Started

1. Install dependencies
```bash
npm install
```

2. Start the dev server
```bash
npm run dev
```

3. Open the URL printed in the terminal (usually http://localhost:5173)

## Features to Try
- Browse and filter products on `Home`
- Search with auto-suggestions in the navbar
- Quick view a product
- Open the cart drawer, change quantities, remove items
- Full product page: pick size/color and add to cart
- Checkout steps: Shipping → Payment → Review → Pay (simulated)
- Order confirmation: animated check, tracking number, receipt toast + modal
- Account page: login, view order history, manage wishlist
- Dark/Light mode toggle

## Notes
- Payment is simulated. Use 4242 4242 4242 4242 for demo instructions.
- Wishlist persists in your browser via IndexedDB.
- Products are fetched from https://fakestoreapi.com.

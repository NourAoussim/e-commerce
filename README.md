# Mercado — Ecommerce Platform

A modern ecommerce storefront built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## Features

- **Home** — Hero and featured products
- **Shop** — Full product grid with categories
- **Product detail** — Single product with add-to-cart
- **Cart** — Update quantity, remove items, view subtotal
- **Checkout** — Contact, shipping form, and order summary (demo only; no real payments)

## Getting started

```bash
cd ecommerce-platform
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

- `src/app/` — App Router pages (home, products, product/[slug], cart, checkout)
- `src/components/` — Header, ProductCard
- `src/context/` — CartContext for cart state
- `src/data/` — Product list and helpers
- `src/types/` — Product and CartItem types

## Customization

- Edit `src/data/products.ts` to change or add products.
- Styling uses Tailwind; theme colors are in `tailwind.config.ts` under `brand` and `ink`.

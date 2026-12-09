# OmniStore — Premium React Storefront

A responsive e-commerce storefront built with React and Vite.

## Features
- Reusable Header, ProductCard, ProductGrid, and Footer components
- Product data separated into `src/data/products.js`
- Dynamic product rendering with `.map()` and unique React keys
- Category filters, live search, and sorting
- Add-to-bag counter and saved-item heart buttons
- INR price formatting and responsive CSS Grid
- Mobile-friendly layout

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite, usually http://localhost:5173.

## Production build
```bash
npm run build
```

## Add products
Add an object with a unique `id`, `title`, `price`, `category`, `image`, and optional `onSale` property to `src/data/products.js`.

## GitHub
```bash
git init
git add .
git commit -m "Upgrade OmniStore premium React storefront"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

# OmniStore — Premium React Storefront

A responsive e-commerce storefront built with React and Vite. This project includes the Week 1 product catalogue and the Week 2 shopping cart functionality.

## Features

### Product catalogue
- Reusable Header, ProductCard, ProductGrid, CartPanel, and Footer components
- Product data separated into `src/data/products.js`
- Dynamic product rendering with `.map()` and unique React keys
- Category filters, live product-title search, and sorting
- Saved-item heart buttons
- INR price formatting and responsive CSS Grid
- Mobile-friendly layout

### Week 2 — Shopping cart
- Cart state managed in the main `App` component with `useState([])`
- Add products to the cart
- Adding the same product again increases its quantity
- Increase and decrease item quantities
- Remove products from the cart
- Automatic subtotal calculation
- Header bag count updates from the total quantity in the cart
- Cart panel shows an empty-cart message when there are no items
- Search is a controlled input and displays **No products found** when there are no matches

## Project structure

```text
omnistore/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── App.css
    ├── main.jsx
    ├── data/
    │   └── products.js
    └── components/
        ├── Header.jsx
        ├── Header.css
        ├── ProductCard.jsx
        ├── ProductCard.css
        ├── ProductGrid.jsx
        ├── ProductGrid.css
        ├── CartPanel.jsx
        ├── CartPanel.css
        ├── Footer.jsx
        └── Footer.css
```

## Run locally

Open the `omnistore` folder in VS Code. In the VS Code terminal, run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Create a production build

```bash
npm run build
```

## Test the Week 2 cart

1. Click **Add to bag** on a product.
2. Click **Add to bag** on the same product again. Its quantity should become 2.
3. Click **Bag** in the header to open the cart.
4. Use `+` and `−` to change the quantity.
5. Click **Remove** to delete an item.
6. Check that the subtotal and header bag count update.
7. Search for a product name that does not exist and confirm that **No products found** appears.
8. Try a category filter together with search.

## GitHub

If this is an existing repository, use:

```bash
git add .
git commit -m "Add shopping cart and quantity management"
git push
```

If you are creating a new repository, configure its remote first:

```bash
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git branch -M main
git push -u origin main
```

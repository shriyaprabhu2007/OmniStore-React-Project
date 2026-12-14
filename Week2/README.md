# OmniStore — Week 2

A React + Vite shopping catalogue with live search, category filters and a working cart.

## Run locally

1. Install [Node.js](https://nodejs.org/) if it is not already installed.
2. Open this project folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Features

- Reusable Header, ProductCard and Cart components
- Live product search
- Category filtering
- Add-to-cart with quantity increment
- Increase/decrease quantity and remove items
- Cart count and total derived from cart state
- Responsive layout

## Build

```bash
npm run build
```

`node_modules` is intentionally excluded. Run `npm install` to recreate it.

# Week 6 – Product Directory

This React and Vite app displays the six sample products in `src/App.jsx`. It uses the supplied data locally and makes no product API requests.

## Run locally

Use Node.js 26 and npm. From the root of `portfolioB`, run the following commands.

```sh
cd week06
npm install
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173. Press Ctrl+C to stop the server. Run `npm run build` to generate a production build in `dist/`.

## What to check

- The header uses the title prop and has three placeholder links.
- **All Products** shows six cards in their original order. Each shows a title, stock quantity and category. Both fragrances carry a Low Stock badge.
- **Beauty Products** shows the four beauty items.
- **Products A–Z** sorts a copy by title, leaving the original list unchanged.
- The summary shows six products, four beauty products, two low-stock products and a 67% beauty product rate.

To test the empty state, temporarily change every product category to `fragrances` in `src/App.jsx`. The beauty section should display “No beauty products found.” and the beauty rate should be 0%. Restore the original categories after testing.

The supplied `src/App.css` styles the cards and header. `src/directory.css` adds the summary layout, section spacing and small-screen adjustments.

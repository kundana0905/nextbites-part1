# NextBites

NextBites is a small recipe app with searchable recipes and a detail page for each recipe.

## Run locally

```bash
npm ci
npm run dev
```

## Build the static site

```bash
npm run build
```

The static export is written to `out/`. Recipe pages are generated at build time from `app/data/recipes.ts`.

## Deploy

GitHub Actions publishes the static export to GitHub Pages on pushes to `main`, `polish-and-deploy`, and `part3-shipping-fix`.

Live site: https://kundana0905.github.io/nextbites-part1/

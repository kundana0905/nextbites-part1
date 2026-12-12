# NextBites

A small, data-driven recipe home page built with Next.js and TypeScript.

## How it works

- `app/data/recipes.ts` defines the typed `Recipe` model and recipe records.
- `app/page.tsx` maps `recipes` to reusable `RecipeCard` components with stable recipe IDs as keys.
- `app/layout.tsx` renders the shared `NavBar` and places each route inside `{children}`. A keyboard-accessible skip link targets the route content.
- `app/globals.css` provides the responsive `auto-fill` recipe grid.

## Run locally

```bash
npm ci
npm run dev
```

## Build

```bash
npm run build
```

Source repository: https://github.com/kundana0905/nextbites-part1

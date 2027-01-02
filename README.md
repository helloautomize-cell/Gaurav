# Dr Gaurav Jaswal

Production website for Dr Gaurav Jaswal, radiation oncologist, built with Next.js App Router, React and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

## Production

```bash
npm run build
npm start
```

## Routes

Public routes include `/`, `/about/`, `/treatments/`, condition and technique guides, `/your-treatment/`, `/plan-your-visit/`, `/second-opinion/`, `/talks/`, `/contact/` and the legal-policy pages.

## Structure

- `app/` — routes, layouts, metadata endpoints, page styles and client-side page behaviour
- `components/` — shared header, footer, legal-page system and structured-data renderer
- `lib/` — shared runtime, factual site data and centralized SEO/schema/sitemap/LLM-text modules
- `public/img/` — static images used by the website

## Verification

```bash
npm run typecheck
npm run build
```

The build runs `scripts/seo-guard.mjs`. After changing page copy, run `npm run content` and build again so llms-full.txt matches the pages.

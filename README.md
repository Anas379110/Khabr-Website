# Khabr: Arabic background reference on Syria and the region

Category: Content website · Astro static site, Arabic RTL.

## What it is
A neutral Arabic reference site with evergreen background posts about Syria and the region: cities, governorates, rivers, history and institutions. Every post is built from a cited Wikipedia article and shows its source. The site does not publish breaking news or contemporary political commentary.

## Implementation
- Astro content collections with a `خلفية` (background) post type and source validation.
- Category pages, search page, ad slot component, honest About page.
- Unit tests (6) for sourcing rules; `npm run build` passes.
- Docker: `Dockerfile` and `docker-compose.yml`; CI builds the image and runs a smoke test.
- Hosting: Vercel (root directory `websites`). GitHub Pages is not used.

## Run locally
```
cd websites && npm ci && npm run dev
docker compose up --build
```

## Future development
- 30 background posts published; more to be added.
- Real ad accounts once approved.
- Related-posts and timeline views.

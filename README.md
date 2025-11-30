# Unified solution

Unified solution combines the Golfamore public API and the Golfamore marketing/landing site into a single monorepo that is easy to run locally and deploy behind one domain that LLMs and other tools can discover.

## Structure

- `api/` – Node.js/Express API exposing golf courses, offers, and reviews in an AI-friendly, schema.org-compatible format.
- `web/` – Next.js application for the Golfamore landing/marketing/dashboard experience.

## Running locally

From the repo root:

```bash
# install root tooling
npm install

# install API dependencies
cd api
npm install

# install web dependencies
cd ../web
npm install

# from the repo root, run both API and web in dev mode
cd ..
npm run dev
```

By default, the services run on:

- API: `http://localhost:4000`
  - Root metadata: `http://localhost:4000/`
  - Health: `http://localhost:4000/health`
  - Courses: `http://localhost:4000/api/courses`
  - Offers: `http://localhost:4000/api/offers`
  - Reviews: `http://localhost:4000/api/reviews`
  - Swagger UI: `http://localhost:4000/api-docs`
  - Raw OpenAPI spec: `http://localhost:4000/openapi.json`
- Web: `http://localhost:3000`

## Production deployment

For production, the recommended pattern is to host the web app and API under a single domain, for example:

- `https://unified.golfamore.com/` → Next.js web app
- `https://unified.golfamore.com/api/*` → Express API
- `https://unified.golfamore.com/api-docs` → API documentation (Swagger UI)
- `https://unified.golfamore.com/openapi.json` → raw OpenAPI specification

This layout is friendly for LLMs (e.g. ChatGPT, Perplexity) and for human developers:

- `/` explains what the product and API do.
- `/api` and the linked endpoints expose structured JSON.
- `/api-docs` and `/openapi.json` provide both human- and machine-readable documentation.

### Example usage

Once deployed, basic examples for tools and users:

```bash
# Health check
curl https://unified.golfamore.com/health

# List courses
curl https://unified.golfamore.com/api/courses \
  -H "Accept: application/json"

# Fetch OpenAPI spec
curl https://unified.golfamore.com/openapi.json
```

You can achieve this routing with any modern hosting platform or reverse proxy (e.g. Nginx, Cloudflare, Render, Railway, Fly.io, etc.) by forwarding `/` to the web app service and `/api/*`, `/api-docs`, and `/openapi.json` to the API service.

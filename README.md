# HireSort marketing site

Next.js app for the HireSort marketing site, free tools, and interactive screening demo.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) (dev server port is set in `package.json`).

## Self-hosted mode (default)

By default, product CTAs stay **on this site** — no redirects to `app.hiresort.ai`:

| Action | Route |
|--------|--------|
| Screen resumes / get started | `/tools/screening` |
| Interactive demo | `/demo` |
| Free tools hub | `/free-tools` |
| Paid plans (no external checkout) | `/contact?plan=…` |

Copy `.env.example` to `.env.local` and adjust as needed:

```bash
cp .env.example .env.local
```

Optional env vars:

- `NEXT_PUBLIC_SITE_URL` — canonical URL for sitemap/OG (defaults to `http://localhost:3001`)
- `NEXT_PUBLIC_API_URL` — screening demo API (defaults to `http://localhost:8000`)
- `APP_BACKEND_URL` — contact form backend (defaults to `http://localhost:8000`)
- `NEXT_PUBLIC_MAIN_APP_URL` — only set if you still want CTAs to point at a separate SaaS app

## Screening API

`/tools/screening` and `/demo` call `NEXT_PUBLIC_API_URL` from the browser. Run your API locally on port 8000, or set the env var to your deployed API.

## Build

```bash
npm run build
npm start
```

# Phase 16 — Staging Deployment Report

**Status:** PARTIAL (Local production build verified; hosted staging URL pending publish/share)

## Repository & Build Configuration Inspected

| Item | Current State | Status |
| :--- | :--- | :---: |
| Framework | React 19 + Vite 8 + TypeScript 7 + Tailwind CSS v4 (static SPA) | PASS |
| Build Command | `npm run build` (`vite build`) → outputs `dist/` | PASS |
| TypeScript Check | `npm run lint` (`tsc --noEmit`) → `0` errors | PASS |
| Active Lockfile | `bun.lock` (`71,166` bytes); `bun audit` → `0` vulnerabilities across `273` packages | PASS |
| Environment Variables | `.env.example` contains `GEMINI_API_KEY=` placeholder only; `0` env reads in `src/` | PASS |
| Asset Paths | Relative root `/assets/...` paths; `vite build` bundles cleanly into `dist/` | PASS |
| SPA Routing | `public/_redirects` (`/* /index.html 200`) copied to `dist/_redirects`; branded 404 handles unknown paths with `noindex, follow` | PASS |
| Contact Form Endpoint | Client-only local browser preparation → hands off to WhatsApp / `mailto:` / `tel:` (no backend endpoint) | PASS |
| WhatsApp & Phone Links | `https://wa.me/917420941414`, `tel:+917420941414`, `mailto:enquiry@ishanvihostel.com` verified | PASS |
| Google Maps Embed | Verified live online in Chromium (`HTTP 200`, tiles rendered — `docs/phase16/contact_maps_online.png`) | PASS |
| Browser Console / Network | `0` page errors, `0` HTTP `>=400` locally; `4` benign headless WebGL `ReadPixels` warnings | PASS |
| Git Remote | Directory is not initialized as a git repo (no unauthorized push possible or performed) | INFO |

## Hosted Preview / Staging URL Probe

- `https://ais-pre-4d3bzsfxwcne4hrpgwdan5-996729879255.asia-east1.run.app/` → **HTTP `404`** (not yet shared/published as an active preview endpoint).
- **Note:** No production deployment was performed.

## Hosting Checklist (When Owner Publishes to Staging/Production)

1. Configure build command `npm run build` and publish directory `dist/`.
2. Ensure SPA rewrite fallback serves `/index.html` with `200` for valid routes (`/about`, `/rooms`, `/amenities`, `/gallery`, `/reviews`, `/contact`).
3. Confirm HTTPS certificate provisioning and `http://` → `https://` + `www` → apex redirects.
4. Set `Cache-Control` immutable headers on `/assets/*.js`, `/assets/*.css`, and long TTL on verified media files.
5. Re-run live smoke check across all 7 routes, Maps embed, WhatsApp/phone/email links, and Google Search Console sitemap submission.

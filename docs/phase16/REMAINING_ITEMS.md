# Phase 16 — Remaining Items Resolution Log

| Item from Phase 15 | Action Taken in Phase 16 | New Status | Details |
| :--- | :--- | :---: | :--- |
| Unknown-route fallback to Home (soft-404) | **Fixed in `src/App.tsx`** | **PASS** | Invalid paths now render a branded 404 screen (`docs/phase16/not_found_404_1440.png`) with `<meta name="robots" content="noindex, follow" />` and `<title>Page Not Found \| ISHANVI Hostel</title>`. Valid routes restore `index, follow` and canonical tags. |
| Missing `package-lock.json` / `npm audit` `ENOLOCK` | **Verified with `bun audit`** | **PASS** | Repository actively uses `bun.lock` (`71,166` B). Executed `bun audit v1.4.5`: **`No vulnerabilities found (checked 273 packages)`**. No duplicate lockfile added. |
| Google Maps online verification | **Verified live in Chromium** | **PASS** | `maps.google.com` returned `HTTP 301` → embed `HTTP 200` with full Ambegaon Bk map tiles rendered (`docs/phase16/contact_maps_online.png`). Owner flagged to verify postal code (`411066` website copy vs `411041` on Google's landmark pin). |
| Real-user INP measurement | **Documented (requires live traffic)** | **NOT VERIFIED** | Cannot be truthfully measured before live public traffic; install field RUM (e.g., Search Console CrUX / `web-vitals` reporting) after launch if desired. |
| Live domain `https://ishanvihostel.com/` | **Probed via `curl`** | **BLOCKED** | Domain does not resolve in DNS (`HTTP 000`). Awaits owner DNS configuration and approved production deployment. |
| Shared staging preview URL | **Probed via `curl`** | **PARTIAL** | `ais-pre-4d3bzsfxwcne4hrpgwdan5...run.app` returned `HTTP 404`; publish/share preview when owner is ready. |

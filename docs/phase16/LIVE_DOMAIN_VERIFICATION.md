# Phase 16 — Live Domain Verification

**Canonical Domain:** `https://ishanvihostel.com/`  
**Overall Live Domain Status:** **BLOCKED** (DNS does not currently resolve)

## Actual Live Probes Executed (2027-01-01)

| Probe | Result | Status |
| :--- | :--- | :---: |
| `https://ishanvihostel.com/` | `curl: (6) Could not resolve host: ishanvihostel.com` (`HTTP 000`) | BLOCKED |
| `https://www.ishanvihostel.com/` | `curl: (6) Could not resolve host: www.ishanvihostel.com` (`HTTP 000`) | BLOCKED |
| `http://ishanvihostel.com/` | `curl: (6) Could not resolve host: ishanvihostel.com` (`HTTP 000`) | BLOCKED |

## Checks Dependent on Live Domain DNS (Currently `NOT VERIFIED`)

Because `ishanvihostel.com` does not yet resolve publicly, the following **cannot** be marked PASS until DNS and production hosting are connected:

- Live HTTPS / TLS certificate validity
- Live `http://` → `https://` and `www.` → apex redirects
- Live fetched `robots.txt` and `sitemap.xml` from `https://ishanvihostel.com/`
- Live fetched canonical metadata and JSON-LD on production edge
- Live Google Search Console ownership verification & crawl test
- Live desktop/mobile checks across production CDN/network

*All equivalent checks already **PASS** against the local production `dist/` build in Chromium `155.0.8059.12` (see Phase 15 & Phase 16 reports).*

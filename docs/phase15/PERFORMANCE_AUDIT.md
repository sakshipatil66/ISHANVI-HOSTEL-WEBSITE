# Phase 15 — Performance & Core Web Vitals Audit

**Status:** PASS (Lab CWV measured in real Chromium; field INP `NOT VERIFIED`)

## Real Chromium Lab Measurements (`/` production `dist/` build)

| Metric | Desktop `1440×900` | Mobile `390×844` | Reference Threshold | Status |
| :--- | :---: | :---: | :---: | :---: |
| TTFB | `11 ms` | `4 ms` | `< 800 ms` | PASS |
| FCP | `888 ms` | `608 ms` | `< 1800 ms` | PASS |
| LCP | `1492 ms` | `928 ms` | `< 2500 ms` | PASS |
| CLS | `0.0076` | `0.0000` | `< 0.1` | PASS |
| DOM Interactive | `27 ms` | — | — | PASS |
| Load Complete | `164 ms` | — | — | PASS |
| Max Event Duration (synthetic) | `552 ms` | — | Field INP `< 200 ms` | NOT VERIFIED (lab synthetic only) |

*Note: Local static server latency is near-zero; live CDN/network RTT will add to TTFB/FCP/LCP in production.*

## Resource Transfer Summary on `/` (`1440×900`)

| Type | Requests | Transfer Bytes |
| :--- | :---: | :---: |
| JS (incl. async Three.js on desktop) | 7 | `2,936,991` B |
| WebM videos | 5 | `3,039,432` B |
| JPG images | 3 | `1,004,260` B |
| CSS | 1 | `208,804` B |
| JPEG logo | 1 | `109,996` B |
| Fonts CSS (`fonts.googleapis.com`) | 1 | `1,139` B |

## Three.js Lazy-Load & `≥768px` Restriction Verification

| Context | `vendor-three` Loaded | `ThreeAmbientCanvas` Loaded | Status |
| :--- | :---: | :---: | :---: |
| `1440×900` normal motion | `true` (async) | `true` (async) | PASS |
| `768×1024` tablet | `true` (async) | `true` (async) | PASS |
| `390×844` mobile | `false` | `false` | PASS |
| `375×812` mobile | `false` | `false` | PASS |
| `1440×900` `reducedMotion: 'reduce'` | `false` | `false` | PASS |

- `dist/index.html` contains **`0`** `<modulepreload>` references to `vendor-three` or `ThreeAmbientCanvas`.
- Initial app chunk (`index-_qo7rcLp.js`) remains **`699 KB`** raw (Phase 13 optimization preserved).

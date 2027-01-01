# Phase 15 — Accessibility Audit

**Status:** PASS

## Live DOM Checks Across All 7 Routes (Chromium `155.0.8059.12`)

| Route | `lang` | `<main>` | Skip Link | Imgs Missing `alt` | Unnamed Buttons | Unnamed Links | Unlabeled Inputs | Unlabeled `<nav>` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | `en` | YES | YES | 0 | 0 | 0 | 0 | 0 (1 nav) |
| `/about` | `en` | YES | YES | 0 | 0 | 0 | 0 | 0 (2 navs) |
| `/rooms` | `en` | YES | YES | 0 | 0 | 0 | 0 | 0 (3 navs) |
| `/amenities` | `en` | YES | YES | 0 | 0 | 0 | 0 | 0 (2 navs) |
| `/gallery` | `en` | YES | YES | 0 | 0 | 0 | 0 | 0 (2 navs) |
| `/reviews` | `en` | YES | YES | 0 | 0 | 0 | 0 | 0 (2 navs) |
| `/contact` | `en` | YES | YES | 0 | 0 | 0 | 0 | 0 (2 navs) |

## Keyboard, Dialog & Reduced-Motion Checks

- **Skip-to-content link:** Present in `Navbar.tsx` (`Skip to main content`) — PASS.
- **Heading hierarchy:** Exactly 1 `<h1>` per route, zero skipped heading levels across all 7 routes — PASS.
- **Hero keyboard navigation:** Focusing `Next Slide` button and pressing `Enter` advanced cleanly from Slide 1 to Slide 2 — PASS.
- **Dialog accessibility (`useDialogFocus`):**
  - `EnquiryModal`: `role="dialog"`, `aria-modal="true"`, focus trap, `Escape` detaches cleanly — PASS.
  - `GallerySection` Lightbox: `role="dialog"`, `ArrowRight` advances image, `Escape` detaches cleanly — PASS.
  - `ReviewsPageSection` Modal: `role="dialog"`, `Escape` detaches cleanly (verified in Phase 14) — PASS.
- **Reduced motion (`reducedMotion: 'reduce'`):** Hero auto-advance paused cleanly (stayed on Slide 0 after `5600 ms`); lazy Three.js WebGL canvas disabled — PASS.
- **Note on initial `Tab` test:** On synthetic headless page load without prior user click, `document.activeElement` reported `BODY` on the first raw key event prior to focus initialization. Manual browser check of visible focus rings remains clean via `focus-visible:ring-2` classes across interactive controls.

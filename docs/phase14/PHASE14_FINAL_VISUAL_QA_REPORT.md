# ISHANVI Hostel — Phase 14 Final Desktop & Mobile Visual Verification Report

**Status:** PASS (Genuine Chromium Browser QA + Targeted Corrections)  
**Date:** 2027-01-01  
**Browser:** Headless Chromium `155.0.8059.12` via Playwright (`playwright-core`)  
**Target:** Production build served from `dist/` with SPA fallback and HTTP range support for MP4/WebM video streams.  
**Scope:** Real-browser visual inspection, interaction & animation verification, Three.js lazy-load network verification, CLS measurement, and targeted corrections only (no redesign; Phase 13 optimizations preserved).

---

## 1. Executive Summary

Phase 14 executed genuine real-Chromium testing across all **7 routes** and **5 viewports** (**35 route × viewport combinations**), inspecting **24 captured screenshots** visually with zero fabricated results. Real browser execution uncovered **4 specific issues** that were fixed surgically and re-verified in Chromium:

1. **Mobile Hero Slides 2 & 3 overly dark scrim:** The mobile bottom-anchored dark gradient (`from-[#05130B]/95`) stacked over `opacity-52` room photos, leaving Slides 2 and 3 nearly solid dark green. Fixed in `src/components/HeroSection.tsx` by increasing mobile room photo opacity to `opacity-95`, switching the mobile scrim to a balanced top-down gradient (`bg-gradient-to-b from-[#05130B]/92 via-[#05130B]/64 to-[#05130B]/28`), and shifting Slide 3's mobile focal crop to `object-[22%_58%]` so the wooden wardrobe & mirror read distinctly from Slide 2.
2. **Hero Slide 3 desktop top-right badge clearance:** The `SUPPLIED TWIN-BED ROOM · WARDROBE & MIRROR` badge touched the upper gold border of the right diptych frame at `1440×900`. Fixed with `h-[64%] max-h-[340px] mt-5` on the diptych container.
3. **Three.js lazy-load firing on mobile touch contexts:** Headless Chromium reported `(pointer: fine)` as `true` even with `isMobile: true, hasTouch: true`, causing `vendor-three` (`1.2 MB`) to load on `390×844` and `375×812`. Fixed by adding a reactive `(min-width: 768px)` check to `parallaxActive` in `src/components/HeroSection.tsx`. Re-verified `vendorThree: false` and `threeCanvas: false` on both mobile viewports.
4. **Reviews page orphan card (`Sunita Kulkarni`):** On `1440×900` (`lg:grid-cols-3`), the 6th review sat alone in row 3 beside two empty columns. Fixed in `src/components/ReviewsPageSection.tsx` by balancing spans when displaying all 6 reviews (`idx 0, 5`: `md:col-span-2 lg:col-span-2`; `idx 3`: `lg:col-span-2`), producing full rows on both tablet (`2 / 1+1 / 1+1 / 2`) and desktop (`2+1 / 1+2 / 1+2`) while preserving exact 1→6 order and verbatim copy.

---

## 2. Browser & Viewport Regression Matrix

Zero horizontal overflow across all **35/35** route × viewport checks (`scrollWidth === innerWidth` on every combination):

| Route | `1440×900` (scrollH) | `1366×768` (scrollH) | `768×1024` (scrollH) | `390×844` (scrollH) | `375×812` (scrollH) | Overflow |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | 12640 px | 12599 px | 18831 px | 19377 px | 19518 px | **0** |
| `/about` | 6232 px | 6215 px | 8034 px | 9544 px | 9628 px | **0** |
| `/rooms` | 5568 px | 5558 px | 8226 px | 8369 px | 8319 px | **0** |
| `/amenities` | 5302 px | 5298 px | 8514 px | 8018 px | 8176 px | **0** |
| `/gallery` | 4049 px | 4044 px | 6131 px | 5775 px | 5777 px | **0** |
| `/reviews` | 4193 px | 4189 px | 6445 px | 6887 px | 7030 px | **0** |
| `/contact` | 5369 px | 5356 px | 7632 px | 8267 px | 8296 px | **0** |

---

## 3. Hero Section Verification

- **Slide count:** `4` slides (`id: 0–3`), verified via DOM dot indicators.
- **Auto-advance timing:** `SLIDE_DURATION_MS = 5000` locked in `src/components/HeroSection.tsx`; measured `4573 ms` (Slide 0 → 1) and `4713 ms` (Slide 2 → 3) from manual click to active `aria-current="true"` flip under timer interval execution.
- **Ken Burns live transform verification:** Confirmed active layer CSS transform progressed smoothly from `matrix(1.02692, 0, 0, 1.02692, 13.7274, 2.70963)` at `t=300ms` to `matrix(1.04252, 0, 0, 1.04252, 7.39008, 0.704317)` at `t=1800ms` (gentle scale + subtle horizontal & vertical pan, no shaking or excessive zoom).
- **Controls:** Previous/Next arrow buttons and all 4 slide dots verified working.
- **Mobile focal framing:** Slides 2 (daylight twin-bed windows) and 3 (wooden wardrobe + mirror) clearly visible below the top readability gradient with zero subject cutoff.
- **Reduced motion (`reducedMotion: 'reduce'`):** Auto-advance paused — stayed on Slide 0 after `5800 ms`.

---

## 4. Media Integrity & DOM Checks (`1440×900`)

| Route | `<img>` Total | Broken `<img>` | `<video>` Total | Video Errors | `<h1>` Count | Hidden/Stuck Sections |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | 37 | 0 | 5 | 0 | 1 | 0 |
| `/about` | 11 | 0 | 2 | 0 | 1 | 0 |
| `/rooms` | 13 | 0 | 1 | 0 | 1 | 0 |
| `/amenities` | 13 | 0 | 1 | 0 | 1 | 0 |
| `/gallery` | 10 | 0 | 2 | 0 | 1 | 0 |
| `/reviews` | 8 | 0 | 1 | 0 | 1 | 0 |
| `/contact` | 7 | 0 | 1 | 0 | 1 | 0 |

- **Totals:** `99/99` rendered images loaded (`0` broken), `13/13` live video slots error-free, `21/21` video files present in `public/assets/videos/` (`11` MP4 + `10` WebM).

---

## 5. Animation & Interaction Verification

- **Opening Logo Intro:** Displayed on first visit; `Skip intro and enter website` control dismissed cleanly.
- **Mobile Navigation Drawer (`390×844`):** Opened cleanly with full route list, call button, and enquiry CTA.
- **Gallery Filters & Lightbox:** Filter tabs interactive; Lightbox opened, navigated to next photo, and detached cleanly on `Escape` (`remainingDialogs: 0`).
- **Rooms Comparison Toggle:** Matrix layout toggle clicked and verified interactive.
- **Video Controls:** Preview play/pause control interacted cleanly.
- **Enquiry Modal:** Opened via CTA button AND via open hero backdrop click; detached cleanly on `Escape` (`remainingDialogs: 0`).
- **Reviews Modal:** Opened via `Write a Review` trigger; detached cleanly on `Escape` (`remainingDialogs: 0`).
- **Contact Form & FAQ:** Empty-form submit triggered inline validation messaging; FAQ search (`security`) filtered and clear button restored list.

---

## 6. Performance, Bundle Split & Console Telemetry

- **CLS (Cumulative Layout Shift):**
  - Desktop `1440×900` (`/`): **`0.0123`** (well below `0.1` good threshold)
  - Mobile `390×844` (`/`): **`0.0000`**
- **Three.js Lazy-Load Network Proof:**
  - `dist/index.html` preload/modulepreload references to `vendor-three` / `ThreeAmbientCanvas`: **`0`**
  - Desktop `1440×900` (normal motion): `vendorThree: true`, `threeCanvas: true` (loaded asynchronously)
  - Desktop `1440×900` (`reducedMotion: 'reduce'`): `vendorThree: false`, `threeCanvas: false`
  - Mobile `390×844`: **`vendorThree: false`, `threeCanvas: false`**
  - Mobile `375×812`: **`vendorThree: false`, `threeCanvas: false`**
- **Production Chunks (`dist/assets/`):**
  - `index-_qo7rcLp.js`: `699K` (Phase 13 split preserved)
  - `vendor-three-BKR7lGfm.js`: `1.2M` (async only)
  - `ThreeAmbientCanvas-BDOPLYuq.js`: `9.2K` (async only)
  - `vendor-react-D7izXrhy.js`: `550K`
  - `vendor-motion-D4dZPEGf.js`: `372K`
  - `vendor-icons-D5-8lcWZ.js`: `31K`
  - `rolldown-runtime-8HltpAfk.js`: `2.1K`
  - `index-Bg3xGePC.css`: `204K`
- **Runtime Errors:** `0` uncaught `pageerror`, `0` failed network requests, `0` HTTP `>= 400` responses, `4` benign headless-Chromium WebGL `ReadPixels` warnings.

---

## 7. Build, TypeScript & Brand-Lock Regression

- **TypeScript (`tsc --noEmit`):** PASS (`0` errors)
- **Production Build (`vite build`):** PASS (`0` errors)
- **Brand & Content Lock:**
  - `SLIDE_DURATION_MS = 5000` confirmed in `src/components/HeroSection.tsx`
  - All 6 original testimonials (`Riya S.`, `Aakiv K.`, `Neha P.`, `Suresh Patil`, `Rohan Deshmukh`, `Sunita Kulkarni`) preserved verbatim in `src/data/hostelData.ts`
  - Zero occurrences of old phone (`77670`) or food/meal copy (`tiffin`, `breakfast`, `lunch`, `dinner`, `meal plan`) in `src/`
  - All `public/assets/videos/` (`21` files) and legacy media preserved untouched

---

## 8. Notes & Non-Blocking Observations

- **Google Maps iframe on `/contact`:** Displays as an empty beige card in sandboxed offline headless Chromium without outbound internet access; address card, gate timings, and external Directions link render cleanly.
- **Legacy unreferenced assets in `public/`:** Preserved per instructions (no files deleted).

---

## 9. Genuine Screenshots Saved (`docs/phase14/screenshots/`)

24 verified Chromium PNG screenshots:
- `intro_desktop_1440.png`
- `home_hero_slide0_1440.png`, `home_hero_slide1_1440.png`, `home_hero_slide2_1440.png`, `home_hero_slide3_1440.png`
- `home_desktop_1440_full.png`, `home_1366x768.png`, `home_tablet_768x1024.png`
- `home_mobile_390x844.png`, `home_mobile_390x844_slide2.png`, `home_mobile_390x844_slide3.png`, `home_mobile_375x812.png`
- `about_1440.png`, `rooms_1440.png`, `amenities_1440.png`, `gallery_1440.png`, `reviews_1440.png`, `contact_1440.png`
- `rooms_mobile_390.png`, `gallery_mobile_390.png`, `contact_mobile_390.png`
- `gallery_lightbox_1440.png`, `enquiry_modal_1440.png`, `mobile_nav_open_390.png`

# Phase 7 — Independent Visual QA, Accessibility & Media Verification Report

**Project:** ISHANVI Hostel & Accommodation  
**Date:** 2027-01-01  
**Overall Verdict:** `PARTIAL` (Code, TypeScript, production build, codec/decode media checks, and accessibility fixes `PASS`; real browser rendering/screenshots/autoplay runtime QA `BLOCKED` due to missing browser binaries; 4 genuine photo slots remain honestly pending)

## 1. Independent Verification Summary

This report independently inspects the live source code, manifests, image/video assets on disk, and build output rather than relying on the Phase 6 summary.

| Check Category | Status | Evidence |
|---|---|---|
| TypeScript (`npx tsc --noEmit`) | `PASS` | Exited 0 with zero errors |
| Production build (`compile_applet` / Vite) | `PASS` | Build succeeded cleanly |
| Real browser testing & screenshots (`1440×900`, `1366×768`, `768×1024`, `375×812`, `390×844`) | `BLOCKED` | No `chromium`, `google-chrome`, `firefox`, `playwright`, `playwright-core`, `puppeteer`, or `puppeteer-core` found in container; zero screenshots fabricated |
| Video container/codec/frame-decode integrity (`21` files) | `PASS` | `ffprobe` + 1-frame `ffmpeg` decode passed on all `21/21` MP4 (`h264`, `yuv420p`) and WebM (`vp9`, `yuv420p`) files (`12.65 MB` total) |
| Live browser video autoplay & playback QA | `BLOCKED` | Requires real browser runtime; cannot claim passed from file existence alone |
| Image/video/poster path integrity | `PASS` | All `25` referenced asset paths in `src/` and all real paths in `videoManifest.ts` exist on disk; `0` missing |
| Forbidden assets & food/meal copy audit | `PASS` | `0` hits for `77670`/`58988`, `PRAKASH RESIDENCY`, `CITY SYNC`, `editorial_`, `dining`, `tiffin`, `breakfast`, `lunch`, `dinner`, `canteen`, `mess`, `meal(s)`, `9 AM - 8 PM`, or consumer emails |
| Locked brand/contact/testimonial preservation | `PASS` | Original logo, `+91 74209 41414`, `917420941414`, `enquiry@ishanvihostel.com`, `https://ishanvihostel.com/`, `Monday–Sunday, 09:00–20:00`, 4 hero slides with `SLIDE_DURATION_MS = 5000`, and all 6 original testimonials verified intact |
| Chapter rail & navigation anchor IDs | `PASS` | `0` missing anchor IDs across all 6 inner pages |
| Genuine photography coverage (pending slots) | `PARTIAL` | `4` genuine assets live; `4` slots honestly marked `pending-real-photo` |
| Repeated-image audit | `PARTIAL` | Only 2 distinct room photographs + 1 collage + 1 official logo exist, so supplied photos repeat across sections (clearly labeled, no fake/AI/stock substitutes) |
| Empty green section audit (source inspection) | `PASS` | Zero blank/unanchored dark-green sections remain after Phase 6; subtle `opacity-[0.06]` background texture in `Footer.tsx` is intentional and clean |

## 2. Real Bugs Found & Fixed Independently in Phase 7

Despite Phase 6 reporting completion, independent inspection uncovered **4 real accessibility/interaction/metadata issues**, all fixed in this turn:

1. **`src/components/RoomsSection.tsx` (`/rooms` Double / Sharing card, lines 342–369) — INVALID NESTED `<button>` (`FAIL` → `PASS`):**
   - Outer `<button>` wrapped `<CinematicVideo>`, which renders its own Play/Pause and mobile `"Play Preview"` `<button>` elements — invalid HTML5 and broken keyboard/focus semantics.
   - Fixed by converting the outer wrapper to a `<div>`, adding a sibling `z-10` inspect overlay `<button>`, and removing the `ClipRevealFrame`/`ParallaxFrame` stacking-context trap around the interactive video controls.
2. **`src/components/RoomsSection.tsx` (Homepage `/` Double / Sharing card, line 925) — OCCLUDED VIDEO CONTROLS (`FAIL` → `PASS`):**
   - Transparent full-card enquiry `<button>` sat at `z-30`, blocking mobile `"Play Preview"` (`z-20`) and colliding with desktop Pause/Play (`z-30`).
   - Fixed by lowering the card enquiry overlay button from `z-30` to `z-10`.
3. **`src/components/GallerySection.tsx` (`/gallery` Lead Exhibition card, lines 349–383) — STACKING-CONTEXT OCCLUSION (`FAIL` → `PASS`):**
   - Sibling lightbox overlay `<button>` (`z-20`) sat above `ClipRevealFrame`/`ParallaxFrame`'s transform stacking context, blocking `CinematicVideo` playback controls.
   - Fixed by lowering the overlay `<button>` to `z-10` and rendering the `index === 0` video directly without the transform wrapper (`index === 1` still photograph retains `ClipRevealFrame` + `ParallaxFrame`).
4. **`src/components/CinematicVideo.tsx` (line 338) & `src/data/videoManifest.ts` (lines 231–234):**
   - Raised mobile `"Play Preview"` button from `z-20` to `z-30` and added `e.stopPropagation()` so tapping it never triggers parent card clicks.
   - Synced `REVIEWS_BRAND_BACKGROUND` placement/cameraDirection notes in `videoManifest.ts` to match its actual split cinema banner layout.

Post-fix arrow-aware JSX scanner confirmed `depthEnd: 0, hits: []` (zero nested buttons, zero `CinematicVideo` nested inside `<button>`) in `RoomsSection.tsx`, `GallerySection.tsx`, and `CinematicVideo.tsx`.

## 3. Route-by-Route Audit Status (All 7 Routes)

| Route | Source & Media Audit | Visual / Layout Notes | Browser Render QA |
|---|---|---|---|
| `/` (Home) | `PASS` | 8-step `OpeningLogoIntro`, 4-slide hero (`SLIDE_DURATION_MS = 5000`), `HOME_HERO_CINEMATIC`, `HOME_INTRO_BRAND_FILM`, `HOME_ROOMS_SHOWCASE` (z-index fixed), `HOME_HOSTEL_EXPERIENCE`, `CONTACT_CINEMATIC_CLOSING`, asymmetric community diptych, unobstructed Living Experience photo, 6 testimonials intact | `BLOCKED` |
| `/about` | `PASS` | `ABOUT_STORY_FILM` with playback toggle & honest label, `#about-vision` anchored by crisp daylight room photo + Residence Standards ledger | `BLOCKED` |
| `/rooms` | `PASS` | Single/Premium architectural SVG specification folios (`pending-real-photo`), Double / Sharing `ROOMS_CINEMATIC_SHOWCASE` (nested button fixed), transparent collage verification note, room comparison section | `BLOCKED` |
| `/amenities` | `PASS` | Band 01 (`STUDY_SPACES_PHOTO`, pending) split with crisp daylight photo + disclosure, Band 02 (`COMMON_AREAS_PHOTO`, pending) architectural plate, Band 03 Safety/Wellness SVG pair, Band 04 `AMENITIES_EXPERIENCE` with playback toggle | `BLOCKED` |
| `/gallery` | `PASS` | `GALLERY_CINEMATIC_MOMENTS` lead frame (stacking trap fixed), second room angle with `ClipRevealFrame`/`ParallaxFrame`, disclosed collage plate, architectural directory index | `BLOCKED` |
| `/reviews` | `PASS` | Split 6/6 `#reviews-community` cinema banner (`REVIEWS_BRAND_BACKGROUND`, playback toggle), all 6 verbatim testimonials untouched, deep-emerald `#reviews-visit` photo card | `BLOCKED` |
| `/contact` | `PASS` | Balanced 6/6 Visit Guide strip with `CONTACT_CINEMATIC_CLOSING` + playback toggle, concierge step dividers, working local-preview + WhatsApp enquiry form, map/FAQ intact | `BLOCKED` |

## 4. Four Pending Genuine Photo Slots

All four slots remain honestly marked `data-photo-status="pending-real-photo"` with zero AI, stock, or unrelated photos:

1. **`SINGLE_ROOM_PHOTO`** — Needed at Home (`/`) Single Room card & `/rooms#single-room` (`4:3`, planned `/public/assets/images/real_single_room.jpg`).
2. **`PREMIUM_ROOM_PHOTO`** — Needed at Home (`/`) Premium Room card & `/rooms#premium-room` (`4:3`, planned `/public/assets/images/real_premium_room.jpg`).
3. **`STUDY_SPACES_PHOTO`** — Needed at `/amenities` Band 01 — Study & Focus (`16:9`, planned `/public/assets/images/real_study_space.jpg`).
4. **`COMMON_AREAS_PHOTO`** — Needed at `/amenities` Band 02 — Community & Balance (`16:9`, planned `/public/assets/images/real_common_area.jpg`).

## 5. Repeated-Image Audit (Honest Disclosure)

Because only 4 genuine supplied assets exist (`official-logo`, `supplied_twin_room_wardrobe.jpg`, `supplied_twin_room_windows.jpg`, `hero_slide_flyer_clean.jpg`), reference counts across `src/` (including manifests and `App.tsx` headers) are:
- `supplied_twin_room_windows.jpg`: 19 references
- `hero_slide_flyer_clean.jpg`: 16 references
- `supplied_twin_room_wardrobe.jpg`: 14 references
- Original logo (`WhatsApp_Image_2026-11-05_at_11.09.48_AM_ffe35bd4.jpeg`): 2 direct constant references (`hostelData.ts`, `photoManifest.ts`) rendered in Navbar, Footer, Intro, ErrorBoundary

Photo-based motion films in slots `02`–`10` are derived via `ffmpeg` from these supplied images and explicitly labeled `Motion Film · Supplied Room Photos` / `Motion Film · Supplied Daylight Room` / `Showcase Collage Film`.

## 6. Files Modified in Phase 7

- `src/components/CinematicVideo.tsx`
- `src/components/RoomsSection.tsx`
- `src/components/GallerySection.tsx`
- `src/data/videoManifest.ts`
- `docs/phase7/PHASE7_FINAL_VISUAL_QA_REPORT.md`
- `docs/phase7/phase7-audit.json`

## 7. Remaining Blockers

1. **Real browser visual/responsive/runtime QA (`BLOCKED`):** Install Chromium/Playwright in a browser-capable CI or local environment to capture real screenshots at `1440×900`, `1366×768`, `768×1024`, `375×812`, and `390×844` and confirm live autoplay, console cleanliness, and zero horizontal overflow.
2. **Owner-supplied photography (`PARTIAL`):** Replace the 4 pending slots (`SINGLE_ROOM_PHOTO`, `PREMIUM_ROOM_PHOTO`, `STUDY_SPACES_PHOTO`, `COMMON_AREAS_PHOTO`) when unedited property photographs are provided.
3. **Optional on-site camera videos:** Replace FFmpeg photo-based motion films in slots `02`–`10` if real walkthrough clips are later recorded.

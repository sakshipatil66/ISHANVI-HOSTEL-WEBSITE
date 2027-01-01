# ISHANVI Hostel & Accommodation — Phase 11 Final Visual QA, Responsive Testing & Cinematic Polish Report

**Date:** 2027-01-01  
**Environment:** Real headless Chromium (`HeadlessChrome/155.0.8059.12`) via Chrome DevTools Protocol (CDP) against the production Vite build (`dist/`), served locally over HTTP with byte-range video streaming.  
**Build & TypeScript:** `npm run build` (`compile_applet`) **PASS** · `tsc --noEmit` (`lint_applet`) **PASS**.

---

## 1. Routes & Viewports Tested

All **7 routes** were audited across all **5 viewports** (**35 route × viewport combinations**):

| Routes | Viewports |
| :--- | :--- |
| `/`, `/about`, `/rooms`, `/amenities`, `/gallery`, `/reviews`, `/contact` | `1440×900` (desktop), `1366×768` (laptop), `768×1024` (tablet), `390×844` (mobile), `375×812` (small mobile) |

**Automated Checks Across All 35 Runs:**
- Horizontal overflow (`scrollWidth > innerWidth`): **0**
- Console errors: **0**
- Runtime exceptions: **0**
- Network failures (`status >= 400` / failed fetches): **0**
- Video playback errors: **0**
- Bounding-box collisions (video controls vs. badges, hero badge vs. H1): **0**
- Broken images after eager decode across all 7 routes: **0**
- Old phone (`77670`) hits: **0**
- Food/meal copy hits: **0**
- Forbidden / AI-modified photo references: **0**

> Note on initial navbar check: `1366×768` reported `h: 66` on desktop nav links because link containers stretch vertically inside the `66px` sticky header. Visual inspection of `lap1366_home_hero.png` confirmed all 7 links sit cleanly on a single horizontal line with zero wrapping or clipping.

---

## 2. Actual Bugs Found & Fixed (Verified in Re-Captured Screenshots)

Visual inspection of real desktop, laptop, tablet, and mobile PNG screenshots uncovered **3 real visual/copy issues**, all fixed in source and re-verified after rebuilding:

1. **Duplicate caption on Premium Room card (`/src/components/RoomsSection.tsx`)**
   - *Before:* Bottom-left overlay on `#premium-room` rendered `"Confirm on visit · Confirm on visit"` because `ROOMS_DATA[2].occupancy` and `ROOMS_DATA[2].dimensions` share the same string.
   - *Fix:* Guarded the overlay to render `"Upgraded Comfort Category"` when both match, and simplified `#single-room` to `"1 Resident (Private)"` with `"Confirm private unit on visit"`.
   - *Verified:* `verify_rooms_premium_1440.png` shows clean, non-duplicated copy.

2. **Tight mobile text clearance next to `Inspect Room` chip (`/src/components/RoomsSection.tsx`)**
   - *Before:* At `390×844`, the `#single-room` bottom-left subtitle (`right-32`) sat just ~2px from the `Inspect Room` button.
   - *Fix:* Increased right inset to `right-36 sm:right-40` and tuned mobile heading size (`text-base sm:text-xl`) and subtitle (`text-[10.5px] sm:text-[11px]`).
   - *Verified:* `verify_rooms_single_390.png` confirms comfortable spacing between caption and button.

3. **Hero Slide 0 badge provenance & contrast (`/src/components/HeroSection.tsx`)**
   - *Before:* Slide 0 (`HOME_HERO_CINEMATIC` reception-desk concept video) carried the label `'Motion Film · Supplied Room Photos'` with a lighter backdrop (`bg-[#07170E]/75`), which was slightly faint over the bright wall logo at `1366×768`.
   - *Fix:* Updated Slide 0 badge to `'Brand Film · Concept Preview'` and strengthened pill contrast to `bg-[#07170E]/92 border-[#DFB76C]/50 shadow-md`.
   - *Verified:* `verify_hero_slide0_1366.png` shows razor-sharp contrast over the playing video frame.

4. **Lowercase FAQ category label (`/src/components/FaqSection.tsx`)**
   - *Before:* Expanded FAQ items rendered `"Category: location"`.
   - *Fix:* Added Tailwind `capitalize` utility class (and `shrink-0` on icon) so it displays `"Category: Location"`.
   - *Verified:* `verify_contact_faq_1440.png`.

---

## 3. Functional Interaction Test Results (Real Chrome)

| Interaction | Result | Evidence |
| :--- | :--- | :--- |
| Opening Logo Intro (`Enter Website` skip) | **PASS** | Shown on fresh load, dismissed cleanly after click |
| Hero 4 slides & `5000ms` auto-advance | **PASS** | Slide 0 → Slide 1 auto-advanced; dots 1–4 switch cleanly with matching badges |
| Hero Next / Prev arrows | **PASS** | Wrapped Slide 3 → Slide 0 and back Slide 0 → Slide 3 |
| Video Play/Pause toggle | **PASS** | `HOME_INTRO_BRAND_FILM` flipped `aria-pressed` `false → true` and `video.paused` `false → true` |
| Gallery filters & Lightbox + Escape | **PASS** | Filter switched (`Rooms (3)`), lightbox opened and closed via CDP `Escape` key |
| Mobile nav drawer (`390×844`) | **PASS** | Opened cleanly (`aria-expanded="true"`), all 7 links + Call & Enquire CTAs visible |
| Contact form validation & submission | **PASS** | Empty submit raised 3 field errors; valid fill produced local `ISH-` reference, WhatsApp, `mailto:`, and Copy button |
| Enquiry modal open, validate & Escape | **PASS** | Opened from Header, raised 4 validation errors on empty submit, closed via CDP `Escape` key |
| Footer contact links | **PASS** | 15 links, `tel:+917420941414`, `mailto:enquiry@ishanvihostel.com`, `wa.me/917420941414`, zero `77670` |

---

## 4. Video & Static Integrity Verification

- **Videos (`public/assets/videos/`):** **21/21** files verified by `ffprobe` (`12.65 MB` total, `0` corrupt; H.264/yuv420p MP4 + VP9/yuv420p WebM). All **10 live slots** decoded cleanly (`readyState: 4`, `0` video errors) in real Chromium.
- **Official logo:** Unaltered file verified at `public/assets/aistudio/WhatsApp_Image_2026-11-05_at_11.09.48_AM_ffe35bd4.jpeg`.
- **Chapter rail anchors:** **25/25** `PAGE_CHAPTER_RAILS` IDs verified in codebase (`single-room`, `sharing-room`, `premium-room` bound dynamically via `ROOMS_DATA`; `amenities-lifestyle` bound via `LifestyleStorySection` default prop).
- **Testimonials:** **6/6** verbatim entries preserved (`Riya S.`, `Aakiv K.`, `Neha P.`, `Suresh Patil`, `Rohan Deshmukh`, `Sunita Kulkarni`).
- **Locked brand invariants:** `#102A1C`, `#FDFBF7`, `#DFB76C`, `Playfair Display`, `Plus Jakarta Sans`, `+91 74209 41414`, `917420941414`, `enquiry@ishanvihostel.com`, `https://ishanvihostel.com/`, `Monday–Sunday, 09:00–20:00`, `SLIDE_DURATION_MS = 5000`.

---

## 5. Browser Status & Cleanup

Temporary QA scripts and screenshot artifacts (`.qa_shots`, `/tmp/phase11_shots`, `/tmp/phase11_*.mjs`) were removed after inspection. No source assets were altered, no code was pushed to GitHub, and no production deployment was performed.

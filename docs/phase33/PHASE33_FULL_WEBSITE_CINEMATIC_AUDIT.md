# Phase 33 — Full Website Cinematic Motion & Visual Quality Audit

**Project:** ISHANVI Hostel & Accommodation (`Ambegaon Bk, Pune`)  
**Audit Date:** 2027-01-02  
**Mode:** Strictly READ-ONLY (zero application source edits, package installs, commits, pushes, or deployments)  
**Scope:** All 7 routes — `/` (Home), `/about`, `/rooms`, `/amenities`, `/gallery`, `/reviews`, `/contact`  
**Preservation Lock:** The completed Phase 32 Hero (`src/components/HeroSection.tsx`) is **locked and untouched**. This report does **not** propose changes to the Hero, brand identity, testimonials, contact info (`+91 74209 41414`), genuine supplied photography, food/meals omission, or backend/database architecture.

---

## 1. Executive Summary

The ISHANVI Hostel site already has a strong visual foundation: a cohesive **forest-green (`#07170E`, `#0D2518`, `#102A1C`, `#1B3B2B`), ivory (`#FDFBF7`, `#FAF6EE`, `#F4EFE6`), and gold (`#DFB76C`, `#C5A059`, `#856626`)** palette, paired **Playfair Display + Plus Jakarta Sans** typography, honest photography disclosures, global `<MotionConfig reducedMotion="user">` (`src/App.tsx:421`), and a rich suite of Framer Motion (`motion` v12) primitives in `src/lib/motion.ts` and `src/components/CinematicReveal.tsx`.

Live Playwright verification across all 7 routes at **desktop (`1440×900`)** and **mobile (`375×812`)** confirmed:
- **0 broken images** across all routes on desktop and mobile.
- **0 horizontal overflow** (`scrollWidth <= innerWidth`) across all 14 viewport/route checks.
- **0 console errors and 0 console warnings**.
- **All active `<video>` elements reached `readyState: 4`**.

However, the audit uncovered **specific high-impact issues** across motion continuity, image/video cropping, pointer-driven React re-renders, dead code/assets, and mobile GPU load:

1. **Critical Asset & Brand Film Mismatch (`src/data/filmStoryboard.ts:61`):** `BrandFilmChapters` Scene 01 still plays the old nearly static 4.0s clip (`Sunlight_moving_across_wooden_wall_b964331c_65ab8b2d.mp4`) instead of the dynamic 8.0s Phase 32 reception film (`Girl_in_modern_hostel_reception_d5ff9c6e_2b0eecc2.mp4`). `src/data/videoManifest.ts:8` also retains a stale comment referencing the old clip.
2. **Severe Live Aspect-Ratio Cropping Bugs:**
   - **Home Gallery (`src/components/GallerySection.tsx:592–599`, Desktop `1440×900`):** Two landscape twin-room photos are stretched into `287×334` (`0.86:1` portrait) tiles, causing **`2.09×`** cropping on `supplied_twin_room_windows_enhanced.jpg` (`1376×768`) and **`1.74×`** on `supplied_twin_room_wardrobe_enhanced.jpg` (`1264×848`).
   - **`/about` Mobile Interlude (`src/components/EditorialInterlude.tsx:27`, Mobile `375×812`):** `home_hostel_experience.webm` (`1280×550`, ultra-wide `2.33:1`) fills a tall `375×699` (`0.54:1`) background container → **`4.34×`** crop distortion (~77% horizontal loss).
   - **Home Collage Crop (Desktop `1440×900`):** One `hero_slide_flyer_clean.jpg` (`1376×768`) renders at `277×247` (`1.12:1`) → **`1.60×`** distortion; **4–5 other `object-cover` slots** sit around `1.33×–1.35×` due to `4:3` frames holding `16:9` JPEGs.
3. **Pointer Re-Render Hotspot (`src/components/TiltCard.tsx`):** Calls `useState` (`setTransform`, `setGlarePos`) on every `mousemove` event, re-rendering the entire card subtree on every pixel of pointer movement across 10+ sections.
4. **Heavy Dead Code & Unused Assets:**
   - `src/components/ThreeAmbientCanvas.tsx` (327 lines) + `three` (`^0.188.0`) / `@types/three` are **completely unused**.
   - `HeroArchitecturalCanvas` in `src/components/BrandedArchitecturalPanel.tsx:322–591` (~270 lines) is **completely unused**.
   - `src/index.css` carries **200+ lines of dead Hero CSS** (`.hero-sun-sweep*`, `.hero-shadow-drift`, `.hero-sun-motes`, `.hero-wall-glow`, `.hero-signage-halo`, `.hero-vignette-deep`, `.hero-light-ray*`, `.hero-glass-bar`, `.hero-shell*`, `.animate-hero-lens-sweep`, `.animate-hero-progress`).
   - **`53 of 86` files (`25.93 MB` out of `45.88 MB`, 56.5%)** in `public/assets/` are unreferenced anywhere in `src/` or `index.html`.
   - `hero_slide_flyer_clean.jpg` is **679.1 KB** for `1376×768` (~**5.2×** heavier than `supplied_twin_room_windows_enhanced.jpg` at 129.2 KB for the exact same pixel dimensions).
5. **Motion Polish Gaps:** Several sub-sections enter statically without reveal rhythm (footer ambient layer, `PageHeader` bottom spec strip, `/gallery` directory rows, `/rooms` verification split photo, `HomeResidentProfilesSection` chapters 02–03, `HomeCommunityBand` bottom photos, `HomeLivingExperienceSection` tall plate + inline stats, `FaqSection` search/filter row), and `.cinema-video-kb-a`/`.cinema-video-kb-b` are **not** disabled on mobile coarse-pointer devices in `src/index.css:477–488`.

---

## 2. Live Runtime Telemetry Summary (Playwright)

| Route | Viewport | Scroll Height | Horizontal Overflow | Visible `<img>` | Broken `<img>` | Cropping > 1.25× | Active `<video>` (readyState 4) |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| `/` (Home) | `1440×900` | `13,368px` | No | 25 | 0 | **7 hits** (worst: **`2.09×`**, **`1.74×`**, **`1.60×`**) | Hero dual-deck (`1280×720`, 2×) + `contact_cinematic_closing.webm` (`1280×720`) |
| `/` (Home) | `375×812` | **`20,630px`** | No | 25 | 0 | 5 hits (`1.33×–1.34×`) | Hero dual-deck + `home_rooms_showcase.webm` (`960×720`) + `home_hostel_experience.webm` (`1280×550`) + `contact_cinematic_closing.webm` (`1280×720`) |
| `/about` | `1440×900` | `6,222px` | No | 8 | 0 | 0 | `about_story_film.webm` (`960×720` in `523×403`) + `home_hostel_experience.webm` (`1280×550` in `1440×543`) |
| `/about` | `375×812` | `9,611px` | No | 8 | 0 | 1 hit (`1.33×`) | `home_hostel_experience.webm` (**`1280×550` in `375×699` → `4.34×` crop**) |
| `/rooms` | `1440×900` | `5,558px` | No | 11 | 0 | 0 | `rooms_cinematic_showcase.webm` (`960×720` in `684×427`) |
| `/rooms` | `375×812` | `8,298px` | No | 11 | 0 | 0 | `rooms_cinematic_showcase.webm` (`960×720` in `341×212`) |
| `/amenities` | `1440×900` | `5,292px` | No | 9 | 0 | 0 | 0 |
| `/amenities` | `375×812` | `8,162px` | No | 9 | 0 | 0 | 0 |
| `/gallery` | `1440×900` | `4,039px` | No | 8 | 0 | 0 | 0 |
| `/gallery` | `375×812` | `5,797px` | No | 8 | 0 | 0 | 0 |
| `/reviews` | `1440×900` | `4,128px` | No | 6 | 0 | 0 | `reviews_brand_background.webm` (`1280×550` in `606×338` → `1.30×`) |
| `/reviews` | `375×812` | `7,015px` | No | 6 | 0 | 0 | `reviews_brand_background.webm` (`1280×550` in `341×220` → **`1.50×`**) |
| `/contact` | `1440×900` | `5,294px` | No | 5 | 0 | 0 | `contact_cinematic_closing.webm` (`1280×720` in `642×361`) |
| `/contact` | `375×812` | `8,233px` | No | 5 | 0 | 0 | `contact_cinematic_closing.webm` (`1280×720` in `361×203`) |

> **Note:** Live console returned `Total messages: 4 (Errors: 0, Warnings: 0)` (only React DevTools info notice).

---

## 3. Route-by-Route Findings

### 3.1 Home (`/`) — `13,368px` desktop / `20,630px` mobile
- **Hero (`src/components/HeroSection.tsx`):** **LOCKED & PRESERVED (Phase 32).** Verified smooth dual-deck `0.95s` crossfade on the 8.0s `Girl_in_modern_hostel_reception_d5ff9c6e_2b0eecc2.mp4`, bottom seam eliminated on desktop and mobile. Do not modify.
- **Brand Film Chapters (`src/components/BrandFilmChapters.tsx`, `src/data/filmStoryboard.ts`):**
  - Good `<AnimatePresence mode="sync">` cross-dissolve between chapters.
  - **Issue (P0):** Scene 01 (`scene-01-reception`, `filmStoryboard.ts:61`) still loads the older, nearly static 4.0s clip (`Sunlight_moving_across_wooden_wall_b964331c_65ab8b2d.mp4`) rather than the dynamic 8.0s reception footage. Scenes 02–06 honestly show static photo previews with Ken Burns fallback (`.cinema-video-kb-a`).
- **Home Rooms (`src/components/RoomsSection.tsx:791–975`):**
  - Strong asymmetric 7-col dark emerald lead feature + 5-col ivory stacked cards (`01 Single`, `03 Premium`).
  - Lead card wraps `TiltCard` (triggers pointer re-renders) and uses `CinematicVideo` (`HOME_ROOMS_SHOWCASE`, `960×720` inside `aspect-[16/10]`, mild vertical crop).
  - Right-hand `Single` & `Premium` cards lack `ClipRevealFrame` / subtle image parallax on enter, and use `aspect-[16/9]` with `object-cover` (`object-[76%_center]` for the collage — cuts left side of collage!).
- **Home Gallery (`src/components/GallerySection.tsx:580–669`):**
  - **Critical Crop Bug (P1):** On desktop (`md:col-span-6` / `md:col-span-3` / `md:col-span-3`), both twin-bed room photos stretch vertically via `md:aspect-auto md:min-h-[300px]` to match the 6-col collage height (`334px`), resulting in **`287×334` portrait boxes** (`2.09×` and `1.74×` horizontal cropping!).
  - Bottom 2-column hairline overview strip (`HOME_ARCH_TILES`, lines 636–661) enters statically with zero stagger or reveal animation.
- **Home Supporting Sections:**
  - `HomeLivingExperienceSection.tsx`: Nice `ClipRevealFrame` + `MaskedWordReveal`, **but** tall room photo lacks `ParallaxFrame`, and inline stats (`24×7`, `3 Types`, lines 116–129) appear with no settle/reveal animation.
  - `HomeResidentProfilesSection.tsx`: `ClipRevealFrame` is only on Feature 01; Chapters 02 & 03 use plain `y: 20` fade-up, and the collage uses `object-[76%_center]` (heavy crop on one angle).
  - `HomeCommunityBand.tsx`: Top diptych uses `ClipRevealFrame`; bottom two photos lack curtain reveal or `ParallaxFrame`.
  - `HomeSafetySection.tsx`: Good KYC checklist animation; dark warden panel background photo (`opacity-[0.16]`) is static inside `TiltCard`; footer CTA (`Schedule a Family Walkthrough →`, line 217) lacks hover arrow slide.
  - `TestimonialsSection.tsx`: Strong directional slide (`createDirectionalSlideVariants(20)`) + swipe support; bottom counter/dot row (`Showing 3 of N`, lines 263–287) has no reveal; ambient photo (`opacity-[0.14]`, line 125) is static.
  - `LocationSection.tsx`: Good proximity row slide-ins and fixed-height lazy Google Maps `<iframe>` (zero CLS).
  - `FaqSection.tsx`: Combines Framer Motion `layout` on every row (line 176) with `AnimatePresence` `height: 0 → 'auto'` (double layout animation can feel slightly jittery on mobile); search box & category pills have no entrance reveal.
  - `BottomCtaSection.tsx`: Heavy stacked ambient effects (`animate-aura-slow` 26s rotation + `animate-float-slow` badge + `TiltCard` + `ParallaxDepthOffset` + `card-gold-sheen` + blur-3xl orb).
- **Mobile Page Length Note:** Home reaches **`20,630px` (`~25` viewport heights)** at `375×812`. Tightening vertical padding slightly and deferring heavy offscreen ambient animations will noticeably improve perceived speed and scroll comfort on phones.

### 3.2 About (`/about`) — `6,222px` desktop / `9,611px` mobile
- **Strengths (`src/components/AboutSection.tsx`):** Best editorial choreography on the site — arched `CinemaIrisReveal` + `ParallaxFrame` + opposing `ParallaxDepthOffset` inset card, `MaskedWordReveal`, `GoldRuleDraw`, `EditorialDivider`, `MagneticButton`, and standalone Showcase & Concept Clarity diptych (`ClipRevealFrame` left/right + `CinematicVideo`).
- **Issues:**
  - **Critical Mobile Video Crop (`src/components/EditorialInterlude.tsx:27`):** `home_hostel_experience.webm` (`1280×550`, `2.33:1`) sits behind tall mobile text at **`375×699` (`4.34×` crop!)**.
  - **Minor Motion Gaps:** Deep-emerald Vision band photo (`AboutSection.tsx:414–421`) uses simple `y: 16` + hover scale with no `ClipRevealFrame`/`ParallaxFrame`; the Residence Standards `<dl>` rows (lines 448–465) enter together without stagger; the closing pull-quote strip (`Arrange a Visit`, lines 473–487) is completely static.
  - `TiltCard` wraps the main arched photo (causes pointer re-renders over `CinemaIrisReveal` + `ParallaxFrame`).
  - `PageHeader.tsx` bottom spec strip (lines 400–441) enters statically.
  - Three simultaneous `blur-3xl` floating gradient orbs (`animate-float-ambient` / `animate-float-slow`, lines 56, 57, 128).

### 3.3 Rooms (`/rooms`) — `5,558px` desktop / `8,298px` mobile
- **Strengths (`src/components/RoomsSection.tsx:164–787`):** Clean alternating showcase, quick-jump pill bar with smooth scroll (respects `prefersReduced`), rich keyboard/touch lightbox with directional slide + `layoutId` preview zoom + `useDialogFocus`, open 3-column hairline inclusions band, and study/storage diptych using `ClipRevealFrame` + `ParallaxFrame`.
- **Issues:**
  - **Motion Gaps:**
    - Quick-jump category nav bar (lines 169–183) has no entrance stagger.
    - Lead Single & Premium room image frames (lines 204–210, 361–367) have hover zoom only — no `ClipRevealFrame` or subtle scroll parallax like the Study & Storage cards below them.
    - Double / Sharing room card uses `TiltCard` around `CinematicVideo` (`rooms_cinematic_showcase.webm`, `960×720` in `aspect-[16/10]`, mild vertical crop).
    - `Verify In Person` deep-emerald banner (lines 427–465) animates `ClipRevealFrame` on the collage photo, while the right-hand copy enters flatly as one block.
  - **Visual Consistency:** Single/Premium use `rounded-full` `Inspect Room` pills (`bg-[#102A1C]/92`) while Double/Sharing uses `rounded-sm` (`bg-[#07170E]/80`) — minor shape/opacity inconsistency within the same page.
  - **Lightbox Note:** The Rooms lightbox (line 638) renders inline at `z-50` inside `<section>`, unlike Gallery's lightbox which uses `createPortal(..., document.body)` at `z-[90]` (`GallerySection.tsx:673–687`). Consider matching the portal/`z-[90]` pattern so fixed headers/rails never risk stacking conflicts.
  - **Performance:** 5 `TiltCard` instances on `/rooms` trigger React re-renders on hover movement.

### 3.4 Amenities (`/amenities`) — `5,292px` desktop / `8,162px` mobile
- **Strengths (`src/components/AmenitiesSection.tsx`):** Clean open 4×2 hairline-ruled architectural index with subtle hover tint and icon scale; alternating full-bleed deep-emerald / warm-ivory spotlight bands; Band 04 uses `ClipRevealFrame` + `TiltCard` + `card-gold-sheen`.
- **Issues:**
  - **Motion Gaps:**
    - Band 01 (`Study & Focus`, lines 161–178) and Band 02 (`Community & Balance`, lines 262–279) room photos use plain parent `y: 22` fade-up with no `ClipRevealFrame` or `ParallaxFrame`.
    - Band 03 (`Safety` & `Wellness` ledger rows, lines 315–327, 358–370) render all 4 rows simultaneously with no row stagger.
    - Band 04 section heading (`Everyday Upkeep & Practical Living`, lines 377–389) enters statically with no `MaskedWordReveal`/`GoldRuleDraw`.
    - Intro strip (`RESIDENCE HIGHLIGHTS`, lines 132–143) animates `MaskedWordReveal` + `GoldRuleDraw`, while its supporting `<p>` has no reveal.
  - **Image Reuse & Cropping:** Band 02 (`Community & Balance`, line 265) crops `hero_slide_flyer_clean.jpg` with `object-cover object-[76%_center]` (consistent disclosure label, though `object-contain` avoids cutting half the collage).
  - **Performance:** Decorative `opacity-[0.18]` / `opacity-[0.14]` static background photos in Band 03 + 2 `TiltCard` wrappers in Band 04.

### 3.5 Gallery (`/gallery`) — `4,039px` desktop / `5,797px` mobile
- **Strengths (`src/components/GallerySection.tsx:328–578`):** Cleanest dedicated subpage — `layoutId` active category pill, asymmetric 7/5 exhibition with `ClipRevealFrame` + `ParallaxFrame`, full-width disclosed collage plate using `object-contain` (zero distortion!), and a **portaled (`z-[90]`)** lightbox with drag/swipe, keyboard nav (`ArrowLeft`/`ArrowRight`/`Home`/`End`), preloading adjacent frames, and thumbnail auto-scroll.
- **Issues:**
  - **Motion Gaps:**
    - The 4-row `Branded Residence Directory` (lines 522–576) has zero entrance stagger/reveal.
    - Category filter pills (lines 295–324) jump in statically on page load.
    - Collage plate (`03`, lines 405–460) lacks `ClipRevealFrame` on the image container.
  - **Performance:** 2 `TiltCard` wrappers with `depth3d={true}` over `ClipRevealFrame` + `ParallaxFrame` + `motion.img layoutId`. That's 4 nested transform/clip contexts inside a pointer-re-rendering component — prime simplification candidate.
  - **Honest Note:** On `/gallery`, switching category filter to `Rooms` displays the exact same 3 assets (`supplied_twin_room_windows`, `supplied_twin_room_wardrobe`, `hero_slide_flyer_clean`), and line 489 duplicates `supplied_twin_room_wardrobe_enhanced.jpg` immediately below the collage (honestly labeled as an architectural study).

### 3.6 Reviews (`/reviews`) — `4,128px` desktop / `7,015px` mobile
- **Strengths (`src/components/ReviewsPageSection.tsx`):** Balanced emerald scorecard + 2×2 hairline highlights ledger, split cinema community banner, `layoutId` category tabs, `AnimatePresence mode="popLayout"` card filtering, accessible session-preview submission modal with `useDialogFocus`, and warm editorial visit invitation strip.
- **Issues:**
  - **Video Aspect Ratio Mismatch:** `reviews_brand_background.webm` (`1280×550`, `2.33:1`) sits inside `aspect-[16/9]` on mobile (`341×220` → **`1.50×`** crop) and `606×338` on desktop (`1.30×` crop). Changing the container aspect ratio or using a 16:9 crop/source resolves this cleanly.
  - **Performance:** `AnimatePresence mode="popLayout"` wraps 6+ `TiltCard` items with `layout={!prefersReduced}` AND `useState` mousemove re-renders. Filtering while hovering triggers simultaneous layout projection + React pointer re-renders.
  - **Motion Gaps:**
    - Filter tabs row (`All Reviews`, `Student Scholars`, etc., lines 300–339) has no entrance reveal.
    - Bottom `Visit In Person` photo (`supplied_twin_room_wardrobe_enhanced.jpg`, lines 480–486) has hover scale only — no `ClipRevealFrame` / subtle scroll parallax.
    - Star rows inside review cards render statically (could use a subtle fade, avoiding distracting bounce).

### 3.7 Contact (`/contact`) — `5,294px` desktop / `8,233px` mobile
- **Strengths (`src/components/ContactSection.tsx`):** Crisp 3-step Visit Guide with `ClipRevealFrame` + `ParallaxFrame` + `CinematicVideo` (`contact_cinematic_closing.webm`, well-matched `1280×720` in `aspect-[16/9]`), stepped item reveals, emerald concierge desk panel, inline validation + ARIA live announcements, smooth `AnimatePresence mode="wait"` local-prepared handoff state, and `MagneticButton` CTA.
- **Issues:**
  - **Motion Gaps:**
    - Concierge desk `<dl>` rows (`Call`, `Email`, `Location`, `Visiting Hours`, lines 350–408) enter as one static block instead of gentle row stagger.
    - Note `LocationSection` / `FaqSection` / `BottomCtaSection` also appear on `/contact` (inheriting findings from §3.1).
  - **Minor Visual Polish:** The `Showcase Collage Film` badge on `CONTACT_CINEMATIC_CLOSING` (`top-2.5 right-2.5`, line 259) is slightly tighter than sibling badges (`top-3.5 right-3.5`).

### 3.8 Shared Chrome & Modals
- **`Navbar.tsx`:** Good `layoutId` hover pill + active underline + mobile drawer morph. **Minor issue:** Header height switches `h-16` → `h-14` via `transition-all duration-300` on scroll, which animates layout height (minor layout/paint cost). Prefer `transform`/padding or GPU-friendly shrink with `transition-[background-color,box-shadow,border-color]` + fixed height wrapper.
- **`Footer.tsx`:** Clean dark emerald layout. Ambient background photo uses `opacity-[0.06] blur-[3px]` (mild extra GPU blur layer on dark backdrop, static); footer columns lack gentle staggered reveal.
- **`OpeningLogoIntro.tsx`:** Reads `window.matchMedia('(prefers-reduced-motion: reduce)')` **once** in `useState` instead of Framer Motion's reactive `useReducedMotion()`, uses `rAF` to animate SVG `<circle r="...">` + CSS `mask: url(#ishanvi-iris-mask)` + `filter: blur(6px)` medallion glow + inline particle `animation: pulse`. Worth streamlining for low-end mobile smoothness and reactive reduced-motion support.
- **`App.tsx` (lines 465–499):**
  - Route transition `<motion.div>` animates `clipPath: 'inset(0% 0% 1.2% 0%)'` over the **entire `13,368px`–`20,630px` Home page**, which can cause expensive full-page paint/compositing on route enter. Switch to pure `opacity` + tiny `y` transform.
  - Route-entry gold curtain sweep (`fixed top-0 inset-x-0 h-[3px] z-[60]`) sits in the **exact same `top-0 h-[3px] z-[60]` slot** as `ScrollProgress` — briefly overlapping visually during route switches.
- **`EnquiryModal.tsx`:** Well-crafted! Reactive `useReducedMotion()`, `useDialogFocus` trap, `max-h-[92dvh]` mobile-safe sheet, clean `AnimatePresence` transitions on form/success/errors. No issues found.

---

## 4. Existing Animation Inventory

### 4.1 Installed Libraries (`package.json`)
| Package | Version | Status | Notes |
| :--- | :---: | :--- | :--- |
| `motion` | `^12.23.24` | **Active** | Primary animation engine (wrapped globally with `<MotionConfig reducedMotion="user">` in `src/App.tsx:421`) |
| `lucide-react` | `^0.546.0` | **Active** | Crisp icon interactions |
| `three` + `@types/three` | `^0.188.0` | **UNUSED** | Only imported inside unreferenced `src/components/ThreeAmbientCanvas.tsx` (327 lines) |

> **Recommendation:** Do **not** install any new animation libraries. `motion` v12 + CSS keyframes already cover every cinematic transition needed.

### 4.2 Core Motion Modules
- **`src/lib/motion.ts` (137 lines):** Shared easing (`LUXURY_EASE`), viewport triggers (`VIEWPORT_CONFIG`), directional slide variant factory (`createDirectionalSlideVariants`).
- **`src/components/CinematicReveal.tsx` (1,012 lines):** Reusable primitives — `ParallaxFrame`, `ParallaxDepthOffset`, `ClipRevealFrame`, `CinemaIrisReveal`, `ChapterLabel`, `EditorialDivider`, `GoldRuleDraw`, `MaskedWordReveal`, `MagneticButton`, veil/background drift wrappers.
- **`src/components/TiltCard.tsx` (96 lines):** Pointer 3D tilt + glare (**refactor needed** — uses `useState` on `mousemove`).
- **`src/components/CinematicVideo.tsx` (398 lines):** Viewport-aware video player with poster fallback, playback toggle, mobile tap-to-play, and `.cinema-video-kb-a`/`.cinema-video-kb-b` Ken Burns CSS animation.
- **`src/components/ScrollProgress.tsx` (55 lines):** Fixed top `3px` gold reading progress bar (`z-[60]`).
- **`src/components/OpeningLogoIntro.tsx` (430 lines):** One-shot SVG iris reveal intro.
- **`src/components/CinemaAtmosphere.tsx` (27 lines):** Subtle global atmospheric layer.

### 4.3 CSS Animations (`src/index.css`)
- **Active:** `.animate-float-slow`, `.animate-float-ambient`, `.animate-aura-slow`, `.animate-bg-drift`, `.animate-bg-drift-alt`, `.animate-veil-drift`, `.cinema-video-kb-a`, `.cinema-video-kb-b`, `.card-gold-sheen`.
- **Mobile suppression gap (`src/index.css:477–488`):** Disables float/aura/bg-drift/veil-drift under `max-width: 767px` / `pointer: coarse`, **but omits `.cinema-video-kb-a` and `.cinema-video-kb-b`** (only suppressed under `prefers-reduced-motion`).
- **Dead / Unreferenced CSS (`200+ lines` in `src/index.css`):** `.hero-shell`, `.hero-shell-tall`, `.hero-glass-bar`, `.animate-hero-progress`, `.hero-light-ray`, `.hero-light-ray-delayed`, `.animate-hero-lens-sweep`, `.hero-sun-sweep`, `.hero-sun-sweep-secondary`, `.hero-shadow-drift`, `.hero-sun-motes`, `.hero-wall-glow`, `.hero-signage-halo`, `.hero-vignette-deep`, `.animate-float-delay`.

### 4.4 Counters & Statistics Check
- No animated numeric counters currently exist anywhere. Display numbers (`01`–`06`, `24×7`, `3 Types`) are static editorial indices/labels.
- **Guideline:** Keep qualitative labels (`Prime`, `Wi-Fi`, `01`–`06`) static — no fabricated statistics or bouncy counters. Only apply a gentle fade/slide reveal to genuine inline figures (`24×7`, `3 Types`) in `HomeLivingExperienceSection.tsx`.

---

## 5. Image & Video Asset Audit

### 5.1 Active Images & Dimensions
| File | Dimensions (Aspect) | File Size | Primary Issues |
| :--- | :---: | :---: | :--- |
| `supplied_twin_room_windows_enhanced.jpg` | `1376×768` (`1.79:1`) | `129.2 KB` | **`2.09×` crop** in Home Gallery desktop (`287×334`); mild `1.33–1.34×` in `4:3` cards |
| `supplied_twin_room_wardrobe_enhanced.jpg` | `1264×848` (`1.49:1`) | `149.8 KB` | **`1.74×` crop** in Home Gallery desktop (`287×334`); `1.35×` in one Home card (`731×664`) |
| `hero_slide_flyer_clean.jpg` | `1376×768` (`1.79:1`) | **`679.1 KB`** | **~5.2× heavier** than windows photo at same dimensions; **`1.60×` crop** in one Home slot (`277×247`) and `object-[76%_center]` hides half of the collage on several cards |
| `hero_reception_poster.jpg` | `1280×720` (`1.78:1`) | `108.1 KB` | Used as Hero poster (Phase 32 locked; `1.44×` in 610px-tall desktop Hero — expected/fine since girl framing is verified) |

### 5.2 Active Videos (`ffprobe`)
| File | Codec / Res / FPS | Duration | Usage / Aspect Status |
| :--- | :---: | :---: | :--- |
| `Girl_in_modern_hostel_reception_d5ff9c6e_2b0eecc2.mp4` | H.264 `1280×720` @ 24fps | `8.00s` | Hero dual-deck (**LOCKED**). Should also power `BrandFilmChapters` Scene 01. |
| `Sunlight_moving_across_wooden_wall_b964331c_65ab8b2d.mp4` | H.264 `1280×720` @ 24fps | `4.00s` | **Outdated** — still used in `filmStoryboard.ts:61` Scene 01. |
| `about_story_film.mp4` / `.webm` | H.264 `960×720` (`4:3`) @ 24fps | `10.50s` | Good fit on `/about` desktop (`523×403`); mild crop on mobile `aspect-[16/10]`. |
| `rooms_cinematic_showcase.mp4` / `.webm` | H.264 `960×720` (`4:3`) @ 24fps | `10.08s` | Mild crop inside `aspect-[16/10]` (`684×427` desktop / `341×212` mobile). |
| `home_rooms_showcase.mp4` / `.webm` | H.264 `960×720` (`4:3`) @ 24fps | `8.21s` | Mild crop inside `aspect-[16/10]`. |
| `reviews_brand_background.mp4` / `.webm` | H.264 **`1280×550` (`2.33:1`)** @ 24fps | `9.92s` | **Mismatch:** `1.30×` desktop (`606×338`), **`1.50×` mobile** (`341×220`). |
| `home_hostel_experience.mp4` / `.webm` | H.264 **`1280×550` (`2.33:1`)** @ 24fps | `—` | **Severe mismatch on `/about` mobile:** **`4.34×` crop** (`375×699` tall text interlude). |
| `contact_cinematic_closing.mp4` / `.webm` | H.264 `1280×720` (`1.78:1`) @ 24fps | `8.21s` | Excellent fit in `aspect-[16/9]`. |
| `home_intro_brand_film.mp4` / `.webm` | H.264 `1280×720` (`1.78:1`) @ 24fps | `10.50s` | Clean 16:9 ratio. |

### 5.3 Storage Footprint (`public/assets/` = `45.88 MB` across `86` files)
- **Referenced in code:** `33` files (`19.95 MB`).
- **Unreferenced legacy/unused files:** **`53` files (`25.93 MB`, 56.5%):**
  - `public/assets/images`: 23 unused files (`14.32 MB`) — includes legacy AI-generated/draft images not used by the honest supplied-photo site.
  - `public/assets/aistudio`: 14 unused files (`8.92 MB`).
  - `public/assets/ref`: 3 unused files (`1.46 MB`).
  - `public/assets/rooms`: 13 unused files (`1.22 MB`).
- *Do not delete automatically without backup confirmation; treat as optional Phase 34/35 cleanup.*

### 5.4 Photo Repetition Context
Across the entire site, only 3 genuine room image assets exist (`supplied_twin_room_windows_enhanced.jpg`, `supplied_twin_room_wardrobe_enhanced.jpg`, `hero_slide_flyer_clean.jpg`). All disclosures are honest and accurate. Avoid adding synthetic AI replacements; instead, use clean framing (`object-contain` for the collage, matching aspect ratios for the two real photos) and distinct editorial crops (`object-center`, `object-[22%_center]`, `object-[30%_center]`) so repetition feels intentional rather than cropped.

---

## 6. Prioritized Recommendations & Exact Files

### P0 — High-Value Visual & Continuity Fixes (Low Risk)
1. **Update Brand Film Scene 01 to the dynamic Phase 32 reception video** (fixes outdated 4.0s clip & stale docs):
   - `src/data/filmStoryboard.ts` (line 6, 61)
   - `src/data/videoManifest.ts` (lines 8–9 stale comment)
2. **Fix severe live image/video cropping bugs:**
   - `src/components/GallerySection.tsx` (lines 582–624): Give desktop Home Gallery tiles matching landscape ratios (e.g., `aspect-[4/3]` or `aspect-[16/10]` with balanced grid rows/heights) instead of `md:aspect-auto md:min-h-[300px]` portrait stretching (`2.09×` / `1.74×`).
   - `src/components/EditorialInterlude.tsx` (line 27): Constrain/reframe the ultra-wide `1280×550` background video on mobile (or swap mobile/tall interlude to poster/16:9 `supplied_twin_room_windows_enhanced.jpg` / `aspect-[16/9]` header band) to eliminate the **`4.34×`** crop on `/about` mobile.
   - `src/components/ReviewsPageSection.tsx` (line 274): Match video container ratio more closely to `reviews_brand_background` (`1280×550`) or crop source to `16:9` to eliminate `1.50×` mobile crop.
   - Home `hero_slide_flyer_clean.jpg` `1.60×` crop + collage `object-[76%_center]` slots: switch collage cards to `object-contain` on `#F6F1E7` where both angles matter (`HomeCommunityBand.tsx`, `HomeResidentProfilesSection.tsx`, `RoomsSection.tsx:362`, `AmenitiesSection.tsx:265`).

### P1 — Performance & Smoothness Upgrade (Medium Impact, Low Risk)
3. **Eliminate `mousemove` React re-renders in `TiltCard`:**
   - `src/components/TiltCard.tsx`: Replace `useState` (`setTransform`, `setGlarePos`) with Framer Motion `useMotionValue` + `useSpring` (or direct DOM ref style updates via `rAF`). Keep visual effect identical while cutting pointer render churn across 10+ components to **zero React re-renders**.
   - `src/components/GallerySection.tsx`: Remove redundant `depth3d={true}` stacking over `ClipRevealFrame` + `ParallaxFrame` + `layoutId`.
4. **Fix `App.tsx` route-transition `clipPath` & overlapping `z-[60]` bar:**
   - `src/App.tsx` (lines 465–499): Replace full-page `clipPath` inset animation on `<motion.div>` with pure `opacity` + small `y` offset; offset or unify the top gold sweep bar with `ScrollProgress`.
5. **Re-compress `hero_slide_flyer_clean.jpg` (`679.1 KB` → ~`150–180 KB`)** preserving exact `1376×768` dimensions and pixel sharpness.
6. **Suppress `.cinema-video-kb-a`/`.cinema-video-kb-b` on mobile coarse-pointer devices** if battery/GPU savings are desired, and verify `Navbar.tsx` height transition avoids layout thrash on scroll.

### P2 — Cohesive Cinematic Motion Polish Across All 7 Routes (Low Risk)
7. **Add restrained, uniform reveal choreography to currently static sub-blocks** (using existing `ClipRevealFrame`, `ParallaxFrame`, `GoldRuleDraw`, `MaskedWordReveal`, and subtle `opacity + y: 14` staggers — **no bounce, no heavy zoom**):
   - `src/components/PageHeader.tsx` (bottom spec strip lines 400–441 + sub-ledgers).
   - `src/components/HomeLivingExperienceSection.tsx` (tall photo `ParallaxFrame` + subtle reveal on `24×7` / `3 Types`).
   - `src/components/HomeResidentProfilesSection.tsx` (`ClipRevealFrame` on Chapters 02–03).
   - `src/components/HomeCommunityBand.tsx` (subtle reveal/parallax on bottom two photos).
   - `src/components/HomeSafetySection.tsx` (arrow hover slide on line 217 CTA).
   - `src/components/TestimonialsSection.tsx` (reveal on bottom `Showing 3 of N` + dot indicator bar).
   - `src/components/AboutSection.tsx` (Vision band photo `ClipRevealFrame` + staggered Residence Standards `<dl>` + closing quote reveal).
   - `src/components/RoomsSection.tsx` (stagger quick-jump nav, `ClipRevealFrame` on Single/Premium hero frames, unify `Inspect Room` pill radius across all 3 cards, portal Rooms lightbox to `document.body` at `z-[90]` to match Gallery).
   - `src/components/AmenitiesSection.tsx` (`ClipRevealFrame` on Band 01 & 02 images, row stagger on Band 03 `<dl>`, `MaskedWordReveal` on Band 04 heading).
   - `src/components/GallerySection.tsx` (staggered reveal on 4-row `Branded Residence Directory` + collage plate `ClipRevealFrame`).
   - `src/components/ReviewsPageSection.tsx` (reveal on filter tab bar + `ClipRevealFrame` on `Visit In Person` photo).
   - `src/components/ContactSection.tsx` (stagger on concierge `<dl>` rows + align badge padding on `CONTACT_CINEMATIC_CLOSING`).
   - `src/components/FaqSection.tsx` (simplify double `layout` + `height: 'auto'` animation to prevent jitter on mobile + subtle entrance on search/filter bar).
   - `src/components/Footer.tsx` (gentle column stagger + remove unnecessary `blur-[3px]` on static `opacity-[0.06]` ambient image).
   - `src/components/OpeningLogoIntro.tsx` (replace one-time `matchMedia` state with reactive `useReducedMotion()`).

### P3 — Dead Code & Bundle Hygiene (Optional Cleanup)
8. **Remove unused code & dependency** (only after owner approval):
   - Delete `src/components/ThreeAmbientCanvas.tsx` (327 lines) and uninstall unused `three` + `@types/three` from `package.json`.
   - Remove unused `HeroArchitecturalCanvas` export (`src/components/BrandedArchitecturalPanel.tsx:322–591`).
   - Strip 200+ lines of dead Hero CSS classes from `src/index.css` (keep `.hero-*` only if still referenced — verified **zero** JSX usages).
   - Archive/remove 53 unreferenced files (`25.93 MB`) in `public/assets/` after confirming backups.
9. **Trim Home mobile scroll fatigue (`20,630px`):** Gently tighten mobile section spacing tokens in `src/index.css` (`section-space` / `section-space-lg`) without hiding content.

---

## 7. Risk & Performance Assessment

| Change Group | Visual Risk | Perf Benefit | Regression Risk | Notes |
| :--- | :---: | :---: | :---: | :--- |
| P0: Film Scene 01 + Aspect-Ratio Crop Fixes | Very Low | Medium | Low | Directly eliminates `4.34×`, `2.09×`, `1.74×`, `1.60×` cropping |
| P1: `TiltCard` refactor + `App.tsx` `clipPath` + JPEG re-compress | None | **High** | Low | Zero React re-renders on hover; faster first paint; smoother transitions |
| P2: Uniform Motion Reveals + Portal Lightbox + FAQ easing | Low | Low–Med | Low | Reuses existing `motion` v12 primitives; zero new packages |
| P3: Dead Code / `three` / Unused Assets | None | Medium (bundle/repo) | Very Low | Strictly verified zero imports; keep backup before deleting media |

---

## 8. Proposed Implementation Order (When Approved)

1. **Batch 1 (P0 — Continuity & Cropping):** Update `filmStoryboard.ts` Scene 01 + `videoManifest.ts` comment; fix Home Gallery `2.09×`/`1.74×` cropping; fix `/about` mobile `4.34×` interlude video crop; fix `/reviews` video ratio & collage framing.
2. **Batch 2 (P1 — Smoothness & Perf):** Refactor `TiltCard.tsx` to `useMotionValue`/`useSpring`; replace `App.tsx` full-page `clipPath` route transition & resolve overlapping `z-[60]` bar; compress `hero_slide_flyer_clean.jpg`.
3. **Batch 3 (P2 — Route-by-Route Cinematic Polish):** Apply restrained reveals across `PageHeader`, Home bands, `AboutSection`, `RoomsSection` (plus portaled `z-[90]` lightbox & badge consistency), `AmenitiesSection`, `GallerySection`, `ReviewsPageSection`, `ContactSection`, `FaqSection`, `Footer`, and `OpeningLogoIntro`.
4. **Batch 4 (P3 — Optional Cleanup):** Remove unused `ThreeAmbientCanvas.tsx` + `three`, unused `HeroArchitecturalCanvas`, dead Hero CSS in `index.css`, and archive unused `public/assets/` files.
5. **Final Verification:** Re-run Playwright across all 7 routes (`1440×900` & `375×812`) to confirm zero cropping > `1.35×`, zero console errors, smooth motion, and **Phase 32 Hero completely unchanged**.

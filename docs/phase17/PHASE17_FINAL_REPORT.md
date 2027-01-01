# ISHANVI Hostel — Phase 17 Final Report
**Hero Animation Stabilization + Cinematic Background Video Integration**

## 1. Root Cause of Hero Animation Shaking
Four verified compounding causes produced visible jitter, shimmer, and micro-shake in the homepage Hero section:
1. **3D perspective tilt + `preserve-3d` + `clipPath` raster thrashing (`src/components/HeroSection.tsx`):** The outer background container applied `perspective: 1200px` with mouse-driven `rotateX`/`rotateY` and `transformStyle: 'preserve-3d'`, while each child slide simultaneously animated `clipPath: inset(...)` alongside `opacity`, `scale`, and percentage `x`/`y` shifts. Tilting full-bleed raster images/videos across subpixel planes while re-clipping every frame caused stair-stepping and shimmering.
2. **Double-competing Ken Burns animations on Slide 1 (`HeroSection.tsx` + `CinematicVideo.tsx`):** Slide 1 passed `kenBurns={true}` to `<CinematicVideo>` (running CSS `.cinema-video-kb-a` at `16s infinite alternate`) while `HeroSlideLayer` simultaneously animated Framer Motion `scale: 1.02 → 1.062` + `y` drift over `5.4s`, creating transform conflict and a snap when the video switched to `canplay`.
3. **Competing infinite vertical bobbing on Slides 3 & 4 desktop plates (`HeroSection.tsx`):** The framed twin-bed plate on Slide 3 (`y: [-4, 4, -4]`, `8s`) and both diptych plates on Slide 4 (`y: [-3, 4, -3]`, `7.5s` and `y: [4, -4, 4]`, `8.5s`) bobbed continuously while the parent slide zoomed/panned.
4. **Duration mismatch, percentage drifts, and foreground copy shift (`HeroSection.tsx`):** `scale`/`y` animated over `5.4s` and `x` over `5.2s` against `SLIDE_DURATION_MS = 5000`, using percentage string translations (`1.15%`, `0.7%`), while mouse counter-parallax shifted the foreground `h1`/CTA container (`±4px`/`±3px`). Additionally, inside `CinematicVideo.tsx`, the poster `<img>` lacked explicit positioning above the `absolute` `#0A1D12` pulse sheen.

## 2. Exact Files Modified
- `/src/components/HeroSection.tsx`
  - Removed `perspective: '1200px'`, `rotateX`, `rotateY`, and `transformStyle: 'preserve-3d'`; switched desktop fine-pointer parallax to flat 2D GPU-composited `x: ±6px`, `y: ±4px`, `scale: 1.025`.
  - Removed `clipPath` animations and percentage `x`/`y` drifts from `HeroSlideLayer`; standardized on pure compositor-only `opacity` (`0.85s`) + gentle monotonic `scale` (`1.00 ↔ 1.032` for image slides, `1.00 → 1.018` for the video slide) aligned exactly to `SLIDE_DURATION_MS / 1000` (`5.0s`) with `backfaceVisibility: 'hidden'` and dynamic `willChange: isActive ? 'transform, opacity' : 'auto'`.
  - Disabled duplicate CSS Ken Burns on Slide 1 (`kenBurns={false}` on `<CinematicVideo>`).
  - Removed infinite vertical `y` bobbing on Slide 3 single-framed plate and Slide 4 dual-diptych plates (converted back to crisp static `<div>` plates while preserving Phase 14 dimensions, badge clearance, and mobile focal framing).
  - Anchored the foreground Hero text & CTA container stably (zero mouse drift, `0px` shift across hover and slide transitions).
- `/src/components/CinematicVideo.tsx`
  - Added `relative z-[1]` to the poster `<img>` and `z-[2]` to the `<video>` element so the poster always paints cleanly above the loading pulse placeholder with zero flash.

## 3. Video Asset Creation Status
- **No new AI-generated 1080p video was fabricated**, because no genuine on-site `1920×1080` camera footage is present in the repository and inventing hostel architecture would misrepresent the real property.
- Existing verified Slide 1 (`HOME_HERO_CINEMATIC`) video files in `public/assets/videos/` were preserved and stabilized with `muted`, `loop`, `playsInline`, `autoPlay`, `preload="auto"`, and `hero_slide_flyer_clean.jpg` poster fallback.
- A production-ready `1920×1080` H.264/VP9/mobile filming and drop-in replacement specification is saved in `/docs/phase17/HERO_VIDEO_PRODUCTION_SPEC.md`.
- Slides 2, 3, and 4 continue using their genuine existing photographs untouched.

## 4. Existing Hero Video File Specs (Verified via `ffprobe` & `ffmpeg`)
| File | Codec | Resolution | FPS | Duration | Size | Bitrate | Motion Check |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `public/assets/videos/hero_cinematic_loop.mp4` | H.264 High (`yuv420p`) | `1280×720` | `30` | `10.000s` | `1,251,989` B (`1.2 MB`) | `1,001,591` bps | `270/300` unique frames; PSNR `0s→5s = 17.27 dB`, `0s→9s = 20.11 dB` |
| `public/assets/videos/hero_cinematic_loop.webm` | VP9 Profile 0 (`yuv420p`) | `1280×720` | `30` | `10.000s` | `840,091` B (`821 KB`) | `672,072` bps | Matched desktop loop served to Chromium |
| `public/assets/videos/hero_cinematic_mobile.mp4` | H.264 Main (`yuv420p`) | `960×540` | `30` | `10.000s` | `590,697` B (`577 KB`) | `472,557` bps | Matched lightweight mobile loop served at `375×812` |

## 5. Desktop & Mobile Real-Chromium QA Results
Tested freshly built `dist/` using real Chromium headless shell (`155.0.8059.12`) with HTTP Range support:
- **Motion Stability (`1440×900`):** Monotonic Slide 1 scale progression (`1.00325 → 1.00536 → 1.00918 → 1.01419 → 1.01684` over `0–3000ms`), `zeroClipPath: true`, `zeroPerspective: true`, `zeroPreserve3d: true`, `zeroMatrix3d: true`.
- **Plate Stability:** Slide 3 framed plate `transform: none`; Slide 4 diptych plates `["none", "none"]`.
- **Text & CTA Stability:** `h1` mouse delta `0px / 0px`, slide-transition delta `0px / 0px`; `Explore Rooms` CTA mouse delta `0px / 0px`, slide-transition delta `0px / 0px`.
- **Slider Timing & Controls:** `4` dots verified; auto-advance `0 → 1` measured **`5048 ms`** (target `5000 ms`); Next arrow, Previous arrow, and keyboard `ArrowRight` all verified.
- **Video & Fallback:**
  - Desktop `1440×900`: `hero_cinematic_loop.webm`, `playing`, `muted: true`, `loop: true`, `playsInline: true`, `preload: auto`, `readyState: 4`, `1280×720`, `error: null`.
  - Mobile `375×812`: `hero_cinematic_mobile.mp4`, `playing`, `muted: true`, `loop: true`, `playsInline: true`, `readyState: 4`, `960×540`, `error: null`.
  - Simulated network failure (MP4/WebM aborted): cleanly switched to `data-video-state="poster-kenburns"`, `<video>` removed, `hero_slide_flyer_clean.jpg` poster complete (`naturalWidth: 1376`).
  - Reduced motion (`prefers-reduced-motion: reduce`): auto-advance paused after `5800 ms`, `scale` frozen at `1`, autoplay video disabled.
- **Core Web Vitals & Three.js Gate:**
  - Desktop `1440×900`: Initial LCP **`1336 ms`**, CLS **`0`**, Three.js lazy chunk loaded = `true`.
  - Mobile `375×812`: LCP **`940 ms`**, CLS **`0`**, Three.js lazy chunk loaded = `false`.
- **All 7 Routes (`/`, `/about`, `/rooms`, `/amenities`, `/gallery`, `/reviews`, `/contact`):** Desktop & Mobile both passed `1` `<h1>`, `0` broken images, `0` video errors, `0` horizontal overflow, `0` console/page/local-HTTP errors.
- **Screenshots Captured (`docs/phase17/screenshots/`):**
  - `hero_slide0_1440.png`, `hero_slide1_1440.png`, `hero_slide2_1440.png`, `hero_slide3_1440.png`
  - `hero_slide0_mobile_375x812.png`, `hero_slide2_mobile_375x812.png`, `hero_slide3_mobile_375x812.png`
  - All visually inspected: clean contrast, sharp framing, preserved Phase 14 mobile brightness & Slide 4 desktop badge clearance.

## 6. TypeScript & Production Build Results
- `tsc --noEmit` (`lint_applet`): **PASS** (0 errors).
- `vite build` (`compile_applet`): **PASS** (compiled cleanly).

## 7. Remaining Blockers
1. **Owner-supplied `1920×1080` real hostel footage:** Currently Slide 1 displays a `1280×720` Concept Preview clip rather than true filmed `1920×1080` property footage. Replace using `/docs/phase17/HERO_VIDEO_PRODUCTION_SPEC.md` when filmed.
2. **Pre-existing external DNS / deployment blockers (from Phase 16):** `https://ishanvihostel.com/` remains unresolved in DNS and staging/shared deployment awaits owner approval (no push/merge/deploy performed in Phase 17).
3. **Owner confirmation of postal code (`411066` vs `411041`)** noted in Phase 16 remains open.

# ISHANVI Hostel — Phase 18 Report
**AI Cinematic Hero Video Generation & Integration (Blocked on External Veo / Flow Generation)**

## 1. Status Summary
- **Video Generation Status:** **Unavailable in this runtime** (`GEMINI_API_KEY`: not set; `GOOGLE_API_KEY`: not set; no video-generation tool available). Per Phase 18 Section 5, **no fake MP4 files, placeholder clips, or disguised static pans were created**, and **Slides 3 & 4 were not swapped to unverified videos**.
- **Hero Architecture Status:** **100% preserved** — zero code changes made to `HeroSection.tsx`, `videoManifest.ts`, contact details, WhatsApp, email, admin, or backend integrations. All Phase 14, 15, 16, and 17 improvements remain intact.
- **Deliverables Ready:** Complete Google Veo / Flow image-to-video prompts, strict negative prompts, frame-QA checklist, `ffmpeg` derivative encoding commands (`1920×1080` MP4/WebM + `960×540` mobile MP4), and integration steps are documented in `/docs/phase18/VEO_FLOW_GENERATION_GUIDE.md`.

## 2. Uploaded Reference Asset Audit
- **Actual Flyer Attachment:** `public/assets/aistudio/WhatsApp_Image_2026-11-05_at_12.05.32_PM__1__48669e14.jpeg` (contains the old phone `+91 77670 58988` and `"BETTER LIVIING"` typo — **excluded** from image-to-video start frames and prompts).
- **Website Mockup Attachment:** `public/assets/aistudio/WhatsApp_Image_2026-11-05_at_11.09.47_AM_a478be8e.jpeg` (used strictly for cream/deep-green/gold mood direction; unconfirmed facilities like meals/gym/laundry are **excluded**).
- **Clean Start Frames Verified on Disk (`ffprobe`):**
  - Slide 2 (unchanged): `public/assets/images/hero_slide_flyer_clean.jpg` — `1376×768`.
  - Slide 3 (Veo start frame): `public/assets/images/supplied_twin_room_windows.jpg` — `818×498` (`~1.64:1`).
  - Slide 4 (Veo start frame): `public/assets/images/supplied_twin_room_wardrobe.jpg` — `660×430` (`~1.53:1` — monitor top/bottom crop in `16:9`).

## 3. Existing 4-Slide Hero Preserved
- `4` slides · `SLIDE_DURATION_MS = 5000`.
- **Slide 1:** Existing verified `hero_cinematic_loop.{webm,mp4}` + mobile `.mp4`.
- **Slide 2:** Existing `hero_slide_flyer_clean.jpg` unchanged.
- **Slide 3:** Genuine `supplied_twin_room_windows.jpg` (ready for verified Veo video drop-in).
- **Slide 4:** Genuine `supplied_twin_room_wardrobe.jpg` + `supplied_twin_room_windows.jpg` diptych (ready for verified Veo video drop-in).
- No Ken Burns conflicts, no 3D tilt, no shaking, zero `h1`/CTA drift.

## 4. Verification Results
- **TypeScript (`tsc --noEmit`):** **PASS** (0 errors).
- **Production Build (`vite build`):** **PASS**.
- **Real-Chromium Desktop QA (`1440×900`):**
  - Dots: `4` · Auto-advance: `5155 ms` · Keyboard `ArrowRight` to Slide 4: **PASS**.
  - Slide 1 video: `playing`, `/assets/videos/hero_cinematic_loop.webm`, `muted: true`, `loop: true`, `playsInline: true`, `readyState: 4`, `1280×720`, `error: null`.
  - Initial LCP: `1720 ms` · CLS: `0`.
  - Console / page / local-HTTP errors: `0 / 0 / 0`.
- **Real-Chromium Mobile QA (`375×812`):**
  - Slide 1 video: `playing`, `/assets/videos/hero_cinematic_mobile.mp4`, `960×540`, `readyState: 4`, `error: null`.
  - LCP: `812 ms` · CLS: `0` · Horizontal overflow: `false`.
  - Console / page errors: `0 / 0`.
- **Video Error Fallback Test:** Clean fallback to `data-video-state="poster-kenburns"`, `<video>` removed, poster loaded cleanly.
- **Reduced Motion Test (`prefers-reduced-motion: reduce`):** Stayed on Slide 1 after `5600 ms`, autoplay video disabled.
- **All 7 Routes (`/`, `/about`, `/rooms`, `/amenities`, `/gallery`, `/reviews`, `/contact`):** Desktop & Mobile both passed `1` `<h1>`, `0` broken images, `0` video errors, `0` horizontal overflow, `0` console/page/local-HTTP errors.
- **Screenshots (`docs/phase18/screenshots/`):**
  - `hero_slide0_1440.png`, `hero_slide2_1440.png`, `hero_slide3_1440.png`
  - `hero_slide0_mobile_375x812.png`, `hero_slide2_mobile_375x812.png`, `hero_slide3_mobile_375x812.png`

## 5. Safety & Next Step
- **No GitHub push, no production deployment, no DNS changes, and no backend/contact modifications performed.**
- Next step: Generate the two clips in **Google Flow / Veo** using `/docs/phase18/VEO_FLOW_GENERATION_GUIDE.md`, upload/share the resulting MP4 masters, and approve final transcoding + integration into Slides 3 & 4.

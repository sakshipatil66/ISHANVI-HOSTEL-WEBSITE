# ISHANVI Hostel — Phase 18 Google Veo / Flow Generation Guide
**Slides 3 & 4 — Real Twin-Bed Room Image-to-Video Workflow**

## Availability Notice
AI video generation (Veo / Flow / Gemini video endpoint) is **not available inside this runtime** (`GEMINI_API_KEY`: not set, `GOOGLE_API_KEY`: not set, no video-generation tool available). Per Phase 18 safety rules, **no fake MP4s, placeholder clips, or disguised static pans were created**, and **Slides 3 & 4 remain on their verified genuine room photographs** until real clips are generated, visually inspected, and approved.

---

## 1. Exact Reference Images to Upload
| Hero Slide | Exact Source File | Measured Size | Aspect Note |
| :--- | :--- | :--- | :--- |
| **Slide 3** (Windows Angle) | `public/assets/images/supplied_twin_room_windows.jpg` | `818×498` | `~1.64:1` — fits `16:9` (`1.78:1`) with minimal vertical trim. |
| **Slide 4** (Wardrobe Angle) | `public/assets/images/supplied_twin_room_wardrobe.jpg` | `660×430` | `~1.53:1` — watch top/bottom crop in `16:9` so beds, mirror, and wardrobe edges stay intact. |

> **Do NOT upload the flyer (`WhatsApp_Image_2026-11-05_at_12.05.32_PM__1__48669e14.jpeg`) or website mockup (`WhatsApp_Image_2026-11-05_at_11.09.47_AM_a478be8e.jpeg`)** as image-to-video start frames — the flyer contains the old `+91 77670 58988` phone number & `"BETTER LIVIING"` typo, and the mockup contains unconfirmed facilities (meals, gym, laundry).

---

## 2. Google Veo / Flow Settings
1. Open **Google Flow** or **Google AI Studio → Video (Veo — Image to Video)**.
2. Select **Image-to-Video** mode.
3. Aspect ratio: **`16:9`** (`1920×1080` target output).
4. Duration: **`10 seconds`** (or `8 seconds` max if your Veo tier caps at `8s`, then seamlessly loop in post).
5. Frame rate: **`24 FPS`**.
6. Audio: **Off / Muted** (will also be stripped with `-an` during encoding).
7. Motion strength / Camera control: **Very Low / Slow architectural slider** (no handheld motion).

---

## 3. Slide 3 Prompt — Genuine Twin-Bed Room (Windows Angle)
**Upload Start Frame:** `public/assets/images/supplied_twin_room_windows.jpg`

**Prompt:**
> Realistic architectural interior cinematography of this exact genuine hostel twin-bed room, filmed on a 35mm rectilinear lens mounted on a motorized linear slider. Preserve 100% of the real room layout, proportions, furniture, and colors: crisp white walls, dark three-blade ceiling fan rotating very slowly and smoothly at a calm gentle breeze speed, tall warm-varnished brown wooden wardrobe edge on the left, two single beds with their exact colorful oval-patterned bedsheets and matching pillows, light tiled floor, and both windows dressed in the exact patterned grey curtains on metal rods. Natural soft Pune afternoon daylight filters through the curtained windows, producing delicate, realistic subtle lighting shifts across the white walls and floor tiles. Camera performs a very slow, silky, stabilized forward push-in toward the far window corner over 10 seconds with zero tilt, zero roll, and zero wide-angle distortion. Clean, homely, peaceful residential atmosphere harmonized gently toward natural warm ivory daylight without transforming the room or adding luxury decor.

**Negative Prompt:**
> No camera shake, no handheld jitter, no fast zoom, no flickering, no warped walls, no morphing bedsheets, no additional beds, no invented furniture, no luxury hotel transformation, no people, no meals, no food, no gym, no laundry, no text, no logo, no phone numbers, no watermark.

---

## 4. Slide 4 Prompt — Genuine Twin-Bed Room (Wardrobe Angle)
**Upload Start Frame:** `public/assets/images/supplied_twin_room_wardrobe.jpg`

**Prompt:**
> Realistic architectural interior cinematography of this exact genuine hostel twin-bed room, filmed on a 35mm rectilinear lens mounted on a motorized linear slider. Maintain complete physical fidelity to every element in the room: the tall warm-varnished wooden double-door wardrobe with its inset vertical mirror on the left, the patterned grey window curtains behind the two parallel single beds with their exact colorful oval-patterned bedsheets and matching pillows, clean white walls, wall switchboard, light floor tiles, and the dark ceiling fan edge at the top. Natural soft daylight enters from the right window opening, casting calm, realistic sunlight across the far white wall while gently revealing the wood grain of the wardrobe and keeping the mirror glass reflection completely realistic and stable with zero hallucinated objects. Camera executes a very slow, ultra-steady lateral glide slightly rightward over 10 seconds, keeping every vertical wall line and wardrobe edge perfectly straight. Authentic, calm, clean residential atmosphere with neutral warm daylight tones.

**Negative Prompt:**
> No camera shake, no handheld jitter, no fast zoom, no flickering, no warped walls, no morphing bedsheets, no additional beds, no invented furniture, no luxury hotel transformation, no people, no meals, no food, no gym, no laundry, no text, no logo, no phone numbers, no watermark.

---

## 5. Pre-Integration Quality Verification Checklist
Inspect **every generated video frame** before uploading into the repo:
- [ ] Room geometry locked (straight vertical walls, wardrobe edges, window rods).
- [ ] Exact twin-bed count (`2` single beds) and **no morphed colorful oval bedsheet patterns**.
- [ ] Grey window curtains keep consistent texture and length without melting.
- [ ] Dark ceiling fan rotates cleanly (or stays steady) with zero warped blades.
- [ ] Slide 4 wooden wardrobe grain and vertical mirror reflection stay rock-steady (no phantom shapes/faces).
- [ ] Smooth linear camera push-in / lateral glide — zero shake, flicker, or abrupt jump.
- [ ] Loop seam passes smoothly after a `1.0s` cross-dissolve tail-to-head edit.
- [ ] No text, logos, watermarks, food, gym, laundry, people, or `+91 77670 58988`.
- [ ] Clean desktop (`16:10` / `16:9`) and mobile (`375×812`) crop framing verified.

---

## 6. Post-Generation Encoding Commands (`ffmpeg`)
Place verified raw Veo exports at `/tmp/veo_slide3_master.mp4` and `/tmp/veo_slide4_master.mp4`, then run:

```bash
# Slide 3 — Desktop MP4 (1920x1080, 24 FPS, muted, faststart)
ffmpeg -i /tmp/veo_slide3_master.mp4 -an -r 24 -c:v libx264 -profile:v high -pix_fmt yuv420p \
  -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" \
  -crf 24 -preset slow -movflags +faststart public/assets/videos/hero_slide3_windows.mp4

# Slide 3 — Desktop WebM (1920x1080, 24 FPS, VP9, muted)
ffmpeg -i /tmp/veo_slide3_master.mp4 -an -r 24 -c:v libvpx-vp9 -pix_fmt yuv420p \
  -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" \
  -b:v 1500k -crf 32 -row-mt 1 public/assets/videos/hero_slide3_windows.webm

# Slide 3 — Mobile MP4 (960x540, 24 FPS, muted, faststart)
ffmpeg -i /tmp/veo_slide3_master.mp4 -an -r 24 -c:v libx264 -profile:v main -pix_fmt yuv420p \
  -vf "scale=960:540:force_original_aspect_ratio=increase,crop=960:540" \
  -crf 26 -preset slow -movflags +faststart public/assets/videos/hero_slide3_windows_mobile.mp4

# Slide 4 — Desktop MP4 (1920x1080, 24 FPS, muted, faststart)
ffmpeg -i /tmp/veo_slide4_master.mp4 -an -r 24 -c:v libx264 -profile:v high -pix_fmt yuv420p \
  -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" \
  -crf 24 -preset slow -movflags +faststart public/assets/videos/hero_slide4_wardrobe.mp4

# Slide 4 — Desktop WebM (1920x1080, 24 FPS, VP9, muted)
ffmpeg -i /tmp/veo_slide4_master.mp4 -an -r 24 -c:v libvpx-vp9 -pix_fmt yuv420p \
  -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" \
  -b:v 1500k -crf 32 -row-mt 1 public/assets/videos/hero_slide4_wardrobe.webm

# Slide 4 — Mobile MP4 (960x540, 24 FPS, muted, faststart)
ffmpeg -i /tmp/veo_slide4_master.mp4 -an -r 24 -c:v libx264 -profile:v main -pix_fmt yuv420p \
  -vf "scale=960:540:force_original_aspect_ratio=increase,crop=960:540" \
  -crf 26 -preset slow -movflags +faststart public/assets/videos/hero_slide4_wardrobe_mobile.mp4
```

*(Recommended target budgets: Desktop MP4 `<= 3.5 MB`, Desktop WebM `<= 2.5 MB`, Mobile MP4 `<= 1.0 MB`.)*

---

## 7. Safe Integration Plan (After Owner Approves Generated Clips)
Once you upload/provide the two verified Veo clips and approve integration:
1. Encode the 6 derivatives listed above into `public/assets/videos/`.
2. Add optional slots (`HOME_HERO_SLIDE3_WINDOWS`, `HOME_HERO_SLIDE4_WARDROBE`) to `src/data/videoManifest.ts` pointing to the verified files with `supplied_twin_room_windows.jpg` and `supplied_twin_room_wardrobe.jpg` as `posterSrc`.
3. Mount `<CinematicVideo>` inside the Slide 3 `single-framed` plate and Slide 4 primary `dual-diptych` frame in `src/components/HeroSection.tsx` with `kenBurns={false}`, `muted`, `loop`, `playsInline`, `allowMobileAutoPlay={true}`, and `active={isActive}` — preserving all 4 slides, `SLIDE_DURATION_MS = 5000`, arrows, dots, keyboard nav, Phase 14 mobile brightness/badge clearance, and Phase 17 zero-shake stabilization.

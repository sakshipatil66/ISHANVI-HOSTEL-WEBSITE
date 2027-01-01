# ISHANVI Hostel — 1080p Hero Video Production & Drop-In Spec

## Current Video Status (Honest Asset Audit)
- **Active Hero Slide 1 (`HOME_HERO_CINEMATIC`) files already on disk under `public/assets/videos/`:**
  - `hero_cinematic_loop.mp4`: H.264 High (`yuv420p`), `1280×720`, `30 fps`, `10.000s`, `300` frames, `1,251,989` bytes (`~1.2 MB`), `~1,002 kbps`, muted/no audio.
  - `hero_cinematic_loop.webm`: VP9 Profile 0 (`yuv420p`), `1280×720`, `30 fps`, `10.000s`, `840,091` bytes (`~821 KB`), `~672 kbps`, muted/no audio.
  - `hero_cinematic_mobile.mp4`: H.264 Main (`yuv420p`), `960×540`, `30 fps`, `10.000s`, `590,697` bytes (`~577 KB`), `~473 kbps`, muted/no audio.
- **Measured motion check (`ffmpeg`):** `270/300` unique frames after `mpdecimate`; PSNR `0s` vs `5s` = `17.27 dB`, `0s` vs `9s` = `20.11 dB` (genuine continuous motion, not a static image).
- **Important authenticity note:** The current clip is labeled **"Brand Film · Concept Preview"** (student holding books in a warm wooden-slat reception concept lobby at `1280×720`), **not** real on-site 1080p camera footage of the ISHANVI building. No new AI-generated video was fabricated in Phase 17 to avoid inventing hostel architecture or facilities.

---

## Owner Filming Requirement (True `1920×1080` Replacement)
When ready to replace the Concept Preview loop with real property footage:

### 1. Recommended Shot List (10–12 seconds total, single smooth take or 2-shot crossfade)
- **Shot A (0–5s):** Slow gimbal push-in or steady tripod pan inside the **real ISHANVI twin-bed room** (daylight windows, curtains, clean beds, mirrored wooden wardrobe).
- **Shot B (5–10s):** Soft crossfade to the **real entrance/corridor or study area** of ISHANVI Hostel in Ambegaon Bk, Pune during natural daylight.
- **Rules:** No watermarks, no overlaid text/prices, no audio required, no invented amenities or food/dining scenes.

### 2. Target Encoding Specifications (Drop-In Paths)
| File | Resolution | Codec / Profile | FPS | Duration | Target Size | Audio |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `public/assets/videos/hero_cinematic_loop.mp4` | `1920×1080` (`16:9`) | H.264 (`libx264`, High, `yuv420p`, `+faststart`) | `24` or `30` | `8–12s` | `<= 3.5 MB` | Stripped (`-an`) |
| `public/assets/videos/hero_cinematic_loop.webm` | `1920×1080` (`16:9`) | VP9 (`libvpx-vp9`, Profile 0, `yuv420p`) | `24` or `30` | `8–12s` | `<= 2.5 MB` | Stripped (`-an`) |
| `public/assets/videos/hero_cinematic_mobile.mp4` | `960×540` (`16:9`) | H.264 (`libx264`, Main, `yuv420p`, `+faststart`) | `24` or `30` | `8–12s` | `<= 1.0 MB` | Stripped (`-an`) |

### 3. Reference `ffmpeg` Commands
```bash
# Desktop H.264 MP4 (1920x1080, web faststart, muted)
ffmpeg -i master_1080p.mov -an -c:v libx264 -profile:v high -pix_fmt yuv420p \
  -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" \
  -crf 24 -preset slow -movflags +faststart public/assets/videos/hero_cinematic_loop.mp4

# Desktop VP9 WebM (1920x1080, muted)
ffmpeg -i master_1080p.mov -an -c:v libvpx-vp9 -pix_fmt yuv420p \
  -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" \
  -b:v 1600k -crf 32 -row-mt 1 public/assets/videos/hero_cinematic_loop.webm

# Mobile lightweight H.264 MP4 (960x540, muted)
ffmpeg -i master_1080p.mov -an -c:v libx264 -profile:v main -pix_fmt yuv420p \
  -vf "scale=960:540:force_original_aspect_ratio=increase,crop=960:540" \
  -crf 26 -preset slow -movflags +faststart public/assets/videos/hero_cinematic_mobile.mp4
```

### 4. Wiring Notes
- No code changes are required when overwriting these exact three paths (`src/data/videoManifest.ts` already maps `HOME_HERO_CINEMATIC` to them).
- Optionally update the Slide 1 badge in `src/components/HeroSection.tsx` from `'Brand Film · Concept Preview'` to a real-footage label (e.g., `'Campus Film · Ambegaon Bk'`) and pair a `1920×1080` real poster image if desired.
- Preserve `muted`, `loop`, `playsInline`, `autoPlay`, `preload="auto"`, and `poster` fallback.

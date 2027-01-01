# ISHANVI Hostel — 6-Scene Veo / Flow Cinematic Brand Film Storyboard (Phase 27 Updated)

> **Asset Honesty Note**: No video-generation tool (Google Veo / Flow) and no `GEMINI_API_KEY` / paid video API key are configured in this build environment. Only **Scene 01** currently uses a genuine approved video (`public/assets/aistudio/Sunlight_moving_across_wooden_wall_b964331c_65ab8b2d.mp4`, `1280×720`, 4.00s, H.264, 24fps). **Scenes 02–06** remain pending external generation in Google Veo / Flow. Do **not** generate fake MP4 slideshows disguised as camera footage.

---

## Global Colour, Lens & Continuity Bible

| Parameter | Specification |
| --- | --- |
| **Brand Palette** | Deep forest green `#102A1C`, warm ivory `#FDFBF7`, muted gold `#DFB76C`, warm walnut wood |
| **Lens Feel** | 24mm–35mm full-frame hospitality cinema lens (50mm for Scene 05 details), natural depth of field, zero fisheye |
| **Stabilization** | Gimbal-smooth architectural glide or locked-off tripod; **zero** camera shake, whip pans, or artificial zooms |
| **Lighting & Mood** | Warm Pune sunlight progressing naturally from morning (5200K–5600K) → late morning → golden hour (3800K–4200K) → serene deep-forest evening shadow |
| **Master Spec** | `1920×1080` (`16:9` landscape), `24 fps`, `6–8 seconds` per clip |
| **Web Delivery Spec** | H.264 MP4 (`yuv420p`, `-movflags +faststart`, `-an` muted / no audio track), target 3–7 MB per clip |
| **Continuity Rule** | Match warm ivory plaster, honey-brown wood, dark forest accents, and soft right-to-left daylight direction across every cut so the 6 scenes play as one continuous hospitality commercial |
| **Guardrails (All Scenes)** | Zero food/meals/dining props, zero distorted faces or hands, zero baked-in text/logos/watermarks, zero morphing or flickering, zero unverified luxury amenities or fabricated room features |

---

## Continuity Chain (Start Frame → End Frame)

```
Scene 01 (Reception · Sunlit Walnut Wall · LIVE)
   └─ Cut on warm golden sunlight sweep
Scene 02 (Student Arrival · Foyer → Lobby)
   └─ Cut on calm forward motion toward interior wood doorway
Scene 03 (Room Experience · Exact Twin-Bed Room, Left→Right Glide)
   └─ Cut on sunlit grey eyelet curtains & daylight axis
Scene 04 (Focused Daily Rhythm · Window Daylight Calm)
   └─ Cut on honey wood grain & natural shadow geometry
Scene 05 (Hostel Details · Rack Focus on Wood Handle → Curtain Fold)
   └─ Cut on warm amber light lengthening across ivory wall
Scene 06 (Calm Evening Closing · Slow Pullback into Deep Forest #0E2016)
   └─ Leads naturally into ISHANVI Gallery & Enquiry CTA
```

---

## Scene 01 — Reception Introduction (`LIVE`)

- **Status**: Complete — genuine approved reception video on disk
- **Current Asset**: `public/assets/aistudio/Sunlight_moving_across_wooden_wall_b964331c_65ab8b2d.mp4` (`1280×720`, 24 fps, 4.00s H.264)
- **Protected Hero Usage**: Do **not** modify `HeroSection.tsx`, `hero_girl_cutout.png`, `hero_student_clean_hd.jpg`, or the Scene 01 MP4.
- **Optional Extended Master Path**: `public/assets/videos/scene-01-reception-master.mp4` (6–8s clean plate without corner sparkle mark, if ever regenerated)

---

## Scene 02 — Student Arrival (`PENDING VEO / FLOW`)

- **Target Filename**: `public/assets/videos/scene-02-student-arrival.mp4`
- **Resolution / FPS / Duration**: `1920×1080` (`16:9`), `24 fps`, `6–8 seconds`
- **Reference Image**: `public/assets/images/hero_student_clean_hd.jpg` (mood & wardrobe continuity only — do **not** bake text/signage or recreate the Hero cutout face)
- **Camera Movement**: Smooth, eye-level forward dolly-in (`~0.3 m/s`), completely stabilized, locked horizon.
- **Subject / Environmental Movement**: An Indian graduate student wearing minimalist neutral knitwear with a backpack and notebooks enters calmly from frame left, walking naturally into dappled morning light. Potted tropical foliage near the entrance moves gently in a light breeze.
- **Lighting & Colour Grade**: Warm morning sunlight (`5400K`) raking across ivory plaster and honey-walnut wood slats; soft deep-forest shadows.
- **Start Frame**: Quiet sunlit residential foyer doorway looking into a warm wooden reception corridor.
- **End Frame**: Student softly receding mid-frame into warm morning light, holding composition toward the interior residential hallway (seamless cut to Scene 03).
- **Exact Veo / Flow Prompt**:
  > Cinematic 24fps architectural hospitality commercial shot, 1920x1080 16:9, steady slow forward dolly-in at eye level toward a bright, serene student residence entrance corridor transitioning into a warm sunlit lobby in Pune. A calm Indian female graduate student in neutral beige knitwear carrying notebooks and a dark backpack walks naturally from frame left into the warm foyer, relaxed posture, looking ahead rather than at the camera. Dappled morning sunlight drifts softly across warm ivory plaster and vertical honey-walnut wood paneling while potted green plants sway very subtly. Natural realistic physics, soft depth of field, 35mm cinema lens. Colour grade matching warm ivory, honey wood, muted gold sunlight, and deep forest green shadows.
- **Negative / Avoid**: No text, no signage, no logos, no sparkle watermark, no camera shake, no artificial zoom, no distorted faces or hands, no warping walls, no flickering light, no dining/food props.

---

## Scene 03 — Room Experience (`PENDING VEO / FLOW`)

- **Target Filename**: `public/assets/videos/scene-03-room-experience.mp4`
- **Resolution / FPS / Duration**: `1920×1080` (`16:9`), `24 fps`, `6–8 seconds`
- **Reference Images (strict architectural fidelity)**:
  - `public/assets/images/supplied_twin_room_wardrobe_enhanced.jpg`
  - `public/assets/images/supplied_twin_room_windows_enhanced.jpg`
- **Camera Movement**: Ultra-smooth lateral gimbal glide from left to right (`~20 cm` natural parallax, locked horizon).
- **Subject / Environmental Movement**: Empty, freshly prepared room. Subtle natural sunlight shifts across the white wall and curtain folds, with ultra-gentle airflow moving the hem of the grey eyelet curtains and steady slow ambient ceiling-fan rotation (or calm stillness — zero erratic wobble).
- **Lighting & Colour Grade**: Clean natural late-morning daylight (`5200K–5600K`) balanced across white walls, honey-brown wardrobe, beige tiled floor, and neat bedding.
- **Start Frame**: Framed smoothly on the honey-brown wooden double-door wardrobe with vertical mirror and the edge of the first neatly made twin bed.
- **End Frame**: Gently settled across both parallel twin beds facing the grey patterned eyelet curtains glowing softly with morning daylight (seamless cut to Scene 04).
- **Exact Veo / Flow Prompt**:
  > Photorealistic 24fps hospitality real-estate cinema shot, 1920x1080 16:9, ultra-smooth slow lateral gimbal glide from left to right inside the exact furnished twin-bed hostel room shown in the reference images. Strictly preserve the exact honey-brown wooden double-door wardrobe with vertical mirror and handles, the exact grey patterned eyelet curtains, the exact black three-blade ceiling fan overhead, the exact plain white walls, beige floor tiles, wall switchboard, and exact two parallel single beds with their neatly made polka-dot bedding. Natural morning sunlight brightens softly across the white wall and grey curtain folds, with a barely perceptible breeze at the curtain hem. Crisp rectilinear 24mm cinema lens, natural photography colour grade, calm welcoming atmosphere.
- **Negative / Avoid**: No added furniture, no invented lamps/plants/rugs/art, no room expansion, no warped wardrobe mirror reflections, no people, no text, no logos, no watermarks, no camera shake, no morphing geometry.

---

## Scene 04 — Focused Daily Rhythm (`PENDING VEO / FLOW`)

- **Target Filename**: `public/assets/videos/scene-04-daily-rhythm.mp4`
- **Resolution / FPS / Duration**: `1920×1080` (`16:9`), `24 fps`, `6–8 seconds`
- **Reference Image**: `public/assets/images/supplied_twin_room_windows_enhanced.jpg`
- **Camera Movement**: Calm, slow optical push-in (`~4%` stabilized dolly), level horizon.
- **Subject / Environmental Movement**: Quiet, serene room rhythm — soft daylight beams breathe across the patterned curtains and tidy bedding, gentle breeze ripples the curtain hem subtly. Keep the room honest and uncluttered (do **not** invent a separate study lounge, desk setup, library, or gym not shown in verified photography).
- **Lighting & Colour Grade**: Soft neutral-warm late-morning daylight (`5200K`) with gentle emerald-neutral shadow depth and clean highlight roll-off.
- **Start Frame**: Wide daylight balance across both windows and parallel beds matching the end axis of Scene 03.
- **End Frame**: Closer, peaceful sunlit perspective on the crisp grey curtain edge and warm honey wood framing (seamless cut to Scene 05).
- **Exact Veo / Flow Prompt**:
  > Serene 24fps hospitality lifestyle cinema shot, 1920x1080 16:9, slow stabilized push-in inside the exact quiet sunlit twin-bed residence room from the reference photograph in Pune during late morning. Soft daylight filters gently past the grey patterned eyelet window curtains across crisp white plaster walls and neatly arranged twin beds, evoking calm focus, academic discipline, and restful comfort. Minimal natural breeze in the curtain fabric, calm moving sunlight gradients across the wall. Honest uncluttered student residence aesthetic — zero invented furniture or luxury hotel props. Shot on 35mm cinema lens, natural DSLR colour science with warm highlights and composed deep-green shadows.
- **Negative / Avoid**: No food/coffee/tea/dining props, no fabricated desks/laptops/libraries/gyms, no exaggerated acting, no faces looking at camera, no text, no logos, no watermarks, no flicker.

---

## Scene 05 — Hostel Details (`PENDING VEO / FLOW`)

- **Target Filename**: `public/assets/videos/scene-05-hostel-details.mp4`
- **Resolution / FPS / Duration**: `1920×1080` (`16:9`), `24 fps`, `6 seconds`
- **Reference Image**: `public/assets/images/supplied_twin_room_wardrobe_enhanced.jpg`
- **Camera Movement**: Locked tripod shot with smooth, deliberate optical rack focus (zero handheld jitter).
- **Subject / Environmental Movement**: Tactile stillness — soft diagonal daylight shifts slowly across the warm honey-brown wood grain, brushed metal wardrobe handles/key lock, and textured grey curtain folds right beside the wardrobe.
- **Lighting & Colour Grade**: Warm directional late-afternoon side-light (`4400K–4800K`) accentuating natural wood grain, crisp curtain weave, and clean ivory wall texture.
- **Start Frame**: Crisp foreground focus on the honey-brown wooden wardrobe door edge, natural grain, and brushed-metal vertical handle.
- **End Frame**: Smooth rack focus pulling softly to the illuminated grey eyelet curtain folds in warm afternoon light (seamless cut to Scene 06).
- **Exact Veo / Flow Prompt**:
  > Refined 24fps architectural detail film, 1920x1080 16:9, locked-off tripod shot inside the exact referenced twin-bed hostel room. Slow, cinematic rack focus gliding smoothly from warm honey-brown wood grain and clean brushed-metal double-door wardrobe handles in the foreground to softly illuminated grey patterned eyelet curtain folds in the background. Warm angled afternoon sunlight reveals realistic wood, cotton, and ivory plaster textures with authentic shallow depth of field. Shot on 50mm cinema prime lens, boutique hospitality colour grade, quiet craftsmanship mood.
- **Negative / Avoid**: No people, no text, no fake engraved brand plates, no morphing wood grain or handles, no watermarks, no flickering shadows, no camera shake, no unverified decor.

---

## Scene 06 — Calm Evening Closing (`PENDING VEO / FLOW`)

- **Target Filename**: `public/assets/videos/scene-06-evening-closing.mp4`
- **Resolution / FPS / Duration**: `1920×1080` (`16:9`), `24 fps`, `6–8 seconds`
- **Reference Images**:
  - `public/assets/images/supplied_twin_room_windows_enhanced.jpg`
  - `public/assets/aistudio/Sunlight_moving_across_wooden_wall_b964331c_65ab8b2d.mp4` (colour-grade tone match only)
- **Camera Movement**: Slow, steady backward pullback (`~0.25 m/s`), settling into serene stillness on the final second.
- **Subject / Environmental Movement**: Warm golden late-afternoon light gently softens and recedes across the ivory wall and grey eyelet curtains as calm evening shadow deepens around the lower corners of the frame. Barely perceptible curtain stillness conveys quiet, safe night hours.
- **Lighting & Colour Grade**: Golden hour (`3800K–4200K`) transitioning naturally into composed deep-forest ambient shadow (`#0E2016` mood) so the closing frame dissolves seamlessly into the website's enquiry CTA and deep forest footer.
- **Start Frame**: Warm golden-lit grey eyelet curtains matching the sunlit texture of Scene 05.
- **End Frame**: Peaceful, balanced wide composition with warm ambient window glow framed by soft deep-forest shadows — holding steady on the final 0.5–1.0s for a refined cut/fade to the enquiry section.
- **Exact Veo / Flow Prompt**:
  > Quiet, contemplative 24fps closing brand-film shot, 1920x1080 16:9, slow steady backward pullback inside the exact spotless twin-bed student residence room in Pune at golden hour. Warm amber late-afternoon sunlight softens slowly across neutral ivory walls and grey patterned eyelet curtains while serene deep forest-green shadows gather gently at the outer frame edges, evoking safety, calm rest, and a brighter tomorrow. Ultra-gentle light shift, composed stillness on the final second. 35mm cinema lens, cohesive boutique hospitality colour grade matching Scenes 01–05.
- **Negative / Avoid**: No blackout/flicker, no people, no text, no logos, no sparkle watermark, no harsh neon lights, no camera shake, no invented furniture or exterior skyline.

---

## Drop-In Encoding & Integration Checklist

1. Generate each clip externally in Google Veo / Flow (using the exact reference images and prompts above) and visually inspect for **zero** watermarks, distortion, morphing, or baked text.
2. Encode each master MP4 for seamless web playback (`24fps`, `yuv420p`, `faststart`, muted):
   ```bash
   # High-clarity 1080p master (recommended when source is >=1080p)
   ffmpeg -i input.mp4 -an -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24" -c:v libx264 -profile:v high -crf 23 -pix_fmt yuv420p -movflags +faststart public/assets/videos/scene-02-student-arrival.mp4
   ```
   Use the exact target filenames:
   - `public/assets/videos/scene-02-student-arrival.mp4`
   - `public/assets/videos/scene-03-room-experience.mp4`
   - `public/assets/videos/scene-04-daily-rhythm.mp4`
   - `public/assets/videos/scene-05-hostel-details.mp4`
   - `public/assets/videos/scene-06-evening-closing.mp4`
3. In `src/data/filmStoryboard.ts`, set `mp4Src: '/assets/videos/scene-0X-....mp4'`, switch `status: 'live-video'`, update `statusLabel` (e.g., `'Live Scene Film'`), `durationLabel`, and `sourceNote`.
4. `BrandFilmChapters.tsx` automatically enables:
   - Seamless overlapping cross-dissolve between scenes (zero blank gaps)
   - Next-scene `<video preload="metadata">` warming when the upcoming scene has a real `mp4Src`
   - `onEnded` continuous auto-advance for multi-scene video sequences (with loop fallback for Scene 01's 4s plate)
   - Full mobile unobstructed layout, accessible controls, error fallback, and `prefers-reduced-motion` support
5. Run `npm run lint`, `npm run build`, and Playwright QA across desktop and mobile.

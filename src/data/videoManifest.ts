/**
 * ISHANVI Hostel & Accommodation — External Video Integration Map
 *
 * IMPORTANT:
 * - Video generation is NOT available in this environment.
 * - Zero .mp4 / .webm files exist in public/assets/videos/ yet.
 * - Do NOT pass `expectedMp4Path` or `expectedWebmPath` into <CinematicVideo />
 *   until the corresponding real, externally generated or on-site recorded clip
 *   has been verified and placed in public/assets/videos/.
 * - Concept/illustrative renders MUST permanently display their required badge
 *   ("Illustrative Concept" or "Illustrative Preview") and must never be
 *   represented as genuine hostel footage.
 */

export type VideoSlotId =
  | 'room-single-real'
  | 'room-double-real'
  | 'hero-facade-concept'
  | 'about-room-concept'
  | 'room-premium-concept'
  | 'study-lounge-concept'
  | 'terrace-concept';

export type VideoAuthenticity = 'real-room-based' | 'illustrative-concept';

export type VideoIntegrationStatus = 'pending-external-generation';

export interface VideoManifestEntry {
  /** Unique slot identifier matched by data-video-slot on <CinematicVideo />. */
  slotId: VideoSlotId;
  /** Verified existing still image used as source reference and poster fallback. */
  sourceAsset: string;
  /** Pixel aspect ratio recommended when exporting MP4 / WebM clips. */
  aspectRatio: '16:9' | '4:3';
  /** Target clip duration in seconds (silent, smooth loop). */
  recommendedDurationSec: string;
  /** Primary camera choreography intent. */
  cameraMovement: string;
  /** Distinguishes genuine room photography from illustrative mood concepts. */
  authenticity: VideoAuthenticity;
  /** Permanent disclaimer badge required whenever authenticity is illustrative. */
  requiredBadge: string | null;
  /** Website sections where this clip is mapped to integrate once verified. */
  targetSections: string[];
  /** Future H.264 MP4 target path (+faststart, muted). Pending — not live yet. */
  expectedMp4Path: string;
  /** Optional future VP9 WebM target path (muted). Pending — not live yet. */
  expectedWebmPath: string;
  /** Approved image-to-video generation prompt preserving real room details. */
  prompt: string;
  /** Current readiness state. Never mark live until actual files exist. */
  status: VideoIntegrationStatus;
}

export const VIDEO_INTEGRATION_MAP: readonly VideoManifestEntry[] = [
  {
    slotId: 'room-single-real',
    sourceAsset: '/assets/images/room_single_auth.jpg',
    aspectRatio: '4:3',
    recommendedDurationSec: '6s',
    cameraMovement: 'Slow cinematic dolly-in',
    authenticity: 'real-room-based',
    requiredBadge: null,
    targetSections: [
      'Home — Hero Slide 4 (optional upgrade; preserve 5000ms timing)',
      'Home — About primary arched frame',
      'Rooms — Single Room showcase',
      'Gallery — Entry #1',
      'Lifestyle — Morning routine card',
    ],
    expectedMp4Path: '/assets/videos/room_single_real.mp4',
    expectedWebmPath: '/assets/videos/room_single_real.webm',
    prompt:
      'Slow cinematic dolly-in (6s) from the doorway toward the window curtains and bed in this exact furnished hostel room. Preserve the exact white walls, ceiling fan, wooden wardrobe, bed placement, bedding pattern, window size, and natural daylight. Gentle curtain sway only. Zero added furniture, people, text, or camera warp. Photorealistic architectural film, 24fps, smooth gimbal motion.',
    status: 'pending-external-generation',
  },
  {
    slotId: 'room-double-real',
    sourceAsset: '/assets/images/room_double_auth_clean.jpg',
    aspectRatio: '4:3',
    recommendedDurationSec: '6s',
    cameraMovement: 'Smooth left-to-right horizontal slider track',
    authenticity: 'real-room-based',
    requiredBadge: null,
    targetSections: [
      'About (/about) — Primary arched frame',
      'Rooms — Double / Sharing Room showcase',
      'Gallery — Entry #2',
    ],
    expectedMp4Path: '/assets/videos/room_double_real.mp4',
    expectedWebmPath: '/assets/videos/room_double_real.webm',
    prompt:
      'Smooth, slow left-to-right horizontal slider track (6s) across this exact twin-sharing hostel room. Keep the wooden wardrobe with mirror, patterned curtains, two beds with identical bedding, ceiling fan, and room proportions strictly unchanged. Soft natural daylight shimmer, calm steady pace. No morphing, no invented objects, no people, no text overlays.',
    status: 'pending-external-generation',
  },
  {
    slotId: 'hero-facade-concept',
    sourceAsset: '/assets/images/hero_facade_clean_hd.jpg',
    aspectRatio: '16:9',
    recommendedDurationSec: '6s',
    cameraMovement: 'Gentle upward architectural push-in',
    authenticity: 'illustrative-concept',
    requiredBadge: 'Illustrative Concept',
    targetSections: [
      'Inner Page Headers / Exterior atmospheric backdrop (optional)',
      'About (/about) — Exterior Concept inset',
    ],
    expectedMp4Path: '/assets/videos/hero_facade_concept.mp4',
    expectedWebmPath: '/assets/videos/hero_facade_concept.webm',
    prompt:
      'Gentle upward architectural push-in (6s) toward the warm-lit building facade at golden hour. Subtle warm light glow and light breeze in foliage only. Keep facade geometry and windows strictly consistent. No text, no logos, no people walking through frame.',
    status: 'pending-external-generation',
  },
  {
    slotId: 'about-room-concept',
    sourceAsset: '/assets/images/about_room_hd_1793946868308.jpg',
    aspectRatio: '4:3',
    recommendedDurationSec: '6s',
    cameraMovement: 'Calm slow pull-back revealing depth',
    authenticity: 'illustrative-concept',
    requiredBadge: 'Illustrative Concept',
    targetSections: [
      'Home — About inset concept visual',
      'About (/about) — Space & Transparency right diptych frame',
    ],
    expectedMp4Path: '/assets/videos/about_room_concept.mp4',
    expectedWebmPath: '/assets/videos/about_room_concept.webm',
    prompt:
      'Calm, slow pull-back revealing depth across the furnished study corner and bed in soft morning light (6s). Subtle shifting sunlight beams across the floor and wall. Preserve all furniture geometry, clean luxury hospitality cinematography.',
    status: 'pending-external-generation',
  },
  {
    slotId: 'room-premium-concept',
    sourceAsset: '/assets/images/room_premium_suite_1793879541092.jpg',
    aspectRatio: '4:3',
    recommendedDurationSec: '6s',
    cameraMovement: 'Slow diagonal tracking push-in',
    authenticity: 'illustrative-concept',
    requiredBadge: 'Illustrative Preview',
    targetSections: [
      'Rooms — Premium Room showcase & comparison Focus View',
      'Gallery — Premium Room illustrative entry',
    ],
    expectedMp4Path: '/assets/videos/room_premium_concept.mp4',
    expectedWebmPath: '/assets/videos/room_premium_concept.webm',
    prompt:
      'Slow diagonal tracking push-in (6s) showcasing the warm suite interior and natural window light. Subtle shadow progression only; keep bed, curtains, and furnishings completely stable with zero warping or added items.',
    status: 'pending-external-generation',
  },
  {
    slotId: 'study-lounge-concept',
    sourceAsset: '/assets/images/amenity_study_lounge_1793879542441.jpg',
    aspectRatio: '4:3',
    recommendedDurationSec: '6s',
    cameraMovement: 'Gentle left-to-right pan',
    authenticity: 'illustrative-concept',
    requiredBadge: 'Illustrative Concept',
    targetSections: [
      'Amenities — Quiet Study Lounge feature card',
      'About (/about) — Guided by Academic Rhythm card',
    ],
    expectedMp4Path: '/assets/videos/study_lounge_concept.mp4',
    expectedWebmPath: '/assets/videos/study_lounge_concept.webm',
    prompt:
      'Gentle left-to-right pan (6s) across the quiet study lounge desks with soft ambient lamp glow and natural window depth. Steady tripod/gimbal motion, calm atmosphere, no people or text.',
    status: 'pending-external-generation',
  },
  {
    slotId: 'terrace-concept',
    sourceAsset: '/assets/images/community_terrace_hd_1793946912508.jpg',
    aspectRatio: '4:3',
    recommendedDurationSec: '6s',
    cameraMovement: 'Slow golden-hour push-in',
    authenticity: 'illustrative-concept',
    requiredBadge: 'Illustrative Concept',
    targetSections: [
      'Home — Community & Terrace storytelling band',
      'Reviews / Lifestyle — Community mood accent',
    ],
    expectedMp4Path: '/assets/videos/terrace_concept.mp4',
    expectedWebmPath: '/assets/videos/terrace_concept.webm',
    prompt:
      'Slow golden-hour push-in (6s) across the terrace seating with subtle breeze in plants and soft warm light shift. Preserve layout and railing geometry strictly; no crowds or food items.',
    status: 'pending-external-generation',
  },
] as const;

export const VIDEO_MANIFEST_BY_SLOT: Record<VideoSlotId, VideoManifestEntry> =
  VIDEO_INTEGRATION_MAP.reduce(
    (acc, entry) => {
      acc[entry.slotId] = entry;
      return acc;
    },
    {} as Record<VideoSlotId, VideoManifestEntry>
  );

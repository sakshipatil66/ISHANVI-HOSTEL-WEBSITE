/**
 * ISHANVI Hostel — 6-Scene Cinematic Brand Film Storyboard Manifest
 *
 * Asset truth policy (Phase 27 verified):
 * - Scene 01 uses the verified genuine reception background video on disk:
 *   `/assets/aistudio/Sunlight_moving_across_wooden_wall_b964331c_65ab8b2d.mp4`
 *   (1280x720, H.264, 4.00s, 24fps).
 * - Scenes 02–06 have NOT yet been generated because no video-generation tool
 *   (Google Veo / Flow) or API key is available in this environment. They
 *   honestly display enhanced supplied room photographs / disclosed collage
 *   previews labeled as `Storyboard · Awaiting Veo`.
 * - Zero fake MP4s, zero slideshows disguised as camera footage.
 * - Drop verified real MP4 exports into `public/assets/videos/` matching
 *   `targetVeoPath`, set `mp4Src`, and switch `status` to `'live-video'`.
 */

export type FilmSceneStatus = 'live-video' | 'storyboard-awaiting-veo';

export interface FilmStoryboardScene {
  id: string;
  sceneNumber: string;
  chapter: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  /** Dwell duration inside the continuous sequence (milliseconds). */
  displayDurationMs: number;
  cameraNote: string;
  continuityNote: string;
  status: FilmSceneStatus;
  statusLabel: string;
  posterSrc: string;
  posterAlt: string;
  objectPosition: string;
  /** Real verified video path only — undefined when awaiting Veo / Flow clip. */
  mp4Src?: string;
  /** Optional WebM companion path when encoded. */
  webmSrc?: string;
  /** Target path documented for future Phase 27 Veo / Flow drop-in. */
  targetVeoPath: string;
  /** Optional caption noting source provenance of the displayed preview frame. */
  sourceNote: string;
}

export const BRAND_FILM_SCENES: readonly FilmStoryboardScene[] = [
  {
    id: 'scene-01-reception',
    sceneNumber: '01',
    chapter: 'Opening',
    title: 'Reception Introduction',
    subtitle: 'Sunlit walnut walls and quiet foliage welcoming every arrival.',
    durationLabel: '4s Loop · Live Footage',
    displayDurationMs: 8000,
    cameraNote: 'Locked architectural frame · Natural sunlight movement',
    continuityNote: 'Opens warm morning sunlight across walnut slats → bridges into arrival doorway.',
    status: 'live-video',
    statusLabel: 'Live Reception Film',
    posterSrc: '/assets/images/hero_student_clean_hd.jpg',
    posterAlt: 'Reception sunlit wooden wall interior at ISHANVI Hostel',
    objectPosition: 'object-[center_42%]',
    mp4Src: '/assets/aistudio/Sunlight_moving_across_wooden_wall_b964331c_65ab8b2d.mp4',
    targetVeoPath: '/public/assets/videos/scene-01-reception-master.mp4',
    sourceNote: 'Verified genuine reception video · Seamless muted loop',
  },
  {
    id: 'scene-02-arrival',
    sceneNumber: '02',
    chapter: 'Arrival',
    title: 'Student Arrival',
    subtitle: 'Stepping calmly from morning streets near ISMS Sankalp into quiet order.',
    durationLabel: '6–8s · Storyboard Frame',
    displayDurationMs: 7000,
    cameraNote: 'Eye-level forward dolly-in · Warm morning light',
    continuityNote: 'Matches Scene 01 warm walnut/ivory tone → ends toward residential corridor.',
    status: 'storyboard-awaiting-veo',
    statusLabel: 'Storyboard · Awaiting Veo',
    posterSrc: '/assets/images/hero_slide_flyer_clean.jpg',
    posterAlt: 'ISHANVI Hostel clean showcase collage representing residence arrival mood',
    objectPosition: 'object-[70%_center]',
    targetVeoPath: '/public/assets/videos/scene-02-student-arrival.mp4',
    sourceNote: 'Disclosed collage preview · Pending scene-02-student-arrival.mp4',
  },
  {
    id: 'scene-03-room',
    sceneNumber: '03',
    chapter: 'Interiors',
    title: 'Room Experience',
    subtitle: 'Twin-sharing layout with mirrored wooden wardrobe, ceiling fan, and daylight.',
    durationLabel: '6–8s · Storyboard Frame',
    displayDurationMs: 7500,
    cameraNote: 'Gentle lateral gimbal glide · Rectilinear 24mm view',
    continuityNote: 'Preserves exact supplied wardrobe, twin beds, fan, and grey eyelet curtains.',
    status: 'storyboard-awaiting-veo',
    statusLabel: 'Storyboard · Awaiting Veo',
    posterSrc: '/assets/images/supplied_twin_room_wardrobe_enhanced.jpg',
    posterAlt: 'Enhanced supplied photograph of twin-bed room wardrobe and parallel beds',
    objectPosition: 'object-[32%_center]',
    targetVeoPath: '/public/assets/videos/scene-03-room-experience.mp4',
    sourceNote: 'Enhanced supplied twin-bed room photo · Pending scene-03-room-experience.mp4',
  },
  {
    id: 'scene-04-lifestyle',
    sceneNumber: '04',
    chapter: 'Lifestyle',
    title: 'Focused Daily Rhythm',
    subtitle: 'Daylit corners designed for coursework, exam calm, and peaceful rest.',
    durationLabel: '6–8s · Storyboard Frame',
    displayDurationMs: 7500,
    cameraNote: 'Slow optical push-in · Soft curtain daylight',
    continuityNote: 'Continues window daylight axis from Scene 03 → ends on calm afternoon light.',
    status: 'storyboard-awaiting-veo',
    statusLabel: 'Storyboard · Awaiting Veo',
    posterSrc: '/assets/images/supplied_twin_room_windows_enhanced.jpg',
    posterAlt: 'Enhanced supplied photograph of twin-bed room daylight windows',
    objectPosition: 'object-center',
    targetVeoPath: '/public/assets/videos/scene-04-daily-rhythm.mp4',
    sourceNote: 'Enhanced supplied daylight angle · Pending scene-04-daily-rhythm.mp4',
  },
  {
    id: 'scene-05-details',
    sceneNumber: '05',
    chapter: 'Craft',
    title: 'Hostel Details',
    subtitle: 'Warm honey wood grain, practical storage locks, and clean linen texture.',
    durationLabel: '6s · Storyboard Frame',
    displayDurationMs: 6500,
    cameraNote: 'Steady tripod rack focus · Wood grain to curtain fold',
    continuityNote: 'Bridges daylight close-up textures → transitions toward late-afternoon glow.',
    status: 'storyboard-awaiting-veo',
    statusLabel: 'Storyboard · Awaiting Veo',
    posterSrc: '/assets/images/supplied_twin_room_wardrobe_enhanced.jpg',
    posterAlt: 'Close perspective of wooden wardrobe grain, handles, and bedding at ISHANVI Hostel',
    objectPosition: 'object-[16%_52%]',
    targetVeoPath: '/public/assets/videos/scene-05-hostel-details.mp4',
    sourceNote: 'Enhanced supplied room detail crop · Pending scene-05-hostel-details.mp4',
  },
  {
    id: 'scene-06-closing',
    sceneNumber: '06',
    chapter: 'Epilogue',
    title: 'Calm Evening Closing',
    subtitle: 'Golden late-afternoon stillness fading gently into safe night hours.',
    durationLabel: '6–8s · Storyboard Frame',
    displayDurationMs: 7500,
    cameraNote: 'Slow steady pullback · Golden hour to deep forest tone',
    continuityNote: 'Resolves into deep forest shadows matching the closing enquiry band & footer.',
    status: 'storyboard-awaiting-veo',
    statusLabel: 'Storyboard · Awaiting Veo',
    posterSrc: '/assets/images/supplied_twin_room_windows_enhanced.jpg',
    posterAlt: 'Twilight-toned daylight view of twin-bed room windows representing calm evening hours',
    objectPosition: 'object-[56%_center]',
    targetVeoPath: '/public/assets/videos/scene-06-evening-closing.mp4',
    sourceNote: 'Enhanced supplied room preview · Pending scene-06-evening-closing.mp4',
  },
] as const;

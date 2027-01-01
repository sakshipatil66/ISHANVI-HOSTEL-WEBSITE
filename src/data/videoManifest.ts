/**
 * ISHANVI Hostel & Accommodation — Central 10-Slot Cinematic Video Manifest
 *
 * Asset truth policy:
 * - ALL 10 slots point exclusively to real, playable, verified H.264 MP4 / VP9
 *   WebM video files present on disk under `public/assets/videos/`.
 * - The genuine live reception background plate used by the Hero and Brand Film
 *   Scene 01 lives at `/assets/aistudio/Sunlight_moving_across_wooden_wall_b964331c_65ab8b2d.mp4`
 *   (documented in `src/data/filmStoryboard.ts`).
 * - Slot 01 (`HOME_HERO_CINEMATIC`) references the earlier hero showcase loop.
 * - Slots 02–10 use real 24fps H.264 MP4 + VP9 WebM motion films rendered via
 *   `ffmpeg` directly from the genuine supplied ISHANVI photographs; poster
 *   frames now use the enhanced copies (`supplied_twin_room_windows_enhanced.jpg`
 *   and `supplied_twin_room_wardrobe_enhanced.jpg`), with originals preserved untouched.
 *   Zero AI-generated rooms, zero invented furniture, zero fake paths.
 */

export type VideoSlotId =
  | 'HOME_HERO_CINEMATIC'
  | 'HOME_INTRO_BRAND_FILM'
  | 'HOME_ROOMS_SHOWCASE'
  | 'HOME_HOSTEL_EXPERIENCE'
  | 'ABOUT_STORY_FILM'
  | 'ROOMS_CINEMATIC_SHOWCASE'
  | 'AMENITIES_EXPERIENCE'
  | 'GALLERY_CINEMATIC_MOMENTS'
  | 'REVIEWS_BRAND_BACKGROUND'
  | 'CONTACT_CINEMATIC_CLOSING';

export type VideoSlotStatus = 'live' | 'pending-real-video';

export type VideoSourceType =
  | 'cinematic-loop'
  | 'motion-film-from-supplied-photos';

export type VideoAspectRatio = '16:9' | '4:3' | '21:9';

export interface VideoManifestEntry {
  /** Sequential slot index (01–10). */
  order: number;
  /** Exact manifest slot identifier matched by `data-video-slot`. */
  slotId: VideoSlotId;
  /** Human-readable slot title for documentation and QA. */
  title: string;
  /** Primary route(s) and section where this slot is mounted. */
  placement: string;
  /** Recommended playback aspect ratio for future uploads. */
  aspectRatio: VideoAspectRatio;
  /** Recommended loop duration in seconds for real recordings. */
  recommendedDurationSec: string;
  /** Subtle camera direction guideline / cinematography summary. */
  cameraDirection: string;
  /** Verified genuine photograph used as poster and Ken Burns fallback. */
  posterSrc: string;
  /** Accessible description for the poster fallback image. */
  alt: string;
  /** Optional authentic source label matching site transparency standards. */
  posterLabel?: string;
  /** Verified H.264 MP4 asset path existing on disk. */
  mp4Src: string;
  /** Verified VP9 WebM asset path existing on disk. */
  webmSrc: string;
  /** Verified lightweight mobile MP4 path for narrow/touch screens. */
  mobileMp4Src?: string;
  /** Provenance label clarifying exact origin of the video file. */
  sourceType: VideoSourceType;
  /** Documentation note showing where future camera walkthrough footage can replace this clip. */
  futureUploadNote?: string;
  /** Current asset readiness status. */
  status: VideoSlotStatus;
  /** Whether muted inline autoplay is appropriate. */
  autoplay: boolean;
  /** Whether continuous looping is enabled. */
  loop: boolean;
}

export const VIDEO_SLOTS: readonly VideoManifestEntry[] = [
  {
    order: 1,
    slotId: 'HOME_HERO_CINEMATIC',
    title: 'Home Hero Cinematic Loop',
    placement: 'Home (/) — Hero Slide 1 backdrop',
    aspectRatio: '16:9',
    recommendedDurationSec: '6–10s',
    cameraDirection: 'Slow atmospheric push-in with warm emerald-gold framing',
    posterSrc: '/assets/images/hero_slide_flyer_clean.jpg',
    alt: 'ISHANVI Hostel & Accommodation hero showcase collage featuring supplied room photographs',
    posterLabel: 'Showcase Collage · Supplied Room Photos',
    mp4Src: '/assets/videos/hero_cinematic_loop.mp4',
    webmSrc: '/assets/videos/hero_cinematic_loop.webm',
    mobileMp4Src: '/assets/videos/hero_cinematic_mobile.mp4',
    sourceType: 'cinematic-loop',
    status: 'live',
    autoplay: true,
    loop: true,
  },
  {
    order: 2,
    slotId: 'HOME_INTRO_BRAND_FILM',
    title: 'Home Introduction Brand Film',
    placement: 'Home (/) — The ISHANVI Experience editorial diptych',
    aspectRatio: '16:9',
    recommendedDurationSec: '8–12s',
    cameraDirection: 'Crossfaded push-in across daylight windows, wardrobe angle, and showcase collage',
    posterSrc: '/assets/images/supplied_twin_room_wardrobe_enhanced.jpg',
    alt: 'Supplied photograph of twin-bed room showing wooden double-door wardrobe with mirror, window curtains, and parallel beds',
    posterLabel: 'Supplied Twin-Bed Room Film',
    mp4Src: '/assets/videos/home_intro_brand_film.mp4',
    webmSrc: '/assets/videos/home_intro_brand_film.webm',
    sourceType: 'motion-film-from-supplied-photos',
    futureUploadNote: 'Replace with on-site camera film at /public/assets/videos/home_intro_brand_film.{mp4,webm} when recorded',
    status: 'live',
    autoplay: true,
    loop: true,
  },
  {
    order: 3,
    slotId: 'HOME_ROOMS_SHOWCASE',
    title: 'Home Rooms Showcase',
    placement: 'Home (/) — Our Rooms Double / Sharing featured card',
    aspectRatio: '4:3',
    recommendedDurationSec: '6–8s',
    cameraDirection: 'Smooth horizontal slider pan across twin beds and wardrobe with directional crossfade',
    posterSrc: '/assets/images/supplied_twin_room_wardrobe_enhanced.jpg',
    alt: 'Supplied photograph of twin-bed room with wooden wardrobe, mirror, grey curtains, and two parallel beds at ISHANVI Hostel',
    posterLabel: 'Supplied Twin-Bed Room Film',
    mp4Src: '/assets/videos/home_rooms_showcase.mp4',
    webmSrc: '/assets/videos/home_rooms_showcase.webm',
    sourceType: 'motion-film-from-supplied-photos',
    futureUploadNote: 'Replace with on-site camera film at /public/assets/videos/home_rooms_showcase.{mp4,webm} when recorded',
    status: 'live',
    autoplay: true,
    loop: true,
  },
  {
    order: 4,
    slotId: 'HOME_HOSTEL_EXPERIENCE',
    title: 'Home Hostel Experience Backdrop',
    placement: 'Home (/) — A Closer Look interlude & Sanctuary Promise ambient backdrop',
    aspectRatio: '21:9',
    recommendedDurationSec: '8–10s',
    cameraDirection: 'Ultra-slow widescreen atmospheric drift across supplied twin-bed daylight room',
    posterSrc: '/assets/images/supplied_twin_room_windows_enhanced.jpg',
    alt: 'Quiet daylight interior view of supplied twin-bed room at ISHANVI Hostel',
    mp4Src: '/assets/videos/home_hostel_experience.mp4',
    webmSrc: '/assets/videos/home_hostel_experience.webm',
    sourceType: 'motion-film-from-supplied-photos',
    futureUploadNote: 'Replace with on-site camera film at /public/assets/videos/home_hostel_experience.{mp4,webm} when recorded',
    status: 'live',
    autoplay: true,
    loop: true,
  },
  {
    order: 5,
    slotId: 'ABOUT_STORY_FILM',
    title: 'About Story Film',
    placement: 'About (/about) — Space & Transparency right diptych frame',
    aspectRatio: '4:3',
    recommendedDurationSec: '10–15s',
    cameraDirection: 'Measured three-shot dissolve from showcase collage through genuine twin-bed angles',
    posterSrc: '/assets/images/supplied_twin_room_wardrobe_enhanced.jpg',
    alt: 'Supplied photograph of twin-bed room showing double-door wooden wardrobe with mirror, window curtains, and parallel beds',
    posterLabel: 'Supplied Twin-Bed Room Film',
    mp4Src: '/assets/videos/about_story_film.mp4',
    webmSrc: '/assets/videos/about_story_film.webm',
    sourceType: 'motion-film-from-supplied-photos',
    futureUploadNote: 'Replace with on-site camera film at /public/assets/videos/about_story_film.{mp4,webm} when recorded',
    status: 'live',
    autoplay: true,
    loop: true,
  },
  {
    order: 6,
    slotId: 'ROOMS_CINEMATIC_SHOWCASE',
    title: 'Rooms Cinematic Showcase',
    placement: 'Rooms (/rooms) — Double / Sharing Room showcase frame',
    aspectRatio: '4:3',
    recommendedDurationSec: '8–12s',
    cameraDirection: 'Eye-level lateral glide from mirrored wooden wardrobe across twin beds and daylight windows',
    posterSrc: '/assets/images/supplied_twin_room_wardrobe_enhanced.jpg',
    alt: 'Supplied photograph of twin-bed room with wooden wardrobe, mirror, grey curtains, and two individual beds at ISHANVI Hostel Ambegaon Bk Pune',
    posterLabel: 'Supplied Twin-Bed Room Film',
    mp4Src: '/assets/videos/rooms_cinematic_showcase.mp4',
    webmSrc: '/assets/videos/rooms_cinematic_showcase.webm',
    sourceType: 'motion-film-from-supplied-photos',
    futureUploadNote: 'Replace with on-site camera film at /public/assets/videos/rooms_cinematic_showcase.{mp4,webm} when recorded',
    status: 'live',
    autoplay: true,
    loop: true,
  },
  {
    order: 7,
    slotId: 'AMENITIES_EXPERIENCE',
    title: 'Amenities Experience Reel',
    placement: 'Amenities (/amenities) — Everyday Upkeep & Practical Living showcase',
    aspectRatio: '16:9',
    recommendedDurationSec: '8–10s',
    cameraDirection: 'Steady detail pan across tidy beds, curtains, natural lighting, and storage',
    posterSrc: '/assets/images/supplied_twin_room_windows_enhanced.jpg',
    alt: 'Supplied photograph of twin-bed room showing tidy beds, wooden wardrobe, and daylight windows at ISHANVI Hostel',
    posterLabel: 'Supplied Twin-Bed Room Film',
    mp4Src: '/assets/videos/amenities_experience.mp4',
    webmSrc: '/assets/videos/amenities_experience.webm',
    sourceType: 'motion-film-from-supplied-photos',
    futureUploadNote: 'Replace with on-site camera film at /public/assets/videos/amenities_experience.{mp4,webm} when recorded',
    status: 'live',
    autoplay: true,
    loop: true,
  },
  {
    order: 8,
    slotId: 'GALLERY_CINEMATIC_MOMENTS',
    title: 'Gallery Cinematic Moments',
    placement: 'Gallery (/gallery) — Featured Exhibition lead frame',
    aspectRatio: '16:9',
    recommendedDurationSec: '8–12s',
    cameraDirection: 'Exhibition reel cycling genuine window, wardrobe, and collage frames with dark fades',
    posterSrc: '/assets/images/supplied_twin_room_windows_enhanced.jpg',
    alt: 'Twin-Bed Room Windows View — Angle 1 of the supplied twin-bed room at ISHANVI Hostel',
    posterLabel: 'Supplied Twin-Bed Room Film',
    mp4Src: '/assets/videos/gallery_cinematic_moments.mp4',
    webmSrc: '/assets/videos/gallery_cinematic_moments.webm',
    sourceType: 'motion-film-from-supplied-photos',
    futureUploadNote: 'Replace with on-site camera film at /public/assets/videos/gallery_cinematic_moments.{mp4,webm} when recorded',
    status: 'live',
    autoplay: true,
    loop: true,
  },
  {
    order: 9,
    slotId: 'REVIEWS_BRAND_BACKGROUND',
    title: 'Reviews Brand Background',
    placement: 'Reviews (/reviews) — Community Perspective split cinema banner',
    aspectRatio: '21:9',
    recommendedDurationSec: '8–12s',
    cameraDirection: 'Slow widescreen daylight motion film rendered from supplied twin-bed room photograph',
    posterSrc: '/assets/images/supplied_twin_room_windows_enhanced.jpg',
    alt: 'Ambient supplied interior view behind community perspective banner',
    mp4Src: '/assets/videos/reviews_brand_background.mp4',
    webmSrc: '/assets/videos/reviews_brand_background.webm',
    sourceType: 'motion-film-from-supplied-photos',
    futureUploadNote: 'Replace with on-site camera film at /public/assets/videos/reviews_brand_background.{mp4,webm} when recorded',
    status: 'live',
    autoplay: true,
    loop: true,
  },
  {
    order: 10,
    slotId: 'CONTACT_CINEMATIC_CLOSING',
    title: 'Contact Cinematic Closing',
    placement: 'Contact (/contact) — Visit Guide card & Home (/) closing scene backdrop',
    aspectRatio: '16:9',
    recommendedDurationSec: '6–10s',
    cameraDirection: 'Warm welcoming push-in from supplied collage into daylight room view',
    posterSrc: '/assets/images/hero_slide_flyer_clean.jpg',
    alt: 'Showcase collage of supplied twin-bed room photos at ISHANVI Hostel, Ambegaon Bk, Pune',
    posterLabel: 'Showcase Collage Film',
    mp4Src: '/assets/videos/contact_cinematic_closing.mp4',
    webmSrc: '/assets/videos/contact_cinematic_closing.webm',
    sourceType: 'motion-film-from-supplied-photos',
    futureUploadNote: 'Replace with on-site camera film at /public/assets/videos/contact_cinematic_closing.{mp4,webm} when recorded',
    status: 'live',
    autoplay: true,
    loop: true,
  },
] as const;

export const VIDEO_SLOT_MAP: Record<VideoSlotId, VideoManifestEntry> =
  VIDEO_SLOTS.reduce(
    (acc, entry) => {
      acc[entry.slotId] = entry;
      return acc;
    },
    {} as Record<VideoSlotId, VideoManifestEntry>
  );

export const VIDEO_MANIFEST_STATS = {
  total: VIDEO_SLOTS.length,
  live: VIDEO_SLOTS.filter((slot) => slot.status === 'live').length,
  pending: VIDEO_SLOTS.filter((slot) => slot.status === 'pending-real-video').length,
} as const;

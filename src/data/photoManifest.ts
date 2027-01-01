/**
 * ISHANVI Hostel & Accommodation — Central Genuine Photography Manifest
 *
 * Asset truth policy:
 * - Only verified, unedited photographs supplied by the property owner (plus
 *   the clean collage built from them and the official logo) are marked `live`.
 * - Dedicated photos for `SINGLE_ROOM_PHOTO`, `PREMIUM_ROOM_PHOTO`,
 *   `STUDY_SPACES_PHOTO`, and `COMMON_AREAS_PHOTO` were not separately
 *   supplied by the owner. In Phase 10, rather than leaving blank/empty boxes,
 *   each slot uses a clearly labeled representative composition built from the
 *   genuine supplied photographs below — never AI-generated or stock images.
 */

export type PhotoSlotId =
  | 'SINGLE_ROOM_PHOTO'
  | 'PREMIUM_ROOM_PHOTO'
  | 'STUDY_SPACES_PHOTO'
  | 'COMMON_AREAS_PHOTO';

export type PhotoSlotStatus = 'live' | 'representative-supplied';

export interface GenuinePhotoAsset {
  id: string;
  src: string;
  originalBackupSrc?: string;
  label: string;
  usage: string;
}

export interface PendingPhotoSlotEntry {
  order: number;
  slotId: PhotoSlotId;
  title: string;
  placement: string;
  aspectRatio: '4:3' | '16:9';
  representativeSrc: string;
  futureUploadPath: string;
  status: PhotoSlotStatus;
  captureNote: string;
}

export const VERIFIED_GENUINE_ASSETS: readonly GenuinePhotoAsset[] = [
  {
    id: 'official-logo',
    src: '/assets/aistudio/WhatsApp_Image_2026-11-05_at_11.09.48_AM_ffe35bd4.jpeg',
    label: 'Official ISHANVI Logo',
    usage: 'Navbar, Footer, OpeningLogoIntro, Contact branding',
  },
  {
    id: 'twin-room-wardrobe',
    src: '/assets/images/supplied_twin_room_wardrobe_enhanced.jpg',
    originalBackupSrc: '/assets/images/supplied_twin_room_wardrobe.jpg',
    label: 'Enhanced from Supplied Twin-Bed Room Photo — Wardrobe & Mirror Angle (original preserved)',
    usage: 'Double / Sharing Room, About, Gallery, Home interludes, Brand Film Storyboard',
  },
  {
    id: 'twin-room-windows',
    src: '/assets/images/supplied_twin_room_windows_enhanced.jpg',
    originalBackupSrc: '/assets/images/supplied_twin_room_windows.jpg',
    label: 'Enhanced from Supplied Twin-Bed Room Photo — Windows & Daylight Angle (original preserved)',
    usage: 'Gallery, Amenities, Reviews, Home interludes, Brand Film Storyboard',
  },
  {
    id: 'clean-showcase-collage',
    src: '/assets/images/hero_slide_flyer_clean.jpg',
    label: 'Clean Showcase Collage (supplied twin-bed room photos)',
    usage: 'Hero Slide 1 poster & Slide 2, Gallery collage plate, Contact, Rooms',
  },
] as const;

export const PENDING_PHOTO_SLOTS: readonly PendingPhotoSlotEntry[] = [
  {
    order: 1,
    slotId: 'SINGLE_ROOM_PHOTO',
    title: 'Single Room',
    placement: 'Home (/) Single Room card & Rooms (/rooms) #single-room',
    aspectRatio: '4:3',
    representativeSrc: '/assets/images/supplied_twin_room_windows_enhanced.jpg',
    futureUploadPath: '/public/assets/images/real_single_room.jpg',
    status: 'representative-supplied',
    captureNote: 'Uses labeled representative daylight view enhanced from the supplied twin-bed room (original preserved). Confirm exact private unit layout on visit.',
  },
  {
    order: 2,
    slotId: 'PREMIUM_ROOM_PHOTO',
    title: 'Premium Room',
    placement: 'Home (/) Premium Room card & Rooms (/rooms) #premium-room',
    aspectRatio: '4:3',
    representativeSrc: '/assets/images/hero_slide_flyer_clean.jpg',
    futureUploadPath: '/public/assets/images/real_premium_room.jpg',
    status: 'representative-supplied',
    captureNote: 'Uses labeled representative showcase collage built from supplied room photos. Confirm exact premium unit on visit.',
  },
  {
    order: 3,
    slotId: 'STUDY_SPACES_PHOTO',
    title: 'Study Spaces',
    placement: 'Amenities (/amenities) Band 01 — Study & Focus',
    aspectRatio: '16:9',
    representativeSrc: '/assets/images/supplied_twin_room_windows_enhanced.jpg',
    futureUploadPath: '/public/assets/images/real_study_space.jpg',
    status: 'representative-supplied',
    captureNote: 'Uses labeled representative daylight view enhanced from the supplied twin-bed room (original preserved). Confirm study seating on visit.',
  },
  {
    order: 4,
    slotId: 'COMMON_AREAS_PHOTO',
    title: 'Common Areas',
    placement: 'Amenities (/amenities) Band 02 — Community & Balance',
    aspectRatio: '16:9',
    representativeSrc: '/assets/images/hero_slide_flyer_clean.jpg',
    futureUploadPath: '/public/assets/images/real_common_area.jpg',
    status: 'representative-supplied',
    captureNote: 'Uses labeled representative showcase collage built from supplied room photos. Confirm lounge spaces on visit.',
  },
] as const;

export const PHOTO_MANIFEST_STATS = {
  verifiedAssets: VERIFIED_GENUINE_ASSETS.length,
  pendingSlots: 0,
  representativeSlots: PENDING_PHOTO_SLOTS.length,
} as const;

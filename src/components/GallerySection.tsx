import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion, type PanInfo } from 'motion/react';
import { ArrowRight, X, ChevronLeft, ChevronRight, Maximize2, BedDouble, ShieldCheck, MapPin, Bed, Crown } from 'lucide-react';
import { GALLERY_PHOTOS, HOSTEL_INFO } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG, createDirectionalSlideVariants } from '../lib/motion';
import { useDialogFocus, isEditableEventTarget } from '../lib/useDialogFocus';
import { TiltCard } from './TiltCard';
import {
  ParallaxFrame,
  ClipRevealFrame,
  EditorialDivider,
  GoldRuleDraw,
  MaskedWordReveal,
} from './CinematicReveal';
import {
  BrandedArchitecturalBackdrop,
  type ArchitecturalMotif,
} from './BrandedArchitecturalPanel';
import { CinematicVideo } from './CinematicVideo';

const lightboxSlideVariants = createDirectionalSlideVariants(44);

interface GallerySectionProps {
  onViewAllGallery?: () => void;
  isStandalonePage?: boolean;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  onViewAllGallery,
  isStandalonePage = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxDirection, setLightboxDirection] = useState<number>(1);
  const [isInitialLightboxOpen, setIsInitialLightboxOpen] = useState<boolean>(false);
  const prefersReduced = useReducedMotion();
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const allCategories = [
    { id: 'all', label: 'All Spaces' },
    { id: 'rooms', label: 'Rooms' },
    { id: 'study', label: 'Study Spaces' },
    { id: 'amenities', label: 'Amenities & Wellness' },
    { id: 'campus', label: 'Campus & Overview' },
  ];

  const categories = allCategories
    .map((cat) => ({
      ...cat,
      count:
        cat.id === 'all'
          ? GALLERY_PHOTOS.length
          : GALLERY_PHOTOS.filter((p) => p.category === cat.id).length,
    }))
    .filter((cat) => cat.id === 'all' || cat.count > 0);

  const HOME_PHOTO_TILES: Array<(typeof GALLERY_PHOTOS)[number]> = [
    {
      id: 'supplied-room-collage',
      title: 'Room Showcase Collage',
      category: 'rooms',
      image: '/assets/images/hero_slide_flyer_clean.jpg',
      caption: 'Supplied showcase collage featuring two twin-bed room views. Confirm exact furnishings and available units during your in-person visit.',
      badge: 'Showcase Collage · Supplied Room Photos',
      objectPosition: 'object-[76%_center]',
    },
    {
      id: 'supplied-twin-windows',
      title: 'Twin Room · Windows',
      category: 'rooms',
      image: '/assets/images/supplied_twin_room_windows_enhanced.jpg',
      caption: 'Supplied unedited photograph showing twin beds, wooden wardrobe edge, ceiling fan, and two curtained windows.',
      badge: 'Supplied Twin-Bed Room Photo',
      objectPosition: 'object-center',
    },
    {
      id: 'supplied-twin-wardrobe',
      title: 'Twin Room · Wardrobe',
      category: 'rooms',
      image: '/assets/images/supplied_twin_room_wardrobe_enhanced.jpg',
      caption: 'Supplied unedited photograph showing twin beds, mirrored wooden double-door wardrobe, curtains, and plain wall.',
      badge: 'Supplied Twin-Bed Room Photo',
      objectPosition: 'object-[30%_center]',
    },
  ];

  const HOME_ARCH_TILES: Array<{
    id: string;
    title: string;
    kicker: string;
    motif: ArchitecturalMotif;
    tone: 'emerald' | 'deep';
    Icon: typeof BedDouble;
  }> = [
    { id: 'arch-security', title: 'Security & Support', kicker: '24×7 Monitored Entry', motif: 'compass', tone: 'deep', Icon: ShieldCheck },
    { id: 'arch-location', title: 'Campus Location', kicker: 'Near ISMS Sankalp', motif: 'horizon', tone: 'emerald', Icon: MapPin },
  ];

  const displayPhotos = isStandalonePage
    ? selectedCategory === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory)
    : HOME_PHOTO_TILES;

  const openLightbox = (idx: number) => {
    setIsInitialLightboxOpen(true);
    setLightboxIndex(idx);
  };
  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setIsInitialLightboxOpen(false);
  }, []);

  const nextPhoto = useCallback(() => {
    setIsInitialLightboxOpen(false);
    setLightboxDirection(1);
    setLightboxIndex((prev) => (prev !== null ? (prev + 1) % displayPhotos.length : null));
  }, [displayPhotos.length]);

  const prevPhoto = useCallback(() => {
    setIsInitialLightboxOpen(false);
    setLightboxDirection(-1);
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + displayPhotos.length) % displayPhotos.length : null
    );
  }, [displayPhotos.length]);

  const jumpToPhoto = useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= displayPhotos.length) return;
      setIsInitialLightboxOpen(false);
      setLightboxDirection((prevDir) => {
        if (lightboxIndex === null) return prevDir;
        return idx >= lightboxIndex ? 1 : -1;
      });
      setLightboxIndex(idx);
    },
    [displayPhotos.length, lightboxIndex]
  );

  const handleLightboxDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (displayPhotos.length <= 1) return;
      const offsetThreshold = 52;
      const velocityThreshold = 320;
      if (info.offset.x < -offsetThreshold || info.velocity.x < -velocityThreshold) {
        nextPhoto();
      } else if (info.offset.x > offsetThreshold || info.velocity.x > velocityThreshold) {
        prevPhoto();
      }
    },
    [displayPhotos.length, nextPhoto, prevPhoto]
  );

  const handleLightboxTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!prefersReduced || e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleLightboxTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!prefersReduced || touchStartXRef.current === null || touchStartYRef.current === null) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartXRef.current;
    const dy = touch.clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) nextPhoto();
      else prevPhoto();
    }
  };

  useDialogFocus({
    isOpen: lightboxIndex !== null,
    containerRef: lightboxRef,
    onClose: closeLightbox,
    initialFocusRef: closeButtonRef,
  });

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isEditableEventTarget(e.target)) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        nextPhoto();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        prevPhoto();
      } else if (e.key === 'Home') {
        e.preventDefault();
        e.stopPropagation();
        jumpToPhoto(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        e.stopPropagation();
        jumpToPhoto(displayPhotos.length - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [lightboxIndex, nextPhoto, prevPhoto, jumpToPhoto, displayPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null || displayPhotos.length <= 1) return;
    const prevIdx = (lightboxIndex - 1 + displayPhotos.length) % displayPhotos.length;
    const nextIdx = (lightboxIndex + 1) % displayPhotos.length;
    [displayPhotos[prevIdx], displayPhotos[nextIdx]].forEach((photo) => {
      if (!photo) return;
      const img = new Image();
      img.src = photo.image;
    });
  }, [lightboxIndex, displayPhotos]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const thumb = thumbRefs.current[lightboxIndex];
    if (thumb) {
      thumb.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [lightboxIndex, prefersReduced]);

  const activePhoto =
    lightboxIndex !== null && displayPhotos[lightboxIndex]
      ? displayPhotos[lightboxIndex]
      : null;

  return (
    <section id="gallery" className={`${isStandalonePage ? 'section-space-lg' : 'section-space'} bg-[#102A1C] text-white relative overflow-hidden`}>
      <BrandedArchitecturalBackdrop tone="emerald" motif="grid" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className={
            isStandalonePage
              ? 'text-center max-w-2xl mx-auto mb-6 sm:mb-8'
              : 'flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-7 gap-4'
          }
        >
          <div>
            <div className={`kicker-label ${isStandalonePage ? 'justify-center' : ''} text-[#DFB76C] mb-2`}>
              <span className="w-5 h-[1.5px] bg-[#DFB76C]" />
              <span>GALLERY</span>
              {isStandalonePage && <span className="w-5 h-[1.5px] bg-[#DFB76C]" />}
            </div>
            <h2 className="heading-section text-[#FDFBF7]">
              <MaskedWordReveal text="A Glimpse Of Our Spaces" delay={0.05} stagger={0.045} />
            </h2>
            <GoldRuleDraw
              tone="dark"
              widthClass="w-20"
              align={isStandalonePage ? 'center' : 'left'}
              delay={0.22}
              className="mt-3"
            />
            {isStandalonePage && (
              <p className="text-lead text-[#EFEAE1]/90 mt-2 max-w-xl mx-auto">
                Browse the two supplied twin-bed room views and disclosed showcase collage for ISHANVI Hostel, Ambegaon Bk, Pune. Other categories are shown as branded overview panels — confirm exact rooms and facilities during your campus visit.
              </p>
            )}
          </div>

          {onViewAllGallery && (
            <motion.button
              type="button"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onViewAllGallery}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFB76C] hover:text-white transition-colors cursor-pointer group ${isStandalonePage ? 'mt-3' : 'self-start sm:self-auto'}`}
            >
              <span>View Gallery</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
          )}
        </motion.div>

        {/* Category Filters for Standalone Page */}
        {isStandalonePage && (
          <div id="gallery-featured" className="flex flex-wrap items-center justify-center gap-2 mb-7 sm:mb-9 pb-3 border-b border-white/15 scroll-mt-24">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setLightboxIndex(null);
                  }}
                  className={`relative px-3.5 sm:px-4 py-2 min-h-[40px] rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-[#102A1C]'
                      : 'bg-white/10 text-[#FDFBF7] hover:text-[#DFB76C] hover:bg-white/15 border border-white/20'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={prefersReduced ? undefined : 'activeGalleryTab'}
                      transition={prefersReduced ? { duration: 0 } : { duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-[#DFB76C] shadow-md"
                    />
                  )}
                  <span className="relative z-10">{cat.label} ({cat.count})</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Unified Asymmetrical 3-Asset Exhibition on /gallery & Asymmetric Showcase on / */}
        {isStandalonePage ? (
          <div id="gallery-exhibition" className="space-y-8 sm:space-y-10 scroll-mt-24">
            {/* Single Non-Duplicated Exhibition: 7-col Windows + 5-col Wardrobe + Full-Width Disclosed Collage Plate */}
            <div className="space-y-6 perspective-stage">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
                {displayPhotos.slice(0, 2).map((photo, index) => (
                  <motion.div
                    key={photo.id}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
                    whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: prefersReduced ? 0.01 : 0.52, delay: prefersReduced ? 0 : index * 0.08, ease: LUXURY_EASE }}
                    className={index === 0 ? 'lg:col-span-7 flex' : 'lg:col-span-5 flex'}
                  >
                    <TiltCard
                      maxTilt={2.2}
                      depth3d={true}
                      className="w-full group bg-[#0E2618] rounded-3xl overflow-hidden shadow-2xl border border-[#DFB76C]/30 hover:border-[#DFB76C]/75 transition-all duration-300 flex flex-col"
                    >
                      <article className="relative flex flex-col flex-1">
                        <button
                          type="button"
                          onClick={() => openLightbox(index)}
                          aria-label={`Open ${photo.title} in lightbox`}
                          className="absolute inset-0 z-10 rounded-3xl cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFB76C]"
                        />
                        <div className={`relative w-full overflow-hidden bg-[#07170E] card-gold-sheen ${index === 0 ? 'aspect-[16/10] lg:aspect-auto lg:h-[360px]' : 'aspect-[4/3] lg:aspect-auto lg:h-[360px]'}`}>
                          {index === 0 ? (
                            <CinematicVideo
                              slotId="GALLERY_CINEMATIC_MOMENTS"
                              posterSrc={photo.image}
                              alt={`${photo.title} - ${photo.caption}`}
                              objectPosition={photo.objectPosition || 'object-center'}
                              priority={true}
                              kenBurns={true}
                              kenBurnsVariant="a"
                              showPlaybackToggle={true}
                              allowMobileTapToPlay={true}
                              className="w-full h-full"
                              mediaClassName="transition-transform duration-700 group-hover:scale-105"
                            />
                          ) : (
                            <ClipRevealFrame direction="right" delay={index * 0.08} className="absolute inset-0 w-full h-full">
                              <ParallaxFrame offset={10} className="absolute inset-0 w-full h-full">
                                <motion.img
                                  layoutId={prefersReduced ? undefined : `gallery-photo-${photo.id}`}
                                  src={photo.image}
                                  alt={`${photo.title} - ${photo.caption}`}
                                  className={`w-full h-full object-cover ${photo.objectPosition || 'object-center'} transition-transform duration-700 group-hover:scale-105`}
                                  loading="eager"
                                  decoding="async"
                                />
                              </ParallaxFrame>
                            </ClipRevealFrame>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/70 via-transparent to-transparent pointer-events-none" />
                          <span className="absolute top-3.5 left-3.5 z-10 px-2.5 py-0.5 rounded-sm bg-[#07170E]/86 backdrop-blur-sm border border-[#DFB76C]/40 text-[10px] font-mono text-[#DFB76C] pointer-events-none">
                            0{index + 1}
                          </span>
                          {(index === 0 || photo.badge) && (
                            <span className="absolute top-3.5 right-3.5 z-10 max-w-[calc(100%-76px)] px-2.5 py-1 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-semibold uppercase tracking-[0.07em] leading-tight text-[#FDFBF7] shadow-sm pointer-events-none text-right">
                              {index === 0 ? 'Motion Film · Supplied Room Photos' : photo.badge}
                            </span>
                          )}
                          <span className="absolute bottom-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#07170E]/80 backdrop-blur-sm border border-white/20 text-[11px] font-medium text-white pointer-events-none">
                            <Maximize2 className="w-3.5 h-3.5 text-[#DFB76C]" />
                            <span>Expand</span>
                          </span>
                        </div>

                        <div className="p-5 sm:p-6 border-t border-white/10 text-left space-y-1 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="heading-card text-base sm:text-lg !text-white group-hover:!text-[#DFB76C] transition-colors">
                              {photo.title}
                            </h3>
                            <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#DFB76C]/90">
                              Angle {index + 1} · Same Room
                            </span>
                          </div>
                          <p className="text-body-sm !text-[#EAE3D2]/85">
                            {photo.caption}
                          </p>
                        </div>
                      </article>
                    </TiltCard>
                  </motion.div>
                ))}
              </div>

              {/* Featured Disclosed Showcase Collage Plate (Index 2) */}
              {displayPhotos[2] && (() => {
                const collage = displayPhotos[2];
                return (
                  <motion.article
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 22 }}
                    whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: prefersReduced ? 0.01 : 0.56, ease: LUXURY_EASE }}
                    className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-[#DFB76C]/35 shadow-2xl bg-[#0E2618]"
                  >
                    <div className="lg:col-span-8 relative bg-[#F6F1E7] p-3 sm:p-5 flex items-center justify-center group">
                      <button
                        type="button"
                        onClick={() => openLightbox(2)}
                        aria-label={`Open ${collage.title} in lightbox`}
                        className="relative w-full aspect-[16/9] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] rounded-xl overflow-hidden"
                      >
                        <motion.img
                          layoutId={prefersReduced ? undefined : `gallery-photo-${collage.id}`}
                          src={collage.image}
                          alt={`${collage.title} - ${collage.caption}`}
                          className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                          loading="lazy"
                          decoding="async"
                        />
                      </button>
                      <span className="absolute top-3.5 left-3.5 z-10 px-2.5 py-0.5 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-mono text-[#DFB76C] pointer-events-none">
                        03
                      </span>
                    </div>

                    <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-5 text-left border-t lg:border-t-0 lg:border-l border-[#DFB76C]/25">
                      <div className="space-y-3">
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#DFB76C] block">
                          Disclosed Collage · Not a Separate Room
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-white leading-snug">
                          {collage.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#EAE3D2]/85 leading-relaxed">
                          {collage.caption}
                        </p>
                      </div>

                      <div className="space-y-3 pt-3 border-t border-white/12">
                        <p className="text-[11px] text-[#DFB76C]/90">
                          {collage.badge}
                        </p>
                        <button
                          type="button"
                          onClick={() => openLightbox(2)}
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#DFB76C] hover:bg-[#EAC885] text-[#102A1C] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Inspect Full Collage</span>
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })()}
            </div>

            {/* Secondary Featured Motion Film Strip */}
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: prefersReduced ? 0.01 : 0.56, ease: LUXURY_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-[#DFB76C]/35 shadow-2xl bg-[#0B2014] items-stretch"
            >
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center gap-3.5 text-left order-2 lg:order-1">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#DFB76C]">
                  Motion Showcase · Supplied Media
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#FDFBF7] leading-snug">
                  Atmospheric Room Walkthrough Film
                </h3>
                <p className="text-xs sm:text-sm text-[#EAE3D2]/85 leading-relaxed">
                  A slow-paced motion study crafted directly from the genuine supplied twin-bed room photographs — offering a calm preview before your in-person residence visit near ISMS Sankalp.
                </p>
                <p className="text-[11px] text-[#DFB76C]/90 pt-3 border-t border-white/12">
                  Visiting hours: {HOSTEL_INFO.visitingHours} · Ambegaon Bk, Pune
                </p>
              </div>
              <div className="lg:col-span-7 relative aspect-[16/9] bg-[#07170E] order-1 lg:order-2">
                <CinematicVideo
                  slotId="HOME_INTRO_BRAND_FILM"
                  kenBurns={true}
                  kenBurnsVariant="b"
                  showPlaybackToggle={true}
                  allowMobileTapToPlay={true}
                  className="w-full h-full"
                />
                <span className="absolute top-3.5 right-3.5 z-20 px-2.5 py-1 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#FDFBF7] pointer-events-none">
                  Motion Film · Compiled from Supplied Room Photos
                </span>
              </div>
            </motion.div>

            <EditorialDivider tone="dark" />

            {/* Architectural Directory Index (Replaces 4 Repetitive Green Overview Boxes) */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1.5 text-left">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#DFB76C] block">
                    Branded Residence Directory · Not Photographs
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FDFBF7]">
                    Additional Categories &amp; Highlights
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#EAE3D2]/80 max-w-md text-left sm:text-right">
                  Photographs for Single rooms, Premium rooms, and common areas are not shown here yet. Request a guided walkthrough in Ambegaon Bk to inspect them directly.
                </p>
              </div>

              <div className="divide-y divide-[#DFB76C]/20 border-t border-b border-[#DFB76C]/20 bg-[#0E2618]/80 backdrop-blur-[2px]">
                {[
                  {
                    num: '01',
                    kicker: 'Room Category',
                    title: 'Single Room',
                    note: 'Private occupancy · Confirm layout & availability on visit',
                    Icon: Bed,
                  },
                  {
                    num: '02',
                    kicker: 'Room Category',
                    title: 'Premium Room',
                    note: 'Upgraded comfort & space · Enquire for current details',
                    Icon: Crown,
                  },
                  {
                    num: '03',
                    kicker: 'Safety Overview',
                    title: '24×7 Security',
                    note: 'Monitored entry gate, visitor register & warden support',
                    Icon: ShieldCheck,
                  },
                  {
                    num: '04',
                    kicker: 'Location Overview',
                    title: 'Ambegaon Bk, Pune',
                    note: `Near ISMS Sankalp Business School · ${HOSTEL_INFO.visitingHours}`,
                    Icon: MapPin,
                  },
                ].map(({ num, kicker, title, note, Icon }) => (
                  <div
                    key={num}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-5 items-center text-left hover:bg-white/[0.03] transition-colors px-2 sm:px-3"
                  >
                    <span className="md:col-span-1 font-serif text-2xl sm:text-3xl text-[#DFB76C] tabular-nums leading-none">
                      {num}
                    </span>
                    <div className="md:col-span-4 flex items-center gap-3">
                      <Icon className="w-4 h-4 text-[#DFB76C]/85 shrink-0" aria-hidden="true" />
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#EAE3D2]/65 block">
                          {kicker}
                        </span>
                        <h4 className="font-serif text-lg sm:text-xl font-bold text-white leading-snug">
                          {title}
                        </h4>
                      </div>
                    </div>
                    <p className="md:col-span-7 text-xs sm:text-sm text-[#EAE3D2]/85 md:text-right">
                      {note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Homepage Asymmetrical 3-Asset Photography Showcase (6 / 3 / 3) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 perspective-stage items-stretch">
              {HOME_PHOTO_TILES.map((photo, idx) => {
                const isCollage = idx === 0;
                return (
                  <motion.div
                    key={photo.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.48, delay: idx * 0.06, ease: LUXURY_EASE }}
                    className={`flex flex-col ${isCollage ? 'md:col-span-6' : 'md:col-span-3'}`}
                  >
                    <TiltCard
                      maxTilt={2.5}
                      depth3d={true}
                      className={`group relative rounded-2xl overflow-hidden flex-1 border border-[#DFB76C]/45 hover:border-[#DFB76C] shadow-lg hover:shadow-2xl cursor-pointer transition-all duration-300 ${
                        isCollage ? 'bg-[#F6F1E7] aspect-[16/9] md:min-h-[300px]' : 'bg-[#07170E] aspect-[4/3] md:aspect-auto md:min-h-[300px]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => openLightbox(idx)}
                        aria-label={`Open ${photo.title} in lightbox`}
                        className="w-full h-full relative block cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFB76C]"
                        title={photo.title}
                      >
                        <motion.img
                          layoutId={prefersReduced ? undefined : `gallery-photo-${photo.id}`}
                          src={photo.image}
                          alt={photo.caption}
                          className={`w-full h-full ${isCollage ? 'object-contain p-1.5' : `object-cover ${photo.objectPosition || 'object-center'}`} transition-transform duration-700 group-hover:scale-105`}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                        />
                        {!isCollage && (
                          <span className="absolute inset-0 bg-gradient-to-t from-[#07170E]/80 via-[#07170E]/12 to-transparent pointer-events-none" />
                        )}
                        <span className={`absolute bottom-2.5 left-3 right-3 z-10 text-xs font-serif font-semibold truncate pointer-events-none text-left ${isCollage ? 'text-[#102A1C] opacity-0 group-hover:opacity-100 transition-opacity' : 'text-[#FDFBF7] text-on-photo'}`}>
                          {photo.title}
                        </span>
                      </button>
                    </TiltCard>
                    {photo.badge && (
                      <p className="mt-2 px-0.5 text-[10px] leading-snug font-medium uppercase tracking-[0.07em] text-[#EAE3D2]/88 text-left">
                        {photo.badge}
                      </p>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Horizontal Hairline Overview Strip (Replaces 2 Miniature Green Boxes) */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#DFB76C]/25 border-t border-b border-[#DFB76C]/25">
              {HOME_ARCH_TILES.map(({ id, title, kicker, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onViewAllGallery?.()}
                  className="flex items-center justify-between gap-4 py-4 px-2 sm:px-5 text-left hover:bg-white/[0.04] transition-colors cursor-pointer group min-h-[56px]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Icon className="w-4 h-4 text-[#DFB76C] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#DFB76C] block">
                        {kicker}
                      </span>
                      <span className="font-serif text-base font-bold text-white group-hover:text-[#DFB76C] transition-colors block truncate">
                        {title}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10.5px] uppercase tracking-[0.12em] text-[#EAE3D2]/70 whitespace-nowrap shrink-0 inline-flex items-center gap-1.5">
                    <span>Overview</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#DFB76C] transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {!isStandalonePage && (
          <p className="mt-4 text-center text-[11px] text-[#EAE3D2]/75 tracking-[0.03em]">
            Click any of the three supplied photographs to inspect full frame in lightbox · Visit {HOSTEL_INFO.visitingHours} to view all spaces in person.
          </p>
        )}
      </div>

      {/* Lightbox Modal (portaled above Navbar, chapter rail, and floating controls) */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {activePhoto && lightboxIndex !== null && (
            <motion.div
              ref={lightboxRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="gallery-lightbox-title"
              aria-describedby="gallery-lightbox-caption"
              tabIndex={-1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReduced ? 0.01 : 0.25, ease: LUXURY_EASE }}
              className="fixed inset-0 z-[90] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6 gap-3"
              onClick={closeLightbox}
            >
            <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
              Photo {lightboxIndex + 1} of {displayPhotos.length}: {activePhoto.title}
              {activePhoto.badge ? `, ${activePhoto.badge}` : ''}
            </div>
            <motion.button
              ref={closeButtonRef}
              type="button"
              whileHover={prefersReduced ? undefined : { scale: 1.08 }}
              whileTap={prefersReduced ? undefined : { scale: 0.92 }}
              onClick={closeLightbox}
              className="absolute top-3 right-3 sm:top-5 sm:right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer z-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C]"
              aria-label="Close photo"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </motion.button>

            {displayPhotos.length > 1 && (
              <>
                <motion.button
                  type="button"
                  whileHover={prefersReduced ? undefined : { scale: 1.08 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    prevPhoto();
                  }}
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/65 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer z-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C]"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={prefersReduced ? undefined : { scale: 1.08 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    nextPhoto();
                  }}
                  className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/65 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer z-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C]"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </motion.button>
              </>
            )}

            <AnimatePresence mode="wait" custom={lightboxDirection}>
              <motion.div
                key={activePhoto.id}
                custom={lightboxDirection}
                variants={
                  prefersReduced || isInitialLightboxOpen ? undefined : lightboxSlideVariants
                }
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : isInitialLightboxOpen
                    ? { opacity: 0 }
                    : 'enter'
                }
                animate={prefersReduced || isInitialLightboxOpen ? { opacity: 1 } : 'center'}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : isInitialLightboxOpen
                    ? { opacity: 0, scale: 0.96 }
                    : 'exit'
                }
                transition={{ duration: prefersReduced ? 0.01 : 0.28, ease: LUXURY_EASE }}
                drag={prefersReduced || displayPhotos.length <= 1 ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleLightboxDragEnd}
                className="max-w-4xl w-full flex flex-col items-center justify-center px-12 sm:px-16 touch-pan-y cursor-grab active:cursor-grabbing"
                onClick={(e) => e.stopPropagation()}
                onTouchStart={handleLightboxTouchStart}
                onTouchEnd={handleLightboxTouchEnd}
              >
                <div className="relative flex items-center justify-center">
                  <motion.img
                    layoutId={
                      !prefersReduced && isInitialLightboxOpen
                        ? `gallery-photo-${activePhoto.id}`
                        : undefined
                    }
                    src={activePhoto.image}
                    alt={activePhoto.title}
                    draggable={false}
                    transition={{ duration: prefersReduced ? 0.01 : 0.4, ease: LUXURY_EASE }}
                    className="max-w-full max-h-[54vh] sm:max-h-[60vh] rounded-lg object-contain shadow-2xl border border-white/10 select-none"
                  />
                  {activePhoto.badge && (
                    <span className="absolute top-2.5 right-2.5 max-w-[calc(100%-20px)] text-center leading-tight px-2.5 py-1 rounded-full bg-[#07170E]/85 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.08em] text-[#FDFBF7] shadow-sm pointer-events-none">
                      {activePhoto.badge}
                    </span>
                  )}
                </div>

                <div className="text-center mt-3 sm:mt-4 text-white space-y-1 max-w-2xl">
                  <h3 id="gallery-lightbox-title" className="font-serif text-base sm:text-xl font-bold text-[#DFB76C]">
                    {activePhoto.title}
                  </h3>
                  <p id="gallery-lightbox-caption" className="text-xs sm:text-sm text-slate-300">
                    {activePhoto.caption}
                  </p>
                  <p className="text-[11px] text-slate-400 tabular-nums">
                    {lightboxIndex + 1} of {displayPhotos.length}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {displayPhotos.length > 1 && (
              <nav
                aria-label="Gallery thumbnails"
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-3xl overflow-x-auto px-2 py-1 mt-1"
              >
                <div className="flex items-center justify-start sm:justify-center gap-2 min-w-max mx-auto">
                  {displayPhotos.map((photo, idx) => {
                    const isActive = idx === lightboxIndex;
                    return (
                      <button
                        key={photo.id}
                        ref={(el) => {
                          thumbRefs.current[idx] = el;
                        }}
                        type="button"
                        onClick={() => jumpToPhoto(idx)}
                        aria-current={isActive ? 'true' : undefined}
                        aria-label={`View photo ${idx + 1} of ${displayPhotos.length}: ${photo.title}`}
                        className={`relative shrink-0 w-14 h-10 sm:w-16 sm:h-11 rounded-md overflow-hidden border-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C] focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                          isActive
                            ? 'border-[#DFB76C] opacity-100 scale-105 shadow-lg'
                            : 'border-white/20 opacity-55 hover:opacity-90'
                        }`}
                      >
                        <img
                          src={photo.image}
                          alt=""
                          aria-hidden="true"
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </button>
                    );
                  })}
                </div>
              </nav>
            )}
          </motion.div>
        )}
      </AnimatePresence>,
        document.body
      )}
    </section>
  );
};

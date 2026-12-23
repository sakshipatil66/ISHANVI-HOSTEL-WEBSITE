import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG, createDirectionalSlideVariants } from '../lib/motion';
import { useDialogFocus, isEditableEventTarget } from '../lib/useDialogFocus';
import { TiltCard } from './TiltCard';
import {
  ParallaxFrame,
  ClipRevealFrame,
  EditorialDivider,
  MaskedWordReveal,
  CinematicBackdrop,
} from './CinematicReveal';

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
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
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

  const HOME_FEATURED_IDS = [
    'student-living-concept',    // 1. Reception
    'recreation-lounge-concept', // 2. Lounge
    'study-lounge-concept',      // 3. Study Room
    'premium-room-preview',      // 4. Premium Suite
    'community-terrace-concept', // 5. Terrace
  ];

  const homeFeaturedPhotos = HOME_FEATURED_IDS.map((id) =>
    GALLERY_PHOTOS.find((p) => p.id === id)
  ).filter((p): p is (typeof GALLERY_PHOTOS)[number] => Boolean(p));

  const displayPhotos = isStandalonePage
    ? selectedCategory === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory)
    : homeFeaturedPhotos;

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

  const handleLightboxTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleLightboxTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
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
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [lightboxIndex, nextPhoto, prevPhoto]);

  const activePhoto =
    lightboxIndex !== null && displayPhotos[lightboxIndex]
      ? displayPhotos[lightboxIndex]
      : null;

  return (
    <section id="gallery" className={`${isStandalonePage ? 'section-space-lg' : 'section-space'} bg-[#102A1C] text-white relative overflow-hidden`}>
      <CinematicBackdrop
        src="/assets/images/community_terrace_hd_1793946912508.jpg"
        tone="emerald"
        opacityClass="opacity-[0.24]"
        drift="a"
        label="Illustrative Concept Background"
      />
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
            {isStandalonePage && (
              <p className="text-lead text-[#EFEAE1]/90 mt-2 max-w-xl mx-auto">
                Browse available ISHANVI room views and illustrative student living imagery for Ambegaon Bk, Pune. Please confirm exact room furnishings and facilities during your campus visit.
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

        {/* Curated Featured Room Diptych on Dedicated /gallery Page */}
        {isStandalonePage && (
          <motion.div
            id="gallery-featured"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="mb-10 sm:mb-12 space-y-6 scroll-mt-24"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
              <figure className="md:col-span-7 flex flex-col gap-2">
                <div className="relative overflow-hidden rounded-3xl bg-[#08160E] border border-[#DFB76C]/35 shadow-2xl flex-1">
                  <ClipRevealFrame direction="up" className="w-full h-full">
                    <ParallaxFrame offset={12} className="aspect-[16/10] md:aspect-auto md:h-full md:min-h-[260px] lg:min-h-[300px] w-full">
                      <img
                        src="/assets/images/room_single_auth.jpg"
                        alt="Single room with wooden wardrobe, study desk, and daylight window at ISHANVI Hostel"
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                        loading="eager"
                        decoding="async"
                      />
                    </ParallaxFrame>
                  </ClipRevealFrame>
                  <span className="absolute bottom-3 left-3 z-10 px-3 py-1 rounded-full bg-[#07170E]/80 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FDFBF7] pointer-events-none">
                    Featured Room View
                  </span>
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-[#EAE3D2]/80">
                  <span className="font-semibold text-[#DFB76C]">Single Room</span>
                  <span>Private room view · Confirm exact unit furnishings on visit</span>
                </figcaption>
              </figure>

              <figure className="md:col-span-5 flex flex-col gap-2">
                <div className="relative overflow-hidden rounded-3xl bg-[#08160E] border border-[#DFB76C]/35 shadow-2xl flex-1">
                  <ClipRevealFrame direction="up" delay={0.12} className="w-full h-full">
                    <ParallaxFrame offset={14} className="aspect-[16/10] md:aspect-auto md:h-full md:min-h-[260px] lg:min-h-[300px] w-full">
                      <img
                        src="/assets/images/room_double_auth_clean.jpg"
                        alt="Double sharing room with individual beds and wardrobe storage at ISHANVI Hostel"
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                        loading="eager"
                        decoding="async"
                      />
                    </ParallaxFrame>
                  </ClipRevealFrame>
                  <span className="absolute bottom-3 left-3 z-10 px-3 py-1 rounded-full bg-[#07170E]/80 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FDFBF7] pointer-events-none">
                    Twin Sharing View
                  </span>
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-[#EAE3D2]/80">
                  <span className="font-semibold text-[#DFB76C]">Double / Sharing</span>
                  <span>Shared room layout · Ambegaon Bk</span>
                </figcaption>
              </figure>
            </div>
            <EditorialDivider tone="dark" className="pt-2" />
          </motion.div>
        )}

        {/* Category Filters for Standalone Page */}
        {isStandalonePage && (
          <div id="gallery-exhibition" className="flex flex-wrap items-center justify-center gap-2 mb-6 sm:mb-8 pb-3 border-b border-white/15 scroll-mt-24">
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
                      layoutId="activeGalleryTab"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-[#DFB76C] shadow-md"
                    />
                  )}
                  <span className="relative z-10">{cat.label} ({cat.count})</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Photos Grid: Distinct Editorial Exhibition Layout on /gallery & Clean Tiles on / */}
        {isStandalonePage ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 perspective-stage">
            <AnimatePresence mode="popLayout">
              {displayPhotos.map((photo, index) => {
                const isAll = selectedCategory === 'all';
                const colSpanClass = isAll
                  ? index === 0
                    ? 'sm:col-span-2 lg:col-span-7'
                    : index === 1
                    ? 'lg:col-span-5'
                    : index === 5
                    ? 'lg:col-span-5'
                    : index === 6
                    ? 'lg:col-span-7'
                    : index === 9
                    ? 'sm:col-span-2 lg:col-span-4'
                    : 'lg:col-span-4'
                  : 'lg:col-span-4';
                const isTallPairedRow =
                  isAll && (index === 0 || index === 1 || index === 5 || index === 6);
                return (
                <motion.div
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.42, delay: index * 0.05, ease: LUXURY_EASE }}
                  className={`flex ${colSpanClass}`}
                >
                  <TiltCard
                    maxTilt={3}
                    className="w-full group bg-[#143322] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl border border-[#DFB76C]/25 hover:border-[#DFB76C]/70 transition-all duration-300 cursor-pointer flex flex-col"
                  >
                    <article className="relative flex flex-col flex-1">
                      <button
                        type="button"
                        onClick={() => openLightbox(index)}
                        aria-label={`Open ${photo.title} in lightbox`}
                        className="absolute inset-0 z-20 rounded-3xl cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFB76C]"
                      />
                      <div className={`relative ${isTallPairedRow ? 'aspect-[16/10] lg:aspect-auto lg:h-[300px] xl:h-[330px]' : 'aspect-[16/10]'} overflow-hidden bg-[#08160E] card-gold-sheen`}>
                        <motion.img
                          layoutId={`gallery-photo-${photo.id}`}
                          src={photo.image}
                          alt={`${photo.title} - ${photo.caption}`}
                          className={`w-full h-full object-cover ${photo.objectPosition || 'object-center'} transition-transform duration-700 group-hover:scale-105`}
                          referrerPolicy="no-referrer"
                          loading={index < 6 ? 'eager' : 'lazy'}
                          decoding="async"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#08160E]/65 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        <span className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full bg-[#07170E]/75 backdrop-blur-sm border border-[#DFB76C]/35 text-[10px] font-mono text-[#DFB76C] pointer-events-none">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {photo.badge && (
                          <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-[#07170E]/80 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.1em] text-[#FDFBF7] shadow-sm pointer-events-none">
                            {photo.badge}
                          </span>
                        )}
                        <span className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-sm border border-white/20 text-[11px] font-medium text-white opacity-90 group-hover:opacity-100 transition-opacity pointer-events-none">
                          <Maximize2 className="w-3.5 h-3.5 text-[#DFB76C]" />
                          <span>Expand</span>
                        </span>
                      </div>

                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between border-t border-white/10 text-left">
                        <div className="space-y-1.5">
                          <span className="text-[11px] font-bold text-[#DFB76C] uppercase tracking-[0.14em] block">
                            {photo.category.toUpperCase()}
                          </span>
                          <h3 className="heading-card text-base sm:text-lg !text-white group-hover:!text-[#DFB76C] transition-colors">
                            {photo.title}
                          </h3>
                          <p className="text-body-sm !text-[#EAE3D2]/80 mt-1">
                            {photo.caption}
                          </p>
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <div className={`grid gap-3 sm:gap-4 perspective-stage ${displayPhotos.length <= 3 ? 'grid-cols-1 sm:grid-cols-3' : displayPhotos.length === 4 ? 'grid-cols-2 lg:grid-cols-4' : displayPhotos.length === 5 ? 'grid-cols-2 sm:grid-cols-6 lg:grid-cols-5' : 'grid-cols-2 md:grid-cols-4'}`}>
            {displayPhotos.map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.04, ease: LUXURY_EASE }}
                className={`flex flex-col ${
                  displayPhotos.length === 5
                    ? index < 3
                      ? 'sm:col-span-2 lg:col-span-1'
                      : index === 3
                      ? 'sm:col-span-3 lg:col-span-1'
                      : 'col-span-2 sm:col-span-3 lg:col-span-1'
                    : ''
                }`}
              >
                <TiltCard
                  maxTilt={4}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/10] bg-black/20 border border-white/15 hover:border-[#DFB76C] shadow-lg hover:shadow-2xl cursor-pointer transition-all duration-300 card-gold-sheen"
                >
                  <button
                    type="button"
                    onClick={() => openLightbox(index)}
                    aria-label={`Open ${photo.title} in lightbox`}
                    className="w-full h-full relative block cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFB76C]"
                    title={photo.title}
                  >
                    <motion.img
                      layoutId={`gallery-photo-${photo.id}`}
                      src={photo.image}
                      alt={photo.title}
                      className={`w-full h-full object-cover ${photo.objectPosition || 'object-center'} transition-transform duration-700 group-hover:scale-110`}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="async"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#07170E]/85 via-[#07170E]/20 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    <span className="absolute bottom-2.5 left-3 right-3 z-10 text-xs font-serif font-semibold text-[#FDFBF7] truncate opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 text-on-photo pointer-events-none text-left">
                      {photo.title}
                    </span>
                    {photo.badge && (
                      <span className="hidden sm:inline-flex absolute top-2.5 right-2.5 z-10 px-2.5 py-0.5 rounded-full bg-[#07170E]/80 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-medium uppercase tracking-[0.08em] text-[#FDFBF7] shadow-sm pointer-events-none max-w-[calc(100%-20px)] truncate">
                        {photo.badge}
                      </span>
                    )}
                  </button>
                </TiltCard>
                {photo.badge && (
                  <p className="sm:hidden mt-1.5 px-1 text-[10px] font-medium uppercase tracking-[0.08em] text-[#EAE3D2]/80 truncate text-left">
                    {photo.badge}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {!isStandalonePage && (
          <p className="mt-4 text-center text-[11px] text-[#EAE3D2]/75 tracking-[0.03em]">
            Click any frame to inspect · Clearly labeled illustrative concepts &amp; room previews. View Gallery for all 10 frames including room views.
          </p>
        )}
      </div>

      {/* Lightbox Modal */}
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
            transition={{ duration: 0.25, ease: LUXURY_EASE }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={closeLightbox}
          >
            <motion.button
              ref={closeButtonRef}
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={closeLightbox}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer z-50"
              aria-label="Close photo"
            >
              <X className="w-5 h-5" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer z-50"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer z-50"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.button>

            <AnimatePresence mode="wait" custom={lightboxDirection}>
              <motion.div
                key={activePhoto.id}
                custom={lightboxDirection}
                variants={isInitialLightboxOpen ? undefined : lightboxSlideVariants}
                initial={isInitialLightboxOpen ? { opacity: 0 } : 'enter'}
                animate={isInitialLightboxOpen ? { opacity: 1 } : 'center'}
                exit={isInitialLightboxOpen ? { opacity: 0, scale: 0.96 } : 'exit'}
                transition={{ duration: 0.28, ease: LUXURY_EASE }}
                className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center px-8 sm:px-14 touch-pan-y"
                onClick={(e) => e.stopPropagation()}
                onTouchStart={handleLightboxTouchStart}
                onTouchEnd={handleLightboxTouchEnd}
              >
                <motion.img
                  layoutId={isInitialLightboxOpen ? `gallery-photo-${activePhoto.id}` : undefined}
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  transition={{ duration: 0.4, ease: LUXURY_EASE }}
                  className="max-w-full max-h-[68vh] rounded-lg object-contain shadow-2xl border border-white/10 select-none"
                  referrerPolicy="no-referrer"
                />
                <div className="text-center mt-4 text-white space-y-1">
                  <h3 id="gallery-lightbox-title" className="font-serif text-lg sm:text-xl font-bold text-[#DFB76C]">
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
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

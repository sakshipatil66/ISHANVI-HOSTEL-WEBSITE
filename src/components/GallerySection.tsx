import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion, type PanInfo } from 'motion/react';
import { ArrowRight, X, ChevronLeft, ChevronRight, Maximize2, BedDouble, BookOpen, ShieldCheck, MapPin } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/hostelData';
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
import { CinematicVideo } from './CinematicVideo';
import {
  BrandedArchitecturalBackdrop,
  BrandedArchitecturalPanel,
  type ArchitecturalMotif,
} from './BrandedArchitecturalPanel';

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

  const HOME_COLLAGE_PHOTO: (typeof GALLERY_PHOTOS)[number] = {
    id: 'supplied-room-collage',
    title: 'Room Showcase Collage',
    category: 'rooms',
    image: '/assets/images/hero_slide_flyer_clean.jpg',
    caption: 'Supplied showcase collage featuring ISHANVI room layouts. Confirm exact furnishings and available units during your in-person visit.',
    badge: 'Showcase Collage · Supplied Room Photos',
    objectPosition: 'object-[68%_center]',
  };

  const HOME_ARCH_TILES: Array<{
    id: string;
    title: string;
    kicker: string;
    motif: ArchitecturalMotif;
    tone: 'emerald' | 'deep';
    Icon: typeof BedDouble;
  }> = [
    { id: 'arch-rooms', title: 'Rooms', kicker: 'Single · Double · Premium', motif: 'arch', tone: 'deep', Icon: BedDouble },
    { id: 'arch-study', title: 'Study Spaces', kicker: 'Quiet Daily Focus', motif: 'grid', tone: 'emerald', Icon: BookOpen },
    { id: 'arch-security', title: 'Security & Support', kicker: '24×7 Monitored Entry', motif: 'compass', tone: 'deep', Icon: ShieldCheck },
    { id: 'arch-location', title: 'Campus Location', kicker: 'Near ISMS Sankalp', motif: 'horizon', tone: 'emerald', Icon: MapPin },
  ];

  const displayPhotos = isStandalonePage
    ? selectedCategory === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory)
    : [HOME_COLLAGE_PHOTO];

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
                  <ClipRevealFrame direction="left" className="w-full h-full">
                    <ParallaxFrame offset={12} className="aspect-[16/10] md:aspect-auto md:h-full md:min-h-[260px] lg:min-h-[300px] w-full">
                      <CinematicVideo
                        slotId="room-single-real"
                        posterSrc="/assets/images/room_single_auth.jpg"
                        alt="Single room with wooden wardrobe, study desk, and daylight window at ISHANVI Hostel"
                        priority
                        allowMobileTapToPlay
                        showPlaybackToggle
                        className="w-full h-full"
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
                  <ClipRevealFrame direction="right" delay={0.12} className="w-full h-full">
                    <ParallaxFrame offset={14} className="aspect-[16/10] md:aspect-auto md:h-full md:min-h-[260px] lg:min-h-[300px] w-full">
                      <CinematicVideo
                        slotId="room-double-real"
                        posterSrc="/assets/images/room_double_auth_clean.jpg"
                        alt="Double sharing room with individual beds and wardrobe storage at ISHANVI Hostel"
                        priority
                        allowMobileTapToPlay
                        showPlaybackToggle
                        className="w-full h-full"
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
                  layout={!prefersReduced}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                  transition={{ duration: prefersReduced ? 0.01 : 0.42, delay: prefersReduced ? 0 : index * 0.05, ease: LUXURY_EASE }}
                  className={`flex ${colSpanClass}`}
                >
                  <TiltCard
                    maxTilt={3}
                    depth3d={true}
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
                          layoutId={prefersReduced ? undefined : `gallery-photo-${photo.id}`}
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
          <div className="grid gap-3 sm:gap-4 perspective-stage grid-cols-2 sm:grid-cols-6 lg:grid-cols-5">
            {/* Tile 1: Approved Supplied Room Collage (opens in lightbox) */}
            <motion.div
              key={HOME_COLLAGE_PHOTO.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.45, delay: 0, ease: LUXURY_EASE }}
              className="flex flex-col col-span-2 sm:col-span-2 lg:col-span-1"
            >
              <TiltCard
                maxTilt={3.5}
                depth3d={true}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/10] bg-black/20 border border-[#DFB76C]/45 hover:border-[#DFB76C] shadow-lg hover:shadow-2xl cursor-pointer transition-all duration-300 card-gold-sheen"
              >
                <button
                  type="button"
                  onClick={() => openLightbox(0)}
                  aria-label={`Open ${HOME_COLLAGE_PHOTO.title} in lightbox`}
                  className="w-full h-full relative block cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFB76C]"
                  title={HOME_COLLAGE_PHOTO.title}
                >
                  <motion.img
                    layoutId={prefersReduced ? undefined : `gallery-photo-${HOME_COLLAGE_PHOTO.id}`}
                    src={HOME_COLLAGE_PHOTO.image}
                    alt="Showcase collage of supplied ISHANVI room photographs"
                    className={`w-full h-full object-cover ${HOME_COLLAGE_PHOTO.objectPosition || 'object-center'} transition-transform duration-700 group-hover:scale-110`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#07170E]/85 via-[#07170E]/20 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <span className="absolute bottom-2.5 left-3 right-3 z-10 text-xs font-serif font-semibold text-[#FDFBF7] truncate opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 text-on-photo pointer-events-none text-left">
                    {HOME_COLLAGE_PHOTO.title}
                  </span>
                  <span className="hidden sm:inline-flex absolute top-2.5 right-2.5 z-10 px-2.5 py-0.5 rounded-full bg-[#07170E]/85 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.08em] text-[#FDFBF7] shadow-sm pointer-events-none max-w-[calc(100%-20px)] truncate">
                    {HOME_COLLAGE_PHOTO.badge}
                  </span>
                </button>
              </TiltCard>
              <p className="sm:hidden mt-1.5 px-1 text-[10px] font-medium uppercase tracking-[0.08em] text-[#EAE3D2]/85 truncate text-left">
                {HOME_COLLAGE_PHOTO.badge}
              </p>
            </motion.div>

            {/* Tiles 2–5: Distinct Branded Architectural Overview Panels */}
            {HOME_ARCH_TILES.map(({ id, title, kicker, motif, tone, Icon }, idx) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.45, delay: (idx + 1) * 0.04, ease: LUXURY_EASE }}
                className={`flex flex-col ${
                  idx < 2 ? 'sm:col-span-2 lg:col-span-1' : 'sm:col-span-3 lg:col-span-1'
                }`}
              >
                <TiltCard
                  maxTilt={3.5}
                  depth3d={true}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/10] bg-[#07170E] border border-[#DFB76C]/25 hover:border-[#DFB76C] shadow-lg hover:shadow-2xl cursor-pointer transition-all duration-300 card-gold-sheen"
                >
                  <button
                    type="button"
                    onClick={() => onViewAllGallery?.()}
                    aria-label={`Explore ${title} in gallery`}
                    className="w-full h-full relative block cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFB76C]"
                  >
                    <div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.03]">
                      <BrandedArchitecturalPanel
                        motif={motif}
                        Icon={Icon}
                        kicker={kicker}
                        title={title}
                        tone={tone}
                        compact
                      />
                    </div>
                  </button>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        )}

        {!isStandalonePage && (
          <p className="mt-4 text-center text-[11px] text-[#EAE3D2]/75 tracking-[0.03em]">
            Click the supplied showcase collage to inspect full frame · Visit in person during 9:00 AM – 8:00 PM to view actual spaces.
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
            transition={{ duration: prefersReduced ? 0.01 : 0.25, ease: LUXURY_EASE }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6 gap-3"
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
                    referrerPolicy="no-referrer"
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
                          referrerPolicy="no-referrer"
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
      </AnimatePresence>
    </section>
  );
};

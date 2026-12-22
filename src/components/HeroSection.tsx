import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  MessageSquare,
  Bed,
  Wifi,
  ShieldCheck,
  Users,
  MapPin,
} from 'lucide-react';
import { HOSTEL_INFO } from '../data/hostelData';
import { LUXURY_EASE } from '../lib/motion';
import { isOverlayDialogOpen, isEditableEventTarget } from '../lib/useDialogFocus';
import { MaskedLineReveal } from './CinematicReveal';

interface HeroSectionProps {
  onOpenEnquiry: (roomName?: string) => void;
  onExploreRooms?: () => void;
}

interface HeroSlide {
  id: number;
  image: string;
  alt: string;
  objectPosition?: string;
  badge?: string;
}

const SLIDE_DURATION_MS = 5000;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    image: '/assets/images/hero_student_clean_hd.jpg',
    alt: 'Illustrative welcome hero showing a smiling student at ISHANVI Hostel & Accommodation',
    objectPosition: 'object-[60%_20%] md:object-center',
    badge: 'Illustrative Concept',
  },
  {
    id: 1,
    image: '/assets/images/hero_slide_flyer_clean.jpg',
    alt: 'Official ISHANVI Hostel and Accommodation room showcase visual',
    objectPosition: 'object-[66%_center] md:object-[72%_center]',
  },
  {
    id: 2,
    image: '/assets/images/hero_slide_room_hd.jpg',
    alt: 'Furnished twin sharing student bedroom with wooden wardrobe and window at ISHANVI Hostel',
    objectPosition: 'object-center',
  },
  {
    id: 3,
    image: '/assets/images/room_single_auth.jpg',
    alt: 'Single Room with wooden wardrobe, study desk, and daylight window at ISHANVI Hostel',
    objectPosition: 'object-center',
  },
];

const HERO_COPY = {
  kicker: 'SAFE STAY · BETTER LIVING · BRIGHTER TOMORROW',
  title: 'A Comfortable Stay',
  titleAccent: 'For A Brighter Tomorrow',
  subtitle:
    'Safe, secure, and thoughtfully managed accommodation for students & working professionals. Prime location near ISMS Sankalp Business School, Ambegaon Bk, Pune.',
  primaryCta: 'Explore Rooms',
  secondaryCta: 'Enquire for Admission',
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenEnquiry,
  onExploreRooms,
}) => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
  }, []);

  useEffect(() => {
    HERO_SLIDES.forEach((heroSlide) => {
      const img = new Image();
      img.src = heroSlide.image;
    });
  }, []);

  useEffect(() => {
    resetTimer();
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
      } else {
        resetTimer();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [resetTimer]);

  const handleNext = () => {
    nextSlide();
    resetTimer();
  };

  const handlePrev = () => {
    prevSlide();
    resetTimer();
  };

  const handleDot = (idx: number) => {
    goToSlide(idx);
    resetTimer();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOverlayDialogOpen() || isEditableEventTarget(e.target)) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight') {
        nextSlide();
        resetTimer();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
        resetTimer();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, resetTimer]);

  const activeSlide = HERO_SLIDES[currentSlide];

  return (
    <section
      className="hero-shell"
      aria-label="ISHANVI Luxury 4-Image Hero Slider"
    >
      {/* HERO SLIDER VIEWPORT */}
      <div className="hero-viewport">
        {/* BACKGROUND SLIDES */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.75, ease: 'easeInOut' },
                scale: { duration: 5.5, ease: 'easeOut' },
              }}
              className="absolute inset-0 w-full h-full flex items-center justify-center"
            >
              <img
                src={activeSlide.image}
                alt={activeSlide.alt}
                className={`w-full h-full object-cover ${
                  activeSlide.objectPosition || 'object-center'
                } select-none`}
                fetchPriority={activeSlide.id === 0 ? 'high' : 'auto'}
                loading="eager"
                decoding="async"
              />

              {/* ORIGINAL EDITORIAL GRADIENT OVERLAYS */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#05130B]/95 via-[#05130B]/80 md:via-[#05130B]/70 to-[#05130B]/45 md:to-[#05130B]/25" />
                <div className="absolute inset-x-0 bottom-0 h-28 md:h-36 bg-gradient-to-t from-[#040E08]/95 via-[#040E08]/45 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-16 md:h-20 bg-gradient-to-b from-black/50 to-transparent" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Accessible background enquiry trigger */}
        <button
          type="button"
          onClick={() => onOpenEnquiry('Hero Admission Enquiry')}
          aria-label="Enquire about ISHANVI Hostel"
          title="Click to enquire about ISHANVI Hostel"
          className="absolute inset-0 z-10 w-full h-full cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFB76C]"
        />

        {/* ILLUSTRATIVE BADGE (Top Right — only on conceptual slides) */}
        {activeSlide.badge && (
          <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-6 z-30 pointer-events-none">
            <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-sm border border-white/25 text-[11px] font-medium uppercase tracking-[0.12em] text-white/95 shadow-sm">
              {activeSlide.badge}
            </span>
          </div>
        )}

        {/* HERO CONTENT */}
        <div className="flex relative z-20 w-full max-w-7xl mx-auto px-9 min-[360px]:px-10 sm:px-14 md:px-16 pt-6 sm:pt-8 pb-14 sm:pb-12 my-auto pointer-events-none">
          <div className="w-full min-w-0 max-w-2xl space-y-2.5 sm:space-y-3.5 md:space-y-4 text-left pointer-events-auto">
            <div className="min-w-0 space-y-1.5 sm:space-y-2">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: LUXURY_EASE }}
                className="flex min-w-0 items-center gap-2 sm:gap-2.5"
              >
                <span className="w-5 sm:w-7 h-[1.5px] bg-[#DFB76C] shadow-[0_0_8px_#DFB76C] shrink-0" />
                <span className="hero-kicker min-w-0">{HERO_COPY.kicker}</span>
              </motion.div>

              <h1 className="title-page text-white max-w-full break-words">
                <MaskedLineReveal immediate delay={0.14}>
                  {HERO_COPY.title}
                </MaskedLineReveal>
                <MaskedLineReveal immediate delay={0.26} className="pb-1">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DFB76C] via-[#FFF3D6] to-[#E8C680] italic font-normal">
                    {HERO_COPY.titleAccent}
                  </span>
                </MaskedLineReveal>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.25, ease: LUXURY_EASE }}
                className="hero-subtitle max-w-xl"
              >
                {HERO_COPY.subtitle}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  if (onExploreRooms) {
                    onExploreRooms();
                  } else {
                    onOpenEnquiry('Room Enquiry');
                  }
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-gradient-to-r from-[#DFB76C] via-[#E8C680] to-[#DFB76C] text-[#051009] text-xs sm:text-sm font-bold shadow-[0_4px_20px_rgba(223,183,108,0.35)] hover:shadow-[0_8px_28px_rgba(223,183,108,0.45)] transition-shadow cursor-pointer min-h-[44px] group"
              >
                <span>{HERO_COPY.primaryCta}</span>
                <ArrowRight className="w-4 h-4 text-[#051009] transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenEnquiry('Admission Enquiry')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-black/60 hover:bg-[#102A1C] text-white border border-[#DFB76C]/60 hover:border-[#DFB76C] text-xs sm:text-sm font-semibold backdrop-blur-md shadow-md transition-colors cursor-pointer min-h-[44px]"
              >
                <MessageSquare className="w-4 h-4 text-[#DFB76C] shrink-0" />
                <span>{HERO_COPY.secondaryCta}</span>
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* ORIGINAL CENTERED DOT INDICATORS */}
        <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 sm:gap-2.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 shadow-lg pointer-events-auto">
          {HERO_SLIDES.map((s, idx) => {
            const isActive = currentSlide === idx;
            return (
              <button
                key={s.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDot(idx);
                }}
                aria-label={`Switch to slide ${idx + 1}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:h-10 before:-inset-x-[3px] sm:before:-inset-x-[5px] transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'w-6 sm:w-7 h-1.5 sm:h-2 rounded-full bg-white/30'
                    : 'w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-white/60 hover:bg-white'
                }`}
              >
                {isActive && (
                  <span className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
                    <span
                      key={`progress-${currentSlide}`}
                      aria-hidden="true"
                      style={{ ['--slide-duration' as string]: `${SLIDE_DURATION_MS}ms` }}
                      className="block w-full h-full rounded-full bg-[#DFB76C] shadow-[0_0_8px_#DFB76C] animate-hero-progress"
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ORIGINAL SIDE PREVIOUS / NEXT ARROWS (PRESENT IN LIVE NETLIFY) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label="Previous Slide"
          className="absolute left-1.5 sm:left-3 md:left-5 top-1/2 -translate-y-1/2 z-30 w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 rounded-full bg-[#0B1E13]/65 hover:bg-[#102A1C] text-white hover:text-[#DFB76C] border border-white/20 hover:border-[#DFB76C]/80 hidden sm:flex items-center justify-center transition-all cursor-pointer backdrop-blur-md shadow-lg hover:scale-110 active:scale-95 group"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 transition-transform group-hover:-translate-x-0.5" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label="Next Slide"
          className="absolute right-1.5 sm:right-3 md:right-5 top-1/2 -translate-y-1/2 z-30 w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 rounded-full bg-[#0B1E13]/65 hover:bg-[#102A1C] text-white hover:text-[#DFB76C] border border-white/20 hover:border-[#DFB76C]/80 hidden sm:flex items-center justify-center transition-all cursor-pointer backdrop-blur-md shadow-lg hover:scale-110 active:scale-95 group"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* ORIGINAL BOTTOM FEATURE STRIP */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.55,
          delay: 0.4,
          ease: LUXURY_EASE,
        }}
        className="relative z-20 w-full bg-[#FAF8F5] border-t border-[#DFB76C]/30 text-[#102A1C] py-2 sm:py-2.5 px-3 sm:px-6 lg:px-8 shadow-md shrink-0"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex-1 min-w-0 flex items-center justify-start gap-1.5 sm:gap-3 md:gap-4 text-xs sm:text-sm font-semibold text-[#102A1C] overflow-x-auto no-scrollbar scroll-smooth touch-pan-x py-0.5">
            {[
              { label: 'Comfortable Rooms', query: 'Comfortable Rooms', Icon: Bed },
              { label: 'Wi-Fi Connectivity', query: 'Wi-Fi Connectivity', Icon: Wifi },
              { label: '24/7 Security', query: '24/7 Security', Icon: ShieldCheck },
              { label: 'Supportive Community', query: 'Supportive Community', Icon: Users },
              { label: 'Near ISMS Sankalp', query: 'Prime Location', Icon: MapPin },
            ].map(({ label, query, Icon }) => (
              <motion.button
                key={label}
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenEnquiry(query)}
                className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white border border-[#EAE3D2] hover:border-[#C5A059] hover:shadow-xs text-[#102A1C] text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 shadow-2xs transition-colors cursor-pointer"
              >
                <Icon className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>{label}</span>
              </motion.button>
            ))}
          </div>

          <a
            href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
            className="text-xs font-bold text-[#102A1C] hover:text-[#8C6D2D] transition-colors items-center gap-1.5 shrink-0 whitespace-nowrap hidden sm:flex"
            title="Call Admissions Reception"
          >
            <span>Call Admissions:</span>
            <span className="font-mono text-[#8C6D2D]">
              {HOSTEL_INFO.phonePrimary}
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

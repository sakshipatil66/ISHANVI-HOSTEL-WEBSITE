import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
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
  Pause,
  Play,
} from 'lucide-react';
import { HOSTEL_INFO } from '../data/hostelData';
import { LUXURY_EASE } from '../lib/motion';
import { isOverlayDialogOpen, isEditableEventTarget } from '../lib/useDialogFocus';

interface HeroSectionProps {
  onOpenEnquiry: (roomName?: string) => void;
  onExploreRooms?: () => void;
}

interface HeroSlide {
  id: number;
  code: string;
  label: string;
  image: string;
  alt: string;
  objectPosition?: string;
  brandBadge?: string;
  kicker: string;
  title: string;
  titleAccent: string;
  subtitle: string;
}

const SLIDE_DURATION_MS = 3000;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    code: '01',
    label: 'Student Living',
    image: '/assets/images/hero_slide_resident_hd.jpg',
    alt: 'Illustrative welcome hero showing a smiling student at ISHANVI Hostel & Accommodation',
    objectPosition: 'object-[62%_18%] md:object-[60%_22%]',
    brandBadge: 'Illustrative Concept',
    kicker: 'SAFE STAY · BETTER LIVING · BRIGHTER TOMORROW',
    title: 'A Comfortable Stay',
    titleAccent: 'For A Brighter Tomorrow',
    subtitle:
      'Safe, secure, and thoughtfully managed accommodation for students & working professionals. Prime location near ISMS Sankalp Business School, Ambegaon Bk, Pune.',
  },
  {
    id: 1,
    code: '02',
    label: 'Property Showcase',
    image: '/assets/images/hero_slide_flyer_clean.jpg',
    alt: 'Official ISHANVI Hostel and Accommodation room showcase visual',
    objectPosition: 'object-[66%_center] md:object-[68%_center]',
    kicker: 'OFFICIAL ACCOMMODATION SHOWCASE',
    title: 'Thoughtfully Managed',
    titleAccent: 'Living Spaces',
    subtitle:
      'Explore furnished single and twin-sharing rooms crafted for calm daily routines, convenient commuting, and reassuring parent peace of mind.',
  },
  {
    id: 2,
    code: '03',
    label: 'Twin Bedrooms',
    image: '/assets/images/hero_slide_room_hd.jpg',
    alt: 'Furnished twin sharing student bedroom at ISHANVI Hostel',
    objectPosition: 'object-center',
    kicker: 'FURNISHED DOUBLE & SHARING ROOMS',
    title: 'Warm Twin Rooms',
    titleAccent: 'Ready For Study',
    subtitle:
      'Two single beds, warm ambient lighting, dedicated storage, and comfortable room layout tailored for focused student life in Ambegaon Bk.',
  },
  {
    id: 3,
    code: '04',
    label: 'Single Room',
    image: '/assets/images/room_single_auth.jpg',
    alt: 'Single Room with wooden wardrobe, study desk, and daylight window at ISHANVI Hostel',
    objectPosition: 'object-center',
    kicker: 'PRIVATE SINGLE OCCUPANCY',
    title: 'Your Own Quiet',
    titleAccent: 'Study Sanctuary',
    subtitle:
      'A bright private room featuring natural window daylight, a solid study desk, and personal wardrobe storage. Visit in person to confirm availability.',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenEnquiry,
  onExploreRooms,
}) => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isHoverPaused, setIsHoverPaused] = useState<boolean>(false);
  const [isDocHidden, setIsDocHidden] = useState<boolean>(false);
  const [progressKey, setProgressKey] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgParallaxScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  const effectivePaused = isPaused || isHoverPaused || isDocHidden;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    setProgressKey((k) => k + 1);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    setProgressKey((k) => k + 1);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
    setProgressKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsDocHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (effectivePaused) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
      setProgressKey((k) => k + 1);
    }, SLIDE_DURATION_MS);

    return () => clearInterval(timer);
  }, [effectivePaused, progressKey]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOverlayDialogOpen() || isEditableEventTarget(e.target)) {
        return;
      }
      if (e.altKey || e.ctrlKey || e.metaKey) {
        return;
      }
      if (e.key === 'ArrowRight') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section
      ref={sectionRef}
      className="hero-shell-tall"
      aria-label="ISHANVI Cinematic 4-Slide Hero Showcase"
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      onFocusCapture={() => setIsHoverPaused(true)}
      onBlurCapture={() => setIsHoverPaused(false)}
    >
      {/* HERO SLIDER VIEWPORT */}
      <div className="relative w-full min-h-[430px] sm:min-h-[470px] md:min-h-0 md:flex-1 md:h-full overflow-hidden bg-[#07170E] flex flex-col justify-center">
        {/* BACKGROUND SLIDES WITH SUBTLE SCROLL PARALLAX */}
        <motion.div
          style={{ y: bgParallaxY, scale: bgParallaxScale }}
          className="absolute inset-0 w-full h-full overflow-hidden will-change-transform"
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, scale: 1.07 }}
              animate={{ opacity: 1, scale: 1.01 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.65, ease: 'easeInOut' },
                scale: { duration: 3.6, ease: 'easeOut' },
              }}
              className="absolute inset-0 w-full h-full flex items-center justify-center"
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className={`w-full h-full object-cover ${
                  slide.objectPosition || 'object-center'
                } select-none`}
                fetchPriority={slide.id === 0 ? 'high' : 'auto'}
                loading={slide.id === 0 ? 'eager' : 'lazy'}
              />

              {/* EDITORIAL VIGNETTE & READABILITY OVERLAYS */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#041109]/95 via-[#05130B]/78 md:via-[#05130B]/66 to-[#05130B]/40 md:to-[#05130B]/18" />
                <div className="absolute inset-x-0 bottom-0 h-36 md:h-44 bg-gradient-to-t from-[#040E08]/95 via-[#040E08]/55 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-20 md:h-24 bg-gradient-to-b from-black/55 to-transparent" />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Subtle golden ambient corner aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#DFB76C]/10 blur-3xl"
          />
        </motion.div>

        {/* Accessible slide background trigger (sibling behind text CTAs and controls) */}
        <button
          type="button"
          onClick={() => onOpenEnquiry(`Hero: ${slide.label}`)}
          aria-label={`Enquire about ${slide.label}`}
          title="Click to enquire about ISHANVI Hostel"
          className="absolute inset-0 z-10 w-full h-full cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFB76C]"
        />

        {/* SLIDE COUNTER + ILLUSTRATIVE BADGE (Top Right) */}
        <div className="absolute top-3.5 right-3.5 sm:top-5 sm:right-6 z-30 flex items-center gap-2 pointer-events-none">
          {slide.brandBadge && (
            <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-sm border border-white/25 text-[11px] font-medium uppercase tracking-[0.12em] text-white/95 shadow-sm">
              {slide.brandBadge}
            </span>
          )}
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#07170E]/75 backdrop-blur-sm border border-[#DFB76C]/35 text-[11px] font-mono text-[#DFB76C] tracking-wider shadow-sm">
            <span>{slide.code}</span>
            <span className="text-white/40">/</span>
            <span className="text-white/75">0{HERO_SLIDES.length}</span>
          </span>
        </div>

        {/* RESPONSIVE HERO CONTENT */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-14 md:px-16 pt-12 sm:pt-10 pb-24 sm:pb-24 my-auto pointer-events-none">
          <div className="w-full min-w-0 max-w-2xl space-y-3 sm:space-y-4 text-left pointer-events-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="min-w-0 space-y-2 sm:space-y-2.5"
              >
                {/* GOLD KICKER */}
                <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                  <span className="w-6 sm:w-8 h-[1.5px] bg-[#DFB76C] shadow-[0_0_8px_rgba(223,183,108,0.8)] shrink-0" />
                  <span className="hero-kicker min-w-0">{slide.kicker}</span>
                </div>

                {/* MAIN HEADING */}
                <h1 className="title-page text-white max-w-full break-words text-on-photo">
                  {slide.title}{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DFB76C] via-[#FFF3D6] to-[#E8C680] italic font-normal">
                    {slide.titleAccent}
                  </span>
                </h1>

                {/* DESCRIPTION */}
                <p className="hero-subtitle max-w-xl text-on-photo">
                  {slide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* CALL TO ACTION BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1.5"
            >
              <motion.button
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  if (onExploreRooms) {
                    onExploreRooms();
                  } else {
                    onOpenEnquiry('Room Enquiry');
                  }
                }}
                className="card-gold-sheen inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-gradient-to-r from-[#DFB76C] via-[#E8C680] to-[#DFB76C] text-[#051009] text-xs sm:text-sm font-bold shadow-[0_6px_24px_rgba(223,183,108,0.38)] hover:shadow-[0_10px_30px_rgba(223,183,108,0.5)] transition-shadow cursor-pointer min-h-[44px] group"
              >
                <span>Explore Rooms</span>
                <ArrowRight className="w-4 h-4 text-[#051009] transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>

              <motion.button
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenEnquiry('Admission Enquiry')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-black/55 hover:bg-[#102A1C] text-white border border-[#DFB76C]/60 hover:border-[#DFB76C] text-xs sm:text-sm font-semibold backdrop-blur-md shadow-md transition-colors cursor-pointer min-h-[44px]"
              >
                <MessageSquare className="w-4 h-4 text-[#DFB76C] shrink-0" />
                <span>Enquire for Admission</span>
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* RESTORED ICONIC GLASS SLIDE SWITCHER BAR (Inspired by Original 01-04 Bar) */}
        <div className="absolute bottom-3 sm:bottom-4 inset-x-0 z-30 px-3 sm:px-6 lg:px-8 pointer-events-none">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 pointer-events-auto">
            <div className="hero-glass-bar flex-1 min-w-0 rounded-full px-1.5 py-1.5 sm:px-2 sm:py-1.5 flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar">
              {HERO_SLIDES.map((s, idx) => {
                const isActive = currentSlide === idx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      goToSlide(idx);
                    }}
                    aria-label={`Switch to slide ${s.code}: ${s.label}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative shrink-0 rounded-full px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold transition-all duration-300 cursor-pointer flex items-center gap-1.5 overflow-hidden ${
                      isActive
                        ? 'bg-white/14 text-[#FDFBF7] border border-[#DFB76C]/55 shadow-sm'
                        : 'text-white/65 hover:text-white border border-transparent hover:bg-white/5'
                    }`}
                  >
                    <span className={`font-mono text-[10px] sm:text-[11px] ${isActive ? 'text-[#DFB76C]' : 'text-white/45'}`}>
                      {s.code}
                    </span>
                    <span className="whitespace-nowrap hidden min-[400px]:inline">
                      {s.label}
                    </span>
                    {isActive && (
                      <span
                        key={`${s.id}-${progressKey}-${effectivePaused ? 'p' : 'r'}`}
                        aria-hidden="true"
                        className={`absolute inset-x-2 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#DFB76C] via-[#FFF3D6] to-[#DFB76C] ${
                          effectivePaused ? 'opacity-45' : 'animate-hero-progress'
                        }`}
                        style={{ '--slide-duration': `${SLIDE_DURATION_MS}ms` } as React.CSSProperties}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* PAUSE / PLAY + COMPACT ARROWS */}
            <div className="hero-glass-bar rounded-full p-1 flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsPaused((prev) => !prev);
                }}
                aria-label={isPaused ? 'Play hero slideshow' : 'Pause hero slideshow'}
                title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[#DFB76C] hover:bg-white/10 transition-colors cursor-pointer"
              >
                {isPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevSlide();
                }}
                aria-label="Previous Slide"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white/85 hover:text-[#DFB76C] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextSlide();
                }}
                aria-label="Next Slide"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white/85 hover:text-[#DFB76C] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* PREVIOUS / NEXT SIDE ARROWS — DESKTOP */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            prevSlide();
          }}
          aria-label="Previous Slide"
          className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-11 md:h-11 rounded-full bg-[#0B1E13]/65 hover:bg-[#102A1C] text-white hover:text-[#DFB76C] border border-white/20 hover:border-[#DFB76C]/80 hidden md:flex items-center justify-center transition-all cursor-pointer backdrop-blur-md shadow-lg hover:scale-105 active:scale-95 group"
        >
          <ChevronLeft className="w-5 h-5 transition-transform group-hover:-translate-x-0.5" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            nextSlide();
          }}
          aria-label="Next Slide"
          className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-11 md:h-11 rounded-full bg-[#0B1E13]/65 hover:bg-[#102A1C] text-white hover:text-[#DFB76C] border border-white/20 hover:border-[#DFB76C]/80 hidden md:flex items-center justify-center transition-all cursor-pointer backdrop-blur-md shadow-lg hover:scale-105 active:scale-95 group"
        >
          <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* BOTTOM FEATURE STRIP */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.55,
          delay: 0.3,
          ease: LUXURY_EASE,
        }}
        className="relative z-20 w-full bg-[#FAF8F5] border-t border-[#DFB76C]/35 text-[#102A1C] py-2.5 sm:py-3 px-3 sm:px-6 lg:px-8 shadow-md shrink-0"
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

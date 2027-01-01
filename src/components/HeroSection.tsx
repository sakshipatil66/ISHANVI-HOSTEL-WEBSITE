import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useAnimation,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  MessageSquare,
  Bed,
  Wifi,
  BookOpen,
  ShieldCheck,
  Users,
  MapPin,
} from 'lucide-react';
import { HOSTEL_INFO } from '../data/hostelData';
import { LUXURY_EASE } from '../lib/motion';
import { isOverlayDialogOpen, isEditableEventTarget } from '../lib/useDialogFocus';
import { MaskedWordReveal, GoldRuleDraw, MagneticButton, useIsCoarsePointer } from './CinematicReveal';
import { HeroArchitecturalCanvas } from './BrandedArchitecturalPanel';
import { CinematicVideo } from './CinematicVideo';
import { ThreeAmbientCanvas } from './ThreeAmbientCanvas';
import type { VideoSlotId } from '../data/videoManifest';

interface HeroSectionProps {
  onOpenEnquiry: (roomName?: string) => void;
  onExploreRooms?: () => void;
}

type HeroCanvasVariant = 'hero-sanctuary' | 'hero-atelier' | 'hero-beacon';

type HeroSlideComposition = 'single-framed' | 'dual-diptych';

interface HeroSlide {
  id: number;
  image?: string;
  secondaryImage?: string;
  composition?: HeroSlideComposition;
  videoSlot?: VideoSlotId;
  canvasVariant?: HeroCanvasVariant;
  alt: string;
  objectPosition?: string;
  badge?: string;
}

const SLIDE_DURATION_MS = 5000;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    videoSlot: 'HOME_HERO_CINEMATIC',
    canvasVariant: 'hero-sanctuary',
    alt: 'Cinematic motion showcase of ISHANVI Hostel & Accommodation built from supplied room photographs in Ambegaon Bk, Pune',
    objectPosition: 'object-[68%_center] md:object-[74%_center]',
    badge: 'Brand Film · Concept Preview',
  },
  {
    id: 1,
    image: '/assets/images/hero_slide_flyer_clean.jpg',
    alt: 'Showcase collage featuring supplied room photographs from ISHANVI Hostel & Accommodation',
    objectPosition: 'object-[72%_center] md:object-[78%_center]',
    badge: 'Showcase Collage · Supplied Room Photos',
  },
  {
    id: 2,
    image: '/assets/images/supplied_twin_room_windows.jpg',
    composition: 'single-framed',
    alt: 'Supplied daylight photograph of twin-bed room with wooden wardrobe edge and two curtained windows at ISHANVI Hostel',
    objectPosition: 'object-center',
    badge: 'Supplied Twin-Bed Room · Daylight Angle',
  },
  {
    id: 3,
    image: '/assets/images/supplied_twin_room_wardrobe.jpg',
    secondaryImage: '/assets/images/supplied_twin_room_windows.jpg',
    composition: 'dual-diptych',
    alt: 'Supplied dual-angle showcase of twin-bed room featuring mirrored wooden wardrobe and daylight windows at ISHANVI Hostel',
    objectPosition: 'object-center',
    badge: 'Supplied Twin-Bed Room · Wardrobe & Mirror',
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

interface HeroSlideLayerProps {
  slide: HeroSlide;
  isActive: boolean;
  zIndex: number;
  direction: number;
  transitionToken: number;
  resetToken: number;
  prefersReduced: boolean;
}

const SLIDE_REVEAL_SETTLE_MS = 980;
const SLIDE_EVEN_SCALE_START = 1.035;
const SLIDE_EVEN_SCALE_END = 1.09;
const SLIDE_ODD_SCALE_START = 1.09;
const SLIDE_ODD_SCALE_END = 1.035;
const SLIDE_ENTER_X_PERCENT = 1.35;

/**
 * Persistent slide layer that prevents black/dark dips and abrupt zoom resets
 * across all 4 Hero slides.
 */
const HeroSlideLayer: React.FC<HeroSlideLayerProps> = ({
  slide,
  isActive,
  zIndex,
  direction,
  transitionToken,
  resetToken,
  prefersReduced,
}) => {
  const controls = useAnimation();
  const hasMountedRef = useRef<boolean>(false);
  const lastTransitionRef = useRef<number>(0);
  const lastResetRef = useRef<number>(0);

  const isEven = slide.id % 2 === 0;
  const enterScale = isEven ? SLIDE_EVEN_SCALE_START : SLIDE_ODD_SCALE_START;
  const endScale = isEven ? SLIDE_EVEN_SCALE_END : SLIDE_ODD_SCALE_END;

  // Initial mount setup — Slide 1 starts immediately opaque with zero fade-in delay
  useEffect(() => {
    if (hasMountedRef.current) return;
    hasMountedRef.current = true;

    if (isActive) {
      if (prefersReduced) {
        controls.set({
          opacity: 1,
          scale: 1,
          x: '0%',
          clipPath: 'inset(0% 0% 0% 0%)',
        });
      } else {
        controls.set({
          opacity: 1,
          scale: enterScale,
          x: '0%',
          clipPath: 'inset(0% 0% 0% 0%)',
        });
        void controls.start({
          scale: endScale,
          transition: {
            scale: { duration: 5.4, ease: 'easeOut' },
          },
        });
      }
    } else {
      controls.set({
        opacity: 0,
        scale: prefersReduced ? 1 : enterScale,
        x: '0%',
        clipPath: 'inset(0% 0% 0% 0%)',
      });
    }
  }, [controls, endScale, enterScale, isActive, prefersReduced]);

  // Trigger incoming slide choreography without disturbing the outgoing opaque layer underneath
  useEffect(() => {
    if (!hasMountedRef.current) return;
    if (transitionToken === lastTransitionRef.current) return;
    lastTransitionRef.current = transitionToken;

    if (!isActive) return;

    controls.stop();
    if (prefersReduced) {
      controls.set({
        opacity: 0,
        scale: 1,
        x: '0%',
        clipPath: 'inset(0% 0% 0% 0%)',
      });
      void controls.start({
        opacity: 1,
        transition: { duration: 0.2, ease: 'easeOut' },
      });
      return;
    }

    controls.set({
      opacity: 0,
      scale: enterScale,
      x: direction >= 0 ? `${SLIDE_ENTER_X_PERCENT}%` : `-${SLIDE_ENTER_X_PERCENT}%`,
      clipPath: direction >= 0 ? 'inset(0% 0% 0% 5%)' : 'inset(0% 5% 0% 0%)',
    });

    void controls.start({
      opacity: 1,
      scale: endScale,
      x: '0%',
      clipPath: 'inset(0% 0% 0% 0%)',
      transition: {
        opacity: { duration: 0.82, ease: LUXURY_EASE },
        clipPath: { duration: 0.92, ease: LUXURY_EASE },
        x: { duration: 5.2, ease: 'easeOut' },
        scale: { duration: 5.4, ease: 'easeOut' },
      },
    });
  }, [controls, direction, endScale, enterScale, isActive, prefersReduced, transitionToken]);

  // Invisibly reset covered inactive slides only after the active slide is fully opaque
  useEffect(() => {
    if (!hasMountedRef.current) return;
    if (resetToken === lastResetRef.current) return;
    lastResetRef.current = resetToken;

    if (isActive) return;
    controls.stop();
    controls.set({
      opacity: 0,
      scale: prefersReduced ? 1 : enterScale,
      x: '0%',
      clipPath: 'inset(0% 0% 0% 0%)',
    });
  }, [controls, enterScale, isActive, prefersReduced, resetToken]);

  // React immediately if the user toggles prefers-reduced-motion dynamically
  useEffect(() => {
    if (!hasMountedRef.current) return;
    if (!prefersReduced) return;

    controls.stop();
    controls.set({
      opacity: isActive ? 1 : 0,
      scale: 1,
      x: '0%',
      clipPath: 'inset(0% 0% 0% 0%)',
    });
  }, [controls, isActive, prefersReduced]);

  return (
    <motion.div
      initial={{
        opacity: slide.id === 0 ? 1 : 0,
        scale: prefersReduced ? 1 : enterScale,
        x: '0%',
        clipPath: 'inset(0% 0% 0% 0%)',
      }}
      animate={controls}
      style={{ zIndex }}
      aria-hidden={!isActive}
      className="absolute inset-0 w-full h-full flex items-center justify-center will-change-transform"
    >
      {slide.videoSlot ? (
        <div className="relative w-full h-full">
          {slide.canvasVariant && (
            <div aria-hidden="true" className="absolute inset-0 w-full h-full">
              <HeroArchitecturalCanvas variant={slide.canvasVariant} />
            </div>
          )}
          <CinematicVideo
            slotId={slide.videoSlot}
            alt={slide.alt}
            active={isActive}
            priority={slide.id === 0}
            allowMobileAutoPlay={true}
            kenBurns={true}
            objectPosition={slide.objectPosition || 'object-center'}
            className="w-full h-full"
            mediaClassName="select-none"
          />
        </div>
      ) : slide.image && slide.composition === 'single-framed' ? (
        <div className="relative w-full h-full bg-[#06150C] overflow-hidden">
          {/* Soft ambient matching backdrop keeps full viewport photographic without pixelation */}
          <img
            src={slide.image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-[14px] brightness-[0.42] saturate-[0.9] select-none pointer-events-none"
            loading="eager"
            decoding="async"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#041109]/92 via-[#071B10]/58 to-[#071B10]/20 pointer-events-none"
          />
          {/* Crisp unstretched framed gallery plate positioned on right for desktop */}
          <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-5 sm:px-14 md:px-16 flex items-center justify-end">
            <div className="hidden md:block relative w-[47%] lg:w-[46%] xl:w-[48%] aspect-[16/10] rounded-2xl overflow-hidden border border-[#DFB76C]/55 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.75)] bg-[#0A1D12]">
              <img
                src={slide.image}
                alt={slide.alt}
                className="w-full h-full object-cover object-center select-none"
                loading="eager"
                decoding="async"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 ring-1 ring-inset ring-white/12 pointer-events-none"
              />
            </div>
          </div>
          {/* Crisp mobile focal composition */}
          <img
            src={slide.image}
            alt=""
            aria-hidden="true"
            className="md:hidden absolute inset-x-0 bottom-0 h-[56%] w-full object-cover object-center opacity-55 select-none pointer-events-none"
            loading="eager"
            decoding="async"
          />
        </div>
      ) : slide.image && slide.composition === 'dual-diptych' ? (
        <div className="relative w-full h-full bg-[#06150C] overflow-hidden">
          <img
            src={slide.image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-[16px] brightness-[0.38] saturate-[0.85] select-none pointer-events-none"
            loading="eager"
            decoding="async"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#041109]/92 via-[#071B10]/62 to-[#0A2014]/25 pointer-events-none"
          />
          {/* Asymmetric dual genuine-photo diptych on right (desktop) */}
          <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-5 sm:px-14 md:px-16 flex items-center justify-end">
            <div className="hidden md:block relative w-[48%] lg:w-[47%] h-[68%] max-h-[380px]">
              <div className="absolute top-0 right-0 w-[82%] aspect-[16/10] rounded-2xl overflow-hidden border border-[#DFB76C]/55 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.75)] bg-[#0A1D12]">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="w-full h-full object-cover object-center select-none"
                  loading="eager"
                  decoding="async"
                />
              </div>
              {slide.secondaryImage && (
                <div className="absolute bottom-0 left-0 w-[56%] aspect-[16/10] rounded-xl overflow-hidden border-2 border-[#FDFBF7]/90 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.82)] bg-[#0A1D12]">
                  <img
                    src={slide.secondaryImage}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover object-center select-none"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              )}
            </div>
          </div>
          {/* Crisp mobile focal composition */}
          <img
            src={slide.image}
            alt=""
            aria-hidden="true"
            className="md:hidden absolute inset-x-0 bottom-0 h-[56%] w-full object-cover object-center opacity-55 select-none pointer-events-none"
            loading="eager"
            decoding="async"
          />
        </div>
      ) : slide.image ? (
        <img
          src={slide.image}
          alt={slide.alt}
          className={`w-full h-full object-cover ${
            slide.objectPosition || 'object-center'
          } select-none`}
          fetchPriority="auto"
          loading="eager"
          decoding="async"
        />
      ) : slide.canvasVariant ? (
        <div role="img" aria-label={slide.alt} className="w-full h-full">
          <HeroArchitecturalCanvas variant={slide.canvasVariant} />
        </div>
      ) : null}
    </motion.div>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenEnquiry,
  onExploreRooms,
}) => {
  const prefersReduced = Boolean(useReducedMotion());
  const isCoarsePointer = useIsCoarsePointer();
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [layerOrder, setLayerOrder] = useState<number[]>([3, 2, 1, 0]);
  const [slideDirection, setSlideDirection] = useState<number>(1);
  const [transitionToken, setTransitionToken] = useState<number>(0);
  const [resetToken, setResetToken] = useState<number>(0);
  const [settledBackdropId, setSettledBackdropId] = useState<number>(0);
  const [progressKey, setProgressKey] = useState<number>(0);
  const [isTabHidden, setIsTabHidden] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );
  const currentSlideRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const pointerStartYRef = useRef<number | null>(null);
  const swipeHandledRef = useRef<boolean>(false);

  // Subtle desktop fine-pointer mouse counter-parallax (photo/video vs foreground editorial block)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.6 });

  const bgShiftX = useTransform(smoothX, [-1, 1], [12, -12]);
  const bgShiftY = useTransform(smoothY, [-1, 1], [8, -8]);
  const bgRotateY = useTransform(smoothX, [-1, 1], [-1.15, 1.15]);
  const bgRotateX = useTransform(smoothY, [-1, 1], [0.85, -0.85]);
  const frameShiftX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const frameShiftY = useTransform(smoothY, [-1, 1], [-5, 5]);
  const copyShiftX = useTransform(smoothX, [-1, 1], [-4, 4]);
  const copyShiftY = useTransform(smoothY, [-1, 1], [-3, 3]);

  const parallaxActive = !prefersReduced && !isCoarsePointer;

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!parallaxActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const scheduleInactiveReset = useCallback(() => {
    if (settleTimerRef.current) {
      clearTimeout(settleTimerRef.current);
    }
    settleTimerRef.current = setTimeout(() => {
      settleTimerRef.current = null;
      setSettledBackdropId(currentSlideRef.current);
      setResetToken((prev) => prev + 1);
    }, SLIDE_REVEAL_SETTLE_MS);
  }, []);

  const commitSlide = useCallback(
    (target: number, direction: number) => {
      if (currentSlideRef.current === target) return;
      currentSlideRef.current = target;
      setSlideDirection(direction);
      setLayerOrder((order) => [...order.filter((id) => id !== target), target]);
      setTransitionToken((tok) => tok + 1);
      setCurrentSlide(target);
      scheduleInactiveReset();
    },
    [scheduleInactiveReset]
  );

  const nextSlide = useCallback(() => {
    const target = (currentSlideRef.current + 1) % HERO_SLIDES.length;
    commitSlide(target, 1);
  }, [commitSlide]);

  const prevSlide = useCallback(() => {
    const target = (currentSlideRef.current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    commitSlide(target, -1);
  }, [commitSlide]);

  const goToSlide = useCallback(
    (index: number) => {
      const current = currentSlideRef.current;
      if (index === current) return;
      commitSlide(index, index > current ? 1 : -1);
    },
    [commitSlide]
  );

  const restartCycle = useCallback(() => {
    clearTimer();
    setProgressKey((prev) => prev + 1);
    if (prefersReduced || (typeof document !== 'undefined' && document.hidden)) {
      return;
    }
    timerRef.current = setInterval(() => {
      nextSlide();
      setProgressKey((prev) => prev + 1);
    }, SLIDE_DURATION_MS);
  }, [clearTimer, nextSlide, prefersReduced]);

  // Preload all unique supplied hero image slides promptly after mount
  useEffect(() => {
    const urls = new Set<string>();
    HERO_SLIDES.forEach((s) => {
      if (s.image) urls.add(s.image);
      if (s.secondaryImage) urls.add(s.secondaryImage);
    });
    urls.forEach((src) => {
      const nextImg = new Image();
      nextImg.src = src;
    });
  }, []);

  useEffect(() => {
    restartCycle();
    const handleVisibilityChange = () => {
      const hidden = document.hidden;
      setIsTabHidden(hidden);
      if (hidden) {
        clearTimer();
      } else {
        restartCycle();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      clearTimer();
      if (settleTimerRef.current) {
        clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [clearTimer, restartCycle]);

  const activeSlide = HERO_SLIDES[currentSlide];

  const handleNext = () => {
    nextSlide();
    restartCycle();
  };

  const handlePrev = () => {
    prevSlide();
    restartCycle();
  };

  const handleDot = (idx: number) => {
    goToSlide(idx);
    restartCycle();
  };

  // Touch-swipe navigation that never blocks vertical scrolling
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) {
      pointerStartXRef.current = null;
      pointerStartYRef.current = null;
      return;
    }
    pointerStartXRef.current = e.touches[0].clientX;
    pointerStartYRef.current = e.touches[0].clientY;
    swipeHandledRef.current = false;
  };

  const handleTouchCancel = () => {
    pointerStartXRef.current = null;
    pointerStartYRef.current = null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null || pointerStartYRef.current === null) return;
    const touch = e.changedTouches[0];
    if (!touch) {
      pointerStartXRef.current = null;
      pointerStartYRef.current = null;
      return;
    }
    const dx = touch.clientX - pointerStartXRef.current;
    const dy = touch.clientY - pointerStartYRef.current;
    pointerStartXRef.current = null;
    pointerStartYRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      swipeHandledRef.current = true;
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOverlayDialogOpen() || isEditableEventTarget(e.target)) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight') {
        nextSlide();
        restartCycle();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
        restartCycle();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, restartCycle]);

  return (
    <section
      className="hero-shell"
      aria-label="ISHANVI Luxury 4-Image Hero Slider"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
    >
      {/* HERO SLIDER VIEWPORT */}
      <div
        className="hero-viewport touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
      >
        {/* BACKGROUND SLIDES WITH 3D PERSPECTIVE DEPTH, ALTERNATING PUSH-IN / PULL-BACK & DIRECTIONAL CLIP */}
        <div
          style={parallaxActive ? { perspective: '1200px' } : undefined}
          className="absolute inset-0 w-full h-full overflow-hidden"
        >
          <motion.div
            style={
              parallaxActive
                ? {
                    x: bgShiftX,
                    y: bgShiftY,
                    rotateX: bgRotateX,
                    rotateY: bgRotateY,
                    scale: 1.05,
                    transformStyle: 'preserve-3d',
                  }
                : undefined
            }
            className="absolute inset-0 w-full h-full overflow-hidden will-change-transform bg-[#05130B]"
          >
            <div className="relative w-full h-full">
              {/* Solid settled fallback keeps rapid 4-slide wrap clicks completely free of dark background dips */}
              {HERO_SLIDES[settledBackdropId].image ? (
                <img
                  src={HERO_SLIDES[settledBackdropId].image}
                  alt=""
                  aria-hidden="true"
                  className={`absolute inset-0 z-0 w-full h-full object-cover ${
                    HERO_SLIDES[settledBackdropId].composition
                      ? 'object-center scale-110 blur-[14px] brightness-[0.4]'
                      : HERO_SLIDES[settledBackdropId].objectPosition || 'object-center'
                  } select-none pointer-events-none ${
                    prefersReduced || HERO_SLIDES[settledBackdropId].composition ? '' : 'scale-[1.035]'
                  }`}
                />
              ) : HERO_SLIDES[settledBackdropId].canvasVariant ? (
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 z-0 w-full h-full pointer-events-none ${
                    prefersReduced ? '' : 'scale-[1.035]'
                  }`}
                >
                  <HeroArchitecturalCanvas variant={HERO_SLIDES[settledBackdropId].canvasVariant!} />
                </div>
              ) : null}
              {HERO_SLIDES.map((slide) => (
                <HeroSlideLayer
                  key={slide.id}
                  slide={slide}
                  isActive={slide.id === currentSlide}
                  zIndex={layerOrder.indexOf(slide.id) + 1}
                  direction={slideDirection}
                  transitionToken={transitionToken}
                  resetToken={resetToken}
                  prefersReduced={prefersReduced}
                />
              ))}
            </div>

            {/* ORIGINAL EDITORIAL GRADIENT OVERLAYS (pinned above slides for steady contrast during crossfades) */}
            <div className="absolute inset-0 z-[5] pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#05130B]/95 via-[#05130B]/78 md:via-[#05130B]/48 to-[#05130B]/40 md:to-[#05130B]/6" />
              <div className="absolute inset-x-0 bottom-0 h-24 md:h-28 bg-gradient-to-t from-[#040E08]/78 via-[#040E08]/26 to-transparent" />
              <div className="absolute inset-x-0 top-0 h-16 md:h-20 bg-gradient-to-b from-black/45 to-transparent" />
            </div>

            {/* Subtle Three.js floating golden dust & depth rings (desktop fine-pointer only) */}
            {parallaxActive && (
              <ThreeAmbientCanvas
                particleCount={48}
                showArchitecturalRings={true}
                className="z-[6] opacity-75"
              />
            )}

            {/* Subtle golden atmospheric veil, diagonal rays & single-shot transition lens sweep (desktop fine-pointer only) */}
            {parallaxActive && (
              <>
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      'radial-gradient(ellipse 58% 50% at 32% 42%, rgba(223,183,108,0.16), transparent 72%)',
                  }}
                  className="absolute inset-0 z-10 pointer-events-none animate-veil-drift"
                />
                <div
                  aria-hidden="true"
                  className="hero-light-ray z-10 -top-24 left-[18%] w-[26%] h-[160%]"
                />
                <div
                  aria-hidden="true"
                  className="hero-light-ray hero-light-ray-delayed z-10 -top-28 left-[56%] w-[18%] h-[165%]"
                />
                {transitionToken > 0 && (
                  <div
                    key={`lens-sweep-${activeSlide.id}-${transitionToken}`}
                    aria-hidden="true"
                    className="animate-hero-lens-sweep absolute inset-y-0 left-0 z-10 w-[55%] pointer-events-none"
                  />
                )}
              </>
            )}
          </motion.div>
        </div>

        {/* Subtle foreground optical aperture hairlines (desktop depth separation only) */}
        {parallaxActive && (
          <motion.div
            aria-hidden="true"
            style={{ x: frameShiftX, y: frameShiftY }}
            className="hidden lg:block absolute inset-5 z-20 pointer-events-none will-change-transform"
          >
            <span className="cinema-aperture-corner top-0 left-0 border-t border-l rounded-tl-md" />
            <span className="cinema-aperture-corner bottom-8 left-0 border-b border-l rounded-bl-md" />
            <span className="cinema-aperture-corner bottom-8 right-0 border-b border-r rounded-br-md" />
          </motion.div>
        )}

        {/* Accessible background enquiry trigger */}
        <button
          type="button"
          onClick={() => {
            if (swipeHandledRef.current) {
              swipeHandledRef.current = false;
              return;
            }
            onOpenEnquiry('Hero Admission Enquiry');
          }}
          aria-label="Enquire about ISHANVI Hostel"
          title="Click to enquire about ISHANVI Hostel"
          className="absolute inset-0 z-10 w-full h-full cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFB76C]"
        />

        {/* SLIDE LABEL BADGE (Top Right — labels collage vs architectural canvases accurately) */}
        <AnimatePresence mode="wait">
          {activeSlide.badge && (
            <motion.div
              key={`badge-${activeSlide.id}`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="absolute top-4 right-3.5 sm:top-4 sm:right-6 z-30 pointer-events-none"
            >
              <span className="inline-block max-w-full leading-tight px-3 py-1 rounded-sm bg-[#07170E]/92 backdrop-blur-sm border border-[#DFB76C]/50 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#FDFBF7] shadow-md">
                {activeSlide.badge}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* HERO CONTENT */}
        <motion.div
          style={parallaxActive ? { x: copyShiftX, y: copyShiftY } : undefined}
          className="flex relative z-20 w-full max-w-7xl mx-auto px-9 min-[360px]:px-10 sm:px-14 md:px-16 pt-16 sm:pt-14 md:pt-8 pb-18 sm:pb-16 my-auto pointer-events-none"
        >
          <div className="w-full min-w-0 max-w-2xl space-y-2.5 sm:space-y-3.5 md:space-y-4 text-left pointer-events-auto">
            <div className="min-w-0 space-y-1.5 sm:space-y-2">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: LUXURY_EASE }}
                className="flex min-w-0 items-center gap-2 sm:gap-2.5"
              >
                <motion.span
                  aria-hidden="true"
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: LUXURY_EASE }}
                  className="w-5 sm:w-7 h-[1.5px] bg-[#DFB76C] shadow-[0_0_8px_#DFB76C] shrink-0 origin-left"
                />
                <span className={`hero-kicker min-w-0 ${prefersReduced ? '' : 'animate-kicker-settle'}`}>
                  {HERO_COPY.kicker}
                </span>
              </motion.div>

              <h1 className="title-page text-white max-w-full break-words">
                <span className="block">
                  <MaskedWordReveal text={HERO_COPY.title} immediate delay={0.12} stagger={0.055} />
                </span>
                <span className="block pb-1.5">
                  <MaskedWordReveal
                    text={HERO_COPY.titleAccent}
                    immediate
                    delay={0.28}
                    stagger={0.055}
                    wordClassName="text-transparent bg-clip-text bg-gradient-to-r from-[#DFB76C] via-[#FFF3D6] to-[#E8C680] italic font-normal pr-0.5"
                  />
                </span>
              </h1>
              <GoldRuleDraw widthClass="w-20 sm:w-24" tone="dark" immediate delay={0.44} />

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
              <MagneticButton>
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
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-gradient-to-r from-[#DFB76C] via-[#E8C680] to-[#DFB76C] text-[#051009] text-xs sm:text-sm font-bold shadow-[0_4px_20px_rgba(223,183,108,0.35)] hover:shadow-[0_8px_28px_rgba(223,183,108,0.45)] transition-shadow cursor-pointer min-h-[44px] group card-gold-sheen"
                >
                  <span>{HERO_COPY.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 text-[#051009] transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>
              </MagneticButton>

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

            {/* 3 Compact Trust Indicators (below Hero CTAs) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 pt-1.5 sm:pt-2"
            >
              {[
                { Icon: ShieldCheck, line1: 'Safe & Secure', line2: 'Environment' },
                { Icon: Users, line1: 'Homely & Friendly', line2: 'Community' },
                { Icon: MapPin, line1: 'Prime Location', line2: '& Easy Access' },
              ].map(({ Icon, line1, line2 }) => (
                <div
                  key={line1}
                  className="flex items-center gap-2 text-left text-on-photo"
                >
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/45 border border-[#DFB76C]/45 flex items-center justify-center shrink-0 backdrop-blur-xs">
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#DFB76C]" />
                  </span>
                  <span className="text-[10.5px] sm:text-[11px] leading-[1.25] font-medium text-[#FDFBF7]/95">
                    <span className="block font-semibold text-white">{line1}</span>
                    <span className="block text-[#EAE3D2]/85">{line2}</span>
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* CLEAN CENTERED DOT INDICATORS */}
        <div className="absolute bottom-9 sm:bottom-11 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 sm:gap-2.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-black/55 backdrop-blur-md border border-white/18 shadow-lg pointer-events-auto">
          <div className="flex items-center gap-2 sm:gap-2.5">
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
                      {prefersReduced ? (
                        <span
                          aria-hidden="true"
                          className="block w-full h-full rounded-full bg-[#DFB76C] shadow-[0_0_8px_#DFB76C]"
                        />
                      ) : (
                        <span
                          key={`progress-${currentSlide}-${progressKey}`}
                          aria-hidden="true"
                          style={{
                            ['--slide-duration' as string]: `${SLIDE_DURATION_MS}ms`,
                            animationPlayState: isTabHidden ? 'paused' : 'running',
                          }}
                          className="block w-full h-full rounded-full bg-[#DFB76C] shadow-[0_0_8px_#DFB76C] animate-hero-progress"
                        />
                      )}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ORIGINAL SIDE PREVIOUS / NEXT ARROWS */}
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

      {/* ELEVATED FLOATING IVORY FEATURE CARD (6 non-food items) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.55,
          delay: 0.4,
          ease: LUXURY_EASE,
        }}
        className="relative z-30 w-full bg-[#FDFBF7] px-3 sm:px-6 lg:px-8 pb-2.5 sm:pb-3 shrink-0"
      >
        <div className="max-w-7xl mx-auto -mt-5 sm:-mt-6 bg-white rounded-2xl border border-[#EAE3D2] shadow-[0_14px_34px_-12px_rgba(7,23,14,0.22)] px-2 py-2 sm:px-4 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex-1 min-w-0 flex items-center justify-start lg:grid lg:grid-cols-6 gap-1.5 sm:gap-2 lg:gap-0 lg:divide-x lg:divide-[#EFEAE1] text-[#102A1C] overflow-x-auto lg:overflow-visible no-scrollbar scroll-smooth touch-pan-x py-0.5">
            {[
              { label: 'Furnished Rooms', query: 'Furnished Rooms', Icon: Bed },
              { label: 'Wi-Fi Connectivity', query: 'Wi-Fi Connectivity', Icon: Wifi },
              { label: 'Study Area', query: 'Study Area', Icon: BookOpen },
              { label: '24/7 Security', query: '24/7 Security', Icon: ShieldCheck },
              { label: 'Students & Professionals', query: 'Students & Working Professionals', Icon: Users },
              { label: 'Near ISMS Sankalp', query: 'Prime Location', Icon: MapPin },
            ].map(({ label, query, Icon }, idx) => (
              <motion.button
                key={label}
                type="button"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.42 + idx * 0.04, ease: LUXURY_EASE }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenEnquiry(query)}
                className="flex lg:flex-col items-center justify-center gap-1.5 lg:gap-1 px-2.5 py-1.5 lg:px-2 lg:py-1 rounded-xl bg-[#FAF8F5] lg:bg-transparent border border-[#EAE3D2] lg:border-0 hover:bg-[#FAF6ED] text-[#102A1C] text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer group"
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C5A059] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                <span className="lg:text-center lg:leading-tight">{label}</span>
              </motion.button>
            ))}
          </div>

          <a
            href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
            className="text-xs font-bold text-[#102A1C] hover:text-[#8C6D2D] transition-colors items-center gap-1.5 pl-3 border-l border-[#EFEAE1] shrink-0 whitespace-nowrap hidden xl:flex"
            title="Call Admissions Reception"
          >
            <span>Call:</span>
            <span className="font-mono text-[#8C6D2D]">
              {HOSTEL_INFO.phonePrimary}
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

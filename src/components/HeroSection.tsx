import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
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
import {
  MaskedWordReveal,
  GoldRuleDraw,
  MagneticButton,
} from './CinematicReveal';

interface HeroSectionProps {
  onOpenEnquiry: (roomName?: string) => void;
  onExploreRooms?: () => void;
}

const HERO_IMAGE = {
  src: '/assets/images/hero_student_clean_hd.jpg',
  width: 1376,
  height: 768,
  alt: 'Student holding books inside a concept ISHANVI Hostel & Accommodation reception lobby with warm wooden slats, greenery, and illuminated signage',
  disclosure: 'Concept Preview · Illustrative Visual',
};

const HERO_VIDEO = {
  src: '/assets/aistudio/Sunlight_moving_across_wooden_wall_b964331c_65ab8b2d.mp4',
  width: 1280,
  height: 720,
  ratio: 1280 / 720,
  durationFallback: 4.0,
  crossfadeSec: 0.9,
  /** Start warming & playing the incoming deck slightly early so the 0.9s dissolve finishes before the outgoing 4.0s clip ends. */
  crossfadeTriggerLeadSec: 0.25,
} as const;

/** Lower-right sparkle watermark starts at ~79.5% of source frame height (1280×720). */
const WATERMARK_TOP_RATIO = 0.795;

const HERO_CUTOUT_SRC = '/assets/images/hero_girl_cutout.png';
const HERO_SIGNAGE_SRC = HOSTEL_INFO.logoUrl;

const HERO_COPY = {
  kicker: 'SAFE STAY · BETTER LIVING · BRIGHTER TOMORROW',
  title: 'A Comfortable Stay',
  titleAccent: 'For A Brighter Tomorrow',
  subtitle:
    'Safe, secure, and thoughtfully managed accommodation for students & working professionals. Prime location near ISMS Sankalp Business School, Ambegaon Bk, Pune.',
  primaryCta: 'Explore Rooms',
  secondaryCta: 'Enquire for Admission',
};

const TRUST_ITEMS = [
  { Icon: ShieldCheck, line1: 'Safe & Secure', line2: 'Environment' },
  { Icon: Users, line1: 'Homely & Friendly', line2: 'Community' },
  { Icon: MapPin, line1: 'Prime Location', line2: '& Easy Access' },
] as const;

const FEATURE_STRIP_ITEMS = [
  { label: 'Furnished Rooms', query: 'Furnished Rooms', Icon: Bed },
  { label: 'Wi-Fi Connectivity', query: 'Wi-Fi Connectivity', Icon: Wifi },
  { label: 'Study Area', query: 'Study Area', Icon: BookOpen },
  { label: '24/7 Security', query: '24/7 Security', Icon: ShieldCheck },
  { label: 'Students & Professionals', query: 'Students & Working Professionals', Icon: Users },
  { label: 'Near ISMS Sankalp', query: 'Prime Location', Icon: MapPin },
] as const;

interface StageRect {
  width: number;
  height: number;
  left: number;
  top: number;
  isPortrait: boolean;
  isMobile: boolean;
}

function computeStageRect(vpW: number, vpH: number): StageRect {
  if (vpW <= 0 || vpH <= 0) {
    return {
      width: 1440,
      height: 810,
      left: 0,
      top: -74,
      isPortrait: false,
      isMobile: false,
    };
  }
  const isMobile = vpW < 640;
  const vpRatio = vpW / vpH;
  if (vpRatio >= HERO_VIDEO.ratio) {
    // Wide landscape (desktop): fill width, keep backlit wall + girl + books framed
    const width = vpW;
    const height = vpW / HERO_VIDEO.ratio;
    const overflowY = Math.max(0, height - vpH);
    const focalY = vpW >= 1680 ? 0.26 : 0.25;
    return {
      width,
      height,
      left: 0,
      top: -overflowY * focalY,
      isPortrait: false,
      isMobile,
    };
  }
  if (!isMobile) {
    // Tablet / narrow landscape: gently scale cover framing (locked 16:9) so the lower-right
    // reception sparkle watermark (y >= 79.5%) stays strictly below the viewport bottom edge
    // at all foliage-sway frames, while keeping girl, crown headroom, and signage cleanly visible.
    const focalY = 0.08;
    const minHeightNoWatermark =
      ((1 - focalY) * vpH + 22) / (WATERMARK_TOP_RATIO - focalY);
    const height = Math.max(vpH, minHeightNoWatermark);
    const width = height * HERO_VIDEO.ratio;
    const overflowX = Math.max(0, width - vpW);
    const overflowY = Math.max(0, height - vpH);
    const focalX = 0.74;
    return {
      width,
      height,
      left: -overflowX * focalX,
      top: -overflowY * focalY,
      isPortrait: true,
      isMobile: false,
    };
  }
  // Portrait mobile: fill height, bias right so girl & reception depth stay visible
  const height = vpH;
  const width = vpH * HERO_VIDEO.ratio;
  const overflowX = Math.max(0, width - vpW);
  const focalX = 0.72;
  return {
    width,
    height,
    left: -overflowX * focalX,
    top: 0,
    isPortrait: true,
    isMobile: true,
  };
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenEnquiry,
  onExploreRooms,
}) => {
  const prefersReduced = Boolean(useReducedMotion());
  const viewportRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<[HTMLVideoElement | null, HTMLVideoElement | null]>([
    null,
    null,
  ]);
  const activeDeckRef = useRef<0 | 1>(0);
  const crossfadingRef = useRef<boolean>(false);
  const fadeStateRef = useRef<{
    fromDeck: 0 | 1;
    toDeck: 0 | 1;
    startTime: number;
  } | null>(null);
  const swapFallbackTimerRef = useRef<number | null>(null);
  const rvfcHandleRef = useRef<{ video: HTMLVideoElement; id: number } | null>(null);
  const useLiveVideoRef = useRef<boolean>(true);

  const [videoReady, setVideoReady] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<boolean>(false);
  const [cutoutFailed, setCutoutFailed] = useState<boolean>(false);
  const [signageFailed, setSignageFailed] = useState<boolean>(false);
  const [stageRect, setStageRect] = useState<StageRect>(() =>
    computeStageRect(
      typeof window !== 'undefined' ? window.innerWidth : 1440,
      typeof window !== 'undefined' && window.innerWidth < 768 ? 520 : 500
    )
  );

  const useLiveVideo = !prefersReduced && !videoError;
  useLiveVideoRef.current = useLiveVideo;
  const showCompositeLayers = useLiveVideo && videoReady;

  // Lock video + signage + cutout inside exact 16:9 cover geometry matching the viewport
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageRect(computeStageRect(rect.width, rect.height));
      }
    };
    update();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const clearScheduledTimers = useCallback(() => {
    fadeStateRef.current = null;
    if (swapFallbackTimerRef.current !== null) {
      window.clearTimeout(swapFallbackTimerRef.current);
      swapFallbackTimerRef.current = null;
    }
    if (rvfcHandleRef.current) {
      const { video, id } = rvfcHandleRef.current;
      const cancel = (
        video as HTMLVideoElement & {
          cancelVideoFrameCallback?: (h: number) => void;
        }
      ).cancelVideoFrameCallback;
      if (typeof cancel === 'function') {
        cancel.call(video, id);
      }
      rvfcHandleRef.current = null;
    }
  }, []);

  const handleVideoError = useCallback(() => {
    clearScheduledTimers();
    crossfadingRef.current = false;
    setVideoError(true);
    setVideoReady(false);
  }, [clearScheduledTimers]);

  // Dual-deck seamless crossfade loop eliminates the abrupt 4s jump cut
  // without reversing H.264 decoding, CSS transition stalls, or artificial zoom/shake.
  // The outgoing deck stays fully opaque (opacity: 1, zIndex: 1) while the incoming
  // deck fades linearly/eased on top (0 -> 1, zIndex: 2) over exactly 0.9s via rAF.
  const triggerCrossfade = useCallback((fromDeck: 0 | 1) => {
    if (crossfadingRef.current || !useLiveVideoRef.current) return;
    const toDeck: 0 | 1 = fromDeck === 0 ? 1 : 0;
    const nextVideo = videoRefs.current[toDeck];
    const prevVideo = videoRefs.current[fromDeck];
    if (!nextVideo || !prevVideo) return;

    crossfadingRef.current = true;
    nextVideo.muted = true;
    nextVideo.playsInline = true;
    nextVideo.style.zIndex = '2';
    prevVideo.style.zIndex = '1';
    nextVideo.style.opacity = '0';
    prevVideo.style.opacity = '1';

    if (nextVideo.currentTime > 0.05) {
      try {
        nextVideo.currentTime = 0;
      } catch {
        // Ignore seek error before metadata loads
      }
    }

    let startedFade = false;
    const beginFade = () => {
      if (startedFade || !useLiveVideoRef.current) return;
      startedFade = true;
      if (swapFallbackTimerRef.current !== null) {
        window.clearTimeout(swapFallbackTimerRef.current);
        swapFallbackTimerRef.current = null;
      }
      rvfcHandleRef.current = null;
      fadeStateRef.current = {
        fromDeck,
        toDeck,
        startTime: performance.now(),
      };
    };

    const scheduleOnFirstFrame = () => {
      if (!useLiveVideoRef.current) {
        crossfadingRef.current = false;
        return;
      }
      const rvfc = (
        nextVideo as HTMLVideoElement & {
          requestVideoFrameCallback?: (cb: () => void) => number;
        }
      ).requestVideoFrameCallback;
      if (typeof rvfc === 'function') {
        const id = rvfc.call(nextVideo, beginFade);
        rvfcHandleRef.current = { video: nextVideo, id };
        swapFallbackTimerRef.current = window.setTimeout(beginFade, 100);
      } else {
        beginFade();
      }
    };

    const playPromise = nextVideo.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(scheduleOnFirstFrame).catch(() => {
        crossfadingRef.current = false;
      });
    } else {
      scheduleOnFirstFrame();
    }
  }, []);

  // Start initial playback safely and run a single 60Hz rAF scheduler that:
  // (1) triggers the incoming deck cleanly before the 4.0s clip ends, and
  // (2) drives smooth ease-in-out opacity interpolation on top of the opaque outgoing deck.
  useEffect(() => {
    if (!useLiveVideo) {
      clearScheduledTimers();
      crossfadingRef.current = false;
      return;
    }
    const v0 = videoRefs.current[0];
    const v1 = videoRefs.current[1];
    if (!v0) return;
    v0.muted = true;
    v0.playsInline = true;
    v0.style.zIndex = '2';
    v0.style.opacity = '1';
    if (v1) {
      v1.muted = true;
      v1.playsInline = true;
      v1.style.zIndex = '1';
      v1.style.opacity = '0';
    }
    activeDeckRef.current = 0;

    const playPromise = v0.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Keep original poster photo visible if autoplay is blocked
        setVideoReady(false);
      });
    }

    let rafId: number | null = null;
    const crossfadeMs = HERO_VIDEO.crossfadeSec * 1000;
    const thresholdFromEnd =
      HERO_VIDEO.crossfadeSec + HERO_VIDEO.crossfadeTriggerLeadSec;

    const tick = () => {
      if (!useLiveVideoRef.current) return;

      const fade = fadeStateRef.current;
      if (fade) {
        const nextVideo = videoRefs.current[fade.toDeck];
        const prevVideo = videoRefs.current[fade.fromDeck];
        const progress = Math.min(
          1,
          Math.max(0, (performance.now() - fade.startTime) / crossfadeMs)
        );
        // Smooth cubic ease-in-out curve
        const eased =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        if (nextVideo) {
          nextVideo.style.opacity = eased.toFixed(4);
        }
        if (prevVideo) {
          // Keep outgoing frame strictly opaque underneath so zero background dip can appear
          prevVideo.style.opacity = '1';
        }

        if (progress >= 1) {
          if (nextVideo) {
            nextVideo.style.opacity = '1';
            nextVideo.style.zIndex = '2';
          }
          if (prevVideo) {
            prevVideo.style.opacity = '0';
            prevVideo.style.zIndex = '1';
            prevVideo.pause();
            try {
              prevVideo.currentTime = 0;
            } catch {
              // Safe noop
            }
          }
          activeDeckRef.current = fade.toDeck;
          fadeStateRef.current = null;
          crossfadingRef.current = false;
        }
      } else if (!crossfadingRef.current) {
        const deck = activeDeckRef.current;
        const video = videoRefs.current[deck];
        if (video && !video.paused && video.readyState >= 2) {
          const dur =
            Number.isFinite(video.duration) && video.duration > 1.2
              ? video.duration
              : HERO_VIDEO.durationFallback;
          if (dur - video.currentTime <= thresholdFromEnd) {
            triggerCrossfade(deck);
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      clearScheduledTimers();
    };
  }, [clearScheduledTimers, triggerCrossfade, useLiveVideo]);

  // Safety fallback for backgrounded tabs where rAF may be throttled
  const handleTimeUpdate = useCallback(
    (deck: 0 | 1) => {
      if (!useLiveVideo || activeDeckRef.current !== deck || crossfadingRef.current) {
        return;
      }
      const video = videoRefs.current[deck];
      if (!video) return;
      const dur =
        Number.isFinite(video.duration) && video.duration > 1.2
          ? video.duration
          : HERO_VIDEO.durationFallback;
      if (
        dur - video.currentTime <=
        HERO_VIDEO.crossfadeSec + HERO_VIDEO.crossfadeTriggerLeadSec
      ) {
        triggerCrossfade(deck);
      }
    },
    [triggerCrossfade, useLiveVideo]
  );

  const handleDeckPlaying = useCallback((deck: 0 | 1) => {
    if (activeDeckRef.current === deck) {
      setVideoReady(true);
    }
  }, []);

  // Seamless signage positioning fitted to the backlit cream marble wall in the 1280×720 plate
  // Wall lit zone: x 50%–93.4%, top edge 11.7% (left) to 5.0% (right), desk top 47.2%
  // On desktop/tablet the cutout sits left-center of the wall; signage stays clearly right of her hair
  // and cleanly below the top-right Concept Preview disclosure badge.
  const signageStyle: React.CSSProperties = {
    left: '68.4%',
    top: '19.0%',
    width: '22.8%',
    height: 'auto',
    transform: 'perspective(950px) rotateY(-6deg) skewY(-2.2deg)',
    transformOrigin: 'center center',
    filter: 'contrast(1.1) saturate(1.06) brightness(0.96)',
  };

  return (
    <section
      className="hero-shell min-[1680px]:h-[700px] min-[1800px]:h-[780px]"
      aria-label="ISHANVI Hostel Hero"
    >
      {/* SINGLE-SCREEN CINEMATIC HERO VIEWPORT */}
      <div ref={viewportRef} className="hero-viewport">
        {/* Layer 0: Original reception photograph serves as poster & bulletproof fallback */}
        <div
          className="hero-bg-fallback absolute inset-0 w-full h-full overflow-hidden bg-[#0A1F13]"
          style={{
            backgroundImage: `url('${HERO_IMAGE.src}')`,
            backgroundSize: 'cover',
            backgroundPosition: stageRect.isPortrait ? '66% 16%' : '68% 22%',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <img
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            width={HERO_IMAGE.width}
            height={HERO_IMAGE.height}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className={`absolute inset-0 z-0 w-full h-full object-cover object-[66%_16%] md:object-[68%_22%] select-none pointer-events-none transition-opacity duration-700 ease-out ${
              showCompositeLayers ? 'opacity-0' : 'opacity-100'
            }`}
          />

          {/* Aspect-locked 16:9 composition stage for genuine video + wall-mounted signage + static girl */}
          {useLiveVideo && (
            <div
              className={`absolute z-[1] overflow-hidden pointer-events-none transition-opacity duration-700 ease-out ${
                showCompositeLayers ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                width: `${stageRect.width}px`,
                height: `${stageRect.height}px`,
                left: `${stageRect.left}px`,
                top: `${stageRect.top}px`,
              }}
            >
              {/* Layer 1: Dual-deck empty reception video (genuine sunlight & foliage motion, zero zoom/shake) */}
              {([0, 1] as const).map((deck) => (
                <video
                  key={deck}
                  ref={(el) => {
                    videoRefs.current[deck] = el;
                  }}
                  src={HERO_VIDEO.src}
                  poster={HERO_IMAGE.src}
                  muted
                  playsInline
                  autoPlay={deck === 0}
                  preload="auto"
                  aria-hidden="true"
                  disablePictureInPicture
                  onPlaying={() => handleDeckPlaying(deck)}
                  onTimeUpdate={() => handleTimeUpdate(deck)}
                  onEnded={() => triggerCrossfade(deck)}
                  onError={handleVideoError}
                  className="absolute inset-0 w-full h-full object-fill select-none pointer-events-none"
                  style={{
                    willChange: 'opacity',
                    opacity: deck === 0 ? 1 : 0,
                    zIndex: deck === 0 ? 2 : 1,
                  }}
                />
              ))}

              {/* Layer 2 (desktop/tablet): Crisp architectural ISHANVI signage mounted on the empty backlit marble wall */}
              {showCompositeLayers && !signageFailed && !stageRect.isMobile && (
                <img
                  src={HERO_SIGNAGE_SRC}
                  alt="ISHANVI Hostel & Accommodation wall signage"
                  width={1600}
                  height={533}
                  loading="eager"
                  decoding="async"
                  onError={() => setSignageFailed(true)}
                  className="absolute z-[3] select-none pointer-events-none mix-blend-multiply"
                  style={signageStyle}
                />
              )}

              {/* Layer 3: Original girl cutout — completely static, unchanged pixels, zero drift */}
              {showCompositeLayers && !cutoutFailed && (
                <img
                  src={HERO_CUTOUT_SRC}
                  alt=""
                  aria-hidden="true"
                  width={HERO_IMAGE.width}
                  height={HERO_IMAGE.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setCutoutFailed(true)}
                  className="absolute inset-0 z-[4] w-full h-full object-fill select-none pointer-events-none"
                />
              )}
            </div>
          )}

          {/* Editorial dark forest-green & warm gold highlight overlays protecting HTML copy */}
          <div aria-hidden="true" className="absolute inset-0 z-[5] pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-[#05130B]/88 via-[#102A1C]/52 md:via-[#05130B]/36 to-[#05130B]/22 md:to-[#05130B]/4" />
            <div className="absolute inset-x-0 bottom-0 h-16 md:h-28 bg-gradient-to-t from-[#040E08]/64 md:from-[#040E08]/72 via-[#040E08]/16 md:via-[#040E08]/20 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-16 md:h-20 bg-gradient-to-b from-black/42 to-transparent" />
            <div className="absolute inset-y-0 left-0 w-full md:w-[52%] bg-[radial-gradient(ellipse_at_20%_45%,rgba(223,183,108,0.10),transparent_68%)]" />
          </div>
        </div>

        {/* Quiet architectural corner hairlines (desktop subtle gold accent, zero particles) */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-5 z-20 pointer-events-none"
        >
          <span className="cinema-aperture-corner top-0 left-0 border-t border-l rounded-tl-md opacity-70" />
          <span className="cinema-aperture-corner bottom-8 left-0 border-b border-l rounded-bl-md opacity-70" />
          <span className="cinema-aperture-corner bottom-8 right-0 border-b border-r rounded-br-md opacity-70" />
        </div>

        {/* Accessible background enquiry trigger */}
        <button
          type="button"
          onClick={() => onOpenEnquiry('Hero Admission Enquiry')}
          aria-label="Enquire about ISHANVI Hostel"
          title="Click to enquire about ISHANVI Hostel"
          className="absolute inset-0 z-10 w-full h-full cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFB76C]"
        />

        {/* Concept preview disclosure badge (transparent labeling for illustrative visual) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: LUXURY_EASE }}
          className="absolute top-3.5 right-3.5 sm:top-4 sm:right-6 z-30 pointer-events-none"
        >
          <span className="inline-block max-w-full leading-tight px-3 py-1 rounded-sm bg-[#07170E]/92 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#FDFBF7] shadow-md">
            {HERO_IMAGE.disclosure}
          </span>
        </motion.div>

        {/* Separate mobile wall-mounted ISHANVI signage layer — aligned cleanly left above kicker, zero overlap with girl's face, disclosure badge, headline, or right edge */}
        {showCompositeLayers && !signageFailed && stageRect.isMobile && (
          <div className="absolute top-[46px] left-5 z-30 pointer-events-none rounded-md bg-[#FAF6ED]/92 backdrop-blur-md border border-[#DFB76C]/50 shadow-[0_6px_18px_-8px_rgba(7,23,14,0.42)] px-1.5 py-0.5">
            <img
              src={HERO_SIGNAGE_SRC}
              alt="ISHANVI Hostel & Accommodation wall signage"
              width={1600}
              height={533}
              loading="eager"
              decoding="async"
              onError={() => setSignageFailed(true)}
              className="block w-[124px] h-auto select-none pointer-events-none mix-blend-multiply"
              style={{ filter: 'contrast(1.1) saturate(1.06) brightness(0.96)' }}
            />
          </div>
        )}

        {/* FOREGROUND HTML EDITORIAL CONTENT (rock-steady, staggered entrance) */}
        <div className="flex relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-10 md:px-14 lg:px-16 pt-[102px] sm:pt-12 md:pt-8 pb-10 sm:pb-12 my-auto pointer-events-none">
          <div className="w-full min-w-0 max-w-2xl space-y-3 sm:space-y-3.5 md:space-y-4 text-left pointer-events-auto">
            <div className="min-w-0 space-y-1.5 sm:space-y-2">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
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
                <span className="hero-kicker min-w-0">{HERO_COPY.kicker}</span>
              </motion.div>

              <h1 className="title-page text-white max-w-full break-words">
                <span className="block">
                  <MaskedWordReveal
                    text={HERO_COPY.title}
                    immediate
                    delay={0.14}
                    stagger={0.055}
                  />
                </span>
                <span className="block pb-1.5">
                  <MaskedWordReveal
                    text={HERO_COPY.titleAccent}
                    immediate
                    delay={0.3}
                    stagger={0.055}
                    wordClassName="text-transparent bg-clip-text bg-gradient-to-r from-[#DFB76C] via-[#FFF3D6] to-[#E8C680] italic font-normal pr-0.5"
                  />
                </span>
              </h1>

              <GoldRuleDraw widthClass="w-20 sm:w-24" tone="dark" immediate delay={0.44} />

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.28, ease: LUXURY_EASE }}
                className="hero-subtitle max-w-xl"
              >
                {HERO_COPY.subtitle}
              </motion.p>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1"
            >
              <MagneticButton>
                <motion.button
                  type="button"
                  whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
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
                  <ArrowRight
                    aria-hidden="true"
                    className="w-4 h-4 text-[#051009] transition-transform duration-200 group-hover:translate-x-1"
                  />
                </motion.button>
              </MagneticButton>

              <motion.button
                type="button"
                whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                onClick={() => onOpenEnquiry('Admission Enquiry')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-black/60 hover:bg-[#102A1C] text-white border border-[#DFB76C]/60 hover:border-[#DFB76C] text-xs sm:text-sm font-semibold backdrop-blur-md shadow-md transition-colors cursor-pointer min-h-[44px]"
              >
                <MessageSquare aria-hidden="true" className="w-4 h-4 text-[#DFB76C] shrink-0" />
                <span>{HERO_COPY.secondaryCta}</span>
              </motion.button>
            </motion.div>

            {/* 3 Compact Trust Indicators */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.48, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 pt-1.5 sm:pt-2"
            >
              {TRUST_ITEMS.map(({ Icon, line1, line2 }) => (
                <div key={line1} className="flex items-center gap-2 text-left text-on-photo">
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/45 border border-[#DFB76C]/45 flex items-center justify-center shrink-0 backdrop-blur-xs">
                    <Icon aria-hidden="true" className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#DFB76C]" />
                  </span>
                  <span className="text-[10.5px] sm:text-[11px] leading-[1.25] font-medium text-[#FDFBF7]/95">
                    <span className="block font-semibold text-white">{line1}</span>
                    <span className="block text-[#EAE3D2]/85">{line2}</span>
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ELEVATED FLOATING IVORY FEATURE STRIP (6 non-food items) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.42, ease: LUXURY_EASE }}
        className="relative z-30 w-full bg-[#FDFBF7] px-3 sm:px-6 lg:px-8 pb-2.5 sm:pb-3 shrink-0"
      >
        <div className="max-w-7xl mx-auto -mt-5 sm:-mt-6 bg-white rounded-2xl border border-[#EAE3D2] shadow-[0_14px_34px_-12px_rgba(7,23,14,0.22)] px-2 py-2 sm:px-4 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex-1 min-w-0 flex items-center justify-start lg:grid lg:grid-cols-6 gap-1.5 sm:gap-2 lg:gap-0 lg:divide-x lg:divide-[#EFEAE1] text-[#102A1C] overflow-x-auto lg:overflow-visible no-scrollbar scroll-smooth touch-pan-x py-0.5">
            {FEATURE_STRIP_ITEMS.map(({ label, query, Icon }, idx) => (
              <motion.button
                key={label}
                type="button"
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.46 + idx * 0.04, ease: LUXURY_EASE }}
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                onClick={() => onOpenEnquiry(query)}
                className="flex lg:flex-col items-center justify-center gap-1.5 lg:gap-1 px-2.5 py-1.5 lg:px-2 lg:py-1 rounded-xl bg-[#FAF8F5] lg:bg-transparent border border-[#EAE3D2] lg:border-0 hover:bg-[#FAF6ED] text-[#102A1C] text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer group"
              >
                <Icon
                  aria-hidden="true"
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C5A059] shrink-0 transition-transform duration-200 group-hover:scale-110"
                />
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

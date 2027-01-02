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

const HERO_VIDEO = {
  src: '/assets/aistudio/Girl_in_modern_hostel_reception_d5ff9c6e_2b0eecc2.mp4',
  poster: '/assets/images/hero_reception_poster.jpg',
  durationFallback: 8.04,
  crossfadeSec: 0.95,
  crossfadeTriggerLeadSec: 0.22,
} as const;

const HERO_ALT =
  'Smiling student holding books inside the sunlit ISHANVI Hostel & Accommodation reception lobby with warm wooden panels and illuminated wall signage';

const HERO_COPY = {
  kicker: 'SAFE STAY · BETTER LIVING · BRIGHTER TOMORROW',
  title: 'A Comfortable Stay',
  titleAccent: 'For A Brighter Tomorrow',
  subtitle:
    'Safe, secure, and thoughtfully managed accommodation for students & working professionals. Prime location near ISMS Sankalp Business School, Ambegaon Bk, Pune.',
  primaryCta: 'Explore Rooms',
  secondaryCta: 'Enquire for Admission',
  disclosure: 'Concept Preview · Illustrative Visual',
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

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenEnquiry,
  onExploreRooms,
}) => {
  const prefersReduced = Boolean(useReducedMotion());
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

  const [videoFailed, setVideoFailed] = useState<boolean>(false);
  const [videoReady, setVideoReady] = useState<boolean>(false);

  const showLiveVideo = !prefersReduced && !videoFailed;
  useLiveVideoRef.current = showLiveVideo;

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
    setVideoFailed(true);
    setVideoReady(false);
  }, [clearScheduledTimers]);

  // Seamless dual-deck crossfade loop at natural 1.0x speed so the 8s reception
  // video never shows a freeze, black frame, flash, or abrupt loop jump cut.
  const triggerCrossfade = useCallback(
    (fromDeck: 0 | 1) => {
      if (crossfadingRef.current || !useLiveVideoRef.current) return;
      const toDeck: 0 | 1 = fromDeck === 0 ? 1 : 0;
      const nextVideo = videoRefs.current[toDeck];
      const prevVideo = videoRefs.current[fromDeck];
      if (!nextVideo || !prevVideo) return;

      clearScheduledTimers();
      crossfadingRef.current = true;
      nextVideo.muted = true;
      nextVideo.playsInline = true;
      nextVideo.style.zIndex = '2';
      prevVideo.style.zIndex = '1';
      nextVideo.style.opacity = '0';
      prevVideo.style.opacity = '1';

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

      const startPlayback = () => {
        if (!useLiveVideoRef.current) {
          crossfadingRef.current = false;
          return;
        }
        const playPromise = nextVideo.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise.then(scheduleOnFirstFrame).catch(() => {
            crossfadingRef.current = false;
          });
        } else {
          scheduleOnFirstFrame();
        }
      };

      if (nextVideo.ended || nextVideo.currentTime > 0.05) {
        let playbackStarted = false;
        const kick = () => {
          if (playbackStarted) return;
          playbackStarted = true;
          nextVideo.removeEventListener('seeked', kick);
          startPlayback();
        };
        try {
          nextVideo.addEventListener('seeked', kick, { once: true });
          nextVideo.currentTime = 0;
          swapFallbackTimerRef.current = window.setTimeout(kick, 150);
        } catch {
          nextVideo.removeEventListener('seeked', kick);
          startPlayback();
        }
      } else {
        startPlayback();
      }
    },
    [clearScheduledTimers]
  );

  useEffect(() => {
    if (!showLiveVideo) {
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
    crossfadingRef.current = false;

    const playPromise = v0.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => setVideoReady(false));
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
        const eased =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        if (nextVideo) nextVideo.style.opacity = eased.toFixed(4);
        if (prevVideo) prevVideo.style.opacity = '1';

        if (progress >= 1) {
          if (nextVideo) {
            nextVideo.style.opacity = '1';
            nextVideo.style.zIndex = '2';
            if (nextVideo.ended || (nextVideo.paused && nextVideo.readyState >= 2)) {
              try {
                if (nextVideo.ended) nextVideo.currentTime = 0;
                const resume = nextVideo.play();
                if (resume && typeof resume.catch === 'function') {
                  resume.catch(() => {});
                }
              } catch {
                // Safe noop
              }
            }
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
        if (video && video.readyState >= 2) {
          const dur =
            Number.isFinite(video.duration) && video.duration > 1.5
              ? video.duration
              : HERO_VIDEO.durationFallback;
          if (video.ended || dur - video.currentTime <= thresholdFromEnd) {
            triggerCrossfade(deck);
          } else if (video.paused && video.currentTime < dur - 0.1) {
            const resume = video.play();
            if (resume && typeof resume.catch === 'function') {
              resume.catch(() => {});
            }
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      clearScheduledTimers();
    };
  }, [clearScheduledTimers, showLiveVideo, triggerCrossfade]);

  const handleTimeUpdate = useCallback(
    (deck: 0 | 1) => {
      if (!showLiveVideo || activeDeckRef.current !== deck || crossfadingRef.current) {
        return;
      }
      const video = videoRefs.current[deck];
      if (!video) return;
      const dur =
        Number.isFinite(video.duration) && video.duration > 1.5
          ? video.duration
          : HERO_VIDEO.durationFallback;
      if (
        dur - video.currentTime <=
        HERO_VIDEO.crossfadeSec + HERO_VIDEO.crossfadeTriggerLeadSec
      ) {
        triggerCrossfade(deck);
      }
    },
    [showLiveVideo, triggerCrossfade]
  );

  const handleDeckPlaying = useCallback((deck: 0 | 1) => {
    if (activeDeckRef.current === deck) {
      setVideoReady(true);
    }
  }, []);

  return (
    <section
      className="relative w-full flex flex-col justify-between bg-[#FDFBF7] text-white overflow-x-clip select-none -mb-px md:h-[520px] lg:h-[565px] xl:h-[610px] min-[1680px]:h-[665px]"
      aria-label="ISHANVI Hostel Hero"
    >
      {/* MAIN HERO VISUAL + EDITORIAL STAGE */}
      <div className="relative w-full flex flex-col md:flex-1 md:h-full overflow-hidden bg-[#041009] md:justify-center">
        {/* Media Container: native 16:9 top visual on mobile (<md), full-bleed background extending behind the floating strip seam on desktop (md+) */}
        <div className="relative w-full aspect-[16/9] md:aspect-auto md:absolute md:inset-0 md:w-full md:h-full overflow-hidden bg-[#041009] shrink-0">
          {/* Crisp poster image underneath guarantees zero flash or black frame before first video frame */}
          <img
            src={HERO_VIDEO.poster}
            alt={HERO_ALT}
            width={1280}
            height={720}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="block absolute inset-0 z-0 w-full h-full object-cover object-[58%_14%] md:object-[54%_16%] select-none pointer-events-none"
          />

          {/* Dual-deck genuine video playback at natural 1.0x speed for seamless, jump-free looping */}
          {showLiveVideo &&
            ([0, 1] as const).map((deck) => (
              <video
                key={deck}
                ref={(el) => {
                  videoRefs.current[deck] = el;
                }}
                src={HERO_VIDEO.src}
                poster={HERO_VIDEO.poster}
                autoPlay={deck === 0}
                muted
                playsInline
                preload="auto"
                disablePictureInPicture
                aria-hidden="true"
                onPlaying={() => handleDeckPlaying(deck)}
                onTimeUpdate={() => handleTimeUpdate(deck)}
                onEnded={() => triggerCrossfade(deck)}
                onError={handleVideoError}
                className="block absolute inset-0 w-full h-full object-cover object-[58%_14%] md:object-[54%_16%] select-none pointer-events-none"
                style={{
                  willChange: 'opacity',
                  opacity: deck === 0 && videoReady ? 1 : 0,
                  zIndex: deck === 0 ? 2 : 1,
                }}
              />
            ))}

          {/* Mobile subtle bottom seam blending video gently into the forest-green copy panel */}
          <div
            aria-hidden="true"
            className="md:hidden absolute inset-x-0 bottom-0 z-[3] h-12 bg-gradient-to-t from-[#041009] via-[#041009]/40 to-transparent pointer-events-none"
          />

          {/* Desktop left-side forest-green scrim ONLY — leaves the girl & ISHANVI signage bright and unblocked */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 z-[3] pointer-events-none"
          >
            <div className="absolute inset-y-0 left-0 w-[68%] lg:w-[58%] bg-gradient-to-r from-[#041009]/92 via-[#071A10]/72 via-[45%] to-transparent" />
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#030B06]/52 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#041009]/30 to-transparent" />
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#DFB76C]/55 to-transparent" />
          </div>

          {/* Mobile disclosure badge tucked in empty top-left corner clear of girl & signage */}
          <div className="md:hidden absolute top-2.5 left-3 z-20 pointer-events-none">
            <span className="inline-block leading-tight px-2.5 py-1 rounded-sm bg-[#041009]/82 backdrop-blur-md border border-[#DFB76C]/55 text-[9.5px] font-medium uppercase tracking-[0.12em] text-[#FDFBF7]">
              {HERO_COPY.disclosure}
            </span>
          </div>
        </div>

        {/* Desktop quiet brushed-gold corner hairlines */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-x-5 top-5 bottom-12 z-20 pointer-events-none"
        >
          <span className="cinema-aperture-corner top-0 left-0 border-t border-l border-[#DFB76C]/50 rounded-tl-md opacity-85" />
          <span className="cinema-aperture-corner bottom-0 left-0 border-b border-l border-[#DFB76C]/50 rounded-bl-md opacity-85" />
          <span className="cinema-aperture-corner bottom-0 right-0 border-b border-r border-[#DFB76C]/50 rounded-br-md opacity-85" />
        </div>

        {/* Desktop disclosure badge tucked cleanly top-right */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: LUXURY_EASE }}
          className="hidden md:block absolute top-4 right-6 z-30 pointer-events-none"
        >
          <span className="inline-block leading-tight px-3 py-1 rounded-sm bg-[#06150C]/85 backdrop-blur-md border border-[#DFB76C]/55 text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#FDFBF7] shadow-[0_6px_20px_-6px_rgba(3,11,6,0.65)]">
            {HERO_COPY.disclosure}
          </span>
        </motion.div>

        {/* Accessible background enquiry trigger (desktop overlay) */}
        <button
          type="button"
          onClick={() => onOpenEnquiry('Hero Admission Enquiry')}
          aria-label="Enquire about ISHANVI Hostel"
          title="Click to enquire about ISHANVI Hostel"
          className="hidden md:block absolute inset-0 z-10 w-full h-full cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFB76C]"
        />

        {/* FOREGROUND HTML EDITORIAL COPY — stacked below video on mobile, left negative space on desktop */}
        <div className="relative z-20 w-full bg-gradient-to-b from-[#041009] via-[#071B10] to-[#0B2316] md:bg-none md:max-w-7xl md:mx-auto px-5 pt-3 pb-10 sm:px-8 sm:pt-4 sm:pb-11 md:px-12 lg:px-16 md:pt-7 md:pb-14 md:my-auto pointer-events-none">
          <div className="w-full min-w-0 max-w-xl md:max-w-[430px] lg:max-w-[555px] xl:max-w-[585px] space-y-2.5 sm:space-y-3 md:space-y-3.5 text-left pointer-events-auto">
            <div className="min-w-0 space-y-1.5">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: LUXURY_EASE }}
                className="flex min-w-0 items-center gap-2 sm:gap-2.5"
              >
                <motion.span
                  aria-hidden="true"
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.72, delay: 0.1, ease: LUXURY_EASE }}
                  className="w-6 sm:w-8 h-[1.5px] bg-gradient-to-r from-[#DFB76C] to-[#FFF2CF] shadow-[0_0_12px_rgba(223,183,108,0.85)] shrink-0 origin-left"
                />
                <span className="hero-kicker min-w-0 animate-kicker-settle drop-shadow-[0_2px_10px_rgba(3,12,7,0.65)]">
                  {HERO_COPY.kicker}
                </span>
              </motion.div>

              <h1 className="title-page text-[#FDFBF7] max-w-full break-words drop-shadow-[0_6px_24px_rgba(3,12,7,0.65)]">
                <span className="block">
                  <MaskedWordReveal
                    text={HERO_COPY.title}
                    immediate
                    delay={0.16}
                    stagger={0.065}
                  />
                </span>
                <span className="block pb-1">
                  <MaskedWordReveal
                    text={HERO_COPY.titleAccent}
                    immediate
                    delay={0.34}
                    stagger={0.06}
                    wordClassName="text-transparent bg-clip-text bg-gradient-to-r from-[#D9AD5B] via-[#FFF6DC] to-[#E6BE72] italic font-normal pr-2.5 -mr-1.5 drop-shadow-[0_3px_14px_rgba(223,183,108,0.3)]"
                  />
                </span>
              </h1>

              <GoldRuleDraw widthClass="w-24 sm:w-28" tone="dark" immediate delay={0.5} />

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.36, ease: LUXURY_EASE }}
                className="hero-subtitle max-w-md lg:max-w-lg text-[#F5EFE4]/94 drop-shadow-[0_2px_14px_rgba(3,12,7,0.65)]"
              >
                {HERO_COPY.subtitle}
              </motion.p>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.48, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-0.5"
            >
              <MagneticButton>
                <motion.button
                  type="button"
                  whileHover={prefersReduced ? undefined : { y: -2.5, scale: 1.025 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  onClick={() => {
                    if (onExploreRooms) {
                      onExploreRooms();
                    } else {
                      onOpenEnquiry('Room Enquiry');
                    }
                  }}
                  className="hero-cta-shimmer inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-2.5 rounded-full bg-gradient-to-r from-[#D4A651] via-[#F2D99B] to-[#D4A651] text-[#051109] text-xs sm:text-sm font-bold shadow-[0_8px_28px_-4px_rgba(223,183,108,0.48),inset_0_1px_0_rgba(255,252,240,0.65)] hover:shadow-[0_12px_34px_-4px_rgba(223,183,108,0.62),inset_0_1px_0_rgba(255,252,240,0.85)] transition-shadow cursor-pointer min-h-[44px] group border border-[#F3DEA9]/60"
                >
                  <span>{HERO_COPY.primaryCta}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-4 h-4 text-[#051109] transition-transform duration-300 group-hover:translate-x-1"
                  />
                </motion.button>
              </MagneticButton>

              <motion.button
                type="button"
                whileHover={prefersReduced ? undefined : { y: -2.5, scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                onClick={() => onOpenEnquiry('Admission Enquiry')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-2.5 rounded-full bg-[#06180E]/82 hover:bg-[#102A1C]/94 text-[#FDFBF7] border border-[#DFB76C]/65 hover:border-[#F2D99B] text-xs sm:text-sm font-semibold backdrop-blur-md shadow-[0_8px_24px_-6px_rgba(3,11,6,0.58)] hover:shadow-[0_10px_28px_-6px_rgba(223,183,108,0.28)] transition-all cursor-pointer min-h-[44px]"
              >
                <MessageSquare aria-hidden="true" className="w-4 h-4 text-[#E6BE72] shrink-0" />
                <span>{HERO_COPY.secondaryCta}</span>
              </motion.button>
            </motion.div>

            {/* 3 Compact Trust Indicators */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.58, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 pt-1"
            >
              {TRUST_ITEMS.map(({ Icon, line1, line2 }, idx) => (
                <motion.div
                  key={line1}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.62 + idx * 0.08, ease: LUXURY_EASE }}
                  className="flex items-center gap-2 text-left"
                >
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#06180E]/78 border border-[#DFB76C]/55 flex items-center justify-center shrink-0 backdrop-blur-sm shadow-[0_4px_14px_rgba(3,11,6,0.45)]">
                    <Icon aria-hidden="true" className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E6BE72]" />
                  </span>
                  <span className="text-[10.5px] sm:text-[11px] leading-[1.25] font-medium text-[#FDFBF7]/95 drop-shadow-[0_1px_6px_rgba(3,11,6,0.65)]">
                    <span className="block font-semibold text-white">{line1}</span>
                    <span className="block text-[#EAE3D2]/88">{line2}</span>
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Seamless organic fade bridging Hero directly into the warm ivory canvas beneath the floating strip (eliminates hard horizontal seam) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.62, delay: 0.5, ease: LUXURY_EASE }}
        className="relative z-30 w-full -mt-10 sm:-mt-11 pt-3 pb-2.5 sm:pb-3 px-3 sm:px-6 lg:px-8 shrink-0 bg-[linear-gradient(to_bottom,rgba(253,251,247,0)_0px,rgba(253,251,247,0.38)_14px,rgba(253,251,247,0.88)_28px,#FDFBF7_37px,#FDFBF7_100%)]"
      >
        <div className="max-w-7xl mx-auto bg-white/98 backdrop-blur-sm rounded-2xl border border-[#E4D7BE] shadow-[0_18px_40px_-14px_rgba(5,16,9,0.24),inset_0_1px_0_rgba(255,255,255,0.92)] px-2 py-2 sm:px-4 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex-1 min-w-0 flex items-center justify-start lg:grid lg:grid-cols-6 gap-1.5 sm:gap-2 lg:gap-0 lg:divide-x lg:divide-[#EDE6D8] text-[#102A1C] overflow-x-auto lg:overflow-visible no-scrollbar scroll-smooth touch-pan-x py-0.5">
            {FEATURE_STRIP_ITEMS.map(({ label, query, Icon }, idx) => (
              <motion.button
                key={label}
                type="button"
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.56 + idx * 0.045, ease: LUXURY_EASE }}
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                onClick={() => onOpenEnquiry(query)}
                className="flex lg:flex-col items-center justify-center gap-1.5 lg:gap-1 px-2.5 py-1.5 lg:px-2 lg:py-1 rounded-xl bg-[#FAF8F5] lg:bg-transparent border border-[#EAE3D2] lg:border-0 hover:bg-[#FAF4E8] text-[#102A1C] text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer group"
              >
                <Icon
                  aria-hidden="true"
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A88332] shrink-0 transition-transform duration-200 group-hover:scale-110"
                />
                <span className="lg:text-center lg:leading-tight">{label}</span>
              </motion.button>
            ))}
          </div>

          <a
            href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
            className="text-xs font-bold text-[#102A1C] hover:text-[#856626] transition-colors items-center gap-1.5 pl-3 border-l border-[#EDE6D8] shrink-0 whitespace-nowrap hidden xl:flex"
            title="Call Admissions Reception"
          >
            <span>Call:</span>
            <span className="font-mono text-[#856626]">
              {HOSTEL_INFO.phonePrimary}
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

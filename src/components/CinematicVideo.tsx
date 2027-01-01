import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { VIDEO_SLOT_MAP, type VideoSlotId } from '../data/videoManifest';
import { useIsCoarsePointer } from './CinematicReveal';

interface NetworkInformationLike {
  saveData?: boolean;
}

function getSaveDataEnabled(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  return Boolean(conn?.saveData);
}

function useIsNarrowViewport(breakpointPx = 768): boolean {
  const [isNarrow, setIsNarrow] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(`(max-width: ${breakpointPx - 1}px)`).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia(`(max-width: ${breakpointPx - 1}px)`);
    const update = (e: MediaQueryListEvent) => setIsNarrow(e.matches);
    setIsNarrow(mq.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, [breakpointPx]);

  return isNarrow;
}

export interface CinematicVideoProps {
  /** Exact 10-slot manifest identifier for automatic source and poster wiring. */
  slotId?: VideoSlotId;
  /** Override poster image (falls back to manifest entry when `slotId` is set). */
  posterSrc?: string;
  /** Accessible description for the poster fallback image (use "" if decorative). */
  alt?: string;
  /** Override H.264 MP4 clip path (only pass real verified files). */
  mp4Src?: string;
  /** Override WebM clip path (only pass real verified files). */
  webmSrc?: string;
  /** Override lightweight mobile H.264 MP4 clip path. */
  mobileMp4Src?: string;
  /** Tailwind object-fit class applied across both poster and video. */
  objectFit?: 'object-cover' | 'object-contain';
  /** Tailwind object-position class matched across both poster and video. */
  objectPosition?: string;
  /** Additional classes applied to the outer container. */
  className?: string;
  /** Additional classes applied to both poster <img> and <video>. */
  mediaClassName?: string;
  /** Optional smooth Ken Burns fallback motion on poster when no video is playing. */
  kenBurns?: boolean;
  /** Alternates gentle pan direction between adjacent frames. */
  kenBurnsVariant?: 'a' | 'b';
  /** Allows parent sliders (like Hero) to pause video decoding when slide is inactive. */
  active?: boolean;
  /** Allows muted inline autoplay on mobile when a dedicated mobile MP4 exists. */
  allowMobileAutoPlay?: boolean;
  /** Optional quiet badge rendered over the frame (e.g. "Supplied Twin-Bed Room Photo"). */
  badge?: string;
  /** Controls badge visibility when a parent wrapper renders its own label. */
  showBadge?: boolean;
  /** Badge corner placement to avoid overlapping existing captions/overlays. */
  badgePosition?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  /** When true, marks the container as decorative background media (aria-hidden). */
  decorative?: boolean;
  /** Eager-load poster image for above-the-fold frames; defaults to lazy. */
  priority?: boolean;
  /** Optional subtle ambient playback speed (clamped between 0.5 and 1.25). */
  playbackRate?: number;
  /** Shows a quiet manual play button on coarse-pointer devices when autoplay is disabled. */
  allowMobileTapToPlay?: boolean;
  /** Shows a subtle pause/play toggle once a real video is loaded and playing. */
  showPlaybackToggle?: boolean;
  /** Root margin for lazy-loading video sources via IntersectionObserver. */
  rootMargin?: string;
  /** Optional Framer Motion layoutId forwarded to the poster image. */
  posterLayoutId?: string;
  /** Optional lifecycle hooks fired when external video sources become ready or fail. */
  onVideoReady?: () => void;
  onVideoError?: () => void;
}

const BADGE_POSITION_CLASSES: Record<
  NonNullable<CinematicVideoProps['badgePosition']>,
  string
> = {
  'top-right': 'top-3 right-3',
  'top-left': 'top-3 left-3',
  'bottom-right': 'bottom-3 right-3',
  'bottom-left': 'bottom-3 left-3',
};

/**
 * Reusable cinematic media container tied to the 10-slot video manifest.
 * - Immediately paints the genuine supplied poster photograph (zero CLS).
 * - Applies smooth compositor-only Ken Burns motion when no live video plays
 *   (suppressed under prefers-reduced-motion).
 * - Upgrades smoothly to a muted, inline, looping <video> only when a REAL
 *   verified file exists for the slot, the frame nears the viewport, the tab
 *   is visible, and device/motion/data-saving policies permit playback.
 */
export const CinematicVideo: React.FC<CinematicVideoProps> = ({
  slotId,
  posterSrc,
  alt,
  mp4Src,
  webmSrc,
  mobileMp4Src,
  objectFit = 'object-cover',
  objectPosition = 'object-center',
  className = '',
  mediaClassName = '',
  kenBurns = true,
  kenBurnsVariant = 'a',
  active = true,
  allowMobileAutoPlay = false,
  badge,
  showBadge = false,
  badgePosition = 'top-right',
  decorative = false,
  priority = false,
  playbackRate = 1,
  allowMobileTapToPlay = false,
  showPlaybackToggle = false,
  rootMargin = '220px 0px',
  onVideoReady,
  onVideoError,
}) => {
  const manifestEntry = slotId ? VIDEO_SLOT_MAP[slotId] : undefined;
  const resolvedPoster = posterSrc ?? manifestEntry?.posterSrc ?? '';
  const resolvedAlt = decorative ? '' : alt ?? manifestEntry?.alt ?? '';
  const resolvedMp4 = mp4Src ?? manifestEntry?.mp4Src;
  const resolvedWebm = webmSrc ?? manifestEntry?.webmSrc;
  const resolvedMobileMp4 = mobileMp4Src ?? manifestEntry?.mobileMp4Src;
  const resolvedBadge = badge ?? manifestEntry?.posterLabel;
  const resolvedLoop = manifestEntry?.loop ?? true;
  const resolvedAutoplay = manifestEntry?.autoplay ?? true;

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();
  const isCoarsePointer = useIsCoarsePointer();
  const isNarrow = useIsNarrowViewport(768);

  const [inView, setInView] = useState<boolean>(priority);
  const [hasLoadedOnce, setHasLoadedOnce] = useState<boolean>(priority);
  const [isReady, setIsReady] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  const [manualPlayRequested, setManualPlayRequested] = useState<boolean>(false);
  const [isUserPaused, setIsUserPaused] = useState<boolean>(false);
  const [isSaveData] = useState<boolean>(getSaveDataEnabled);
  const [isDocHidden, setIsDocHidden] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );

  // Pick lightweight mobile MP4 when narrow or touch-based device has a dedicated mobile clip.
  const useMobileSource = Boolean(resolvedMobileMp4) && (isNarrow || isCoarsePointer);
  const activeMp4 = useMobileSource ? resolvedMobileMp4 : resolvedMp4;
  const activeWebm = useMobileSource ? undefined : resolvedWebm;

  useEffect(() => {
    setHasError(false);
    setIsReady(false);
    setIsUserPaused(false);
    setManualPlayRequested(false);
  }, [activeMp4, activeWebm]);

  const hasVideoSources = Boolean(activeMp4 || activeWebm) && !hasError;
  const mobilePermitted =
    !isCoarsePointer || (allowMobileAutoPlay && Boolean(resolvedMobileMp4));
  const autoPlayAllowed =
    hasVideoSources &&
    resolvedAutoplay &&
    !prefersReduced &&
    !isSaveData &&
    mobilePermitted;
  const shouldRenderVideo =
    hasVideoSources &&
    (manualPlayRequested || (autoPlayAllowed && (hasLoadedOnce || inView)));
  const clampedRate = Math.min(1.25, Math.max(0.5, playbackRate));

  useEffect(() => {
    if (!hasVideoSources || typeof document === 'undefined') return;
    const handleVisibility = () => setIsDocHidden(document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [hasVideoSources]);

  useEffect(() => {
    if (!hasVideoSources || !containerRef.current) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      setHasLoadedOnce(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visible = entry.isIntersecting;
        setInView(visible);
        if (visible && autoPlayAllowed) {
          setHasLoadedOnce(true);
        }
      },
      { rootMargin, threshold: 0.04 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [hasVideoSources, autoPlayAllowed, rootMargin]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldRenderVideo) return;
    video.playbackRate = clampedRate;
  }, [clampedRate, shouldRenderVideo, isReady]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldRenderVideo) return;

    if (active && (inView || manualPlayRequested) && !isDocHidden && !isUserPaused) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Silently remain on visible poster fallback if autoplay is blocked.
        });
      }
    } else {
      video.pause();
    }
  }, [active, inView, isDocHidden, shouldRenderVideo, manualPlayRequested, isUserPaused]);

  const showKenBurns =
    kenBurns &&
    !prefersReduced &&
    (!isReady || !hasVideoSources || isUserPaused);

  const kenBurnsClass = showKenBurns
    ? kenBurnsVariant === 'b'
      ? 'cinema-video-kb-b'
      : 'cinema-video-kb-a'
    : '';

  const showMobilePlayButton =
    hasVideoSources &&
    allowMobileTapToPlay &&
    isCoarsePointer &&
    !allowMobileAutoPlay &&
    !prefersReduced &&
    !manualPlayRequested &&
    !decorative;

  const showToggleControl =
    hasVideoSources &&
    showPlaybackToggle &&
    isReady &&
    !prefersReduced &&
    !decorative &&
    !showMobilePlayButton;

  return (
    <div
      ref={containerRef}
      data-video-slot={slotId}
      data-video-status={manifestEntry?.status ?? (hasVideoSources ? 'live' : 'pending-real-video')}
      data-video-state={hasVideoSources ? (isReady ? 'playing' : 'loading') : 'poster-kenburns'}
      aria-hidden={decorative ? true : undefined}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Subtle loading sheen beneath poster until video frame is ready */}
      {!isReady && hasVideoSources && !prefersReduced && (
        <div
          aria-hidden="true"
          className="absolute inset-0 cinema-loading-sheen pointer-events-none"
        />
      )}

      {/* Always-present genuine poster fallback with smooth Ken Burns motion */}
      {resolvedPoster && (() => {
        const posterDims = resolvedPoster.includes('hero_slide_flyer_clean')
          ? { width: 1376, height: 768 }
          : resolvedPoster.includes('supplied_twin_room_wardrobe_enhanced')
            ? { width: 1264, height: 848 }
            : resolvedPoster.includes('supplied_twin_room_windows_enhanced')
              ? { width: 1376, height: 768 }
              : resolvedPoster.includes('supplied_twin_room_wardrobe')
                ? { width: 660, height: 430 }
                : resolvedPoster.includes('supplied_twin_room_windows')
                  ? { width: 818, height: 498 }
                  : {};
        return (
          <img
            src={resolvedPoster}
            alt={resolvedAlt}
            {...posterDims}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            referrerPolicy="no-referrer"
            className={`relative z-[1] w-full h-full ${objectFit} ${objectPosition} ${kenBurnsClass} ${mediaClassName}`}
          />
        );
      })()}

      {/* Real verified MP4 / WebM video layer (fades in smoothly when ready) */}
      {shouldRenderVideo && (
        <video
          ref={videoRef}
          poster={resolvedPoster || undefined}
          muted
          loop={resolvedLoop}
          playsInline
          autoPlay
          disablePictureInPicture
          disableRemotePlayback
          preload={priority ? 'auto' : 'metadata'}
          aria-hidden="true"
          onCanPlay={() => {
            setIsReady(true);
            onVideoReady?.();
          }}
          onError={() => {
            setHasError(true);
            setIsReady(false);
            onVideoError?.();
          }}
          className={`absolute inset-0 z-[2] w-full h-full ${objectFit} ${objectPosition} transition-opacity duration-700 ease-out pointer-events-none ${
            isReady ? 'opacity-100' : 'opacity-0'
          } ${mediaClassName}`}
        >
          {activeWebm && <source src={activeWebm} type="video/webm" />}
          {activeMp4 && <source src={activeMp4} type="video/mp4" />}
        </video>
      )}

      {showMobilePlayButton && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsUserPaused(false);
            setManualPlayRequested(true);
          }}
          aria-label={`Play preview clip: ${resolvedAlt}`}
          className="absolute bottom-3 left-3 z-30 inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-full bg-[#07170E]/82 hover:bg-[#102A1C] backdrop-blur-sm border border-[#DFB76C]/55 text-[11px] font-semibold text-white shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C]"
        >
          <Play className="w-3 h-3 text-[#DFB76C] fill-[#DFB76C]" aria-hidden="true" />
          <span>Play Preview</span>
        </button>
      )}

      {showToggleControl && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsUserPaused((prev) => !prev);
          }}
          aria-pressed={isUserPaused}
          aria-label={
            isUserPaused
              ? `Resume background clip: ${resolvedAlt}`
              : `Pause background clip: ${resolvedAlt}`
          }
          className="absolute bottom-3 left-3 z-30 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#07170E]/75 hover:bg-[#102A1C] backdrop-blur-sm border border-[#DFB76C]/50 text-[#DFB76C] shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C] transition-colors"
        >
          {isUserPaused ? (
            <Play className="w-3.5 h-3.5 fill-[#DFB76C]" aria-hidden="true" />
          ) : (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      )}

      {showBadge && resolvedBadge && (
        <span
          className={`absolute ${BADGE_POSITION_CLASSES[badgePosition]} z-20 max-w-[calc(100%-24px)] text-center leading-tight px-2.5 py-0.5 rounded-sm bg-[#07170E]/85 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-semibold uppercase tracking-[0.09em] text-[#FDFBF7] shadow-sm pointer-events-none`}
        >
          {resolvedBadge}
        </span>
      )}
    </div>
  );
};

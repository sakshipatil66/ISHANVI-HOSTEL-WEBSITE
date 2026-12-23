import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import type { VideoSlotId } from '../data/videoManifest';
import { useIsCoarsePointer } from './CinematicReveal';

interface NetworkInformationLike {
  saveData?: boolean;
}

function getSaveDataEnabled(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  return Boolean(conn?.saveData);
}

export interface CinematicVideoProps {
  /** Optional manifest slot identifier for mapping externally supplied clips. */
  slotId?: VideoSlotId;
  /** Required matching still photograph rendered immediately and as fallback. */
  posterSrc: string;
  /** Accessible description for the poster fallback image (use "" if decorative). */
  alt: string;
  /** Optional path to an existing, verified H.264 MP4 clip (+faststart, muted). */
  mp4Src?: string;
  /** Optional path to an existing, verified VP9 WebM clip (muted). */
  webmSrc?: string;
  /** Tailwind object-position class matched across both poster and video. */
  objectPosition?: string;
  /** Additional classes applied to the outer container. */
  className?: string;
  /** Additional classes applied to both poster <img> and <video>. */
  mediaClassName?: string;
  /** Permanent disclaimer badge text (e.g. "Illustrative Concept"). */
  badge?: string;
  /** Marks concept visuals semantically; renders a badge unless showBadge is false. */
  isIllustrative?: boolean;
  /** Controls badge rendering when a parent wrapper renders the pinned badge outside ParallaxFrame. */
  showBadge?: boolean;
  /** Badge corner placement to avoid overlapping existing captions/overlays. */
  badgePosition?: 'top-right' | 'top-left' | 'bottom-right';
  /** When true, marks the container as decorative background media (aria-hidden). */
  decorative?: boolean;
  /** Eager-load poster image for above-the-fold frames; defaults to lazy. */
  priority?: boolean;
  /** Optional subtle ambient playback speed (clamped between 0.5 and 1.25). */
  playbackRate?: number;
  /**
   * When true, shows a quiet manual play button on mobile/coarse-pointer devices
   * so visitors can opt in to playing verified clips.
   */
  allowMobileTapToPlay?: boolean;
  /** When true, shows a subtle pause/play toggle once a real video is loaded. */
  showPlaybackToggle?: boolean;
  /** Root margin for lazy-loading video sources via IntersectionObserver. */
  rootMargin?: string;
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
};

/**
 * Reusable film-ready media frame that displays a matching static poster <img>
 * immediately and upgrades smoothly to a muted, looping, inline <video> only
 * when real verified source files are passed, the frame enters the viewport,
 * the tab is visible, and device/motion/data-saving policies permit autoplay.
 */
export const CinematicVideo: React.FC<CinematicVideoProps> = ({
  slotId,
  posterSrc,
  alt,
  mp4Src,
  webmSrc,
  objectPosition = 'object-center',
  className = '',
  mediaClassName = '',
  badge,
  isIllustrative = false,
  showBadge = true,
  badgePosition = 'top-right',
  decorative = false,
  priority = false,
  playbackRate = 1,
  allowMobileTapToPlay = false,
  showPlaybackToggle = false,
  rootMargin = '200px 0px',
  onVideoReady,
  onVideoError,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();
  const isCoarsePointer = useIsCoarsePointer();

  const [inView, setInView] = useState<boolean>(false);
  const [hasLoadedOnce, setHasLoadedOnce] = useState<boolean>(false);
  const [isReady, setIsReady] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  const [manualPlayRequested, setManualPlayRequested] = useState<boolean>(false);
  const [isUserPaused, setIsUserPaused] = useState<boolean>(false);
  const [isSaveData] = useState<boolean>(getSaveDataEnabled);
  const [isDocHidden, setIsDocHidden] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );

  // Reset playback state if external source props change later.
  useEffect(() => {
    setHasError(false);
    setIsReady(false);
    setIsUserPaused(false);
    setManualPlayRequested(false);
  }, [mp4Src, webmSrc]);

  const effectiveBadge = badge ?? (isIllustrative ? 'Illustrative Concept' : undefined);
  const hasVideoSources = Boolean(mp4Src || webmSrc) && !hasError;
  const autoPlayAllowed =
    hasVideoSources && !prefersReduced && !isSaveData && !isCoarsePointer;
  const shouldRenderVideo =
    hasVideoSources &&
    (manualPlayRequested || (autoPlayAllowed && (hasLoadedOnce || inView)));
  const clampedRate = Math.min(1.25, Math.max(0.5, playbackRate));

  // Track document visibility so background tabs pause video decoding.
  useEffect(() => {
    if (!hasVideoSources || typeof document === 'undefined') return;
    const handleVisibility = () => setIsDocHidden(document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [hasVideoSources]);

  // Lazy-mount and play/pause strictly near the viewport.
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
      { rootMargin, threshold: 0.05 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [hasVideoSources, autoPlayAllowed, rootMargin]);

  // Apply gentle ambient playback speed when requested.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldRenderVideo) return;
    video.playbackRate = clampedRate;
  }, [clampedRate, shouldRenderVideo, isReady]);

  // Play/pause based on viewport presence, tab visibility, and user toggle.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldRenderVideo) return;

    if ((inView || manualPlayRequested) && !isDocHidden && !isUserPaused) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Silently fall back to visible poster image when autoplay is blocked.
        });
      }
    } else {
      video.pause();
    }
  }, [inView, isDocHidden, shouldRenderVideo, manualPlayRequested, isUserPaused]);

  const showMobilePlayButton =
    hasVideoSources &&
    allowMobileTapToPlay &&
    isCoarsePointer &&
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
      data-video-illustrative={isIllustrative ? 'true' : undefined}
      data-video-state={hasVideoSources ? (isReady ? 'playing' : 'loading') : 'poster-only'}
      aria-hidden={decorative ? true : undefined}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Always-present static poster fallback (prevents blank frames / CLS) */}
      <img
        src={posterSrc}
        alt={decorative ? '' : alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover ${objectPosition} ${mediaClassName}`}
      />

      {shouldRenderVideo && (
        <video
          ref={videoRef}
          poster={posterSrc}
          muted
          loop
          playsInline
          autoPlay
          disablePictureInPicture
          disableRemotePlayback
          preload="metadata"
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
          className={`absolute inset-0 w-full h-full object-cover ${objectPosition} transition-opacity duration-700 ease-out pointer-events-none ${
            isReady ? 'opacity-100' : 'opacity-0'
          } ${mediaClassName}`}
        >
          {webmSrc && <source src={webmSrc} type="video/webm" />}
          {mp4Src && <source src={mp4Src} type="video/mp4" />}
        </video>
      )}

      {showMobilePlayButton && (
        <button
          type="button"
          onClick={() => {
            setIsUserPaused(false);
            setManualPlayRequested(true);
          }}
          aria-label={`Play preview clip: ${alt}`}
          className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-full bg-[#07170E]/82 hover:bg-[#102A1C] backdrop-blur-sm border border-[#DFB76C]/55 text-[11px] font-semibold text-white shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C]"
        >
          <Play className="w-3 h-3 text-[#DFB76C] fill-[#DFB76C]" aria-hidden="true" />
          <span>Play Preview</span>
        </button>
      )}

      {showToggleControl && (
        <button
          type="button"
          onClick={() => setIsUserPaused((prev) => !prev)}
          aria-pressed={isUserPaused}
          aria-label={
            isUserPaused
              ? `Resume preview clip: ${alt}`
              : `Pause preview clip: ${alt}`
          }
          className="absolute bottom-3 left-3 z-20 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#07170E]/75 hover:bg-[#102A1C] backdrop-blur-sm border border-[#DFB76C]/50 text-[#DFB76C] shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C] transition-colors"
        >
          {isUserPaused ? (
            <Play className="w-3.5 h-3.5 fill-[#DFB76C]" aria-hidden="true" />
          ) : (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      )}

      {showBadge && effectiveBadge && (
        <span
          className={`absolute ${BADGE_POSITION_CLASSES[badgePosition]} z-20 max-w-[calc(100%-20px)] text-center leading-tight px-2.5 py-0.5 rounded-full bg-[#07170E]/82 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.1em] text-[#FDFBF7] shadow-sm pointer-events-none`}
        >
          {effectiveBadge}
        </span>
      )}
    </div>
  );
};

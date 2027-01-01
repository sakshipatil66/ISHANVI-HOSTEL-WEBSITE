import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Film, Play, Pause, ChevronLeft, ChevronRight, Clapperboard } from 'lucide-react';
import { BRAND_FILM_SCENES, type FilmStoryboardScene } from '../data/filmStoryboard';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { GoldRuleDraw, MaskedWordReveal } from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

interface BrandFilmChaptersProps {
  onOpenEnquiry?: (subject?: string) => void;
}

/**
 * 6-Scene Cinematic Brand Film Player
 * - Scene 01 plays the genuine verified reception video with smooth muted playback.
 * - Scenes 02–06 honestly display enhanced supplied room preview frames labeled
 *   as awaiting Google Veo / Flow footage — zero fake videos, zero misrepresentation.
 * - Ready for seamless continuous 6-scene playback as soon as real MP4 files are
 *   dropped into `public/assets/videos/scene-02..06-*.mp4` and wired in
 *   `src/data/filmStoryboard.ts`: uses overlapping cross-dissolves (no blank gaps),
 *   next-scene metadata preloading (only when a real MP4 exists), `onEnded`
 *   continuation for full-length clips, accessible controls, error fallback, and
 *   unobstructed mobile framing.
 */
export const BrandFilmChapters: React.FC<BrandFilmChaptersProps> = ({ onOpenEnquiry }) => {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeScene: FilmStoryboardScene = BRAND_FILM_SCENES[activeIndex] ?? BRAND_FILM_SCENES[0];
  const nextScene: FilmStoryboardScene =
    BRAND_FILM_SCENES[(activeIndex + 1) % BRAND_FILM_SCENES.length] ?? BRAND_FILM_SCENES[0];

  const hasLiveVideo = Boolean(activeScene.mp4Src) && !videoError && !prefersReduced;
  // Short looping plates (like Scene 01's 4s reception video) loop smoothly during their dwell slot;
  // full 6-8s dropped-in clips advance continuously via `onEnded`.
  const shouldLoopActiveClip = activeScene.id === 'scene-01-reception';
  const liveCount = BRAND_FILM_SCENES.filter((s) => s.status === 'live-video').length;
  const allLive = liveCount === BRAND_FILM_SCENES.length;

  const goToScene = useCallback((idx: number) => {
    const next = (idx + BRAND_FILM_SCENES.length) % BRAND_FILM_SCENES.length;
    setActiveIndex(next);
    setVideoReady(false);
    setVideoError(false);
  }, []);

  const advanceNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % BRAND_FILM_SCENES.length);
    setVideoReady(false);
    setVideoError(false);
  }, []);

  // Gentle auto-advance across chapters unless paused or reduced-motion.
  // Full-length non-looping live clips also advance on `onEnded` for tight pacing.
  useEffect(() => {
    if (isPaused || prefersReduced) return;
    const timer = window.setTimeout(advanceNext, activeScene.displayDurationMs);
    return () => window.clearTimeout(timer);
  }, [activeIndex, activeScene.displayDurationMs, isPaused, prefersReduced, advanceNext]);

  // Synchronize active video playback with pause/active state
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasLiveVideo) return;
    if (isPaused) {
      video.pause();
    } else {
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Remain on crisp poster fallback cleanly if autoplay is restricted.
        });
      }
    }
  }, [hasLiveVideo, isPaused, activeScene.id]);

  // Pause automatically when browser tab is hidden to save decoding resources
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibility = () => {
      const video = videoRef.current;
      if (!video) return;
      if (document.hidden) {
        video.pause();
      } else if (!isPaused && hasLiveVideo) {
        video.play().catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [hasLiveVideo, isPaused]);

  return (
    <section
      id="brand-film-chapters"
      aria-labelledby="brand-film-heading"
      className="section-space bg-gradient-to-b from-[#07170E] via-[#0B1F14] to-[#102A1C] text-[#FDFBF7] relative overflow-hidden scroll-mt-24"
    >
      <BrandedArchitecturalBackdrop tone="emerald" motif="arch" className="opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[220px] rounded-full bg-[#DFB76C]/8 blur-3xl"
      />

      {/* Offscreen metadata preloader — mounted ONLY when the upcoming scene has a real MP4 */}
      {!prefersReduced && nextScene.mp4Src && nextScene.id !== activeScene.id && (
        <video
          key={`preload-${nextScene.id}`}
          src={nextScene.mp4Src}
          preload="metadata"
          muted
          playsInline
          aria-hidden="true"
          className="hidden"
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#DFB76C]/22">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="space-y-2.5 text-left"
          >
            <div className="kicker-label text-[#DFB76C]">
              <Clapperboard aria-hidden="true" className="w-3.5 h-3.5 text-[#DFB76C]" />
              <span>
                {allLive ? 'SIX-SCENE BRAND FILM · COMPLETE' : 'SIX-SCENE BRAND FILM · STORYBOARD'}
              </span>
            </div>
            <h2 id="brand-film-heading" className="heading-section text-[#FDFBF7]">
              <MaskedWordReveal text="The ISHANVI" delay={0.04} stagger={0.05} />{' '}
              <span className="italic font-normal text-[#DFB76C]">
                <MaskedWordReveal text="Visual Journey" delay={0.16} stagger={0.05} />
              </span>
            </h2>
            <GoldRuleDraw tone="dark" widthClass="w-20" align="left" delay={0.26} />
          </motion.div>

          <p className="text-xs sm:text-sm text-[#D7E0DA] max-w-md text-left lg:text-right leading-relaxed">
            {allLive
              ? 'Six continuous, professionally graded scenes guiding you from warm sunlit reception through rooms, daily calm, and evening stillness.'
              : 'Scene 01 features genuine verified reception footage. Scenes 02–06 present enhanced supplied-photo storyboard frames ready for final Google Veo / Flow clips.'}
          </p>
        </div>

        {/* Main Cinema Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
          <div className="lg:col-span-8 flex flex-col gap-3">
            <div className="relative rounded-[22px] overflow-hidden border border-[#DFB76C]/35 bg-[#051009] shadow-2xl aspect-[16/9]">
              {/* Overlapping cross-dissolve prevents any black gap or flicker between scenes */}
              <AnimatePresence initial={false} mode="sync">
                <motion.div
                  key={activeScene.id}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: prefersReduced ? 0.15 : 0.72, ease: LUXURY_EASE }}
                  className="absolute inset-0 w-full h-full"
                >
                  {/* Poster / Storyboard Frame — always painted beneath video for instant first frame */}
                  <img
                    src={activeScene.posterSrc}
                    alt={activeScene.posterAlt}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${activeScene.objectPosition} ${
                      activeScene.id === 'scene-06-closing' && !hasLiveVideo
                        ? 'brightness-[0.82] contrast-[1.06] saturate-[0.94]'
                        : activeScene.id === 'scene-05-details' && !hasLiveVideo
                          ? 'scale-[1.14]'
                          : ''
                    } ${!prefersReduced && !hasLiveVideo && !isPaused ? 'cinema-video-kb-a' : ''}`}
                  />

                  {/* Live Video Layer — Mounted ONLY for genuine verified MP4 clips */}
                  {hasLiveVideo && activeScene.mp4Src && (
                    <video
                      ref={videoRef}
                      poster={activeScene.posterSrc}
                      muted
                      loop={shouldLoopActiveClip}
                      playsInline
                      autoPlay={!isPaused}
                      disablePictureInPicture
                      disableRemotePlayback
                      preload="auto"
                      aria-hidden="true"
                      onCanPlay={() => setVideoReady(true)}
                      onError={() => {
                        setVideoError(true);
                        setVideoReady(false);
                      }}
                      onEnded={() => {
                        if (!shouldLoopActiveClip && !isPaused) {
                          advanceNext();
                        }
                      }}
                      className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 pointer-events-none ${
                        videoReady ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      {activeScene.webmSrc && (
                        <source src={activeScene.webmSrc} type="video/webm" />
                      )}
                      <source src={activeScene.mp4Src} type="video/mp4" />
                    </video>
                  )}

                  {/* Optical Scrim (lighter on mobile since copy moves below frame) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051009]/45 via-transparent to-[#051009]/35 sm:from-[#051009]/88 sm:via-[#051009]/14 sm:to-[#051009]/28"
                  />

                  {/* Top Disclosure Row */}
                  <div className="absolute top-3 inset-x-3 sm:top-4 sm:inset-x-5 flex items-center justify-between gap-2 z-10 pointer-events-none">
                    <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#DFB76C] bg-[#051009]/82 backdrop-blur-sm px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-sm border border-[#DFB76C]/35 tabular-nums">
                      Scene {activeScene.sceneNumber} / 06
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.09em] text-[#FDFBF7] bg-[#051009]/84 backdrop-blur-sm px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-sm border border-[#DFB76C]/35">
                      <Film aria-hidden="true" className="w-3 h-3 text-[#DFB76C]" />
                      <span>{activeScene.statusLabel}</span>
                    </span>
                  </div>

                  {/* Desktop/Tablet Overlay Narrative & Controls (hidden on narrow mobile to keep media unobstructed) */}
                  <div className="hidden sm:flex absolute bottom-5 inset-x-6 items-end justify-between gap-3 z-10">
                    <div className="space-y-1 text-left max-w-xl">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#DFB76C]">
                        {activeScene.chapter} · {activeScene.durationLabel}
                      </p>
                      <h3 className="font-serif text-2xl lg:text-[1.7rem] font-bold text-white leading-tight text-on-photo">
                        {activeScene.title}
                      </h3>
                      <p className="text-sm text-[#E5ECE7] leading-relaxed text-on-photo">
                        {activeScene.subtitle}
                      </p>
                    </div>

                    {/* Minimal Controls */}
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setIsPaused((p) => !p)}
                        aria-pressed={isPaused}
                        aria-label={isPaused ? 'Resume film sequence' : 'Pause film sequence'}
                        className="w-9 h-9 rounded-full bg-[#051009]/80 hover:bg-[#102A1C] border border-[#DFB76C]/45 text-[#DFB76C] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        {isPaused ? (
                          <Play aria-hidden="true" className="w-3.5 h-3.5 fill-[#DFB76C]" />
                        ) : (
                          <Pause aria-hidden="true" className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => goToScene(activeIndex - 1)}
                        aria-label="Previous brand film scene"
                        className="w-9 h-9 rounded-full bg-[#051009]/80 hover:bg-[#102A1C] border border-[#DFB76C]/45 text-[#FDFBF7] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft aria-hidden="true" className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => goToScene(activeIndex + 1)}
                        aria-label="Next brand film scene"
                        className="w-9 h-9 rounded-full bg-[#051009]/80 hover:bg-[#102A1C] border border-[#DFB76C]/45 text-[#FDFBF7] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight aria-hidden="true" className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Smooth Chapter Progress Hairline */}
              {!prefersReduced && !isPaused && (
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 inset-x-0 h-[2px] bg-white/10 z-20 pointer-events-none"
                >
                  <motion.div
                    key={`progress-${activeScene.id}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: activeScene.displayDurationMs / 1000, ease: 'linear' }}
                    style={{ transformOrigin: 'left center' }}
                    className="h-full w-full bg-gradient-to-r from-[#DFB76C] to-[#E8C680]"
                  />
                </div>
              )}
            </div>

            {/* Mobile-only clean narrative panel & controls below the unobstructed 16:9 frame */}
            <div className="sm:hidden flex flex-col gap-3 rounded-2xl bg-[#081A10]/90 border border-[#DFB76C]/22 p-3.5 text-left">
              <div className="space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#DFB76C]">
                  {activeScene.chapter} · {activeScene.durationLabel}
                </p>
                <h3 className="font-serif text-lg font-bold text-white leading-snug">
                  {activeScene.title}
                </h3>
                <p className="text-xs text-[#E5ECE7] leading-relaxed">
                  {activeScene.subtitle}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/10">
                <span className="text-[10.5px] text-[#B8C6BD] truncate">
                  {activeScene.sourceNote}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-pressed={isPaused}
                    aria-label={isPaused ? 'Resume film sequence' : 'Pause film sequence'}
                    className="w-9 h-9 rounded-full bg-[#051009] hover:bg-[#102A1C] border border-[#DFB76C]/45 text-[#DFB76C] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isPaused ? (
                      <Play aria-hidden="true" className="w-3.5 h-3.5 fill-[#DFB76C]" />
                    ) : (
                      <Pause aria-hidden="true" className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => goToScene(activeIndex - 1)}
                    aria-label="Previous brand film scene"
                    className="w-9 h-9 rounded-full bg-[#051009] hover:bg-[#102A1C] border border-[#DFB76C]/45 text-[#FDFBF7] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft aria-hidden="true" className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goToScene(activeIndex + 1)}
                    aria-label="Next brand film scene"
                    className="w-9 h-9 rounded-full bg-[#051009] hover:bg-[#102A1C] border border-[#DFB76C]/45 text-[#FDFBF7] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight aria-hidden="true" className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="hidden sm:flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-[#CBD6CF]">
              <span>{activeScene.cameraNote}</span>
              <span className="text-[#DFB76C]/90">{activeScene.sourceNote}</span>
            </div>
          </div>

          {/* Right Column: Hairline 6-Scene Chapter Index */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="divide-y divide-[#DFB76C]/18 border-y border-[#DFB76C]/22 flex-1 flex flex-col">
              {BRAND_FILM_SCENES.map((scene, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => goToScene(idx)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex-1 w-full text-left py-3 px-3 transition-colors flex items-center justify-between gap-3 cursor-pointer relative ${
                      isActive ? 'bg-[#DFB76C]/12' : 'hover:bg-white/[0.04]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={prefersReduced ? undefined : 'activeFilmChapterRail'}
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-[2.5px] bg-[#DFB76C]"
                        transition={{ duration: 0.28, ease: LUXURY_EASE }}
                      />
                    )}
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-serif text-base font-bold tabular-nums shrink-0 ${
                          isActive ? 'text-[#DFB76C]' : 'text-[#DFB76C]/55'
                        }`}
                      >
                        {scene.sceneNumber}
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`block font-serif text-sm sm:text-[15px] font-semibold truncate ${
                            isActive ? 'text-white' : 'text-[#D7E0DA]'
                          }`}
                        >
                          {scene.title}
                        </span>
                        <span className="block text-[10.5px] text-[#B8C6BD] truncate">
                          {scene.status === 'live-video'
                            ? scene.id === 'scene-01-reception'
                              ? 'Live Reception Video'
                              : 'Live Brand Film Scene'
                            : 'Enhanced Frame · Veo Slot'}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-mono uppercase tracking-[0.14em] shrink-0 ${
                        scene.status === 'live-video' ? 'text-[#DFB76C]' : 'text-[#9FB0A5]'
                      }`}
                    >
                      {scene.status === 'live-video' ? 'Live' : 'Next'}
                    </span>
                  </button>
                );
              })}
            </div>

            {onOpenEnquiry && (
              <div className="pt-4 flex items-center justify-between gap-3">
                <p className="text-[11px] text-[#CBD6CF]">
                  Walk through actual spaces daily.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenEnquiry('Campus Visit')}
                  className="text-xs font-semibold text-[#DFB76C] hover:text-white underline underline-offset-4 transition-colors cursor-pointer shrink-0"
                >
                  Book a Visit
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

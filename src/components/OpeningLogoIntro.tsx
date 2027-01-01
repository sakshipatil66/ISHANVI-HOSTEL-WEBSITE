import React, { useEffect, useState, useCallback, useRef } from 'react';
import { motion } from 'motion/react';
import { HOSTEL_INFO } from '../data/hostelData';
import { ArrowRight } from 'lucide-react';
import { useDialogFocus } from '../lib/useDialogFocus';

interface OpeningLogoIntroProps {
  onComplete: () => void;
}

export const OpeningLogoIntro: React.FC<OpeningLogoIntroProps> = ({ onComplete }) => {
  // Phase: 'intro' -> 'revealing'
  const [phase, setPhase] = useState<'intro' | 'revealing'>('intro');
  const [barStarted, setBarStarted] = useState(false);
  const [prefersReducedMotion] = useState<boolean>(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const skipButtonRef = useRef<HTMLButtonElement | null>(null);
  const circleRef = useRef<SVGCircleElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fallbackTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasStartedRevealRef = useRef(false);
  const hasCompletedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const finishIntro = useCallback(() => {
    if (hasCompletedRef.current) return;
    hasCompletedRef.current = true;
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (fallbackTimeoutRef.current) {
      clearTimeout(fallbackTimeoutRef.current);
      fallbackTimeoutRef.current = null;
    }
    onCompleteRef.current();
  }, []);

  const triggerReveal = useCallback(() => {
    if (hasStartedRevealRef.current || hasCompletedRef.current) return;
    hasStartedRevealRef.current = true;
    setPhase('revealing');

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    const startTime = performance.now();
    const duration = 950; // smooth cinematic iris reveal

    // Guarantee intro unmounts even if requestAnimationFrame is throttled
    fallbackTimeoutRef.current = setTimeout(() => {
      finishIntro();
    }, duration + 250);

    const animateMask = (now: number) => {
      const elapsed = Math.max(0, now - startTime);
      const t = Math.max(0, Math.min(elapsed / duration, 1));
      const eased = t < 0.5 ? 16 * Math.pow(t, 5) : 1 - Math.pow(-2 * t + 2, 5) / 2;
      const calculatedRadius = Math.max(0, Math.min(150, eased * 105));

      if (circleRef.current) {
        circleRef.current.setAttribute('r', `${calculatedRadius}%`);
      }

      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(animateMask);
      } else {
        finishIntro();
      }
    };

    animFrameRef.current = requestAnimationFrame(animateMask);
  }, [finishIntro]);

  useEffect(() => {
    if (prefersReducedMotion) {
      const quickTimer = setTimeout(() => {
        finishIntro();
      }, 300);
      return () => clearTimeout(quickTimer);
    }

    const startTimer = setTimeout(() => {
      setBarStarted(true);
    }, 50);

    // Refined 2.8s sequence so all 8 beats complete without feeling slow
    timeoutRef.current = setTimeout(() => {
      triggerReveal();
    }, 2800);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        triggerReveal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(startTimer);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      if (fallbackTimeoutRef.current) {
        clearTimeout(fallbackTimeoutRef.current);
        fallbackTimeoutRef.current = null;
      }
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [finishIntro, triggerReveal, prefersReducedMotion]);

  useDialogFocus({
    isOpen: true,
    containerRef: dialogRef,
    onClose: triggerReveal,
    initialFocusRef: skipButtonRef,
  });

  const isRevealing = phase === 'revealing';

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      className={`fixed inset-0 z-[100] overflow-hidden select-none ${
        isRevealing ? 'pointer-events-none' : 'cursor-pointer'
      }`}
      onClick={triggerReveal}
      role="dialog"
      aria-modal="true"
      aria-label="ISHANVI Opening Intro"
    >
      {/* Expanding circular iris reveal mask */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <mask id="ishanvi-iris-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            <circle
              ref={circleRef}
              cx="50%"
              cy="50%"
              r="0%"
              fill="black"
            />
          </mask>
        </defs>
      </svg>

      {/* Step 1: Full-screen Forest-Green Backdrop (#102A1C) */}
      <div
        className="absolute inset-0 bg-[#102A1C] transition-opacity duration-300"
        style={{
          mask: isRevealing ? 'url(#ishanvi-iris-mask)' : undefined,
          WebkitMask: isRevealing ? 'url(#ishanvi-iris-mask)' : undefined,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#07160D] via-[#102A1C] to-[#06130B]" />

        {/* Ambient Golden Radial Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle,rgba(223,183,108,0.20)_0%,rgba(197,160,89,0.07)_44%,transparent_70%)] blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#DFB76C_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.045] pointer-events-none" />

        {/* Step 2: Subtle Ambient Champagne-Gold Particles */}
        {!prefersReducedMotion && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[
              { left: '11%', top: '24%', delay: '0s', duration: '3.4s' },
              { left: '22%', top: '70%', delay: '0.7s', duration: '3.8s' },
              { left: '38%', top: '19%', delay: '0.3s', duration: '3.1s' },
              { left: '64%', top: '78%', delay: '1.1s', duration: '3.5s' },
              { left: '79%', top: '26%', delay: '0.5s', duration: '3.9s' },
              { left: '89%', top: '62%', delay: '1.4s', duration: '3.2s' },
              { left: '50%', top: '86%', delay: '0.9s', duration: '3.6s' },
              { left: '15%', top: '52%', delay: '1.6s', duration: '3.3s' },
            ].map((p, i) => (
              <span
                key={i}
                style={{
                  left: p.left,
                  top: p.top,
                  animation: `pulse ${p.duration} ease-in-out infinite ${p.delay}`,
                }}
                className="intro-particle absolute w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#DFB76C] shadow-[0_0_8px_rgba(223,183,108,0.85)] pointer-events-none opacity-55"
              />
            ))}
          </div>
        )}

        {/* Center Logo & Typography Sequence */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 pointer-events-none">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 1 }}
            animate={{
              opacity: isRevealing ? 0 : 1,
              scale: prefersReducedMotion ? 1 : isRevealing ? 1.06 : 1,
            }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.38,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-50 max-w-xl w-full flex flex-col items-center text-center"
          >
            {/* Step 3 & 4: Golden Circular Outline Drawing Around the Original ISHANVI Logo */}
            <div className="relative flex items-center justify-center w-[228px] h-[228px] sm:w-[276px] sm:h-[276px]">
              {/* Soft Ambient Ring Halo */}
              <div className="absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(223,183,108,0.22)_0%,transparent_72%)] pointer-events-none" />

              {/* Animated SVG Golden Circle Draw */}
              <svg
                viewBox="0 0 280 280"
                className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="ishanvi-gold-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#B88E3F" />
                    <stop offset="50%" stopColor="#F5E2B3" />
                    <stop offset="100%" stopColor="#DFB76C" />
                  </linearGradient>
                </defs>
                <circle
                  cx="140"
                  cy="140"
                  r="130"
                  fill="none"
                  stroke="rgba(223,183,108,0.18)"
                  strokeWidth="1"
                />
                <motion.circle
                  cx="140"
                  cy="140"
                  r="130"
                  fill="none"
                  stroke="url(#ishanvi-gold-stroke)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0.35 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 1.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
                <motion.circle
                  cx="140"
                  cy="140"
                  r="122"
                  fill="none"
                  stroke="rgba(223,183,108,0.35)"
                  strokeWidth="0.75"
                  initial={prefersReducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.9,
                    delay: prefersReducedMotion ? 0 : 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </svg>

              {/* Original ISHANVI Logo Inside Ivory Medallion (Unaltered & Undistorted) */}
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.88, filter: 'blur(6px)' }
                }
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.72,
                  delay: prefersReducedMotion ? 0 : 0.28,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative w-[196px] h-[196px] sm:w-[234px] sm:h-[234px] rounded-full bg-[#FDFBF7] shadow-[0_24px_60px_rgba(0,0,0,0.55),0_0_40px_rgba(223,183,108,0.22)] flex items-center justify-center p-4 sm:p-5 overflow-hidden border border-[#DFB76C]/50"
              >
                <img
                  src={HOSTEL_INFO.logoUrl}
                  alt="ISHANVI Hostel & Accommodation Official Logo"
                  width={1600}
                  height={533}
                  className="w-full h-auto object-contain select-none"
                  fetchPriority="high"
                  loading="eager"
                />

                {/* Elegant Shimmer Reflection Across Logo */}
                {!prefersReducedMotion && (
                  <motion.div
                    initial={{ x: '-160%', opacity: 0 }}
                    animate={{ x: '260%', opacity: [0, 0.75, 0] }}
                    transition={{ duration: 1.2, delay: 0.78, ease: 'easeInOut' }}
                    className="absolute inset-y-0 w-28 bg-gradient-to-r from-transparent via-white/85 to-transparent skew-x-[-22deg] pointer-events-none"
                  />
                )}
              </motion.div>
            </div>

            {/* Step 5: ISHANVI Wordmark With Elegant Light Sweep */}
            <div className="relative overflow-hidden mt-5 px-2">
              <motion.p
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.6,
                  delay: prefersReducedMotion ? 0 : 0.62,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-serif text-3xl sm:text-4xl font-bold tracking-[0.22em] text-transparent bg-clip-text bg-gradient-to-r from-[#C5A059] via-[#FFF4D6] to-[#DFB76C] pl-[0.22em]"
              >
                ISHANVI
              </motion.p>
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  initial={{ x: '-130%', opacity: 0 }}
                  animate={{ x: '180%', opacity: [0, 0.9, 0] }}
                  transition={{ duration: 1.05, delay: 0.92, ease: 'easeInOut' }}
                  className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#FFF6DE]/85 to-transparent skew-x-[-22deg] pointer-events-none"
                />
              )}
            </div>

            {/* Step 6: HOSTEL & ACCOMMODATION Fades In */}
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.55,
                delay: prefersReducedMotion ? 0 : 0.95,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-1.5 font-sans text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-[#EAE3D2] pl-[0.3em]"
            >
              HOSTEL &amp; ACCOMMODATION
            </motion.p>

            {/* Expanding Gold Hairline Rule */}
            <motion.div
              initial={prefersReducedMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.65,
                delay: prefersReducedMotion ? 0 : 1.05,
                ease: 'easeOut',
              }}
              className="w-44 sm:w-64 h-[1px] bg-gradient-to-r from-transparent via-[#DFB76C] to-transparent my-3.5"
            />

            {/* Step 7: Tagline */}
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.55,
                delay: prefersReducedMotion ? 0 : 1.22,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-sans text-[10.5px] sm:text-xs font-medium text-[#DFB76C] tracking-[0.18em] sm:tracking-[0.22em]"
            >
              SAFE STAY &nbsp;|&nbsp; BETTER LIVING &nbsp;|&nbsp; BRIGHTER TOMORROW
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 0.6 } : { opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ duration: 0.5, delay: 1.55 }}
              className="text-[11px] text-[#FDFBF7]/65 mt-5 font-sans tracking-wider"
            >
              Click anywhere or press Enter to skip
            </motion.p>
          </motion.div>
        </div>

        {/* Top-Right Skip Control */}
        <button
          ref={skipButtonRef}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerReveal();
          }}
          className="absolute top-5 right-5 z-50 px-4 py-2 min-h-[40px] rounded-full bg-black/45 hover:bg-[#143322] border border-[#DFB76C]/45 hover:border-[#DFB76C] text-[#DFB76C] text-xs font-semibold backdrop-blur-md transition-all cursor-pointer flex items-center gap-1.5 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C]"
          aria-label="Skip intro and enter website"
        >
          <span>Enter Website</span>
          <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
        </button>

        {/* Bottom Precision Progress Line (GPU scaleX) */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 z-50 overflow-hidden">
          <div
            className="h-full w-full bg-gradient-to-r from-[#DFB76C] via-[#FFF3D6] to-[#DFB76C] shadow-[0_0_14px_#DFB76C] origin-left will-change-transform"
            style={{
              transform: barStarted ? 'scaleX(1)' : 'scaleX(0)',
              transition: 'transform 2.75s cubic-bezier(0.1, 0.25, 0.25, 1)',
            }}
          />
        </div>
      </div>

      {/* Step 8: Expanding Golden Iris Aperture Ring Transition */}
      {isRevealing && (
        <motion.div
          initial={{ scale: 0.1, opacity: 1 }}
          animate={{ scale: 4.8, opacity: [1, 0.9, 0] }}
          transition={{ duration: 0.95, ease: [0.77, 0, 0.175, 1] }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34vw] h-[34vw] rounded-full border-4 border-[#DFB76C] shadow-[0_0_80px_#DFB76C,inset_0_0_50px_#DFB76C] pointer-events-none z-[105]"
        />
      )}
    </div>
  );
};

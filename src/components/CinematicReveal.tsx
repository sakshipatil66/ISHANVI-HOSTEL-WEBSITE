import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { LUXURY_EASE, MAGNETIC_SPRING, VIEWPORT_CONFIG } from '../lib/motion';

export function useIsCoarsePointer(): boolean {
  const [isCoarse, setIsCoarse] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(pointer: coarse)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: coarse)');
    const handleChange = (e: MediaQueryListEvent) => setIsCoarse(e.matches);
    setIsCoarse(mq.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', handleChange);
      return () => mq.removeEventListener('change', handleChange);
    }
    mq.addListener(handleChange);
    return () => mq.removeListener(handleChange);
  }, []);

  return isCoarse;
}

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
  scaleRange?: [number, number];
}

const ParallaxMotionLayer: React.FC<{
  children: React.ReactNode;
  containerRef: React.RefObject<HTMLDivElement | null>;
  offset: number;
  scaleRange: [number, number];
}> = ({ children, containerRef, offset, scaleRange }) => {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);

  return (
    <motion.div
      style={{ y, scale }}
      className="w-full h-full will-change-transform"
    >
      {children}
    </motion.div>
  );
};

/**
 * Subtle compositor-only vertical parallax frame driven by scroll position.
 * Keep overlays, badges, and gradient scrims OUTSIDE ParallaxFrame so only
 * the photograph itself translates on scroll. Automatically disables scroll
 * listeners and GPU layer promotion on coarse-pointer/mobile devices and when
 * the visitor prefers reduced motion.
 */
export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  children,
  className = '',
  offset = 18,
  scaleRange = [1.06, 1.06],
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isCoarsePointer = useIsCoarsePointer();

  if (prefersReduced || isCoarsePointer) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <div className="w-full h-full">{children}</div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <ParallaxMotionLayer
        containerRef={containerRef}
        offset={offset}
        scaleRange={scaleRange}
      >
        {children}
      </ParallaxMotionLayer>
    </div>
  );
};

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

const FloatingParallaxInner: React.FC<{
  children: React.ReactNode;
  targetRef: React.RefObject<HTMLDivElement | null>;
  offset: number;
  className: string;
}> = ({ children, targetRef, offset, className }) => {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div style={{ y }} className={`will-change-transform ${className}`}>
      {children}
    </motion.div>
  );
};

/**
 * Multi-plane vertical parallax wrapper for floating editorial cards, badges,
 * or layered inset photos. Use opposing offsets (e.g. +14 vs -12) for depth.
 */
export const ParallaxDepthOffset: React.FC<ParallaxLayerProps> = ({
  children,
  className = '',
  offset = 12,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isCoarsePointer = useIsCoarsePointer();

  if (prefersReduced || isCoarsePointer) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={wrapperRef} className={className}>
      <FloatingParallaxInner targetRef={wrapperRef} offset={offset} className="w-full h-full">
        {children}
      </FloatingParallaxInner>
    </div>
  );
};

interface ClipRevealFrameProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right';
  delay?: number;
}

/**
 * Smooth editorial curtain-reveal wrapper using clip-path and opacity without
 * outer container scaling, preventing rounded-corner flicker and border/badge
 * slicing. Keep corner badges and borders on the parent wrapper.
 */
export const ClipRevealFrame: React.FC<ClipRevealFrameProps> = ({
  children,
  className = '',
  direction = 'up',
  delay = 0,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={`overflow-hidden ${className}`}>{children}</div>;
  }

  const initialClip =
    direction === 'left'
      ? 'inset(0% 100% 0% 0%)'
      : direction === 'right'
        ? 'inset(0% 0% 0% 100%)'
        : 'inset(8% 0% 0% 0%)';

  return (
    <motion.div
      initial={{ clipPath: initialClip, opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.72, delay, ease: LUXURY_EASE }}
      className={`overflow-hidden rounded-[inherit] ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface CameraTrackFrameProps {
  children: React.ReactNode;
  className?: string;
  /** Horizontal pixel pan amplitude driven by scroll progress. */
  panX?: number;
  /** Slight base scale so edges never show during horizontal tracking. */
  scale?: number;
}

const CameraTrackMotion: React.FC<{
  children: React.ReactNode;
  containerRef: React.RefObject<HTMLDivElement | null>;
  panX: number;
  scale: number;
}> = ({ children, containerRef, panX, scale }) => {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 1], [-panX, panX]);

  return (
    <motion.div
      style={{ x, scale }}
      className="w-full h-full will-change-transform"
    >
      {children}
    </motion.div>
  );
};

/**
 * Scroll-linked horizontal camera slider/tracking wrapper for architectural
 * photographs. Disabled on coarse pointers/mobile and prefers-reduced-motion.
 */
export const CameraTrackFrame: React.FC<CameraTrackFrameProps> = ({
  children,
  className = '',
  panX = 12,
  scale = 1.1,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isCoarsePointer = useIsCoarsePointer();

  if (prefersReduced || isCoarsePointer) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <div className="w-full h-full">{children}</div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <CameraTrackMotion containerRef={containerRef} panX={panX} scale={scale}>
        {children}
      </CameraTrackMotion>
    </div>
  );
};

interface CinemaIrisRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  initialScale?: number;
}

/**
 * Editorial vertical curtain reveal paired with a restrained dolly-out scale
 * settle on the interior image. Badges remain outside this container.
 */
export const CinemaIrisReveal: React.FC<CinemaIrisRevealProps> = ({
  children,
  className = '',
  delay = 0,
  initialScale = 1.08,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={`overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(6% 0% 6% 0%)', opacity: 0.55 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
      className={`overflow-hidden rounded-[inherit] ${className}`}
    >
      <motion.div
        initial={{ scale: initialScale }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 1.15, delay, ease: LUXURY_EASE }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

interface MaskedLineRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Masked upward typography reveal for Playfair Display headlines and kickers.
 * Renders cleanly with zero translation when reduced motion is preferred.
 */
export const MaskedLineReveal: React.FC<MaskedLineRevealProps> = ({
  children,
  className = '',
  delay = 0,
  immediate = false,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  const motionProps = immediate
    ? { animate: { y: '0%', opacity: 1 } }
    : { whileInView: { y: '0%', opacity: 1 }, viewport: VIEWPORT_CONFIG };

  return (
    <span className={`block overflow-hidden pt-[0.04em] -mt-[0.04em] pb-[0.16em] -mb-[0.16em] ${className}`}>
      <motion.span
        initial={{ y: '105%', opacity: 0 }}
        {...motionProps}
        transition={{ duration: 0.72, delay, ease: LUXURY_EASE }}
        className="block will-change-transform"
      >
        {children}
      </motion.span>
    </span>
  );
};

interface MaskedWordRevealProps {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

/**
 * Word-by-word masked serif headline reveal. Keeps readable descender clearance
 * and falls back instantaneously when reduced motion is enabled.
 */
export const MaskedWordReveal: React.FC<MaskedWordRevealProps> = ({
  text,
  className = '',
  wordClassName = '',
  delay = 0,
  stagger = 0.045,
  immediate = false,
}) => {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ').filter(Boolean);

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline ${className}`} aria-label={text}>
      {words.map((word, idx) => {
        const motionProps = immediate
          ? { animate: { y: '0%', opacity: 1 } }
          : { whileInView: { y: '0%', opacity: 1 }, viewport: VIEWPORT_CONFIG };

        return (
          <span
            key={`${word}-${idx}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom pt-[0.05em] -mt-[0.05em] pb-[0.16em] -mb-[0.16em] mr-[0.26em] last:mr-0"
          >
            <motion.span
              initial={{ y: '108%', opacity: 0 }}
              {...motionProps}
              transition={{
                duration: 0.62,
                delay: delay + idx * stagger,
                ease: LUXURY_EASE,
              }}
              className={`inline-block will-change-transform ${wordClassName}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
};

interface CharacterRevealProps {
  text: string;
  className?: string;
  charClassName?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

/**
 * Character-by-character masked display reveal for short luxury titles and kickers.
 * Respects `prefers-reduced-motion` and preserves accessible screen-reader text.
 */
export const CharacterReveal: React.FC<CharacterRevealProps> = ({
  text,
  className = '',
  charClassName = '',
  delay = 0,
  stagger = 0.022,
  immediate = false,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  const chars = Array.from(text);

  return (
    <span className={`inline ${className}`} aria-label={text}>
      {chars.map((char, idx) => {
        if (char === ' ') {
          return (
            <span key={`space-${idx}`} aria-hidden="true">
              {' '}
            </span>
          );
        }

        const motionProps = immediate
          ? { animate: { y: '0%', opacity: 1 } }
          : { whileInView: { y: '0%', opacity: 1 }, viewport: VIEWPORT_CONFIG };

        return (
          <span
            key={`${char}-${idx}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom"
          >
            <motion.span
              initial={{ y: '105%', opacity: 0 }}
              {...motionProps}
              transition={{
                duration: 0.48,
                delay: delay + idx * stagger,
                ease: LUXURY_EASE,
              }}
              className={`inline-block will-change-transform ${charClassName}`}
            >
              {char}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
};

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic cursor pull wrapper for primary desktop CTAs.
 * Automatically becomes a inert wrapper on touch devices and reduced motion.
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  strength = 0.22,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isCoarsePointer = useIsCoarsePointer();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MAGNETIC_SPRING);
  const y = useSpring(rawY, MAGNETIC_SPRING);

  const disabled = Boolean(prefersReduced || isCoarsePointer);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const maxOffset = 7;
    rawX.set(Math.max(-maxOffset, Math.min(maxOffset, dx * strength)));
    rawY.set(Math.max(-maxOffset, Math.min(maxOffset, dy * strength)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (disabled) {
    return <div className={`inline-block ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={wrapperRef}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block btn-magnetic-wrap ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface AmbientGlowBridgeProps {
  from: 'ivory' | 'emerald';
  to: 'ivory' | 'emerald';
  className?: string;
}

const GlowBridgeMotion: React.FC<{
  targetRef: React.RefObject<HTMLDivElement | null>;
  from: 'ivory' | 'emerald';
  to: 'ivory' | 'emerald';
}> = ({ targetRef, from, to }) => {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.95, 0.35]);
  const scaleX = useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 1, 0.85]);

  const isToEmerald = from === 'ivory' && to === 'emerald';
  const glowColor = isToEmerald
    ? 'radial-gradient(ellipse 68% 100% at 50% 100%, rgba(223, 183, 108, 0.24), rgba(16, 42, 28, 0.14) 55%, transparent 80%)'
    : 'radial-gradient(ellipse 68% 100% at 50% 0%, rgba(223, 183, 108, 0.22), rgba(253, 251, 247, 0.16) 55%, transparent 80%)';

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity, scaleX, background: glowColor }}
      className="absolute inset-0 pointer-events-none will-change-transform"
    />
  );
};

/**
 * Subtle scroll-linked glow seam easing visual transitions between ivory
 * (#FDFBF7) and forest-emerald (#102A1C) editorial bands.
 */
export const AmbientGlowBridge: React.FC<AmbientGlowBridgeProps> = ({
  from,
  to,
  className = '',
}) => {
  const bridgeRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isCoarsePointer = useIsCoarsePointer();

  const seamBg =
    from === 'ivory' && to === 'emerald'
      ? 'bg-gradient-to-b from-[#FDFBF7] via-[#0E2417]/28 to-[#0B1F14]'
      : 'bg-gradient-to-b from-[#102A1C] via-[#0E2417]/24 to-[#FDFBF7]';

  return (
    <div
      ref={bridgeRef}
      aria-hidden="true"
      className={`relative h-10 sm:h-14 w-full overflow-hidden pointer-events-none ${seamBg} ${className}`}
    >
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center">
        <span className="h-px w-2/3 max-w-2xl bg-gradient-to-r from-transparent via-[#DFB76C]/50 to-transparent" />
      </div>
      {!prefersReduced && !isCoarsePointer && (
        <GlowBridgeMotion targetRef={bridgeRef} from={from} to={to} />
      )}
    </div>
  );
};

export interface ChapterRailItem {
  id: string;
  chapter: string;
  label: string;
}

interface ChapterProgressRailProps {
  items: ChapterRailItem[];
  tone?: 'light' | 'dark';
}

/**
 * Sticky right-edge chapter progress rail displayed on xl+ viewports for long
 * inner pages. Tracks active section visibility smoothly with zero clutter.
 */
export const ChapterProgressRail: React.FC<ChapterProgressRailProps> = ({
  items,
  tone = 'light',
}) => {
  const [activeId, setActiveId] = useState<string>(items[0]?.id || '');
  const [railVisible, setRailVisible] = useState<boolean>(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined' || items.length === 0) return;

    const handleScroll = () => {
      setRailVisible(window.scrollY > 360);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const observed: HTMLElement[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) {
        observer.observe(el);
        observed.push(el);
      }
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observed.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, [items]);

  const activeIndex = Math.max(
    0,
    items.findIndex((i) => i.id === activeId)
  );
  const progressRatio = items.length > 1 ? (activeIndex + 1) / items.length : 1;

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
    setActiveId(id);
  };

  if (items.length < 2) return null;

  const surfaceClasses =
    tone === 'dark'
      ? 'bg-[#07170E]/82 border-[#DFB76C]/35 text-[#EAE3D2]'
      : 'bg-[#FDFBF7]/92 border-[#DFB76C]/40 text-[#102A1C]';

  return (
    <aside
      aria-label="Page section progress"
      className={`group/rail hidden xl:flex fixed right-2.5 min-[1640px]:right-4 top-1/2 -translate-y-1/2 z-40 transition-all duration-300 ${
        railVisible
          ? 'opacity-100 translate-x-0 pointer-events-auto'
          : 'opacity-0 translate-x-3 pointer-events-none'
      }`}
    >
      <div
        className={`relative rounded-2xl border backdrop-blur-md shadow-xl px-2 min-[1640px]:px-2.5 py-3 flex flex-col gap-2.5 ${surfaceClasses}`}
      >
        <div className="relative pl-2.5 min-[1640px]:pl-3 flex flex-col gap-2">
          {/* Background vertical rail */}
          <span
            aria-hidden="true"
            className="absolute left-0 top-1 bottom-1 w-[2px] rounded-full bg-[#DFB76C]/22"
          />
          {/* Progress fill */}
          <motion.span
            aria-hidden="true"
            animate={{ scaleY: progressRatio }}
            transition={
              prefersReduced ? { duration: 0 } : { duration: 0.42, ease: LUXURY_EASE }
            }
            style={{ transformOrigin: 'top center' }}
            className="absolute left-0 top-1 bottom-1 w-[2px] rounded-full bg-gradient-to-b from-[#DFB76C] to-[#A8833E]"
          />

          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                title={item.label}
                aria-label={`${item.chapter} ${item.label}`}
                aria-current={isActive ? 'location' : undefined}
                className="group flex items-center gap-0 group-hover/rail:gap-2 group-focus-within/rail:gap-2 min-[1640px]:gap-2 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C] rounded-md pr-0.5 min-[1640px]:pr-1 transition-all duration-200"
              >
                <span
                  className={`font-mono text-[10px] tabular-nums transition-colors ${
                    isActive
                      ? tone === 'dark'
                        ? 'text-[#DFB76C] font-bold'
                        : 'text-[#856626] font-bold'
                      : tone === 'dark'
                        ? 'text-[#EAE3D2]/55 group-hover:text-[#DFB76C]'
                        : 'text-[#64748B] group-hover:text-[#102A1C]'
                  }`}
                >
                  {item.chapter}
                </span>
                <span
                  className={`text-[10px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap overflow-hidden max-w-0 group-hover/rail:max-w-[104px] group-focus-within/rail:max-w-[104px] min-[1640px]:max-w-[104px] truncate transition-all duration-200 ${
                    isActive
                      ? tone === 'dark'
                        ? 'text-white opacity-100'
                        : 'text-[#102A1C] opacity-100'
                      : 'opacity-0 group-hover/rail:opacity-65 group-focus-within/rail:opacity-65 min-[1640px]:opacity-60 group-hover:!opacity-100'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

interface EditorialDividerProps {
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Quiet gold hairline separator echoing the official ISHANVI emblem motif.
 */
export const EditorialDivider: React.FC<EditorialDividerProps> = ({
  tone = 'light',
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const lineColor =
    tone === 'dark' ? 'via-[#DFB76C]/45' : 'via-[#C5A059]/45';
  const diamondColor =
    tone === 'dark'
      ? 'border-[#DFB76C]/70 bg-[#102A1C]'
      : 'border-[#C5A059]/70 bg-[#FDFBF7]';

  if (prefersReduced) {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center gap-3 w-full ${className}`}
      >
        <span className={`h-px flex-1 bg-gradient-to-r from-transparent ${lineColor}`} />
        <span className={`w-2 h-2 rotate-45 border ${diamondColor} shrink-0`} />
        <span className={`h-px flex-1 bg-gradient-to-l from-transparent ${lineColor}`} />
      </div>
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scaleX: 0.7 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.7, ease: LUXURY_EASE }}
      className={`flex items-center justify-center gap-3 w-full ${className}`}
    >
      <span className={`h-px flex-1 bg-gradient-to-r from-transparent ${lineColor}`} />
      <span className={`w-2 h-2 rotate-45 border ${diamondColor} shrink-0`} />
      <span className={`h-px flex-1 bg-gradient-to-l from-transparent ${lineColor}`} />
    </motion.div>
  );
};

interface GoldRuleDrawProps {
  className?: string;
  delay?: number;
  widthClass?: string;
  align?: 'left' | 'center' | 'right';
  tone?: 'light' | 'dark';
  immediate?: boolean;
}

/**
 * Subtle gold underline/accent rule that draws smoothly via scaleX on reveal.
 * Renders statically when prefers-reduced-motion is active.
 */
export const GoldRuleDraw: React.FC<GoldRuleDrawProps> = ({
  className = '',
  delay = 0.14,
  widthClass = 'w-16',
  align = 'left',
  tone = 'light',
  immediate = false,
}) => {
  const prefersReduced = useReducedMotion();
  const alignClass =
    align === 'center' ? 'mx-auto' : align === 'right' ? 'ml-auto' : '';
  const originClass =
    align === 'center'
      ? 'origin-center'
      : align === 'right'
        ? 'origin-right'
        : 'origin-left';
  const gradientClass =
    tone === 'dark'
      ? 'bg-gradient-to-r from-[#DFB76C]/85 via-[#FFF3D6]/90 to-[#DFB76C]/35'
      : 'bg-gradient-to-r from-[#C5A059] via-[#DFB76C] to-[#C5A059]/30';

  if (prefersReduced) {
    return (
      <span
        aria-hidden="true"
        className={`block h-[1.5px] rounded-full ${widthClass} ${alignClass} ${gradientClass} ${className}`}
      />
    );
  }

  const motionProps = immediate
    ? { animate: { scaleX: 1, opacity: 1 } }
    : { whileInView: { scaleX: 1, opacity: 1 }, viewport: VIEWPORT_CONFIG };

  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.35 }}
      {...motionProps}
      transition={{ duration: 0.72, delay, ease: LUXURY_EASE }}
      className={`block h-[1.5px] rounded-full ${widthClass} ${alignClass} ${originClass} ${gradientClass} ${className}`}
    />
  );
};

interface ChapterLabelProps {
  chapter: string;
  label: string;
  tone?: 'light' | 'dark';
  centered?: boolean;
  className?: string;
}

/**
 * Unboxed editorial chapter indicator using quiet typographic separators.
 */
export const ChapterLabel: React.FC<ChapterLabelProps> = ({
  chapter,
  label,
  tone = 'light',
  centered = false,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const textColor = tone === 'dark' ? 'text-[#DFB76C]' : 'text-[#856626]';
  const mutedColor = tone === 'dark' ? 'text-[#EAE3D2]/65' : 'text-[#64748B]';
  const ruleColor = tone === 'dark' ? 'bg-[#DFB76C]' : 'bg-[#C5A059]';

  if (prefersReduced) {
    return (
      <div
        className={`inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase ${
          centered ? 'justify-center' : ''
        } ${className}`}
      >
        <span className={`w-5 h-[1.5px] ${ruleColor} shrink-0`} />
        <span className={`tabular-nums ${mutedColor}`}>{chapter}</span>
        <span aria-hidden="true" className={mutedColor}>·</span>
        <span className={textColor}>{label}</span>
        {centered && <span className={`w-5 h-[1.5px] ${ruleColor} shrink-0`} />}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.48, ease: LUXURY_EASE }}
      className={`inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase ${
        centered ? 'justify-center' : ''
      } ${className}`}
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.55, delay: 0.08, ease: LUXURY_EASE }}
        className={`w-5 h-[1.5px] ${ruleColor} shrink-0 ${centered ? 'origin-right' : 'origin-left'}`}
      />
      <span className={`tabular-nums ${mutedColor}`}>{chapter}</span>
      <span aria-hidden="true" className={mutedColor}>·</span>
      <span className={textColor}>{label}</span>
      {centered && (
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, delay: 0.08, ease: LUXURY_EASE }}
          className={`w-5 h-[1.5px] ${ruleColor} shrink-0 origin-left`}
        />
      )}
    </motion.div>
  );
};

interface CinematicBackdropProps {
  src: string;
  tone?: 'emerald' | 'ivory' | 'warm-ivory';
  opacityClass?: string;
  drift?: 'a' | 'b' | 'none';
  objectPosition?: string;
  label?: string;
  className?: string;
}

/**
 * Full-bleed atmospheric background photograph with slow compositor-only Ken Burns
 * motion, animated golden light veil, and strong readability scrims.
 * Automatically disables drift/veil animations under prefers-reduced-motion.
 */
export const CinematicBackdrop: React.FC<CinematicBackdropProps> = ({
  src,
  tone = 'emerald',
  opacityClass = 'opacity-[0.14]',
  drift = 'a',
  objectPosition = 'object-center',
  label,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const driftClass = prefersReduced
    ? ''
    : drift === 'a'
      ? 'animate-bg-drift'
      : drift === 'b'
        ? 'animate-bg-drift-alt'
        : '';

  const scrimClass =
    tone === 'emerald'
      ? 'bg-gradient-to-b from-[#07170E]/82 via-[#0D2417]/64 to-[#07170E]/86'
      : tone === 'warm-ivory'
      ? 'bg-gradient-to-br from-[#FAF6ED]/88 via-[#F4EFE6]/74 to-[#EFE7D8]/88'
      : 'bg-gradient-to-b from-[#FDFBF7]/90 via-[#FDFBF7]/76 to-[#FDFBF7]/90';

  const veilGradient =
    tone === 'emerald'
      ? 'radial-gradient(ellipse 65% 55% at 50% 45%, rgba(223,183,108,0.14), transparent 70%)'
      : 'radial-gradient(ellipse 62% 52% at 50% 40%, rgba(223,183,108,0.11), transparent 72%)';

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 m-0! overflow-hidden pointer-events-none select-none z-0 [contain:paint] ${className}`}
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        className={`w-full h-full object-cover ${objectPosition} ${opacityClass} ${driftClass}`}
      />
      <div className={`absolute inset-0 ${scrimClass}`} />
      <div
        style={{ background: veilGradient }}
        className={`absolute inset-0 ${prefersReduced ? '' : 'animate-veil-drift'}`}
      />
      {label && (
        <span
          className={`inline-block absolute bottom-2 right-3 sm:bottom-2.5 sm:right-4 max-w-[calc(100%-24px)] text-right text-[10px] leading-tight uppercase tracking-[0.09em] sm:tracking-[0.12em] ${
            tone === 'emerald' ? 'text-white/75' : 'text-[#4A5568]'
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
};


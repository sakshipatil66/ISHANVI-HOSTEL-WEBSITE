import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

/**
 * Subtle compositor-only vertical parallax frame driven by scroll position.
 * Keep overlays, badges, and gradient scrims OUTSIDE ParallaxFrame so only
 * the photograph itself translates on scroll. Automatically disables motion
 * when the visitor prefers reduced motion.
 */
export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  children,
  className = '',
  offset = 18,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.div
        style={prefersReduced ? undefined : { y, scale: 1.07 }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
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
 * Smooth editorial curtain-reveal wrapper using clip-path and subtle scale.
 * Automatically falls back to a clean static container under reduced motion.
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
        : 'inset(10% 0% 0% 0%)';

  return (
    <motion.div
      initial={{ clipPath: initialClip, opacity: 0.6, scale: 1.03 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.78, delay, ease: LUXURY_EASE }}
      className={`overflow-hidden ${className}`}
    >
      {children}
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
    <span className={`block overflow-hidden ${className}`}>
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
  const lineColor =
    tone === 'dark' ? 'via-[#DFB76C]/45' : 'via-[#C5A059]/45';
  const diamondColor =
    tone === 'dark'
      ? 'border-[#DFB76C]/70 bg-[#102A1C]'
      : 'border-[#C5A059]/70 bg-[#FDFBF7]';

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
  const textColor = tone === 'dark' ? 'text-[#DFB76C]' : 'text-[#856626]';
  const mutedColor = tone === 'dark' ? 'text-[#EAE3D2]/65' : 'text-[#64748B]';
  const ruleColor = tone === 'dark' ? 'bg-[#DFB76C]' : 'bg-[#C5A059]';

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
};

import React from 'react';
import { useReducedMotion } from 'motion/react';

/**
 * Global non-interactive cinema atmosphere layer:
 * - Static ultra-subtle 35mm film grain for editorial warmth (zero animation loop overhead).
 * - Whisper-quiet radial lens vignette on desktop fine-pointer viewports.
 * Fully suppressed under prefers-reduced-motion and never blocks pointer/touch events.
 */
export const CinemaAtmosphere: React.FC = () => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[35] pointer-events-none select-none overflow-hidden"
    >
      <div className="cinema-film-grain hidden md:block absolute inset-0" />
      <div className="cinema-vignette hidden lg:block absolute inset-0" />
    </div>
  );
};

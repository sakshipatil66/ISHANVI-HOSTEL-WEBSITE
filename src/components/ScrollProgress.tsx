import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

export const ScrollProgress: React.FC = () => {
  const barRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      if (barRef.current) {
        barRef.current.style.transform = 'scaleX(0)';
      }
      return;
    }

    let ticking = false;

    const updateProgress = () => {
      const el = barRef.current;
      if (!el) return;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = totalHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / totalHeight)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          updateProgress();
          ticking = false;
        });
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prefersReduced]);

  if (prefersReduced) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-transparent pointer-events-none">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#DFB76C] via-[#E8C680] to-[#102A1C] shadow-[0_0_10px_rgba(223,183,108,0.45)]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};

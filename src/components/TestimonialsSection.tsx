import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS_LIST } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG, createDirectionalSlideVariants } from '../lib/motion';
import { TiltCard } from './TiltCard';
import { MaskedWordReveal, GoldRuleDraw, CinematicBackdrop } from './CinematicReveal';

const cardSlideVariants = createDirectionalSlideVariants(22);

export const TestimonialsSection: React.FC = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReduced = useReducedMotion();
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const prevReview = () => {
    setDirection(-1);
    setStartIndex((prev) => (prev > 0 ? prev - 1 : TESTIMONIALS_LIST.length - 1));
  };

  const nextReview = () => {
    setDirection(1);
    setStartIndex((prev) => (prev < TESTIMONIALS_LIST.length - 1 ? prev + 1 : 0));
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartXRef.current;
    const dy = touch.clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) nextReview();
      else prevReview();
    }
  };

  const visibleReviews = [
    TESTIMONIALS_LIST[startIndex % TESTIMONIALS_LIST.length],
    TESTIMONIALS_LIST[(startIndex + 1) % TESTIMONIALS_LIST.length],
    TESTIMONIALS_LIST[(startIndex + 2) % TESTIMONIALS_LIST.length],
  ];

  return (
    <section id="testimonials" className="section-space bg-[#FDFBF7] relative overflow-hidden">
      <CinematicBackdrop
        src="/assets/images/cta_room_hd_1793946882156.jpg"
        tone="ivory"
        opacityClass="opacity-[0.18]"
        drift="a"
        label="Illustrative Concept Background"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
          >
            <div className="kicker-label mb-2">
              <span className="w-5 h-[1.5px] bg-[#C5A059]" />
              <span>TESTIMONIALS & RESIDENT VOICES</span>
            </div>
            <h2 className="heading-section text-[#102A1C]">
              <MaskedWordReveal text="What Our Residents Say" delay={0.05} stagger={0.045} />
            </h2>
            <GoldRuleDraw widthClass="w-16" delay={0.2} className="mt-2" />
            <p className="text-lead mt-2">
              Honest experiences shared by students of ISMS Sankalp & working professionals living at ISHANVI.
            </p>
          </motion.div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={prevReview}
              className="w-10 h-10 rounded-full border border-[#EFEAE1] bg-white text-[#102A1C] hover:bg-[#102A1C] hover:text-[#DFB76C] hover:border-[#102A1C] flex items-center justify-center transition-colors cursor-pointer shadow-xs"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={nextReview}
              className="w-10 h-10 rounded-full border border-[#EFEAE1] bg-white text-[#102A1C] hover:bg-[#102A1C] hover:text-[#DFB76C] hover:border-[#102A1C] flex items-center justify-center transition-colors cursor-pointer shadow-xs"
              aria-label="Next review"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* 3 Review Cards with AnimatePresence, Swipe Support & Subtle 3D Tilt */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 perspective-stage touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence mode="popLayout" custom={direction}>
            {visibleReviews.map((t, idx) => {
              const initials = t.author
                .split(' ')
                .map((n) => n[0])
                .join('');

              return (
                <motion.div
                  key={`${t.id}-${startIndex}`}
                  custom={direction}
                  variants={prefersReduced ? undefined : cardSlideVariants}
                  initial={prefersReduced ? { opacity: 0 } : 'enter'}
                  animate={prefersReduced ? { opacity: 1 } : 'center'}
                  exit={prefersReduced ? { opacity: 0 } : 'exit'}
                  transition={prefersReduced ? { duration: 0.01 } : { delay: idx * 0.04 }}
                  className="flex"
                >
                  <TiltCard
                    maxTilt={3.5}
                    depth3d={true}
                    className="w-full bg-white rounded-2xl p-5 sm:p-6 border border-[#EFEAE1] shadow-xs hover:shadow-xl hover:border-[#DFB76C]/70 transition-all flex flex-col justify-between space-y-4 sm:space-y-5 group"
                  >
                    <div className="space-y-2.5 sm:space-y-3">
                      <Quote className="w-6 h-6 sm:w-7 sm:h-7 text-[#DFB76C]/45 group-hover:text-[#DFB76C] transition-colors" />
                      <p className="text-body text-[#4A5568] leading-relaxed italic md:min-h-[84px]">
                        "{t.quote}"
                      </p>
                    </div>

                    <div className="pt-4 sm:pt-5 border-t border-[#EFEAE1]/60 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#102A1C] text-[#DFB76C] font-serif font-bold text-sm flex items-center justify-center border-2 border-[#DFB76C]/40 group-hover:bg-[#1B3B2B] shrink-0 transition-colors shadow-xs">
                          {initials}
                        </div>
                        <div className="min-w-0">
                          <h3 className="heading-card text-sm text-[#102A1C]">{t.author}</h3>
                          <p className="text-caption text-[#5B6676]">{t.role}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-0.5 shrink-0">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#DFB76C] text-[#DFB76C]" />
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Review Set Indicator Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {TESTIMONIALS_LIST.map((t, idx) => {
            const isActive = startIndex === idx;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setDirection(idx >= startIndex ? 1 : -1);
                  setStartIndex(idx);
                }}
                aria-label={`Show reviews starting from ${t.author}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:h-9 before:-inset-x-1 transition-all duration-300 cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2 ${
                  isActive
                    ? 'w-6 h-2 bg-[#102A1C]'
                    : 'w-2 h-2 bg-[#C5A059]/40 hover:bg-[#C5A059]'
                }`}
              />
            );
          })}
        </div>

        <p aria-live="polite" className="mt-3 text-center text-[11px] uppercase tracking-[0.14em] text-[#5B6676]">
          Showing 3 of {TESTIMONIALS_LIST.length} resident &amp; parent voices · Starting with {visibleReviews[0].author}
        </p>
      </div>
    </section>
  );
};

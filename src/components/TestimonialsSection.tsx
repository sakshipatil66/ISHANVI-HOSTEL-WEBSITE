import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote, ArrowUpRight } from 'lucide-react';
import { TESTIMONIALS_LIST } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG, createDirectionalSlideVariants } from '../lib/motion';
import { MaskedWordReveal, GoldRuleDraw } from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

const cardSlideVariants = createDirectionalSlideVariants(20);

export const TestimonialsSection: React.FC = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReduced = useReducedMotion();
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const total = TESTIMONIALS_LIST.length;

  const prevReview = () => {
    setDirection(-1);
    setStartIndex((prev) => (prev > 0 ? prev - 1 : total - 1));
  };

  const nextReview = () => {
    setDirection(1);
    setStartIndex((prev) => (prev < total - 1 ? prev + 1 : 0));
  };

  const selectReview = (idx: number) => {
    if (idx === startIndex) return;
    setDirection(idx > startIndex ? 1 : -1);
    setStartIndex(idx);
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

  const featured = TESTIMONIALS_LIST[startIndex % total];
  const secondaryIndices = [(startIndex + 1) % total, (startIndex + 2) % total];
  const featuredInitials = featured.author
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <section id="testimonials" className="section-space bg-[#FDFBF7] relative overflow-hidden">
      <BrandedArchitecturalBackdrop tone="ivory" motif="arch" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-5 pb-5 border-b border-[#E5DEC9]/80">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
          >
            <div className="kicker-label mb-2">
              <span className="w-5 h-[1.5px] bg-[#C5A059]" />
              <span>TESTIMONIALS &amp; RESIDENT VOICES</span>
            </div>
            <h2 className="heading-section text-[#102A1C]">
              <MaskedWordReveal text="What Our Residents Say" delay={0.05} stagger={0.045} />
            </h2>
            <GoldRuleDraw widthClass="w-16" delay={0.2} className="mt-2.5" />
            <p className="text-lead mt-2.5 max-w-xl">
              Honest experiences shared by students of ISMS Sankalp &amp; working professionals living at ISHANVI.
            </p>
          </motion.div>

          {/* Editorial Navigation Controls */}
          <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
            <span className="font-serif text-xs tracking-[0.16em] text-[#856626] tabular-nums pr-1">
              {String(startIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={prevReview}
              className="w-10 h-10 rounded-full border border-[#D8CEB9] bg-[#FDFBF7] text-[#102A1C] hover:bg-[#102A1C] hover:text-[#DFB76C] hover:border-[#102A1C] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous review"
            >
              <ChevronLeft aria-hidden="true" className="w-4 h-4" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={nextReview}
              className="w-10 h-10 rounded-full border border-[#D8CEB9] bg-[#FDFBF7] text-[#102A1C] hover:bg-[#102A1C] hover:text-[#DFB76C] hover:border-[#102A1C] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next review"
            >
              <ChevronRight aria-hidden="true" className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Asymmetric Editorial Showcase: 7-col Deep-Emerald Spotlight + 5-col Hairline Index */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Left 7 Columns: Featured Resident Voice */}
          <div className="lg:col-span-7 flex">
            <div className="relative w-full rounded-2xl bg-gradient-to-br from-[#0A1F13] via-[#102A1C] to-[#0C2115] border border-[#DFB76C]/35 text-[#FDFBF7] p-7 sm:p-10 lg:p-12 shadow-xl overflow-hidden flex flex-col justify-between min-h-[300px] sm:min-h-[340px]">
              <img
                src="/assets/images/supplied_twin_room_windows_enhanced.jpg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.14] pointer-events-none select-none"
                loading="lazy"
                decoding="async"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A1F13]/93 via-[#102A1C]/86 to-[#0C2115]/90"
              />
              {/* Subtle architectural gold hairlines inside spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-5 right-5 w-24 h-24 border-t border-r border-[#DFB76C]/25 rounded-tr-xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-[#DFB76C]/10 blur-3xl"
              />

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`featured-${featured.id}`}
                  custom={direction}
                  variants={prefersReduced ? undefined : cardSlideVariants}
                  initial={prefersReduced ? { opacity: 0 } : 'enter'}
                  animate={prefersReduced ? { opacity: 1 } : 'center'}
                  exit={prefersReduced ? { opacity: 0 } : 'exit'}
                  transition={prefersReduced ? { duration: 0.01 } : { duration: 0.42, ease: LUXURY_EASE }}
                  className="relative z-10 flex flex-col justify-between h-full gap-8"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-4">
                      <Quote aria-hidden="true" className="w-9 h-9 sm:w-11 sm:h-11 text-[#DFB76C]/80" strokeWidth={1.5} />
                      <div className="flex items-center gap-1" role="img" aria-label="Rated 5 out of 5 stars">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} aria-hidden="true" className="w-4 h-4 fill-[#DFB76C] text-[#DFB76C]" />
                        ))}
                      </div>
                    </div>

                    <blockquote className="font-serif italic text-xl sm:text-2xl lg:text-[26px] leading-[1.5] text-[#FDFBF7] font-normal">
                      &ldquo;{featured.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="pt-6 border-t border-[#DFB76C]/25 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-full bg-[#DFB76C]/15 text-[#DFB76C] font-serif font-bold text-base flex items-center justify-center border border-[#DFB76C]/50 shrink-0">
                        {featuredInitials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-serif text-lg font-bold text-white leading-snug">
                          {featured.author}
                        </h3>
                        <p className="text-xs uppercase tracking-[0.12em] text-[#DFB76C]/90 mt-0.5">
                          {featured.role}
                        </p>
                      </div>
                    </div>

                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#D7D2C6]/80">
                      Featured Voice
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right 5 Columns: Open Hairline-Ruled Next Voices Index */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="divide-y divide-[#DFD6C3] border-y border-[#DFD6C3] h-full flex flex-col">
              {secondaryIndices.map((reviewIdx, pos) => {
                const t = TESTIMONIALS_LIST[reviewIdx];
                const initials = t.author
                  .split(' ')
                  .map((n) => n[0])
                  .join('');

                return (
                  <motion.button
                    key={`${t.id}-${startIndex}`}
                    type="button"
                    onClick={() => selectReview(reviewIdx)}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      prefersReduced
                        ? { duration: 0.01 }
                        : { duration: 0.38, delay: pos * 0.06, ease: LUXURY_EASE }
                    }
                    className="group flex-1 text-left py-6 px-2 sm:px-3 hover:bg-[#F6F1E7]/70 transition-colors cursor-pointer flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-inset"
                    aria-label={`Read featured review from ${t.author}`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-serif text-xs font-semibold tracking-[0.18em] text-[#856626] tabular-nums">
                          {String(reviewIdx + 1).padStart(2, '0')}
                        </span>
                        <div className="flex items-center gap-0.5" aria-hidden="true">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} aria-hidden="true" className="w-3 h-3 fill-[#B38A39] text-[#B38A39]" />
                          ))}
                        </div>
                      </div>

                      <p className="text-sm sm:text-[15px] text-[#2D3748] leading-relaxed italic line-clamp-3">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-[#102A1C] text-[#DFB76C] font-serif font-bold text-xs flex items-center justify-center shrink-0">
                          {initials}
                        </div>
                        <div className="min-w-0">
                          <span className="block font-serif text-sm font-bold text-[#102A1C] truncate">
                            {t.author}
                          </span>
                          <span className="block text-[11px] text-[#5B6676] truncate">
                            {t.role}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight aria-hidden="true" className="w-4 h-4 text-[#856626] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Review Set Indicator Dots */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-7">
          <p aria-live="polite" className="text-[11px] uppercase tracking-[0.14em] text-[#5B6676]">
            Showing 3 of {total} resident &amp; parent voices · Featuring {featured.author}
          </p>

          <div className="flex items-center gap-2">
            {TESTIMONIALS_LIST.map((t, idx) => {
              const isActive = startIndex === idx;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => selectReview(idx)}
                  aria-label={`Show reviews starting from ${t.author}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:h-9 before:-inset-x-1 transition-all duration-300 cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2 ${
                    isActive
                      ? 'w-7 h-2 bg-[#102A1C]'
                      : 'w-2 h-2 bg-[#C5A059]/45 hover:bg-[#C5A059]'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

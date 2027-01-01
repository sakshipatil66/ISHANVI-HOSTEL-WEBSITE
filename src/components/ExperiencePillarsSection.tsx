import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { ISHANVI_EXPERIENCE_PILLARS } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { MaskedWordReveal, GoldRuleDraw } from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

export const ExperiencePillarsSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'BookOpen':
        return <BookOpen className="w-4 h-4" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-4 h-4" />;
      case 'Zap':
        return <Zap className="w-4 h-4" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <section id="about-pillars" className="section-space bg-[#F4EFE6]/70 border-y border-[#EFEAE1] relative overflow-hidden scroll-mt-24">
      <BrandedArchitecturalBackdrop tone="warm-ivory" motif="grid" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-[#DFB76C]/10 rounded-full blur-3xl pointer-events-none animate-float-ambient" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="lg:col-span-7"
          >
            <div className="kicker-label mb-2">
              <span className="w-5 h-[1.5px] bg-[#C5A059]" />
              <span>THE ISHANVI EXPERIENCE</span>
            </div>
            <h2 className="heading-section text-[#102A1C]">
              <MaskedWordReveal
                text="Designed for Scholars & Professionals: What Sets Us Apart"
                delay={0.04}
                stagger={0.038}
              />
            </h2>
            <GoldRuleDraw widthClass="w-20" delay={0.22} className="mt-3" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, delay: 0.1, ease: LUXURY_EASE }}
            className="lg:col-span-5 text-lead lg:pb-1"
          >
            At ISHANVI, every focus area—from calm study hours and housekeeping support to security—is designed so you can concentrate on your goals.
          </motion.p>
        </div>

        {/* Open 2x2 Architectural Manifesto Ledger (No Boxed White Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-b border-[#D8CEB9]">
          {ISHANVI_EXPERIENCE_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, delay: idx * 0.07, ease: LUXURY_EASE }}
              className={`group relative overflow-hidden py-7 sm:py-9 px-2 sm:px-8 flex flex-col justify-between gap-5 transition-colors hover:bg-[#FDFBF7]/75 ${
                idx % 2 === 1 ? 'md:border-l md:border-[#D8CEB9]' : ''
              } ${idx >= 1 ? 'border-t border-[#D8CEB9]' : ''} ${idx === 1 ? 'md:border-t-0' : ''}`}
            >
              {/* Animated gold top hairline sweep on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#DFB76C] via-[#C5A059] to-transparent scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500"
              />

              <div className="flex items-start justify-between gap-4">
                <span className="font-serif text-4xl sm:text-5xl font-bold leading-none text-[#C5A059]/45 group-hover:text-[#102A1C] transition-colors tabular-nums select-none">
                  {pillar.number}
                </span>
                <div className="w-10 h-10 rounded-full bg-[#102A1C] text-[#DFB76C] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  {getIcon(pillar.icon)}
                </div>
              </div>

              <div className="space-y-2.5 max-w-lg">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#102A1C] leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-body text-[#4A5568] leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="flex items-center gap-2.5 pt-2">
                <span className="w-6 h-[1px] bg-[#C5A059]" />
                <span className="text-[11px] font-semibold text-[#856626] tracking-[0.16em] uppercase">
                  Resident Living Standard
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

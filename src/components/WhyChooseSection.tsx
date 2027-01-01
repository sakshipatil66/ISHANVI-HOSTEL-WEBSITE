import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, HeartHandshake, ArrowRight } from 'lucide-react';
import { WHY_CHOOSE_ISHANVI } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { MagneticButton, MaskedWordReveal, GoldRuleDraw } from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

interface WhyChooseSectionProps {
  onOpenEnquiry: () => void;
}

export const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({ onOpenEnquiry }) => {
  return (
    <section id="about-why" className="section-space bg-[#F4EFE6]/60 border-y border-[#EFEAE1] relative overflow-hidden scroll-mt-24">
      <BrandedArchitecturalBackdrop tone="warm-ivory" motif="arch" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#DFB76C]/12 rounded-full blur-3xl pointer-events-none animate-float-ambient" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-9 sm:space-y-11">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="lg:col-span-7 space-y-2.5"
          >
            <div className="kicker-label">
              <span className="w-5 h-[1.5px] bg-[#C5A059]" />
              <span>WHY CHOOSE ISHANVI</span>
            </div>
            <h2 className="heading-section text-[#102A1C]">
              <MaskedWordReveal
                text="Where Every Detail is Built to Support Your Success."
                delay={0.04}
                stagger={0.04}
              />
            </h2>
            <GoldRuleDraw widthClass="w-20" delay={0.22} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, delay: 0.1, ease: LUXURY_EASE }}
            className="lg:col-span-5 text-lead lg:pb-1"
          >
            Choose a calm, well-managed residence close to campus. Please confirm housekeeping, laundry arrangements, and included services during your visit.
          </motion.p>
        </div>

        {/* Open 2-Column Numbered Feature Directory (No Repetitive Boxed Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-12 border-t border-b border-[#D8CEB9]">
          {WHY_CHOOSE_ISHANVI.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.46, delay: idx * 0.05, ease: LUXURY_EASE }}
              className={`group flex items-start gap-4 sm:gap-5 py-5 sm:py-6 border-[#D8CEB9] transition-colors hover:bg-[#FDFBF7]/55 px-2 -mx-2 ${
                idx > 0 ? 'border-t' : ''
              } ${idx === 1 ? 'md:border-t-0' : ''}`}
            >
              <div className="flex flex-col items-center gap-1.5 shrink-0 pt-0.5">
                <span className="font-serif text-lg font-bold text-[#856626] group-hover:text-[#102A1C] transition-colors tabular-nums leading-none">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] opacity-75 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="space-y-1.5 min-w-0">
                <h3 className="font-serif text-base sm:text-lg font-bold text-[#102A1C] leading-snug">
                  {item.title}
                </h3>
                <p className="text-body-sm text-[#4A5568] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Elevated Deep-Emerald Parent Transparency & Visit Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, delay: 0.1, ease: LUXURY_EASE }}
          className="relative overflow-hidden p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0A1F13] via-[#102A1C] to-[#0C2115] border border-[#DFB76C]/35 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#DFB76C]/65 to-transparent"
          />

          <div className="flex items-start sm:items-center gap-4 text-left relative z-10">
            <div className="w-12 h-12 rounded-full bg-[#DFB76C]/15 border border-[#DFB76C]/45 text-[#DFB76C] flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div className="min-w-0 space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFB76C]">
                Warden Support · Family Reassurance
              </p>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white leading-snug">
                Direct Parent Transparency
              </h3>
              <p className="text-xs sm:text-sm text-[#E8E2D5]/85 leading-relaxed max-w-xl">
                Parents can reach the on-site warden desk directly for updates and entry-register coordination.
              </p>
            </div>
          </div>

          <MagneticButton className="relative z-10 shrink-0">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenEnquiry}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#DFB76C] hover:bg-[#E7C682] text-[#102A1C] font-semibold text-xs sm:text-sm px-6 py-3 min-h-[44px] shadow-md transition-colors cursor-pointer group"
            >
              <span>Schedule a Free Campus Visit</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
};

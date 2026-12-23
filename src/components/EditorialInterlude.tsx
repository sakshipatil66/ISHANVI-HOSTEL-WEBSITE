import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { ParallaxFrame, MaskedWordReveal, GoldRuleDraw } from './CinematicReveal';

export const EditorialInterlude: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const metrics = [
    { value: 'Prime', label: 'Near ISMS Sankalp' },
    { value: '3 Types', label: 'Furnished Room Options' },
    { value: '24×7', label: 'Security Support' },
    { value: 'Wi-Fi', label: 'Power Backup Support' },
  ];

  return (
    <section id="about-promise" className="relative py-9 sm:py-12 lg:py-14 bg-[#102A1C] text-white overflow-hidden scroll-mt-24">
      {/* Branded Forest-Green & Gold Atmospheric Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <ParallaxFrame className="absolute inset-0 w-full h-full" offset={22}>
          <img
            src="/assets/images/community_terrace_hd_1793946912508.jpg"
            alt=""
            aria-hidden="true"
            className={`w-full h-full object-cover object-center opacity-28 ${prefersReduced ? '' : 'animate-bg-drift'}`}
            loading="lazy"
            decoding="async"
          />
        </ParallaxFrame>
        <div className="absolute inset-0 bg-gradient-to-br from-[#07170E]/90 via-[#102A1C]/82 to-[#0A1E13]/90" />
        <div
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 45%, rgba(223,183,108,0.18), transparent 72%)',
          }}
          className={`absolute inset-0 ${prefersReduced ? '' : 'animate-veil-drift'}`}
        />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full border border-[#DFB76C]/15" />
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full border border-[#DFB76C]/12" />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[220px] bg-[#DFB76C]/12 rounded-full blur-3xl animate-float-ambient" />
        <span className="absolute bottom-2 right-3 sm:bottom-3 sm:right-4 max-w-[calc(100%-24px)] text-right text-[10px] leading-tight uppercase tracking-[0.09em] sm:tracking-[0.12em] text-white/75">
          Illustrative Concept Background
        </span>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-7">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="space-y-3"
        >
          <div className="kicker-label justify-center text-[#DFB76C] text-on-photo">
            <Sparkles className="w-4 h-4 text-[#DFB76C] shrink-0" />
            <span>THE SANCTUARY PROMISE</span>
            <Sparkles className="w-4 h-4 text-[#DFB76C] shrink-0" />
          </div>

          <h2 className="heading-section text-[#FAF8F5] max-w-3xl mx-auto text-on-photo">
            <MaskedWordReveal
              text='"A thoughtfully planned residence where students and professionals can rest comfortably and focus on their goals."'
              delay={0.04}
              stagger={0.028}
            />
          </h2>
          <GoldRuleDraw tone="dark" widthClass="w-24" align="center" delay={0.28} />

          <p className="text-lead text-[#E2E8F0] max-w-2xl mx-auto text-on-photo">
            Located in Ambegaon Bk, Pune near campus, ISHANVI supports calm everyday living. Please confirm housekeeping, laundry, and included services during your visit.
          </p>
        </motion.div>

        {/* 4 Staggered Residence Highlights */}
        <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 border-t border-white/15">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: LUXURY_EASE }}
              whileHover={{ y: -4 }}
              className="p-3.5 sm:p-4 rounded-2xl bg-[#0D2116]/75 backdrop-blur-xs border border-white/15 hover:border-[#DFB76C]/60 transition-colors cursor-default space-y-1 shadow-lg"
            >
              <p className="font-serif text-2xl sm:text-3xl font-bold text-[#DFB76C] tabular-nums">
                {metric.value}
              </p>
              <p className="text-xs sm:text-[13px] text-[#E2E8F0] font-medium">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

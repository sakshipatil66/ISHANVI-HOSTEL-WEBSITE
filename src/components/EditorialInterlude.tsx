import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { MaskedWordReveal, GoldRuleDraw } from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';
import { CinematicVideo } from './CinematicVideo';

export const EditorialInterlude: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const metrics = [
    { value: 'Prime', label: 'Near ISMS Sankalp' },
    { value: '3 Types', label: 'Furnished Room Options' },
    { value: '24×7', label: 'Security Support' },
    { value: 'Wi-Fi', label: 'Power Backup Support' },
  ];

  return (
    <section
      id="about-promise"
      className="relative py-16 sm:py-20 lg:py-24 bg-[#0B2014] text-white overflow-hidden scroll-mt-24"
    >
      {/* Crisp Live Ambient Film Background (brighter room light with AA-contrast scrim) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <BrandedArchitecturalBackdrop tone="emerald" motif="compass" />
        <CinematicVideo
          slotId="HOME_HOSTEL_EXPERIENCE"
          decorative={true}
          kenBurns={true}
          kenBurnsVariant="a"
          className="absolute inset-0 w-full h-full opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07170E]/76 via-[#0A1F14]/56 to-[#07170E]/82" />
        <div
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 45%, rgba(223,183,108,0.16), transparent 72%)',
          }}
          className={`absolute inset-0 ${prefersReduced ? '' : 'animate-veil-drift'}`}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10 sm:space-y-12">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="space-y-4"
        >
          <div className="kicker-label justify-center text-[#DFB76C] text-on-photo">
            <Sparkles className="w-4 h-4 text-[#DFB76C] shrink-0" />
            <span>THE SANCTUARY PROMISE</span>
            <Sparkles className="w-4 h-4 text-[#DFB76C] shrink-0" />
          </div>

          <h2 className="font-serif italic text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.22] font-normal text-[#FDFBF7] max-w-4xl mx-auto text-on-photo">
            <MaskedWordReveal
              text='"A thoughtfully planned residence where students and professionals can rest comfortably and focus on their goals."'
              delay={0.04}
              stagger={0.025}
            />
          </h2>
          <GoldRuleDraw tone="dark" widthClass="w-24" align="center" delay={0.28} />

          <p className="text-sm sm:text-base text-[#E6EEE9] max-w-2xl mx-auto leading-relaxed text-on-photo">
            Located in Ambegaon Bk, Pune near campus, ISHANVI supports calm everyday living. Please confirm housekeeping, laundry, and included services during your visit.
          </p>
        </motion.div>

        {/* Open Hairline-Ruled Horizontal Typographic Strip (Zero Boxed Metric Cards) */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-y border-[#DFB76C]/35 divide-y md:divide-y-0 md:divide-x divide-[#DFB76C]/25">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.48, delay: idx * 0.08, ease: LUXURY_EASE }}
              className="py-6 px-4 space-y-1.5 text-center"
            >
              <p className="font-serif text-3xl sm:text-4xl font-bold text-[#DFB76C] tabular-nums text-on-photo">
                {metric.value}
              </p>
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#EEF3F0] font-semibold text-on-photo">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

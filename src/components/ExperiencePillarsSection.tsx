import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { ISHANVI_EXPERIENCE_PILLARS } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { TiltCard } from './TiltCard';
import { CinematicBackdrop, MaskedWordReveal, GoldRuleDraw } from './CinematicReveal';

export const ExperiencePillarsSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'BookOpen':
        return <BookOpen className="w-6 h-6" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6" />;
      case 'Zap':
        return <Zap className="w-6 h-6" />;
      default:
        return <BookOpen className="w-6 h-6" />;
    }
  };

  return (
    <section id="about-pillars" className="section-space bg-[#F4EFE6]/70 border-y border-[#EFEAE1] relative overflow-hidden scroll-mt-24">
      <CinematicBackdrop
        src="/assets/images/amenity_study_lounge_1793879542441.jpg"
        tone="warm-ivory"
        opacityClass="opacity-[0.22]"
        drift="a"
        label="Illustrative Concept Background"
      />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-[#DFB76C]/10 rounded-full blur-3xl pointer-events-none animate-float-ambient" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="text-center max-w-3xl mx-auto mb-7 sm:mb-9"
        >
          <div className="kicker-label justify-center mb-2">
            <span className="w-5 h-[1.5px] bg-[#C5A059]" />
            <span>THE ISHANVI EXPERIENCE</span>
            <span className="w-5 h-[1.5px] bg-[#C5A059]" />
          </div>
          <h2 className="heading-section text-[#102A1C]">
            <MaskedWordReveal
              text="Designed for Scholars & Professionals: What Sets Us Apart"
              delay={0.04}
              stagger={0.038}
            />
          </h2>
          <GoldRuleDraw widthClass="w-20" align="center" delay={0.22} className="mt-2.5" />
          <p className="text-lead mt-2.5">
            At ISHANVI, every focus area—from calm study hours and housekeeping support to security—is designed so you can concentrate on your goals.
          </p>
        </motion.div>

        {/* 4 Pillars Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 perspective-stage">
          {ISHANVI_EXPERIENCE_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.52, delay: idx * 0.08, ease: LUXURY_EASE }}
              className="flex"
            >
              <TiltCard
                maxTilt={4}
                depth3d={true}
                className="w-full bg-white rounded-2xl p-5 border border-[#EFEAE1] shadow-sm hover:shadow-xl hover:border-[#DFB76C]/80 transition-all duration-300 flex flex-col justify-between space-y-4 group cursor-default relative"
              >
                {/* Subtle gold corner highlight */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#DFB76C]/15 to-transparent rounded-tr-2xl rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="space-y-3 relative z-10 text-center">
                  <div className="flex flex-col items-center gap-1.5 tilt-depth-layer">
                    <span className="font-serif text-xl font-bold text-[#856626] group-hover:text-[#102A1C] transition-colors tabular-nums">
                      {pillar.number}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-[#FAF8F5] border border-[#EFEAE1] group-hover:bg-[#102A1C] group-hover:border-[#102A1C] flex items-center justify-center transition-all duration-300 shadow-2xs group-hover:scale-105">
                      <span className="text-[#102A1C] group-hover:text-[#DFB76C] transition-colors">
                        {getIcon(pillar.icon)}
                      </span>
                    </div>
                  </div>

                  <h3 className="heading-card text-sm sm:text-base text-[#102A1C] group-hover:text-[#142E20] transition-colors text-center">
                    {pillar.title}
                  </h3>

                  <p className="text-body-sm leading-relaxed text-[#4A5568] text-center">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[#EFEAE1]/80 flex items-center justify-center gap-2 relative z-10 text-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DFB76C] opacity-60 group-hover:opacity-100 transition-opacity" />
                  <span className="text-[11px] font-bold text-[#8C6D2D] tracking-wider uppercase">
                    Resident Living Standard
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DFB76C] opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

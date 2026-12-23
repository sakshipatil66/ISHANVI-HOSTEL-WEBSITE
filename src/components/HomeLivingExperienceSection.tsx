import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Sun, Zap, Sparkles, Wifi, ShieldCheck } from 'lucide-react';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { TiltCard } from './TiltCard';
import { MaskedWordReveal, ParallaxFrame, CinematicBackdrop, GoldRuleDraw } from './CinematicReveal';

const LIVING_STANDARDS = [
  {
    code: '01',
    Icon: Sparkles,
    title: 'Housekeeping & Upkeep',
    eyebrow: 'Daily Cleanliness Focus',
    desc: 'Regular upkeep focus for living areas and washrooms. Please confirm cleaning and laundry schedules during your visit.',
  },
  {
    code: '02',
    Icon: Zap,
    title: 'Power Backup Support',
    eyebrow: 'Study Continuity',
    desc: 'Backup electricity support helps keep essential routines steady during outages. Confirm exact backup coverage during your tour.',
  },
  {
    code: '03',
    Icon: Wifi,
    title: 'Wi-Fi Connectivity',
    eyebrow: 'Academic & Work Ready',
    desc: 'Wi-Fi connectivity supports lectures, research, and remote assignments. Please check speed and coverage in your preferred room.',
  },
  {
    code: '04',
    Icon: Sun,
    title: 'Quiet Residential Calm',
    eyebrow: 'Focused Living Rhythm',
    desc: 'Thoughtfully managed quiet hours and daytime calm designed for scholars and working professionals across every floor.',
  },
];

export const HomeLivingExperienceSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  return (
    <section className="section-space bg-[#F4EFE6]/70 border-y border-[#EFEAE1] relative overflow-hidden">
      <CinematicBackdrop
        src="/assets/images/hero_facade_clean_hd.jpg"
        tone="warm-ivory"
        opacityClass="opacity-[0.2]"
        drift="b"
        label="Illustrative Concept Background"
      />
      <div className="absolute inset-0 editorial-grid-pattern opacity-35 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-7 sm:mb-9 gap-4"
        >
          <div className="max-w-2xl space-y-2">
            <div className="kicker-label">
              <span className="w-5 h-[1.5px] bg-[#C5A059]" />
              <span>LIVING EXPERIENCE &amp; CARE</span>
            </div>
            <h2 className="heading-section text-[#102A1C]">
              <MaskedWordReveal
                text="Thoughtful Living & Cleanliness"
                delay={0.06}
                stagger={0.045}
              />
            </h2>
            <GoldRuleDraw widthClass="w-20" delay={0.22} />
            <p className="text-lead">
              Everyday essentials—from upkeep support and quiet living to Wi-Fi and backup power—structured for calm, dependable student life.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#102A1C] text-[#DFB76C] text-xs font-semibold border border-[#DFB76C]/35 shadow-sm self-start lg:self-auto shrink-0">
            <ShieldCheck className="w-4 h-4" />
            <span>Confirm schedules &amp; inclusions on visit</span>
          </div>
        </motion.div>

        {/* Architectural Dark-Emerald & Ivory Bento Grid (replaces repeated room photos) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 perspective-stage">
          {/* Featured Anchor Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
            className="md:col-span-2 lg:col-span-5 flex"
          >
            <TiltCard
              maxTilt={3.5}
              className="w-full rounded-3xl bg-gradient-to-br from-[#0A1E13] via-[#102A1C] to-[#173A27] text-white p-6 pb-9 sm:p-7 border border-[#DFB76C]/35 shadow-xl flex flex-col justify-between overflow-hidden relative"
            >
              <ParallaxFrame
                offset={16}
                scaleRange={[1.08, 1.02]}
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <img
                  src="/assets/images/about_room_hd_1793946868308.jpg"
                  alt=""
                  aria-hidden="true"
                  className={`w-full h-full object-cover object-center opacity-22 ${prefersReduced ? '' : 'animate-bg-drift'}`}
                  loading="lazy"
                  decoding="async"
                />
              </ParallaxFrame>
              <div className="absolute inset-0 bg-gradient-to-br from-[#07170E]/92 via-[#102A1C]/86 to-[#0A1E13]/92 pointer-events-none" />
              <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full border border-[#DFB76C]/20 pointer-events-none" />
              <div className="absolute -bottom-24 -left-16 w-48 h-48 rounded-full bg-[#DFB76C]/10 blur-2xl pointer-events-none" />
              <span className="absolute bottom-2.5 right-3.5 sm:bottom-3 sm:right-4 z-10 max-w-[calc(100%-28px)] text-right text-[10px] leading-tight uppercase tracking-[0.09em] sm:tracking-[0.12em] text-white/75 pointer-events-none">
                Illustrative Concept Background
              </span>

              <div className="relative z-10 space-y-3">
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-[#DFB76C]">
                  ISHANVI Standard of Care
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-white">
                  A Calm Environment Built Around{' '}
                  <span className="italic font-normal text-[#DFB76C]">Daily Focus</span>
                </h3>
                <p className="text-sm text-[#EAE3D2]/85 leading-relaxed">
                  Clean spaces, predictable upkeep, and supportive on-site management help residents settle in quickly near ISMS Sankalp Business School.
                </p>
              </div>

              <div className="relative z-10 mt-6 pt-5 border-t border-white/15 grid grid-cols-2 gap-4">
                <div>
                  <p className="font-serif text-xl sm:text-2xl font-bold text-[#DFB76C]">24×7</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#EAE3D2]/80 mt-0.5">Security Focus</p>
                </div>
                <div>
                  <p className="font-serif text-xl sm:text-2xl font-bold text-[#DFB76C]">3 Types</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#EAE3D2]/80 mt-0.5">Room Categories</p>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* 4 Living Standards Grid */}
          <div className="md:col-span-2 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {LIVING_STANDARDS.map(({ code, Icon, title, eyebrow, desc }, idx) => (
              <motion.div
                key={code}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.48, delay: idx * 0.06, ease: LUXURY_EASE }}
                className="flex"
              >
                <TiltCard
                  maxTilt={3.5}
                  depth3d={true}
                  className="w-full bg-white rounded-2xl p-5 sm:p-6 border border-[#EAE3D2] hover:border-[#C5A059] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="flex items-start justify-between gap-3 mb-3.5 tilt-depth-layer">
                    <div className="w-11 h-11 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D2] group-hover:bg-[#102A1C] text-[#A8833E] group-hover:text-[#DFB76C] flex items-center justify-center transition-colors duration-300 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-[#C5A059]/80 font-semibold">{code}</span>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#A8833E]">
                      {eyebrow}
                    </p>
                    <h3 className="heading-card text-base text-[#102A1C]">{title}</h3>
                    <p className="text-body-sm text-[#4A5568] leading-relaxed">{desc}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

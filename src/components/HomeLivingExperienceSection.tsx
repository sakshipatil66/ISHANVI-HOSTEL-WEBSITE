import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Sun, Zap, Sparkles, Wifi, ShieldCheck } from 'lucide-react';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { MaskedWordReveal, GoldRuleDraw, ClipRevealFrame } from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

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
    <section className="section-space bg-[#F4EFE6]/75 border-y border-[#E5DBC8] relative overflow-hidden">
      <BrandedArchitecturalBackdrop tone="warm-ivory" motif="grid" className="opacity-35" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-7 sm:space-y-8">
        {/* Editorial Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#102A1C]/14"
        >
          <div className="max-w-2xl space-y-2.5 text-left">
            <div className="kicker-label">
              <span className="w-6 h-[1.5px] bg-[#C5A059]" />
              <span>LIVING EXPERIENCE &amp; CARE</span>
            </div>
            <h2 className="heading-section text-[#102A1C]">
              <MaskedWordReveal
                text="Thoughtful Living &"
                delay={0.05}
                stagger={0.045}
              />{' '}
              <span className="italic font-normal text-[#8C6D2D]">
                <MaskedWordReveal text="Cleanliness" delay={0.18} stagger={0.045} />
              </span>
            </h2>
            <GoldRuleDraw widthClass="w-20" delay={0.26} />
          </div>

          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.04em] text-[#5B4924] max-w-sm">
            <ShieldCheck className="w-4 h-4 text-[#8C6D2D] shrink-0" />
            <span>Confirm exact cleaning schedules &amp; inclusions during your walkthrough.</span>
          </p>
        </motion.div>

        {/* Full-Width Split Photographic Feature + Open 2×2 Hairline Ledger (Zero 4-Box Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Tall Gallery-Scale Genuine Photo Plate */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.62, ease: LUXURY_EASE }}
            className="lg:col-span-5 space-y-4"
          >
            <figure className="relative overflow-hidden rounded-[22px] bg-[#0B2014] border border-[#C5A059]/45 shadow-xl group">
              <div className="relative aspect-[4/3] lg:aspect-[3/2] w-full overflow-hidden">
                <ClipRevealFrame direction="left" className="w-full h-full">
                  <img
                    src="/assets/images/supplied_twin_room_wardrobe_enhanced.jpg"
                    alt="Supplied photograph of twin-bed room with wooden wardrobe and daylight curtains at ISHANVI Hostel"
                    className="w-full h-full object-cover object-[30%_center] transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                    decoding="async"
                  />
                </ClipRevealFrame>
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07170E]/88 via-[#07170E]/32 to-transparent pointer-events-none" />
                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-sm bg-[#07170E]/85 backdrop-blur-sm border border-[#DFB76C]/42 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FDFBF7]">
                  Supplied Twin-Bed Room Photo
                </span>
                <figcaption className="absolute inset-x-5 bottom-4 text-left">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#DFB76C]">
                    ISHANVI Standard of Care
                  </p>
                  <p className="font-serif text-lg sm:text-xl text-white mt-0.5 leading-snug">
                    A Calm Environment Built Around Daily Focus
                  </p>
                </figcaption>
              </div>
            </figure>

            {/* Open Inline Metrics Row */}
            <div className="grid grid-cols-2 divide-x divide-[#102A1C]/15 pt-2">
              <div className="pr-4 text-left">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#102A1C] tabular-nums">24×7</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C6D2D] mt-0.5">
                  Security Focus
                </p>
              </div>
              <div className="pl-5 text-left">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#102A1C] tabular-nums">3 Types</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C6D2D] mt-0.5">
                  Room Categories
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Open 2×2 Hairline-Ruled Specification Ledger */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-[#102A1C]/16">
            {LIVING_STANDARDS.map(({ code, Icon, title, eyebrow, desc }, idx) => (
              <motion.article
                key={code}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: LUXURY_EASE }}
                className={`py-5 sm:py-6 border-b border-[#102A1C]/14 text-left flex flex-col justify-between gap-3 group ${
                  idx % 2 === 0 ? 'sm:pr-8' : 'sm:pl-8 sm:border-l sm:border-[#102A1C]/14'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-serif text-3xl sm:text-4xl leading-none text-[#C5A059] tabular-nums select-none">
                    {code}
                  </span>
                  <Icon className="w-5 h-5 text-[#102A1C]/75 group-hover:text-[#8C6D2D] transition-colors shrink-0" />
                </div>

                <div className="space-y-2">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#8C6D2D]">
                    {eyebrow}
                  </p>
                  <h3 className="font-serif text-xl sm:text-[1.35rem] font-bold text-[#102A1C] group-hover:text-[#1B3B2B] transition-colors">
                    {title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] text-[#445048] leading-relaxed">
                    {desc}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

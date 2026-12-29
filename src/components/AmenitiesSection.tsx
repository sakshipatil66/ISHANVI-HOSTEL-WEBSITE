
import React from 'react';
import { motion } from 'motion/react';
import {
  Wifi,
  ShieldCheck,
  Shirt,
  Armchair,
  BookOpen,
  Dumbbell,
  MapPin,
  Zap,
} from 'lucide-react';
import { AMENITIES_LIST } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { TiltCard } from './TiltCard';
import {
  ClipRevealFrame,
  ChapterLabel,
  GoldRuleDraw,
  MaskedWordReveal,
} from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

interface AmenitiesSectionProps {
  isStandalonePage?: boolean;
}

export const AmenitiesSection: React.FC<AmenitiesSectionProps> = ({
  isStandalonePage = false,
}) => {
  const getAmenityIcon = (name: string) => {
    switch (name) {
      case 'Wifi':
        return <Wifi className="w-6 h-6 text-[#C5A059]" />;
      case 'Shield':
        return <ShieldCheck className="w-6 h-6 text-[#C5A059]" />;
      case 'Shirt':
        return <Shirt className="w-6 h-6 text-[#C5A059]" />;
      case 'Sofa':
        return <Armchair className="w-6 h-6 text-[#C5A059]" />;
      case 'BookOpen':
        return <BookOpen className="w-6 h-6 text-[#C5A059]" />;
      case 'Dumbbell':
        return <Dumbbell className="w-6 h-6 text-[#C5A059]" />;
      case 'MapPin':
        return <MapPin className="w-6 h-6 text-[#C5A059]" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-[#C5A059]" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-[#C5A059]" />;
    }
  };

  return (
    <div id="amenities" className="scroll-mt-24">
      <section
        className={`${
          isStandalonePage ? 'pt-12 pb-12 sm:pt-16 sm:pb-16' : 'section-space'
        } bg-[#FDFBF7] relative overflow-hidden`}
      >
        <BrandedArchitecturalBackdrop tone="ivory" motif="grid" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* SECTION HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="text-center max-w-2xl mx-auto mb-6 sm:mb-9"
          >
            <div className="kicker-label justify-center mb-2">
              <span className="w-5 h-[1.5px] bg-[#C5A059]" />
              <span>AMENITIES</span>
              <span className="w-5 h-[1.5px] bg-[#C5A059]" />
            </div>

            <h2 className="heading-section text-[#102A1C]">
              <MaskedWordReveal text="Everything You Need" delay={0.04} stagger={0.05} />
              <br className="hidden sm:block" />{' '}
              <MaskedWordReveal text="For A Comfortable Stay" delay={0.16} stagger={0.05} />
            </h2>
            <GoldRuleDraw widthClass="w-20" align="center" delay={0.28} className="mt-3" />

            {isStandalonePage && (
              <p className="mt-3 text-lead max-w-xl mx-auto">
                Please confirm available utilities, Wi-Fi plan details, and
                housekeeping arrangements during your visit.
              </p>
            )}
          </motion.div>

          {/* 8 SUPPORTED NON-FOOD AMENITIES */}
          <div className="bg-white/90 rounded-3xl border border-[#EFEAE1] shadow-sm px-3 py-5 sm:px-6 sm:py-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-y-5 gap-x-2 lg:gap-x-0 lg:divide-x lg:divide-[#EFEAE1]">
              {AMENITIES_LIST.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: LUXURY_EASE,
                  }}
                  whileHover={{ y: -4 }}
                  className="flex min-w-0 flex-col items-center justify-start text-center space-y-2.5 group cursor-default px-2 lg:px-3"
                >
                  <div className="w-13 h-13 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-[#FAF8F5] border border-[#EFEAE1] shadow-2xs flex items-center justify-center group-hover:scale-105 group-hover:-rotate-2 group-hover:bg-[#102A1C] group-hover:border-[#102A1C] transition-all duration-300 group-hover:shadow-md">
                    {getAmenityIcon(item.iconName)}
                  </div>

                  <h3 className="heading-card text-xs sm:text-[13px] text-[#102A1C] leading-snug group-hover:text-[#8C6D2D] transition-colors">
                    {item.title}
                  </h3>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DEDICATED AMENITIES PAGE — ALTERNATING FULL-BLEED EDITORIAL BANDS */}
      {isStandalonePage && (
        <div id="amenities-spotlights" className="scroll-mt-24">
          {/* Intro Header Strip */}
          <section className="bg-[#FAF6EE] border-t border-b border-[#EAE1CF] py-10 sm:py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2.5">
              <ChapterLabel chapter="01" label="RESIDENCE HIGHLIGHTS" centered />
              <h2 className="heading-section text-[#102A1C]">
                <MaskedWordReveal text="Focused Living & Resident Support" delay={0.05} stagger={0.045} />
              </h2>
              <GoldRuleDraw widthClass="w-20" align="center" delay={0.2} />
              <p className="text-lead text-[#5B6676] max-w-2xl mx-auto">
                Supplied twin-bed room photos are clearly labeled where shown. Confirm exact facilities, common areas, and schedules during your visit.
              </p>
            </div>
          </section>

          {/* Band 01 — Deep Emerald (#0D2518): Study & Focus */}
          <section className="relative w-full bg-[#0D2518] text-white py-14 sm:py-18 lg:py-20 overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 52% 62% at 14% 50%, rgba(223,183,108,0.12), transparent 72%)',
              }}
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.62, ease: LUXURY_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className="lg:col-span-4 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r border-[#DFB76C]/25 pb-6 lg:pb-0 lg:pr-10">
                  <span className="font-serif text-7xl sm:text-8xl leading-none text-[#DFB76C] tabular-nums select-none">
                    01
                  </span>
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFB76C] block">
                      Study &amp; Focus
                    </span>
                    <p className="font-serif italic text-lg text-[#EAE3D2]/90">
                      Calm Academic Atmosphere
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-4 text-left">
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-bold leading-tight text-white">
                    A Quiet Rhythm for Exams &amp; Work
                  </h3>
                  <p className="text-sm sm:text-base text-[#D7D2C6] leading-relaxed max-w-2xl">
                    Residents balancing MBA assignments, technical preparation, or remote workdays benefit from a calm residential atmosphere paired with Wi-Fi connectivity and power backup support.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-white/15 text-xs sm:text-[13px]">
                    <div className="space-y-1">
                      <span className="text-[#DFB76C] font-semibold uppercase tracking-[0.1em] text-[10.5px] block">Connectivity</span>
                      <p className="text-[#EAE3D2]">Wi-Fi across living areas</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[#DFB76C] font-semibold uppercase tracking-[0.1em] text-[10.5px] block">Power</span>
                      <p className="text-[#EAE3D2]">Backup support for daily study</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[#DFB76C] font-semibold uppercase tracking-[0.1em] text-[10.5px] block">On Tour</span>
                      <p className="text-[#EAE3D2]">Confirm study seating &amp; timings</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Band 02 — Warm Ivory (#FAF6EE): Community & Balance */}
          <section className="relative w-full bg-[#FAF6EE] text-[#102A1C] py-14 sm:py-18 lg:py-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.62, ease: LUXURY_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className="lg:col-span-8 order-2 lg:order-1 space-y-4 text-left">
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-bold leading-tight text-[#102A1C]">
                    Relaxing Spaces Between Busy Days
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed max-w-2xl">
                    Living alongside focused peers makes settling into Pune easier. Shared community spaces encourage respectful conversation, study breaks, and a welcoming routine after lectures.
                  </p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 border-t border-[#102A1C]/12 text-xs sm:text-[13px] text-[#3F4A43]">
                    <span><strong className="text-[#102A1C]">Peer Circle:</strong> Scholars &amp; professionals</span>
                    <span aria-hidden="true" className="text-[#C5A059]">·</span>
                    <span>Please confirm lounge availability during your campus visit</span>
                  </div>
                </div>

                <div className="lg:col-span-4 order-1 lg:order-2 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-l border-[#C5A059]/40 pb-6 lg:pb-0 lg:pl-10 lg:text-right lg:items-end">
                  <span className="font-serif text-7xl sm:text-8xl leading-none text-[#8C6D2D]/85 tabular-nums select-none">
                    02
                  </span>
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A5B1F] block">
                      Community &amp; Balance
                    </span>
                    <p className="font-serif italic text-lg text-[#102A1C]">
                      Shared Living Ethos
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Band 03 — Champagne Stone (#F2E9D8) + Forest Emerald (#102A1C) Asymmetric Pair: Safety & Wellness */}
          <section className="w-full grid grid-cols-1 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.58, ease: LUXURY_EASE }}
              className="bg-[#102A1C] text-white px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20 flex flex-col justify-between gap-6"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-serif text-6xl sm:text-7xl leading-none text-[#DFB76C] tabular-nums select-none">
                  03
                </span>
                <ShieldCheck className="w-7 h-7 text-[#DFB76C] shrink-0 mt-1" aria-hidden="true" />
              </div>
              <div className="space-y-3 text-left max-w-lg">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFB76C] block">
                  24×7 Safety
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug">
                  Supervised Reception &amp; Entry
                </h3>
                <p className="text-sm sm:text-[15px] text-[#D7D2C6] leading-relaxed">
                  Monitored entry, visitor entry register, and on-site warden support. Please confirm security protocols and camera coverage during your visit.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.58, delay: 0.08, ease: LUXURY_EASE }}
              className="bg-[#F2E9D8] text-[#102A1C] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[#C5A059]/30"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-serif text-6xl sm:text-7xl leading-none text-[#8C6D2D]/90 tabular-nums select-none">
                  04
                </span>
                <Dumbbell className="w-7 h-7 text-[#8C6D2D] shrink-0 mt-1" aria-hidden="true" />
              </div>
              <div className="space-y-3 text-left max-w-lg">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A5B1F] block">
                  Wellness &amp; Recreation
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#102A1C] leading-snug">
                  Active Lifestyle Inspiration
                </h3>
                <p className="text-sm sm:text-[15px] text-[#3F4A43] leading-relaxed">
                  Please confirm available wellness, fitness, or recreation facilities directly during your campus visit.
                </p>
              </div>
            </motion.div>
          </section>

          {/* Band 04 — Prominent Genuine Photography Showcase: Upkeep & Connectivity */}
          <section className="w-full bg-[#FDFBF7] py-14 sm:py-18 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#EAE1CF] pb-5">
                <div className="space-y-1.5 text-left">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#856626] block">
                    Supplied Twin-Bed Room Photography
                  </span>
                  <h3 className="heading-section text-[#102A1C]">
                    Everyday Upkeep &amp; Practical Living
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#5B6676] max-w-md text-left sm:text-right">
                  Both photographs show the same supplied twin-bed room from two angles — confirm specific facilities per room on visit.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch perspective-stage">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.55, delay: 0.04, ease: LUXURY_EASE }}
                  className="lg:col-span-7 flex"
                >
                  <TiltCard maxTilt={2.2} className="w-full group rounded-3xl overflow-hidden bg-white border border-[#EFEAE1] shadow-md hover:shadow-xl hover:border-[#DFB76C]/80 transition-all duration-300 flex flex-col">
                    <div className="aspect-[16/10] lg:aspect-[16/10] overflow-hidden relative bg-[#0B1F14] card-gold-sheen">
                      <ClipRevealFrame direction="up" className="w-full h-full">
                        <img
                          src="/assets/images/supplied_twin_room_windows.jpg"
                          alt="Supplied photograph of twin-bed room showing tidy beds, wooden wardrobe, and daylight windows at ISHANVI Hostel"
                          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                          decoding="async"
                        />
                      </ClipRevealFrame>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/45 via-transparent to-transparent pointer-events-none" />
                      <span className="absolute top-3.5 right-3.5 z-10 max-w-[calc(100%-28px)] px-2.5 py-1 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] leading-tight font-semibold uppercase tracking-[0.08em] text-[#FDFBF7] shadow-sm pointer-events-none text-center">
                        Supplied Twin-Bed Room Photo
                      </span>
                    </div>
                    <div className="p-6 sm:p-7 space-y-2 flex-1 text-left">
                      <span className="text-[11px] font-bold text-[#856626] uppercase tracking-[0.14em] block">
                        Housekeeping &amp; Laundry
                      </span>
                      <h4 className="heading-card text-xl text-[#102A1C] group-hover:text-[#8C6D2D] transition-colors">
                        Orderly Upkeep for Everyday Ease
                      </h4>
                      <p className="text-body-sm text-[#4A5568] leading-relaxed">
                        Regular upkeep focus across rooms and common areas helps residents keep attention on coursework and work. Please confirm housekeeping and laundry schedules during your visit.
                      </p>
                    </div>
                  </TiltCard>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.55, delay: 0.12, ease: LUXURY_EASE }}
                  className="lg:col-span-5 flex"
                >
                  <TiltCard maxTilt={2.2} className="w-full group rounded-3xl overflow-hidden bg-white border border-[#EFEAE1] shadow-md hover:shadow-xl hover:border-[#DFB76C]/80 transition-all duration-300 flex flex-col">
                    <div className="aspect-[16/10] lg:aspect-[4/3] overflow-hidden relative bg-[#0B1F14] card-gold-sheen">
                      <ClipRevealFrame direction="up" delay={0.08} className="w-full h-full">
                        <img
                          src="/assets/images/supplied_twin_room_wardrobe.jpg"
                          alt="Supplied photograph of twin-bed room with wooden wardrobe, wall switchboard, and two individual beds at ISHANVI Hostel"
                          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                          decoding="async"
                        />
                      </ClipRevealFrame>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/45 via-transparent to-transparent pointer-events-none" />
                      <span className="absolute top-3.5 right-3.5 z-10 max-w-[calc(100%-28px)] px-2.5 py-1 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] leading-tight font-semibold uppercase tracking-[0.08em] text-[#FDFBF7] shadow-sm pointer-events-none text-center">
                        Supplied Twin-Bed Room Photo
                      </span>
                    </div>
                    <div className="p-6 sm:p-7 space-y-2 flex-1 text-left">
                      <span className="text-[11px] font-bold text-[#856626] uppercase tracking-[0.14em] block">
                        Power &amp; Connectivity
                      </span>
                      <h4 className="heading-card text-xl text-[#102A1C] group-hover:text-[#8C6D2D] transition-colors">
                        Steady Wi-Fi &amp; Power Backup Focus
                      </h4>
                      <p className="text-body-sm text-[#4A5568] leading-relaxed">
                        Designed to support online classes, assignments, and hybrid work without unnecessary disruption. Confirm Wi-Fi plans and backup coverage directly on tour.
                      </p>
                    </div>
                  </TiltCard>
                </motion.div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

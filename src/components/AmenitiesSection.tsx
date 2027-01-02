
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
        return <Wifi aria-hidden="true" className="w-6 h-6 text-[#C5A059]" />;
      case 'Shield':
        return <ShieldCheck aria-hidden="true" className="w-6 h-6 text-[#C5A059]" />;
      case 'Shirt':
        return <Shirt aria-hidden="true" className="w-6 h-6 text-[#C5A059]" />;
      case 'Sofa':
        return <Armchair aria-hidden="true" className="w-6 h-6 text-[#C5A059]" />;
      case 'BookOpen':
        return <BookOpen aria-hidden="true" className="w-6 h-6 text-[#C5A059]" />;
      case 'Dumbbell':
        return <Dumbbell aria-hidden="true" className="w-6 h-6 text-[#C5A059]" />;
      case 'MapPin':
        return <MapPin aria-hidden="true" className="w-6 h-6 text-[#C5A059]" />;
      case 'Zap':
        return <Zap aria-hidden="true" className="w-6 h-6 text-[#C5A059]" />;
      default:
        return <ShieldCheck aria-hidden="true" className="w-6 h-6 text-[#C5A059]" />;
    }
  };

  return (
    <div id="amenities" className="scroll-mt-24">
      <section
        className={`${
          isStandalonePage ? 'pt-8 pb-8 sm:pt-10 sm:pb-11' : 'section-space'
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

          {/* Open 4×2 Hairline-Ruled Architectural Amenities Index */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-[#102A1C]/15">
            {AMENITIES_LIST.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: LUXURY_EASE,
                }}
                className={`py-6 sm:py-7 px-3 sm:px-6 border-b border-[#102A1C]/12 flex flex-col justify-between gap-4 text-left group hover:bg-white/75 transition-colors ${
                  idx % 2 === 1 ? 'border-l border-[#102A1C]/12' : ''
                } ${idx % 4 !== 0 ? 'lg:border-l lg:border-[#102A1C]/12' : 'lg:border-l-0'}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-serif text-xl text-[#856626] tabular-nums leading-none">
                    0{idx + 1}
                  </span>
                  <span className="transition-transform duration-300 group-hover:scale-110">
                    {getAmenityIcon(item.iconName)}
                  </span>
                </div>

                <h3 className="font-serif text-base sm:text-lg font-bold text-[#102A1C] leading-snug group-hover:text-[#8C6D2D] transition-colors">
                  {item.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DEDICATED AMENITIES PAGE — ALTERNATING FULL-BLEED EDITORIAL BANDS */}
      {isStandalonePage && (
        <div id="amenities-spotlights" className="scroll-mt-24">
          {/* Intro Header Strip */}
          <section className="bg-[#FAF6EE] border-t border-b border-[#EAE1CF] py-7 sm:py-9">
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

          {/* Band 01 — Deep Emerald (#0D2518): Study & Focus (Crisp Split Visual + Honest Disclosure) */}
          <section
            data-photo-slot="STUDY_SPACES_PHOTO"
            data-photo-status="representative-supplied"
            className="relative w-full bg-[#0D2518] text-white py-10 sm:py-12 lg:py-14 overflow-hidden"
          >
            <BrandedArchitecturalBackdrop tone="emerald" motif="arch" className="opacity-50" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.62, ease: LUXURY_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className="lg:col-span-5">
                  <div className="rounded-3xl overflow-hidden border border-[#DFB76C]/35 shadow-2xl bg-[#07170E] group">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src="/assets/images/supplied_twin_room_windows_enhanced.jpg"
                        alt="Supplied photograph of twin-bed room daylight windows at ISHANVI Hostel"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/72 via-transparent to-transparent pointer-events-none" />
                      <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#FDFBF7]">
                        Supplied Twin-Bed Room · Daylight
                      </span>
                      <p className="absolute bottom-3 left-3.5 right-3.5 text-[11px] text-[#EAE3D2]">
                        Representative daylight room view · Confirm study seating on visit
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4 text-left">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-4xl sm:text-5xl leading-none text-[#DFB76C] tabular-nums select-none">
                      01
                    </span>
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFB76C] block">
                        Study &amp; Focus
                      </span>
                      <p className="font-serif italic text-base text-[#EAE3D2]/90">
                        Calm Academic Atmosphere
                      </p>
                    </div>
                  </div>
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
          <section
            data-photo-slot="COMMON_AREAS_PHOTO"
            data-photo-status="representative-supplied"
            className="relative w-full bg-[#FAF6EE] text-[#102A1C] py-10 sm:py-12 lg:py-14 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.62, ease: LUXURY_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className="lg:col-span-7 order-2 lg:order-1 space-y-4 text-left">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-4xl sm:text-5xl leading-none text-[#8C6D2D]/90 tabular-nums select-none">
                      02
                    </span>
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A5B1F] block">
                        Community &amp; Balance
                      </span>
                      <p className="font-serif italic text-base text-[#102A1C]">
                        Shared Living Ethos
                      </p>
                    </div>
                  </div>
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

                <div className="lg:col-span-5 order-1 lg:order-2">
                  <div className="rounded-3xl overflow-hidden border border-[#C5A059]/45 shadow-xl bg-[#07170E] group">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src="/assets/images/hero_slide_flyer_clean.jpg"
                        alt="ISHANVI Hostel supplied room showcase collage; confirm shared lounge areas during visit"
                        className="w-full h-full object-cover object-[76%_center] transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/78 via-[#07170E]/12 to-transparent pointer-events-none" />
                      <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#FDFBF7]">
                        Showcase Collage · Confirm Lounge on Visit
                      </span>
                      <p className="absolute bottom-3 left-3.5 right-3.5 text-[11px] text-[#EAE3D2]">
                        Representative residence preview · Verify shared spaces in person
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Band 03 — Structured Safety & Wellness Protocol Ledger (Replaces Empty Half-Screen Slabs) */}
          <section className="w-full grid grid-cols-1 lg:grid-cols-2 border-y border-[#DFB76C]/28">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.56, ease: LUXURY_EASE }}
              className="relative overflow-hidden bg-[#102A1C] text-white px-6 py-8 sm:px-10 sm:py-10 lg:px-12 flex flex-col justify-between gap-6"
            >
              <img
                src="/assets/images/supplied_twin_room_wardrobe_enhanced.jpg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.18] pointer-events-none select-none"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#0A1E13]/94 via-[#102A1C]/88 to-[#102A1C]/84 pointer-events-none" />
              <div className="relative z-10 flex items-start justify-between gap-4 border-b border-[#DFB76C]/24 pb-5">
                <div className="space-y-1 text-left">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFB76C] block">
                    03 · 24×7 Safety
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FDFBF7] leading-snug">
                    Supervised Reception &amp; Entry
                  </h3>
                </div>
                <ShieldCheck className="w-6 h-6 text-[#DFB76C] shrink-0 mt-1" aria-hidden="true" />
              </div>

              <dl className="relative z-10 divide-y divide-white/12 text-xs sm:text-sm text-left">
                {[
                  { label: 'Entry Gate', value: 'Monitored access & structured timings' },
                  { label: 'Visitor Policy', value: 'Written entry register maintained' },
                  { label: 'Support Desk', value: 'On-site warden assistance available' },
                  { label: 'Verification', value: 'Confirm camera coverage on tour' },
                ].map((row) => (
                  <div key={row.label} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#DFB76C] font-semibold">{row.label}</dt>
                    <dd className="text-[#E6EEE9] sm:text-right">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.56, delay: 0.08, ease: LUXURY_EASE }}
              className="relative overflow-hidden bg-[#F2E9D8] text-[#102A1C] px-6 py-8 sm:px-10 sm:py-10 lg:px-12 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[#C5A059]/35"
            >
              <img
                src="/assets/images/supplied_twin_room_windows_enhanced.jpg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.14] pointer-events-none select-none"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#F6EFE2]/94 via-[#F2E9D8]/88 to-[#EFE3CE]/88 pointer-events-none" />
              <div className="relative z-10 flex items-start justify-between gap-4 border-b border-[#102A1C]/14 pb-5">
                <div className="space-y-1 text-left">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7A5B1F] block">
                    04 · Wellness &amp; Recreation
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#102A1C] leading-snug">
                    Active Lifestyle Balance
                  </h3>
                </div>
                <Dumbbell className="w-6 h-6 text-[#8C6D2D] shrink-0 mt-1" aria-hidden="true" />
              </div>

              <dl className="relative z-10 divide-y divide-[#102A1C]/12 text-xs sm:text-sm text-left">
                {[
                  { label: 'Daily Rhythm', value: 'Calm environment between lectures & work' },
                  { label: 'Shared Living', value: 'Respectful community quiet hours' },
                  { label: 'Amenities', value: 'Housekeeping & upkeep focus' },
                  { label: 'Verification', value: 'Confirm wellness & recreation spaces on visit' },
                ].map((row) => (
                  <div key={row.label} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#7A5B1F] font-semibold">{row.label}</dt>
                    <dd className="text-[#2D3831] sm:text-right">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </section>

          {/* Band 04 — Prominent Genuine Photography Showcase: Upkeep & Connectivity */}
          <section className="w-full bg-[#FDFBF7] py-10 sm:py-12 lg:py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7 sm:space-y-8">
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
                          src="/assets/images/supplied_twin_room_windows_enhanced.jpg"
                          alt="Enhanced supplied photograph of twin-bed room showing tidy beds, wooden wardrobe edge, ceiling fan, and curtained windows at ISHANVI Hostel"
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
                          src="/assets/images/supplied_twin_room_wardrobe_enhanced.jpg"
                          alt="Supplied photograph of twin-bed room with wooden wardrobe, wall switchboard, and two individual beds at ISHANVI Hostel"
                          className="w-full h-full object-cover object-[30%_center] transition-transform duration-700 group-hover:scale-105"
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


import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Wifi,
  ShieldCheck,
  Shirt,
  Armchair,
  BookOpen,
  Dumbbell,
  MapPin,
  Zap,
  Sparkles,
} from 'lucide-react';
import { AMENITIES_LIST } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { TiltCard } from './TiltCard';
import {
  ParallaxFrame,
  ClipRevealFrame,
  ChapterLabel,
  EditorialDivider,
  GoldRuleDraw,
  MaskedWordReveal,
  CinematicBackdrop,
} from './CinematicReveal';
import { CinematicVideo } from './CinematicVideo';

interface AmenitiesSectionProps {
  isStandalonePage?: boolean;
}

export const AmenitiesSection: React.FC<AmenitiesSectionProps> = ({
  isStandalonePage = false,
}) => {
  const prefersReduced = useReducedMotion();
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
    <section
      id="amenities"
      className={`${
        isStandalonePage ? 'section-space-lg' : 'section-space'
      } bg-[#FDFBF7] relative overflow-hidden scroll-mt-24`}
    >
      <CinematicBackdrop
        src="/assets/images/amenity_recreation_hub_1793879542921.jpg"
        tone="ivory"
        opacityClass="opacity-[0.18]"
        drift="b"
        label="Illustrative Concept Background"
      />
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

        {/* 8 SUPPORTED NON-FOOD AMENITIES — refined ivory band matching Reference 6 */}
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

        {/* DEDICATED AMENITIES PAGE — EDITORIAL SPOTLIGHTS */}
        {isStandalonePage && (
          <div id="amenities-spotlights" className="mt-12 sm:mt-16 space-y-12 sm:space-y-16 scroll-mt-24">
            <EditorialDivider />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="text-center max-w-2xl mx-auto space-y-2"
            >
              <ChapterLabel chapter="01" label="RESIDENCE HIGHLIGHTS" centered />
              <h2 className="heading-section text-[#102A1C]">
                <MaskedWordReveal text="Focused Living & Resident Support" delay={0.05} stagger={0.045} />
              </h2>
              <GoldRuleDraw widthClass="w-20" align="center" delay={0.2} />
              <p className="text-lead text-[#5B6676]">
                Every conceptual atmosphere image below is labeled clearly. Confirm exact facilities, common areas, and schedules during your visit.
              </p>
            </motion.div>

            {/* Alternating Editorial Row 1: Study Environment */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center"
            >
              <div className="lg:col-span-7">
                <TiltCard maxTilt={2.5} className="rounded-3xl gold-frame-offset">
                  <div className="relative z-10 overflow-hidden rounded-3xl aspect-[16/10] bg-[#FAF8F5] border-4 border-white shadow-xl card-gold-sheen">
                    <ClipRevealFrame direction="left" className="w-full h-full">
                      <ParallaxFrame offset={16} scaleRange={[1.09, 1.03]} className="w-full h-full">
                        <CinematicVideo
                          slotId="study-lounge-concept"
                          posterSrc="/assets/images/amenity_study_lounge_1793879542441.jpg"
                          alt="Illustrative quiet study lounge visual for ISHANVI Hostel Ambegaon Bk Pune"
                          isIllustrative
                          showBadge={false}
                          priority
                          className="w-full h-full"
                          mediaClassName={prefersReduced ? '' : 'animate-bg-drift'}
                        />
                      </ParallaxFrame>
                    </ClipRevealFrame>
                    <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-[#07170E]/82 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.1em] text-[#FDFBF7] pointer-events-none">
                      Illustrative Concept
                    </span>
                  </div>
                </TiltCard>
              </div>
              <div className="lg:col-span-5 space-y-3 text-left">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#856626] uppercase tracking-[0.16em]">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Study &amp; Focus</span>
                </div>
                <h3 className="heading-section text-[#102A1C]">
                  <MaskedWordReveal text="A Quiet Rhythm for Exams & Work" delay={0.05} stagger={0.045} />
                </h3>
                <GoldRuleDraw widthClass="w-16" delay={0.2} />
                <p className="text-body text-[#4A5568] leading-relaxed">
                  Residents balancing MBA assignments, technical preparation, or remote workdays benefit from a calm residential atmosphere paired with Wi-Fi connectivity and power backup support.
                </p>
                <p className="text-xs text-[#5B6676]">
                  Confirm dedicated study room access, Wi-Fi bandwidth, and quiet-hour timings during your tour.
                </p>
              </div>
            </motion.div>

            {/* Alternating Editorial Row 2: Shared Lounge & Community */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center"
            >
              <div className="lg:col-span-5 order-2 lg:order-1 space-y-3 text-left">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#856626] uppercase tracking-[0.16em]">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Community &amp; Balance</span>
                </div>
                <h3 className="heading-section text-[#102A1C]">
                  <MaskedWordReveal text="Relaxing Spaces Between Busy Days" delay={0.05} stagger={0.045} />
                </h3>
                <GoldRuleDraw widthClass="w-16" delay={0.2} />
                <p className="text-body text-[#4A5568] leading-relaxed">
                  Living alongside focused peers makes settling into Pune easier. Shared community spaces encourage respectful conversation, study breaks, and a welcoming routine after lectures.
                </p>
                <p className="text-xs text-[#5B6676]">
                  Community concept visual only — confirm available lounge and recreation areas during your visit.
                </p>
              </div>
              <div className="lg:col-span-7 order-1 lg:order-2">
                <TiltCard maxTilt={2.5} className="rounded-3xl gold-frame-offset">
                  <div className="relative z-10 overflow-hidden rounded-3xl aspect-[16/10] bg-[#FAF8F5] border-4 border-white shadow-xl card-gold-sheen">
                    <ClipRevealFrame direction="right" className="w-full h-full">
                      <ParallaxFrame offset={16} scaleRange={[1.09, 1.03]} className="w-full h-full">
                        <img
                          src="/assets/images/amenity_recreation_hub_1793879542921.jpg"
                          alt="Illustrative community lounge and recreation concept visual for ISHANVI Hostel"
                          className={`w-full h-full object-cover object-center ${prefersReduced ? '' : 'animate-bg-drift-alt'}`}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                        />
                      </ParallaxFrame>
                    </ClipRevealFrame>
                    <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-[#07170E]/80 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.1em] text-[#FDFBF7] pointer-events-none">
                      Illustrative Concept
                    </span>
                  </div>
                </TiltCard>
              </div>
            </motion.div>

            {/* Secondary Paired Visual Highlights: Supervised Reception & Wellness */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 perspective-stage pt-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, delay: 0.06, ease: LUXURY_EASE }}
                className="flex"
              >
                <TiltCard maxTilt={2.8} depth3d={true} className="w-full group rounded-3xl overflow-hidden bg-white border border-[#EFEAE1] shadow-sm hover:shadow-xl hover:border-[#DFB76C]/80 transition-all duration-300 flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden relative bg-[#0B1F14] card-gold-sheen">
                    <ClipRevealFrame direction="up" className="w-full h-full">
                      <img
                        src="/assets/images/hero_student_clean_hd.jpg"
                        alt="Illustrative welcome reception visual representing admissions support at ISHANVI Hostel"
                        className="w-full h-full object-cover object-[50%_22%] transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                      />
                    </ClipRevealFrame>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/55 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full bg-[#07170E]/80 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.1em] text-[#FDFBF7] shadow-sm pointer-events-none">
                      Illustrative Concept
                    </span>
                  </div>
                  <div className="p-5 sm:p-6 space-y-1.5 flex-1 text-left">
                    <span className="text-[11px] font-bold text-[#856626] uppercase tracking-wider block">
                      24×7 Safety
                    </span>
                    <h3 className="heading-card text-lg text-[#102A1C] group-hover:text-[#8C6D2D] transition-colors">
                      Supervised Reception &amp; Entry
                    </h3>
                    <p className="text-body-sm text-[#5A655F] leading-relaxed">
                      Monitored entry, visitor entry register, and on-site warden support. Please confirm security protocols and camera coverage during your visit.
                    </p>
                  </div>
                </TiltCard>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, delay: 0.14, ease: LUXURY_EASE }}
                className="flex"
              >
                <TiltCard maxTilt={2.8} depth3d={true} className="w-full group rounded-3xl overflow-hidden bg-white border border-[#EFEAE1] shadow-sm hover:shadow-xl hover:border-[#DFB76C]/80 transition-all duration-300 flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden relative bg-[#0B1F14] card-gold-sheen">
                    <ClipRevealFrame direction="up" delay={0.08} className="w-full h-full">
                      <img
                        src="/assets/images/amenity_fitness_hd_1793946898388.jpg"
                        alt="Illustrative wellness and fitness area concept — confirm available facilities on visit"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                      />
                    </ClipRevealFrame>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/45 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full bg-[#07170E]/80 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.1em] text-[#FDFBF7] shadow-sm pointer-events-none">
                      Illustrative Concept
                    </span>
                  </div>
                  <div className="p-5 sm:p-6 space-y-1.5 flex-1 text-left">
                    <span className="text-[11px] font-bold text-[#856626] uppercase tracking-wider block">
                      Wellness &amp; Recreation
                    </span>
                    <h3 className="heading-card text-lg text-[#102A1C] group-hover:text-[#8C6D2D] transition-colors">
                      Active Lifestyle Inspiration
                    </h3>
                    <p className="text-body-sm text-[#5A655F] leading-relaxed">
                      Illustrative concept only — please confirm available wellness, fitness, or recreation facilities during your campus visit.
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            </div>

            {/* Practical Living Pair: Housekeeping & Power Backup */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 perspective-stage">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, delay: 0.06, ease: LUXURY_EASE }}
                className="flex"
              >
                <TiltCard maxTilt={2.8} depth3d={true} className="w-full group rounded-3xl overflow-hidden bg-white border border-[#EFEAE1] shadow-sm hover:shadow-xl hover:border-[#DFB76C]/80 transition-all duration-300 flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden relative bg-[#0B1F14] card-gold-sheen">
                    <ClipRevealFrame direction="up" className="w-full h-full">
                      <img
                        src="/assets/images/cta_room_hd_1793946882156.jpg"
                        alt="Illustrative tidy sunlit room representing housekeeping and upkeep focus at ISHANVI Hostel"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                      />
                    </ClipRevealFrame>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/45 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full bg-[#07170E]/80 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.1em] text-[#FDFBF7] shadow-sm pointer-events-none">
                      Illustrative Concept
                    </span>
                  </div>
                  <div className="p-5 sm:p-6 space-y-1.5 flex-1 text-left">
                    <span className="text-[11px] font-bold text-[#856626] uppercase tracking-wider block">
                      Housekeeping &amp; Laundry
                    </span>
                    <h3 className="heading-card text-lg text-[#102A1C] group-hover:text-[#8C6D2D] transition-colors">
                      Orderly Upkeep for Everyday Ease
                    </h3>
                    <p className="text-body-sm text-[#5A655F] leading-relaxed">
                      Regular upkeep focus across rooms and common areas helps residents keep attention on coursework and work. Please confirm housekeeping and laundry schedules during your visit.
                    </p>
                  </div>
                </TiltCard>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, delay: 0.14, ease: LUXURY_EASE }}
                className="flex"
              >
                <TiltCard maxTilt={2.8} depth3d={true} className="w-full group rounded-3xl overflow-hidden bg-white border border-[#EFEAE1] shadow-sm hover:shadow-xl hover:border-[#DFB76C]/80 transition-all duration-300 flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden relative bg-[#0B1F14] card-gold-sheen">
                    <ClipRevealFrame direction="up" delay={0.08} className="w-full h-full">
                      <img
                        src="/assets/images/room_single_deluxe_1793879539915.jpg"
                        alt="Illustrative study-ready room representing Wi-Fi connectivity and power backup support"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                      />
                    </ClipRevealFrame>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/45 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full bg-[#07170E]/80 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.1em] text-[#FDFBF7] shadow-sm pointer-events-none">
                      Illustrative Concept
                    </span>
                  </div>
                  <div className="p-5 sm:p-6 space-y-1.5 flex-1 text-left">
                    <span className="text-[11px] font-bold text-[#856626] uppercase tracking-wider block">
                      Power &amp; Connectivity
                    </span>
                    <h3 className="heading-card text-lg text-[#102A1C] group-hover:text-[#8C6D2D] transition-colors">
                      Steady Wi-Fi &amp; Power Backup Focus
                    </h3>
                    <p className="text-body-sm text-[#5A655F] leading-relaxed">
                      Designed to support online classes, assignments, and hybrid work without unnecessary disruption. Confirm Wi-Fi plans and backup coverage directly on tour.
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

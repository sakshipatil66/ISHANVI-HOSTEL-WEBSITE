import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { GraduationCap, Briefcase, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { MaskedWordReveal, GoldRuleDraw, ClipRevealFrame } from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

interface HomeResidentProfilesSectionProps {
  onOpenEnquiry: (roomName?: string) => void;
}

export const HomeResidentProfilesSection: React.FC<HomeResidentProfilesSectionProps> = ({
  onOpenEnquiry,
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <section className="section-space bg-[#102A1C] text-white relative overflow-hidden">
      <BrandedArchitecturalBackdrop tone="emerald" motif="grid" className="opacity-45" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[220px] bg-[#DFB76C]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-7 sm:space-y-8">
        {/* Left-aligned Magazine Section Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#DFB76C]/22"
        >
          <div className="max-w-2xl space-y-2.5 text-left">
            <div className="kicker-label text-[#DFB76C]">
              <span className="w-6 h-[1.5px] bg-[#DFB76C]" />
              <span>TAILORED TO YOUR ROUTINE</span>
            </div>
            <h2 className="heading-section text-white">
              <MaskedWordReveal
                text="Ideal for Students &"
                delay={0.05}
                stagger={0.04}
              />{' '}
              <span className="italic font-normal text-[#DFB76C]">
                <MaskedWordReveal
                  text="Working Professionals"
                  delay={0.18}
                  stagger={0.04}
                />
              </span>
            </h2>
            <GoldRuleDraw tone="dark" widthClass="w-20" align="left" delay={0.28} />
          </div>

          <p className="text-sm sm:text-[15px] text-[#DCE5DF] leading-relaxed max-w-md text-left lg:text-right">
            Whether you are pursuing management degrees, building your career in Pune, or seeking parent-trusted outstation stay, every routine is supported smoothly.
          </p>
        </motion.div>

        {/* Asymmetric 7/5 Editorial Magazine Spread (replaces 3 equal rounded cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Dominant Feature 01 — Students & Aspirants (7 Columns) */}
          <motion.article
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.64, ease: LUXURY_EASE }}
            className="lg:col-span-7 flex flex-col group"
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-[22px] bg-[#07170E] border border-[#DFB76C]/35 shadow-2xl">
              <ClipRevealFrame direction="left" className="w-full h-full">
                <img
                  src="/assets/images/supplied_twin_room_windows_enhanced.jpg"
                  alt="Supplied photograph of twin-bed room with two curtained windows, wooden wardrobe, and ceiling fan"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              </ClipRevealFrame>
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06140C]/88 via-[#06140C]/35 to-transparent pointer-events-none" />
              <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-sm bg-[#06140C]/84 backdrop-blur-sm border border-[#DFB76C]/42 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FDFBF7]">
                Supplied Twin-Bed Room Photo
              </span>
              <div className="absolute inset-x-5 bottom-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-[#DFB76C]">
                  <GraduationCap className="w-5 h-5 shrink-0" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                    01 · For Students &amp; Aspirants
                  </span>
                </div>
                <span className="hidden sm:inline font-mono text-[11px] text-[#FDFBF7]/80 uppercase tracking-[0.14em]">
                  Near ISMS Sankalp
                </span>
              </div>
            </div>

            <div className="pt-6 space-y-4 flex-1 flex flex-col justify-between text-left">
              <div className="space-y-2.5">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FDFBF7] leading-tight">
                  Focused Academic Living
                </h3>
                <p className="text-sm sm:text-[15px] text-[#DCE5DF] leading-relaxed max-w-2xl">
                  Ideal for scholars at ISMS Sankalp Business School, Sinhgad Campus, and nearby Pune colleges — balancing quiet study focus with supportive peer living.
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-x-5 gap-y-2.5 pt-4 border-t border-[#DFB76C]/22 text-xs text-[#E7EFEA]">
                {[
                  'Convenient location near ISMS Sankalp Business School',
                  'Quiet study-friendly rooms and desk-ready setups',
                  'Supportive circle of MBA, engineering & college peers',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2 leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#DFB76C] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry('Student Accommodation Enquiry')}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#DFB76C] hover:text-white transition-colors cursor-pointer group/btn min-h-[44px]"
                >
                  <span>Enquire for Student Stay</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          </motion.article>

          {/* Stacked Right Editorial Column — Chapters 02 & 03 (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:pl-8 lg:border-l lg:border-[#DFB76C]/22">
            {/* Chapter 02 — Working Professionals (Architectural Warm-Ivory Editorial Plate) */}
            <motion.article
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.58, delay: 0.08, ease: LUXURY_EASE }}
              className="bg-[#FAF5EA] text-[#102A1C] rounded-[20px] p-6 sm:p-7 space-y-4 text-left border border-[#C5A059]/45"
            >
              <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[#102A1C]/14">
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#8C6D2D] block">
                    02 · For Working Professionals
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#102A1C] mt-1">
                    Calm Workweek Retreat
                  </h3>
                </div>
                <Briefcase className="w-5 h-5 text-[#8C6D2D] shrink-0 mt-1" />
              </div>

              <p className="text-xs sm:text-[13.5px] text-[#3F4A43] leading-relaxed">
                Designed for young professionals seeking quiet rest, reliable connectivity, and clean spaces in Pune.
              </p>

              <ul className="space-y-2 text-xs text-[#223028]">
                {[
                  'Private Single & Premium room options for calm evenings',
                  'Laundry & housekeeping support (confirm details on visit)',
                  'Quick access to Ambegaon stops & Katraj transit routes',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2 leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8C6D2D] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onOpenEnquiry('Working Professional Accommodation')}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#102A1C] hover:text-[#8C6D2D] transition-colors cursor-pointer group/btn pt-1 min-h-[44px]"
              >
                <span>Enquire for Professional Stay</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </button>
            </motion.article>

            {/* Chapter 03 — Parent-Trusted Families (Crisp Collage Frame + Open Copy) */}
            <motion.article
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.58, delay: 0.14, ease: LUXURY_EASE }}
              className="space-y-4 text-left group"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#07170E] border border-[#DFB76C]/40 shadow-lg">
                <img
                  src="/assets/images/hero_slide_flyer_clean.jpg"
                  alt="Showcase collage featuring supplied room photographs from ISHANVI Hostel"
                  className="w-full h-full object-cover object-[76%_center] transition-transform duration-700 group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06140C]/55 via-transparent to-transparent pointer-events-none" />
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded-sm bg-[#06140C]/85 border border-[#DFB76C]/40 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#FDFBF7]">
                  Showcase Collage · Supplied Photos
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-[#DFB76C]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.18em]">
                    03 · Parent-Trusted Campus Stay
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#FDFBF7]">
                  Peace of Mind for Families
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#DCE5DF] leading-relaxed">
                  Structured safety, approachable warden support, and clean living spaces for outstation residents.
                </p>

                <ul className="space-y-1.5 pt-2 border-t border-white/12 text-xs text-[#E7EFEA]">
                  {[
                    '24×7 security monitoring & visitor entry register',
                    'Housekeeping, laundry & power backup support (ask on tour)',
                    'Direct warden helpline & welcoming parent visit support',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2 leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#DFB76C] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onOpenEnquiry('Parent & Family Visit Enquiry')}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#DFB76C] hover:text-white transition-colors cursor-pointer group/btn pt-1 min-h-[44px]"
                >
                  <span>Schedule Family Visit</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </button>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
};

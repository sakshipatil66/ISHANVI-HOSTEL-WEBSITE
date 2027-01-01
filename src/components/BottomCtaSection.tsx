import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, ArrowRight, Phone, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { HOSTEL_INFO } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { TiltCard } from './TiltCard';
import {
  ParallaxDepthOffset,
  GoldRuleDraw,
  MaskedWordReveal,
  MagneticButton,
} from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

interface BottomCtaSectionProps {
  onOpenEnquiry: (roomName?: string) => void;
  centered?: boolean;
}

export const BottomCtaSection: React.FC<BottomCtaSectionProps> = ({
  onOpenEnquiry,
  centered = false,
}) => {
  return (
    <section className="py-6 sm:py-9 bg-[#FDFBF7] relative overflow-hidden">
      {/* Background ambient decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[280px] bg-[#DFB76C]/10 rounded-full blur-3xl pointer-events-none animate-float-ambient" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Bottom CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#FAF6ED] via-[#F4EFE6] to-[#EAE3D2] border border-[#EFEAE1] shadow-xl p-5 pb-10 sm:p-7 lg:p-8"
        >
          <BrandedArchitecturalBackdrop tone="warm-ivory" motif="arch" />
          {/* Subtle spinning gold accent in corner */}
          <div className="absolute -top-24 -right-24 w-60 h-60 rounded-full border border-[#DFB76C]/30 animate-aura-slow pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-60 h-60 rounded-full border border-[#DFB76C]/20 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center relative z-10">
            {/* Left Column: Heading, Subtitle, Enquire Button */}
            <div className={`lg:col-span-7 space-y-4 ${centered ? 'text-center' : ''}`}>
              <div className={`kicker-label ${centered ? 'justify-center' : ''}`}>
                <span className="w-5 h-[1.5px] bg-[#C5A059]" />
                <span>RESERVE YOUR SANCTUARY</span>
                {centered && <span className="w-5 h-[1.5px] bg-[#C5A059]" />}
              </div>

              <h2 className="heading-section text-[#102A1C]">
                <MaskedWordReveal text="Start Your Better" delay={0.04} stagger={0.05} />
                <br />
                <MaskedWordReveal text="Tomorrow With ISHANVI" delay={0.18} stagger={0.05} />
              </h2>
              <GoldRuleDraw widthClass="w-20" align={centered ? 'center' : 'left'} delay={0.28} />

              <p className={`text-lead ${centered ? 'mx-auto' : ''}`}>
                {HOSTEL_INFO.tagline} — Secure, serene and well-managed student accommodation walking distance from ISMS Sankalp Business School, Ambegaon Bk, Pune.
              </p>

              {/* Residence Highlights */}
              <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs text-[#102A1C] font-semibold ${centered ? 'justify-center' : ''}`}>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#856626]" /> 24×7 Security Focus
                </span>
                <span aria-hidden="true" className="text-[#C5A059]">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#856626]" /> Wi-Fi Connectivity
                </span>
                <span aria-hidden="true" className="text-[#C5A059]">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#856626]" /> Housekeeping Support
                </span>
              </div>

              <div className={`pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3 ${centered ? 'justify-center' : ''}`}>
                <MagneticButton className="w-full xs:w-auto">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onOpenEnquiry('Final CTA Booking')}
                    className="btn-primary card-gold-sheen group cursor-pointer w-full xs:w-auto"
                  >
                    <MessageSquare className="w-4 h-4 text-[#DFB76C]" />
                    <span>Enquire Now</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </motion.button>
                </MagneticButton>

                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
                  className="btn-secondary w-full xs:w-auto"
                >
                  <Phone className="w-4 h-4 text-[#856626]" />
                  <span>Call {HOSTEL_INFO.phonePrimary}</span>
                </motion.a>
              </div>
            </div>

            {/* Right Column: Room Photo with Non-Overlapping Badges, Opposing Parallax & 3D Tilt */}
            <div className="lg:col-span-5 relative perspective-stage">
              {/* Floating Admissions Open Badge (anchored top-left, opposing parallax) */}
              <ParallaxDepthOffset
                offset={10}
                className="absolute -top-3 left-2.5 sm:top-2.5 sm:left-2.5 z-30 max-w-[calc(100%-20px)]"
              >
                <div className="animate-float-slow">
                  <div className="bg-[#102A1C] text-white text-[10px] sm:text-[11px] font-bold px-3 sm:px-3.5 py-1.5 rounded-full shadow-lg border border-[#DFB76C]/45 flex items-center gap-1.5 whitespace-nowrap">
                    <Sparkles className="w-3.5 h-3.5 text-[#DFB76C] shrink-0" />
                    <span>Admissions Open · New Term</span>
                  </div>
                </div>
              </ParallaxDepthOffset>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, ease: LUXURY_EASE }}
              >
                <TiltCard maxTilt={4} className="rounded-2xl gold-frame-offset">
                  <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl border-4 border-white aspect-[16/10] max-h-[260px] bg-[#07170E] group card-gold-sheen">
                    <img
                      src="/assets/images/supplied_twin_room_windows_enhanced.jpg"
                      alt="Supplied photograph of twin-bed room with wooden wardrobe and two curtained windows at ISHANVI Hostel"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/55 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute bottom-2.5 right-2.5 z-20 px-2.5 py-0.5 rounded-full bg-[#07170E]/85 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-semibold uppercase tracking-[0.09em] text-[#FDFBF7] shadow-sm pointer-events-none max-w-[calc(100%-20px)] leading-tight text-right">
                      Supplied Twin-Bed Room Photo
                    </span>
                  </div>
                </TiltCard>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Official Contact & Location Architectural Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, delay: 0.12, ease: LUXURY_EASE }}
          className={`mt-5 bg-gradient-to-r from-[#0A1F13] via-[#102A1C] to-[#0C2115] rounded-2xl p-5 sm:p-6 lg:px-8 text-white shadow-xl border border-[#DFB76C]/35 relative overflow-hidden ${
            centered ? 'text-center' : ''
          }`}
        >
          <img
            src="/assets/images/supplied_twin_room_wardrobe_enhanced.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-[28%_center] opacity-[0.16] pointer-events-none select-none"
            loading="lazy"
            decoding="async"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A1F13]/95 via-[#102A1C]/90 to-[#0C2115]/84"
          />
          <BrandedArchitecturalBackdrop tone="emerald" motif="compass" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#DFB76C]/60 to-transparent"
          />

          <div
            className={`relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0 items-center ${
              centered ? 'text-center' : 'text-left'
            }`}
          >
            {/* Column 1: Direct Enquiry Phone */}
            <div className={`flex items-center gap-3.5 md:pr-6 ${centered ? 'justify-center' : ''}`}>
              <div className="w-11 h-11 rounded-full bg-[#DFB76C] text-[#102A1C] flex items-center justify-center shrink-0 shadow-md">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] text-[#DFB76C] font-semibold uppercase tracking-[0.14em]">
                  Call Now for Enquiry
                </p>
                <a
                  href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
                  className="text-lg sm:text-xl font-serif font-bold text-white hover:text-[#DFB76C] transition-colors whitespace-nowrap"
                >
                  {HOSTEL_INFO.phonePrimary}
                </a>
              </div>
            </div>

            {/* Column 2: Campus Location */}
            <div
              className={`flex items-start gap-3 md:px-6 md:border-l md:border-[#DFB76C]/25 ${
                centered ? 'justify-center text-center sm:text-left' : ''
              }`}
            >
              <MapPin className="w-4 h-4 text-[#DFB76C] shrink-0 mt-1" />
              <div className="text-xs text-[#E8E2D5]/90 leading-relaxed">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#DFB76C] mb-0.5">
                  Campus Location
                </p>
                <p>{HOSTEL_INFO.address}</p>
              </div>
            </div>

            {/* Column 3: Visiting Hours */}
            <div
              className={`md:pl-6 md:border-l md:border-[#DFB76C]/25 ${
                centered ? 'text-center' : 'md:text-right'
              }`}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#DFB76C] mb-0.5">
                Visiting Hours
              </p>
              <p className="text-sm font-serif text-white tabular-nums">
                {HOSTEL_INFO.visitingHours}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


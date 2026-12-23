import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, ArrowRight, Phone, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { HOSTEL_INFO } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { TiltCard } from './TiltCard';
import {
  ParallaxFrame,
  ParallaxDepthOffset,
  ClipRevealFrame,
  GoldRuleDraw,
  MaskedWordReveal,
  MagneticButton,
  CinematicBackdrop,
} from './CinematicReveal';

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
          className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#FAF6ED] via-[#F4EFE6] to-[#EAE3D2] border border-[#EFEAE1] shadow-xl p-5 pb-8 sm:p-7 lg:p-8"
        >
          <CinematicBackdrop
            src="/assets/images/cta_room_hd_1793946882156.jpg"
            tone="warm-ivory"
            opacityClass="opacity-[0.24]"
            drift="a"
            label="Illustrative Concept Background"
          />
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
              <div className={`flex flex-wrap items-center gap-3 pt-1 text-xs text-[#102A1C] font-semibold ${centered ? 'justify-center' : ''}`}>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-[#E2D9C8] shadow-2xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" /> 24×7 Security Focus
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-[#E2D9C8] shadow-2xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" /> Wi-Fi Connectivity
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-[#E2D9C8] shadow-2xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" /> Housekeeping Support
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
                  <Phone className="w-4 h-4 text-[#A88238]" />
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
                  <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl border-4 border-white aspect-[16/10] max-h-[260px] bg-[#FAF8F5] group card-gold-sheen">
                    <ClipRevealFrame direction="right" className="absolute inset-0 w-full h-full">
                      <ParallaxFrame className="absolute inset-0 w-full h-full" offset={18}>
                        <img
                          src="/assets/images/room_single_deluxe_1793879539915.jpg"
                          alt="Illustrative sunlit single bedroom concept with study desk, wardrobe, and calm interiors for ISHANVI Hostel"
                          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                        />
                      </ParallaxFrame>
                    </ClipRevealFrame>
                    {/* Illustrative Concept placed bottom-right so it never collides with Admissions Open */}
                    <span className="absolute bottom-2.5 right-2.5 z-20 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-sm border border-white/25 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/95 shadow-sm pointer-events-none">
                      Illustrative Concept
                    </span>
                  </div>
                </TiltCard>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Official Contact & Location Banner Strip matching Banner Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, delay: 0.12, ease: LUXURY_EASE }}
          className={`mt-5 bg-[#102A1C] rounded-2xl p-4 pb-8 sm:p-6 text-white flex flex-col md:flex-row gap-4 sm:gap-5 shadow-xl border border-[#DFB76C]/30 relative overflow-hidden ${
            centered
              ? 'items-center justify-center md:justify-around text-center'
              : 'items-start md:items-center justify-between'
          }`}
        >
          {/* Atmospheric facade background behind emerald contact strip */}
          <CinematicBackdrop
            src="/assets/images/hero_facade_clean_hd.jpg"
            tone="emerald"
            opacityClass="opacity-[0.26]"
            drift="b"
            label="Illustrative Concept Background"
          />
          {/* Subtle pulse background aura */}
          <div className="absolute right-0 top-0 w-48 h-48 bg-[#DFB76C]/10 rounded-full blur-2xl pointer-events-none" />

          <div className={`flex items-center gap-4 relative z-10 ${centered ? 'flex-col sm:flex-row text-center sm:text-left md:flex-col md:text-center lg:flex-row lg:text-center' : ''}`}>
            <div className="w-12 h-12 rounded-full bg-[#DFB76C] text-[#102A1C] flex items-center justify-center shrink-0 shadow-md animate-pulse-glow">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-[#DFB76C] font-semibold uppercase tracking-wider">
                Call Now for Enquiry
              </p>
              <a
                href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
                className="text-xl sm:text-2xl font-serif font-bold text-white hover:text-[#DFB76C] transition-colors"
              >
                {HOSTEL_INFO.phonePrimary}
              </a>
            </div>
          </div>

          <div className={`flex items-center gap-3 relative z-10 ${centered ? 'flex-col text-center' : 'text-left'}`}>
            <MapPin className="w-5 h-5 text-[#DFB76C] shrink-0" />
            <div className="text-xs text-slate-200">
              <p className="font-semibold text-white">Campus Location</p>
              <p>{HOSTEL_INFO.address}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};


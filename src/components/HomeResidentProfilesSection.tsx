import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Briefcase, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { TiltCard } from './TiltCard';
import { MaskedWordReveal, CinematicBackdrop, GoldRuleDraw, ClipRevealFrame } from './CinematicReveal';

interface HomeResidentProfilesSectionProps {
  onOpenEnquiry: (roomName?: string) => void;
}

const RESIDENT_TRACKS = [
  {
    id: 'students',
    kicker: 'FOR STUDENTS & ASPIRANTS',
    title: 'Focused Academic Living',
    subtitle: 'Ideal for scholars at ISMS Sankalp Business School, Sinhgad Campus, and nearby Pune colleges.',
    Icon: GraduationCap,
    image: '/assets/images/hero_student_hd_1793946854530.jpg',
    imageAlt: 'Illustrative student living visual representing focused academic life at ISHANVI Hostel',
    objectPosition: 'object-[50%_18%]',
    badge: 'Illustrative Concept',
    placeholderLabel: 'ISHANVI Student Living',
    points: [
      'Convenient location near ISMS Sankalp Business School',
      'Quiet study-friendly rooms and desk-ready setups',
      'Supportive circle of MBA, engineering & college peers',
    ],
    ctaLabel: 'Enquire for Student Stay',
    ctaTarget: 'Student Accommodation Enquiry',
  },
  {
    id: 'professionals',
    kicker: 'FOR WORKING PROFESSIONALS',
    title: 'Calm Workweek Retreat',
    subtitle: 'Designed for young professionals seeking quiet rest, reliable connectivity, and clean spaces in Pune.',
    Icon: Briefcase,
    image: '/assets/images/room_single_deluxe_1793879539915.jpg',
    imageAlt: 'Illustrative calm single room concept with study desk, wardrobe, and natural light for ISHANVI Hostel',
    objectPosition: 'object-center',
    badge: 'Illustrative Concept',
    placeholderLabel: 'ISHANVI Professional Stay',
    points: [
      'Private Single & Premium room options for calm evenings',
      'Laundry & housekeeping support (confirm details on visit)',
      'Quick access to Ambegaon stops & Katraj transit routes',
    ],
    ctaLabel: 'Enquire for Professional Stay',
    ctaTarget: 'Working Professional Accommodation',
  },
  {
    id: 'families',
    kicker: 'PARENT-TRUSTED CAMPUS STAY',
    title: 'Peace of Mind for Families',
    subtitle: 'Structured safety, approachable warden support, and clean living spaces for outstation residents.',
    Icon: ShieldCheck,
    image: '/assets/images/hero_slide_flyer_clean.jpg',
    imageAlt: 'ISHANVI Hostel room showcase collage highlighting student accommodation',
    objectPosition: 'object-[72%_44%]',
    placeholderLabel: 'ISHANVI Family Support',
    points: [
      '24×7 security monitoring & visitor entry register',
      'Housekeeping, laundry & power backup support (ask on tour)',
      'Direct warden helpline & welcoming parent visit support',
    ],
    ctaLabel: 'Schedule Family Visit',
    ctaTarget: 'Parent & Family Visit Enquiry',
  },
];

export const HomeResidentProfilesSection: React.FC<HomeResidentProfilesSectionProps> = ({
  onOpenEnquiry,
}) => {
  return (
    <section className="section-space bg-[#102A1C] text-white relative overflow-hidden">
      <CinematicBackdrop
        src="/assets/images/hero_ishanvi_facade_1793879538556.jpg"
        tone="emerald"
        opacityClass="opacity-[0.28]"
        drift="a"
        label="Illustrative Concept Background"
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[220px] bg-[#DFB76C]/10 rounded-full blur-3xl pointer-events-none animate-float-ambient" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="text-center max-w-3xl mx-auto mb-7 sm:mb-9 space-y-2"
        >
          <div className="kicker-label justify-center text-[#DFB76C]">
            <span className="w-5 h-[1.5px] bg-[#DFB76C]" />
            <span>TAILORED TO YOUR ROUTINE</span>
            <span className="w-5 h-[1.5px] bg-[#DFB76C]" />
          </div>
          <h2 className="heading-section text-white">
            <MaskedWordReveal
              text="Ideal for Students & Working Professionals"
              delay={0.08}
              stagger={0.04}
            />
          </h2>
          <GoldRuleDraw tone="dark" widthClass="w-20" align="center" delay={0.24} />
          <p className="text-lead text-[#CBD5E0]">
            Whether you are pursuing management and technical degrees, building your career in Pune, or seeking parent-trusted outstation stay, every routine is supported smoothly.
          </p>
        </motion.div>

        {/* Responsive 3-Card Grid (3 cols desktop, 2 cols tablet, 1 col mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 perspective-stage">
          {RESIDENT_TRACKS.map((track, idx) => {
            const { Icon } = track;
            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: LUXURY_EASE }}
                className={`flex ${idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <TiltCard
                  maxTilt={3.5}
                  depth3d={true}
                  className="w-full bg-[#143322] rounded-3xl border border-[#DFB76C]/25 hover:border-[#DFB76C]/65 shadow-xl transition-colors duration-300 flex flex-col justify-between group"
                >
                <div>
                  <div className={`relative aspect-[16/10] w-full ${idx === 2 ? 'max-h-[220px] md:max-h-[340px] lg:max-h-[210px]' : 'max-h-[220px] lg:max-h-[210px]'}`}>
                    <div className="absolute inset-0 overflow-hidden rounded-t-[calc(1.5rem-1px)] bg-[#0E2016] card-gold-sheen">
                      {track.image ? (
                        <>
                          <ClipRevealFrame
                            direction={idx === 0 ? 'left' : idx === 2 ? 'right' : 'up'}
                            delay={idx * 0.07}
                            className="w-full h-full"
                          >
                            <img
                              src={track.image}
                              alt={track.imageAlt}
                              className={`w-full h-full object-cover ${track.objectPosition || 'object-center'} transition-transform duration-700 group-hover:scale-105`}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              decoding="async"
                            />
                          </ClipRevealFrame>
                          {track.badge && (
                            <span className="absolute top-3 right-3 z-20 px-2.5 py-0.5 rounded-full bg-black/65 backdrop-blur-sm border border-white/25 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/95 shadow-sm">
                              {track.badge}
                            </span>
                          )}
                        </>
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#0B1F14] via-[#133221] to-[#08150E] flex flex-col items-center justify-center relative">
                          <div className="w-20 h-20 rounded-full border border-[#DFB76C]/25 flex items-center justify-center -mt-4">
                            <Icon className="w-8 h-8 text-[#DFB76C]/70" />
                          </div>
                          <span className="text-[11px] uppercase tracking-[0.14em] text-[#DFB76C]/70 mt-2">
                            {track.placeholderLabel}
                          </span>
                        </div>
                      )}
                      {track.image && (
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0D2316] via-[#0D2316]/60 to-black/25 pointer-events-none" />
                      )}
                    </div>
                    <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2.5 z-10 tilt-depth-layer">
                      <div className="w-9 h-9 rounded-xl bg-[#0D2316]/90 border border-[#DFB76C]/50 text-[#DFB76C] flex items-center justify-center shadow-md shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#DFB76C] text-on-photo leading-snug">
                        {track.kicker}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <div>
                      <h3 className="heading-card !text-white">
                        {track.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#CBD5E0] mt-1.5 leading-relaxed">
                        {track.subtitle}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-2.5 border-t border-white/10">
                      {track.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-[#E2E8F0] leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#DFB76C] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onOpenEnquiry(track.ctaTarget)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#DFB76C] hover:bg-[#EAC885] text-[#102A1C] text-xs font-bold transition-colors cursor-pointer min-h-[44px] group/btn"
                  >
                    <span>{track.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </motion.button>
                </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};


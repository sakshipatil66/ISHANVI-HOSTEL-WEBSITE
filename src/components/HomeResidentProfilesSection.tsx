import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Briefcase, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { TiltCard } from './TiltCard';
import { MaskedWordReveal, GoldRuleDraw, ClipRevealFrame } from './CinematicReveal';
import {
  BrandedArchitecturalBackdrop,
  type ArchitecturalMotif,
} from './BrandedArchitecturalPanel';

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
    image: '/assets/images/supplied_twin_room_windows.jpg',
    imageAlt: 'Supplied photograph of twin-bed room with two curtained windows, wooden wardrobe, and ceiling fan',
    objectPosition: 'object-center',
    badge: 'Supplied Twin-Bed Room Photo',
    motif: 'arch' as ArchitecturalMotif,
    placeholderKicker: 'Scholars & Aspirants',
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
    image: '',
    imageAlt: '',
    objectPosition: '',
    motif: 'grid' as ArchitecturalMotif,
    placeholderKicker: 'Focused Rest',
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
    imageAlt: 'Showcase collage featuring supplied room photographs from ISHANVI Hostel',
    objectPosition: 'object-[72%_44%]',
    badge: 'Showcase Collage · Supplied Room Photos',
    motif: 'compass' as ArchitecturalMotif,
    placeholderKicker: 'Trusted Care',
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
      <BrandedArchitecturalBackdrop tone="emerald" motif="grid" />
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
            const isTypographicEditorial = !track.image;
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
                  maxTilt={3.2}
                  depth3d={true}
                  className={`w-full rounded-3xl shadow-xl transition-colors duration-300 flex flex-col justify-between group ${
                    isTypographicEditorial
                      ? 'bg-gradient-to-br from-[#FAF5E8] via-[#F3E9D2] to-[#E8D8B5] text-[#102A1C] border border-[#C5A059]/60 hover:border-[#8C6D2D]'
                      : 'bg-[#143322] text-white border border-[#DFB76C]/25 hover:border-[#DFB76C]/65'
                  }`}
                >
                  <div>
                    {isTypographicEditorial ? (
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[calc(1.5rem-1px)] max-h-[220px] lg:max-h-[210px] p-5 sm:p-6 flex flex-col justify-between border-b border-[#C5A059]/35">
                        <div className="flex items-start justify-between gap-3">
                          <span className="font-serif text-5xl sm:text-[3.5rem] leading-none text-[#8C6D2D]/85 tabular-nums select-none">
                            0{idx + 1}
                          </span>
                          <div className="w-9 h-9 rounded-xl bg-[#102A1C] text-[#DFB76C] flex items-center justify-center shadow-sm shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#7A5B1F] block">
                            {track.kicker}
                          </span>
                          <p className="font-serif italic text-lg sm:text-xl text-[#102A1C] leading-snug">
                            Quiet Rest · Reliable Routine
                          </p>
                          <p className="text-[11px] text-[#4A554E]">
                            Single &amp; sharing categories · Confirm on visit
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className={`relative aspect-[16/10] w-full overflow-hidden rounded-t-[calc(1.5rem-1px)] ${idx === 2 ? 'max-h-[220px] md:max-h-[340px] lg:max-h-[210px]' : 'max-h-[220px] lg:max-h-[210px]'}`}>
                        <div className={`w-full h-full overflow-hidden ${idx === 2 ? 'bg-[#F5EFE2]' : 'bg-[#0E2016]'} card-gold-sheen`}>
                          <ClipRevealFrame
                            direction={idx === 0 ? 'left' : 'right'}
                            delay={idx * 0.07}
                            className="w-full h-full"
                          >
                            <img
                              src={track.image}
                              alt={track.imageAlt}
                              className={`w-full h-full ${idx === 2 ? 'object-contain' : `object-cover ${track.objectPosition || 'object-center'}`} transition-transform duration-700 group-hover:scale-105`}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              decoding="async"
                            />
                          </ClipRevealFrame>
                          {track.badge && (
                            <span className="absolute top-2.5 right-2.5 z-20 max-w-[calc(100%-20px)] px-2.5 py-0.5 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/45 text-[9.5px] leading-tight font-semibold uppercase tracking-[0.08em] text-[#FDFBF7] shadow-sm text-center">
                              {track.badge}
                            </span>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0D2316] via-[#0D2316]/52 to-black/15 pointer-events-none" />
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
                    )}

                    <div className="p-5 sm:p-6 space-y-3">
                      <div>
                        <h3 className={`heading-card ${isTypographicEditorial ? '!text-[#102A1C]' : '!text-white'}`}>
                          {track.title}
                        </h3>
                        <p className={`text-xs sm:text-[13px] mt-1.5 leading-relaxed ${isTypographicEditorial ? 'text-[#3F4A43]' : 'text-[#CBD5E0]'}`}>
                          {track.subtitle}
                        </p>
                      </div>

                      <ul className={`space-y-2 pt-2.5 border-t ${isTypographicEditorial ? 'border-[#102A1C]/15' : 'border-white/10'}`}>
                        {track.points.map((point) => (
                          <li
                            key={point}
                            className={`flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed ${isTypographicEditorial ? 'text-[#1F2D24]' : 'text-[#E2E8F0]'}`}
                          >
                            <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isTypographicEditorial ? 'text-[#8C6D2D]' : 'text-[#DFB76C]'}`} />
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
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-colors cursor-pointer min-h-[44px] group/btn ${
                        isTypographicEditorial
                          ? 'bg-[#102A1C] hover:bg-[#1B3F2B] text-[#DFB76C]'
                          : 'bg-[#DFB76C] hover:bg-[#EAC885] text-[#102A1C]'
                      }`}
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


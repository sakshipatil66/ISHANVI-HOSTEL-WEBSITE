import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Camera, ClipboardCheck, Clock, PhoneCall, FileCheck2 } from 'lucide-react';
import { HOSTEL_INFO } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { TiltCard } from './TiltCard';
import { MaskedWordReveal, GoldRuleDraw } from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

interface HomeSafetySectionProps {
  onOpenEnquiry: (roomName?: string) => void;
}

const SECURITY_MEASURES = [
  {
    Icon: ShieldCheck,
    title: '24×7 Guarded Entry Gate',
    desc: 'Monitored entrance access helps ensure only residents and logged guests enter the premises. Please confirm entry protocols during your visit.',
  },
  {
    Icon: Camera,
    title: 'Security Monitoring',
    desc: 'Security supervision across entry points and common hallways supports resident safety day and night.',
  },
  {
    Icon: ClipboardCheck,
    title: 'Visitor Entry Register',
    desc: 'Visitors check in with entry records and scheduled parent visits are coordinated through the admissions desk.',
  },
  {
    Icon: Clock,
    title: 'Structured Gate Policy',
    desc: 'Standard night gate timing promotes quiet rest; extensions for late lectures or work hours are coordinated with prior warden notice.',
  },
];

const ADMISSION_KYC = [
  'Government Photo ID (Aadhaar Card or Passport)',
  'College ID Card or Employer Offer / Work ID',
  'Two recent passport-size photographs',
  'Verified emergency contact details of parents or guardians',
];

export const HomeSafetySection: React.FC<HomeSafetySectionProps> = ({ onOpenEnquiry }) => {
  return (
    <section className="section-space bg-[#FDFBF7] relative overflow-hidden">
      <BrandedArchitecturalBackdrop tone="ivory" motif="compass" />
      <div className="absolute top-12 -left-24 w-80 h-80 bg-[#DFB76C]/10 rounded-full blur-3xl pointer-events-none animate-float-ambient" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center">
          {/* Left: Safety Desk Panel + KYC Checklist */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="lg:col-span-5 space-y-4 perspective-stage"
          >
            <TiltCard maxTilt={2.5} className="rounded-3xl gold-frame-offset">
              <div className="relative z-10 rounded-3xl overflow-hidden border border-[#DFB76C]/35 shadow-xl bg-gradient-to-br from-[#081A10] via-[#102A1C] to-[#0C2115] text-white p-5 sm:p-6 space-y-4">
                <img
                  src="/assets/images/supplied_twin_room_wardrobe_enhanced.jpg"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.16] pointer-events-none select-none"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#081A10]/94 via-[#102A1C]/88 to-[#0C2115]/90 pointer-events-none" />
                <div className="relative z-10 flex items-start justify-between gap-4 border-b border-[#DFB76C]/25 pb-3.5">
                  <div className="space-y-1">
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#DFB76C] block">
                      Entry &amp; Visitor Protocol
                    </span>
                    <p className="font-serif text-lg sm:text-xl font-bold text-white leading-snug">
                      On-Site Warden Support &amp; Visitor Log
                    </p>
                  </div>
                  <span className="font-serif text-3xl sm:text-4xl leading-none text-[#DFB76C] tabular-nums shrink-0 select-none">
                    24/7
                  </span>
                </div>

                <dl className="relative z-10 divide-y divide-white/10 text-xs sm:text-[13px]">
                  <div className="flex items-center justify-between gap-4 py-2">
                    <dt className="text-[#D7D2C6]/80">Entrance Access</dt>
                    <dd className="font-medium text-white text-right">Monitored Entry Gate</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2">
                    <dt className="text-[#D7D2C6]/80">Visitor Screening</dt>
                    <dd className="font-medium text-white text-right">Logged Entry Register</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2">
                    <dt className="text-[#D7D2C6]/80">Standard Night Timing</dt>
                    <dd className="font-medium text-[#DFB76C] text-right tabular-nums">10:00 PM Curfew</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2">
                    <dt className="text-[#D7D2C6]/80">Parent Visits</dt>
                    <dd className="font-medium text-white text-right tabular-nums">{HOSTEL_INFO.visitingHours}</dd>
                  </div>
                </dl>

                <p className="relative z-10 text-[11px] text-[#D7D2C6]/75 pt-0.5">
                  Confirm current CCTV coverage and gate-extension details directly during your campus visit.
                </p>
              </div>
            </TiltCard>

            {/* Resident Onboarding KYC Card */}
            <div className="bg-[#FAF8F5] rounded-2xl p-4 sm:p-5 border border-[#EFEAE1] space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102A1C]">
                <FileCheck2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Resident Onboarding Checklist (KYC)</span>
              </div>
              <ul className="space-y-1.5">
                {ADMISSION_KYC.map((item, idx) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.42, delay: 0.08 + idx * 0.06, ease: LUXURY_EASE }}
                    className="text-xs sm:text-[13px] text-[#4A5568] flex items-start gap-2.5"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[#C5A059] tabular-nums shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: Security Narrative & 4 Protocol Cards */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="space-y-2.5"
            >
              <div className="kicker-label">
                <span className="w-5 h-[1.5px] bg-[#C5A059]" />
                <span>SAFETY &amp; SECURITY</span>
              </div>
              <h2 className="heading-section text-[#102A1C]">
                <MaskedWordReveal
                  text="Built for Resident Protection & Family Reassurance"
                  delay={0.05}
                  stagger={0.04}
                />
              </h2>
              <GoldRuleDraw widthClass="w-20" delay={0.22} />
              <p className="text-lead">
                Whether parents live across Maharashtra or outside the state, ISHANVI maintains clear physical security, documented visitor checks, and approachable on-site supervision.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-b border-[#DFD6C3] divide-y sm:divide-y-0 divide-[#DFD6C3]">
              {SECURITY_MEASURES.map(({ Icon, title, desc }, idx) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.48, delay: idx * 0.06, ease: LUXURY_EASE }}
                  className={`relative overflow-hidden py-5 sm:py-6 px-1 sm:px-5 space-y-2.5 group transition-colors hover:bg-[#F5EFE2]/55 ${
                    idx % 2 === 1 ? 'sm:border-l sm:border-[#DFD6C3]' : ''
                  } ${idx >= 2 ? 'sm:border-t sm:border-[#DFD6C3]' : ''}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#DFB76C] via-[#DFB76C] to-transparent scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#102A1C] text-[#DFB76C] flex items-center justify-center shrink-0 group-hover:bg-[#1B3B2B] transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-serif text-lg font-semibold text-[#C5A059]/75 tabular-nums select-none">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="heading-card text-sm sm:text-base text-[#102A1C] pt-1">{title}</h3>
                  <p className="text-body-sm text-[#4A5568] leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, delay: 0.16, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#EFEAE1]"
            >
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#102A1C]">
                <div className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>
                    Warden Desk:{' '}
                    <a
                      href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
                      className="font-bold hover:text-[#8C6D2D] transition-colors"
                    >
                      {HOSTEL_INFO.phonePrimary}
                    </a>
                  </span>
                </div>
                <span className="text-[#5B6676] text-xs">
                  Visiting Hours: <strong className="text-[#102A1C]">{HOSTEL_INFO.visitingHours}</strong>
                </span>
              </div>

              <button
                type="button"
                onClick={() => onOpenEnquiry('Safety & Parent Visit Enquiry')}
                className="text-xs font-bold text-[#8C6D2D] hover:text-[#102A1C] transition-colors cursor-pointer"
              >
                Schedule a Family Walkthrough →
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

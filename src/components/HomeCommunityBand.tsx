import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Compass, Sparkles, Sun, Users } from 'lucide-react';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import {
  GoldRuleDraw,
  MaskedWordReveal,
  MagneticButton,
  ClipRevealFrame,
} from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

interface HomeCommunityBandProps {
  onExploreRooms: () => void;
  onOpenEnquiry: (roomName?: string) => void;
}

const COMMUNITY_STORIES = [
  {
    id: 'everyday-calm',
    eyebrow: 'Personal Calm',
    title: 'Restful Corner for Everyday Routine',
    description:
      'Daylit spaces and uncluttered room layouts help students transition easily from morning lectures to quiet evening study.',
    Icon: Sun,
  },
  {
    id: 'shared-focus',
    eyebrow: 'Shared Study',
    title: 'Side-by-Side Academic Focus',
    description:
      'Twin-sharing setups keep individual beds distinct so peers can settle comfortably while feeling at home in Pune.',
    Icon: Compass,
  },
  {
    id: 'community-evening',
    eyebrow: 'Life Beyond the Room',
    title: 'Breathable Shared Moments',
    description:
      'Outside study hours, calm shared areas and a welcoming peer community turn a stay in Ambegaon Bk into a supportive home base.',
    Icon: Users,
  },
];

export const HomeCommunityBand: React.FC<HomeCommunityBandProps> = ({
  onExploreRooms,
  onOpenEnquiry,
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="home-life-beyond"
      className="section-space bg-[#0B1F14] text-white relative overflow-hidden scroll-mt-24"
    >
      <BrandedArchitecturalBackdrop tone="emerald" motif="grid" className="opacity-45" />
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#DFB76C]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-7 sm:space-y-8">
        {/* Section Header */}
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
              <span>LIFE BEYOND THE ROOM</span>
            </div>
            <h2 className="heading-section text-[#FDFBF7]">
              <MaskedWordReveal
                text="Everyday Comfort &"
                delay={0.04}
                stagger={0.045}
              />{' '}
              <MaskedWordReveal
                text="Shared Community"
                delay={0.18}
                stagger={0.045}
                wordClassName="italic font-normal text-[#DFB76C]"
              />
            </h2>
            <GoldRuleDraw tone="dark" widthClass="w-20" delay={0.26} />
          </div>

          <p className="inline-flex items-center gap-2 text-xs text-[#DFB76C] font-semibold tracking-[0.06em] shrink-0">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Dual angle diptych · Supplied room photos</span>
          </p>
        </motion.div>

        {/* Full-Impact Dual Photo Diptych + Hairline Editorial Chapters (Zero Empty Filler Box) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Full-Bleed Dual Genuine Photograph Diptych */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.62, ease: LUXURY_EASE }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4"
          >
            <figure className="sm:col-span-12 relative rounded-[22px] overflow-hidden border border-[#DFB76C]/35 shadow-2xl bg-[#07170E] group">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <ClipRevealFrame direction="left" className="w-full h-full">
                  <img
                    src="/assets/images/supplied_twin_room_wardrobe_enhanced.jpg"
                    alt="Supplied photograph of twin-bed room with mirrored wooden wardrobe and parallel beds"
                    className="w-full h-full object-cover object-[30%_center] transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                </ClipRevealFrame>
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#07170E]/82 via-[#07170E]/25 to-transparent pointer-events-none" />
                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-sm bg-[#07170E]/86 backdrop-blur-sm border border-[#DFB76C]/42 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FDFBF7]">
                  Twin-Bed Room · Wardrobe Angle
                </span>
                <figcaption className="absolute bottom-3.5 left-4 right-4 font-serif text-lg sm:text-xl text-white">
                  Practical Twin-Sharing Order &amp; Mirrored Storage
                </figcaption>
              </div>
            </figure>

            <figure className="sm:col-span-7 relative rounded-[18px] overflow-hidden border border-[#DFB76C]/30 shadow-xl bg-[#07170E] group">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/assets/images/supplied_twin_room_windows_enhanced.jpg"
                  alt="Supplied photograph of twin-bed room with natural daylight from two curtained windows"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#07170E]/75 to-transparent pointer-events-none" />
                <figcaption className="absolute bottom-2.5 left-3.5 right-3.5 text-[11px] font-medium text-[#FDFBF7]">
                  Daylight Windows Angle · Supplied Photo
                </figcaption>
              </div>
            </figure>

            <figure className="sm:col-span-5 relative rounded-[18px] overflow-hidden border border-[#DFB76C]/30 shadow-xl bg-[#07170E] group">
              <div className="relative aspect-[16/10] sm:aspect-auto sm:h-full w-full overflow-hidden">
                <img
                  src="/assets/images/hero_slide_flyer_clean.jpg"
                  alt="Showcase collage featuring supplied twin-bed room photographs at ISHANVI Hostel"
                  className="w-full h-full object-cover object-[76%_center] transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#07170E]/75 to-transparent pointer-events-none" />
                <figcaption className="absolute bottom-2.5 left-3 right-3 text-[10.5px] font-medium text-[#FDFBF7] pointer-events-none">
                  Showcase Collage · Supplied Photos
                </figcaption>
              </div>
            </figure>
          </motion.div>

          {/* Right: 3 Structured Editorial Chapter Rows */}
          <div className="lg:col-span-5 divide-y divide-[#DFB76C]/22 border-t border-b border-[#DFB76C]/22 flex flex-col justify-between">
            {COMMUNITY_STORIES.map(({ id, eyebrow, title, description, Icon }, idx) => (
              <motion.article
                key={id}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: LUXURY_EASE }}
                className="py-4 sm:py-5 flex items-start gap-4 text-left group hover:bg-white/[0.03] px-2 transition-colors"
              >
                <div className="flex flex-col items-center gap-1.5 shrink-0 pt-0.5">
                  <span className="font-serif text-3xl leading-none text-[#DFB76C] tabular-nums">
                    0{idx + 1}
                  </span>
                  <Icon className="w-4 h-4 text-[#DFB76C]/75" aria-hidden="true" />
                </div>
                <div className="space-y-1.5 min-w-0">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#DFB76C] block">
                    {eyebrow}
                  </span>
                  <h3 className="font-serif text-xl sm:text-[1.35rem] font-bold text-white group-hover:text-[#DFB76C] transition-colors">
                    {title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] text-[#DCE5DF] leading-relaxed">
                    {description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Seamless Edge-to-Edge Gold-Ruled Comparison Bridge (No Floating Box) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="pt-8 border-t border-[#DFB76C]/35 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-1.5 max-w-2xl text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFB76C]">
              Find Your Ideal Living Space
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FDFBF7] leading-snug">
              Compare Single, Double &amp; Premium Rooms Side by Side
            </h3>
            <p className="text-xs sm:text-sm text-[#D7E0DA]">
              Review occupancy, study desk setup, and storage categories before scheduling your in-person walkthrough near ISMS Sankalp.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <MagneticButton>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onExploreRooms}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#DFB76C] via-[#E8C680] to-[#DFB76C] text-[#07170E] text-xs sm:text-sm font-bold shadow-[0_6px_22px_rgba(223,183,108,0.28)] cursor-pointer min-h-[44px] group"
              >
                <span>Compare Rooms</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </MagneticButton>
            <button
              type="button"
              onClick={() => onOpenEnquiry('Campus Visit')}
              className="px-5 py-3 min-h-[44px] rounded-full border border-[#DFB76C]/50 hover:border-[#DFB76C] text-xs sm:text-sm font-semibold text-[#FDFBF7] hover:bg-white/10 transition-colors cursor-pointer"
            >
              Book a Visit
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

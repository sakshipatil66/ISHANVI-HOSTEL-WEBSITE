import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Compass, Sparkles, Sun, Users } from 'lucide-react';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { TiltCard } from './TiltCard';
import {
  GoldRuleDraw,
  MaskedWordReveal,
  MagneticButton,
} from './CinematicReveal';
import {
  BrandedArchitecturalBackdrop,
  BrandedArchitecturalPanel,
  type ArchitecturalMotif,
} from './BrandedArchitecturalPanel';

interface HomeCommunityBandProps {
  onExploreRooms: () => void;
  onOpenEnquiry: (roomName?: string) => void;
}

const COMMUNITY_STORIES: Array<{
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  motif: ArchitecturalMotif;
  tone: 'emerald' | 'deep';
  Icon: typeof Sun;
  image?: string;
  imageAlt?: string;
  badge?: string;
}> = [
  {
    id: 'everyday-calm',
    eyebrow: 'Personal Calm',
    title: 'Restful Corner for Everyday Routine',
    description:
      'Daylit spaces and uncluttered room layouts help students transition easily from morning lectures to quiet evening study.',
    motif: 'arch',
    tone: 'emerald',
    Icon: Sun,
    image: '/assets/images/supplied_twin_room_windows.jpg',
    imageAlt: 'Supplied photograph of twin-bed room with wooden wardrobe and two curtained windows',
    badge: 'Supplied Twin-Bed Room Photo',
  },
  {
    id: 'shared-focus',
    eyebrow: 'Shared Study',
    title: 'Side-by-Side Academic Focus',
    description:
      'Twin-sharing setups keep individual beds distinct so peers can settle comfortably while feeling at home in Pune.',
    motif: 'grid',
    tone: 'deep',
    Icon: Compass,
    image: '/assets/images/supplied_twin_room_wardrobe.jpg',
    imageAlt: 'Supplied photograph of twin-bed room with mirrored wooden wardrobe and parallel beds',
    badge: 'Supplied Twin-Bed Room Photo',
  },
  {
    id: 'community-evening',
    eyebrow: 'Life Beyond the Room',
    title: 'Breathable Shared Moments',
    description:
      'Outside study hours, calm shared areas and a welcoming peer community turn a stay in Ambegaon Bk into a supportive home base.',
    motif: 'horizon',
    tone: 'emerald',
    Icon: Users,
  },
];

export const HomeCommunityBand: React.FC<HomeCommunityBandProps> = ({
  onExploreRooms,
  onOpenEnquiry,
}) => {
  return (
    <section
      id="home-life-beyond"
      className="section-space bg-[#0B1F14] text-white relative overflow-hidden scroll-mt-24"
    >
      <BrandedArchitecturalBackdrop tone="emerald" motif="grid" />
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#DFB76C]/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#1B3B2B]/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8 sm:space-y-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4"
        >
          <div className="max-w-2xl space-y-2">
            <div className="kicker-label text-[#DFB76C]">
              <span className="w-5 h-[1.5px] bg-[#DFB76C]" />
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
            <p className="text-lead !text-[#EAE3D2]/85">
              A grounded hostel experience blends personal quiet, practical upkeep, and respectful shared living—confirm exact common spaces and arrangements during your visit.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-xs text-[#DFB76C] font-semibold tracking-[0.06em] shrink-0">
            <Sparkles className="w-4 h-4" />
            <span>Supplied twin-bed room photos · Verify on visit</span>
          </div>
        </motion.div>

        {/* 3 Editorial Storytelling Cards (2 genuine photos + 1 architectural panel) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 perspective-stage">
          {COMMUNITY_STORIES.map(({ id, eyebrow, title, description, motif, tone, Icon, image, imageAlt, badge }, idx) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: LUXURY_EASE }}
              className="flex"
            >
              <TiltCard
                maxTilt={3.2}
                depth3d={true}
                className="w-full rounded-3xl bg-[#112D1E] border border-[#DFB76C]/25 hover:border-[#DFB76C]/70 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col group"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[calc(1.5rem-1px)] bg-[#07170E] card-gold-sheen">
                  {image ? (
                    <>
                      <img
                        src={image}
                        alt={imageAlt || title}
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/55 via-transparent to-transparent pointer-events-none" />
                      {badge && (
                        <span className="absolute top-3 right-3 z-20 px-2.5 py-0.5 rounded-full bg-[#07170E]/85 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.08em] text-[#FDFBF7] pointer-events-none max-w-[calc(100%-24px)] leading-tight text-center">
                          {badge}
                        </span>
                      )}
                    </>
                  ) : (
                    <div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.03]">
                      <BrandedArchitecturalPanel
                        motif={motif}
                        Icon={Icon}
                        kicker={eyebrow}
                        subtitle="Confirm shared areas on visit"
                        tone={tone}
                        compact
                      />
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col space-y-2.5 tilt-depth-layer-sm text-left">
                  <div className="flex items-center gap-2 text-[#DFB76C]">
                    <span className="font-serif italic text-sm text-[#DFB76C]/85 pr-1 border-r border-[#DFB76C]/35 leading-none">
                      {idx === 0 ? 'I' : idx === 1 ? 'II' : 'III'}
                    </span>
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em]">
                      {eyebrow}
                    </span>
                  </div>
                  <h3 className="heading-card text-lg !text-white group-hover:!text-[#DFB76C] transition-colors">
                    {title}
                  </h3>
                  <p className="text-body-sm !text-[#EAE3D2]/80 leading-relaxed">
                    {description}
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Compact Comparison Bridge Strip: Home -> Rooms */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="rounded-3xl bg-[#FDFBF7] text-[#102A1C] p-5 sm:p-7 border border-[#DFB76C]/35 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
        >
          <div className="space-y-1 max-w-2xl text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#856626]">
              Find Your Ideal Living Space
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#102A1C]">
              Compare Single, Double &amp; Premium Rooms Side by Side
            </h3>
            <p className="text-xs sm:text-sm text-[#4A5568]">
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
                className="btn-primary group card-gold-sheen cursor-pointer"
              >
                <span>Compare Rooms</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </MagneticButton>
            <button
              type="button"
              onClick={() => onOpenEnquiry('Campus Visit')}
              className="px-5 py-3 min-h-[44px] rounded-full border border-[#102A1C]/25 hover:border-[#102A1C] text-xs font-semibold text-[#102A1C] hover:bg-[#F4EFE6] transition-colors cursor-pointer"
            >
              Book a Visit
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

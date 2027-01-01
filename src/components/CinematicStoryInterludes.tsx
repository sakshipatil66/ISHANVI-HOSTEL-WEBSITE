import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, MapPin, Compass, CheckCircle2 } from 'lucide-react';
import { HOSTEL_INFO } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { TiltCard } from './TiltCard';
import {
  ParallaxFrame,
  ParallaxDepthOffset,
  ClipRevealFrame,
  CameraTrackFrame,
  CinemaIrisReveal,
  MaskedWordReveal,
  CharacterReveal,
  GoldRuleDraw,
  MagneticButton,
  EditorialDivider,
} from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';
import { CinematicVideo } from './CinematicVideo';



/**
 * A. The ISHANVI Experience — Full-width dark-emerald editorial diptych
 * featuring opposing scroll-linked parallax image panels, film-style word
 * reveals, and a seamless dissolve into HomeResidentProfilesSection (#102A1C).
 */
export const TheIshanviExperienceInterlude: React.FC<{
  onOpenEnquiry: (subject?: string) => void;
}> = ({ onOpenEnquiry }) => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="ishanvi-experience-heading"
      className="relative bg-gradient-to-b from-[#0A1D12] via-[#0D2317] to-[#102A1C] text-[#EFEAE1] pt-9 pb-6 sm:pt-11 sm:pb-8 lg:pt-12 lg:pb-9 overflow-hidden"
    >
      {/* Calm static ambient warmth (leaves kinetic sunbeams exclusive to Hero) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 58% 48% at 16% 24%, rgba(223,183,108,0.08), transparent 72%), radial-gradient(ellipse 46% 42% at 86% 80%, rgba(223,183,108,0.06), transparent 72%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Header matching homepage kicker cadence */}
        <div className="max-w-2xl mx-auto text-center space-y-2.5 sm:space-y-3 mb-8 sm:mb-10">
          <div className="kicker-label justify-center text-[#DFB76C]">
            <span className="w-5 h-[1.5px] bg-[#DFB76C]" />
            <span>THE ISHANVI EXPERIENCE</span>
            <span className="w-5 h-[1.5px] bg-[#DFB76C]" />
          </div>
          <h2
            id="ishanvi-experience-heading"
            className="heading-section text-white"
          >
            <MaskedWordReveal text="Quiet Architecture," delay={0.04} stagger={0.05} />{' '}
            <span className="italic font-normal text-[#DFB76C]">
              <MaskedWordReveal text="Designed for Calm Living" delay={0.18} stagger={0.045} />
            </span>
          </h2>
          <GoldRuleDraw widthClass="w-20" align="center" tone="dark" delay={0.28} />
          <p className="text-sm sm:text-base text-[#D7D2C6] leading-relaxed">
            Every stay at ISHANVI is shaped around stillness, light, and daily order — giving students and working professionals a composed environment close to Ambegaon Bk&apos;s campuses.
          </p>
        </div>

        {/* Opposing Layered Editorial Composition — Genuine Photo Leads (7/5 Split) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-center perspective-stage">
          {/* Left Dominant Genuine Supplied Photograph (7 Columns) */}
          <ParallaxDepthOffset offset={-10} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: prefersReduced ? 0 : -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.68, ease: LUXURY_EASE }}
            >
              <TiltCard maxTilt={2.2} className="rounded-3xl gold-frame-offset">
                <figure className="relative z-10 w-full rounded-3xl overflow-hidden border border-[#DFB76C]/35 shadow-2xl bg-[#07170E]">
                  <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden card-gold-sheen">
                    <ClipRevealFrame direction="left" className="absolute inset-0 w-full h-full">
                      <CameraTrackFrame panX={10} scale={1.06} className="absolute inset-0 w-full h-full">
                        <CinematicVideo
                          slotId="HOME_INTRO_BRAND_FILM"
                          className="w-full h-full"
                          kenBurns={true}
                          kenBurnsVariant="a"
                          showPlaybackToggle={true}
                          allowMobileTapToPlay={true}
                        />
                      </CameraTrackFrame>
                    </ClipRevealFrame>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/58 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#FDFBF7] pointer-events-none">
                      Motion Film · Supplied Room Photos
                    </span>
                  </div>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-2.5 bg-[#081910] border-t border-[#DFB76C]/20 text-[11px] text-[#EAE3D2]/85">
                    <span className="font-medium text-[#DFB76C]">Twin-Bed Room · Wardrobe &amp; Daylight Film</span>
                    <span className="text-[#D7D2C6]/75">Ambegaon Bk · Pune 411066</span>
                  </figcaption>
                </figure>
              </TiltCard>
            </motion.div>
          </ParallaxDepthOffset>

          {/* Right Editorial Manifesto Column (5 Columns) — Replaces Repetitive Green Box */}
          <ParallaxDepthOffset offset={10} className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: prefersReduced ? 0 : 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.68, delay: 0.08, ease: LUXURY_EASE }}
              className="space-y-5 text-left"
            >
              <div className="flex items-end gap-4 border-b border-[#DFB76C]/25 pb-4">
                <span className="font-serif text-5xl sm:text-6xl font-normal leading-none text-[#DFB76C] tabular-nums select-none">
                  01
                </span>
                <div className="space-y-1 pb-0.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFB76C] block">
                    ISHANVI Atmosphere
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white leading-snug">
                    Evening Stillness &amp; Composed Order
                  </h3>
                </div>
              </div>

              <p className="font-serif italic text-lg sm:text-xl leading-relaxed text-[#F5EFE2]">
                &ldquo;A calm residential rhythm rather than a crowded dormitory — shaped for focus by day and quiet rest by night.&rdquo;
              </p>

              <p className="text-xs sm:text-sm text-[#D7D2C6] leading-relaxed">
                Thoughtful daylighting, quiet corridors, and well-kept shared spaces support students and working professionals near ISMS Sankalp. Exact room layouts and furnishings are confirmed in person during your campus visit.
              </p>

              {/* Hairline Specification Ledger */}
              <div className="divide-y divide-white/12 border-t border-b border-white/12 text-xs sm:text-[13px]">
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <span className="text-[#D7D2C6]/80">Living Rhythm</span>
                  <span className="font-medium text-white text-right">Study · Rest · Order</span>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <span className="text-[#D7D2C6]/80">Visiting Hours</span>
                  <span className="font-medium text-[#DFB76C] text-right tabular-nums">{HOSTEL_INFO.visitingHours}</span>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <span className="text-[#D7D2C6]/80">Walkthrough Policy</span>
                  <span className="font-medium text-white text-right">Actual spaces shown on visit</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry('Campus Walkthrough Enquiry')}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#DFB76C] hover:text-white transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C] rounded-md py-2 min-h-[44px]"
                >
                  <span>Arrange a Personal Visit</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          </ParallaxDepthOffset>
        </div>

        {/* Quiet hairline transition separating emerald scenes */}
        <EditorialDivider tone="dark" className="pt-6 sm:pt-8 opacity-75" />
      </div>
    </section>
  );
};

/**
 * B. A Place to Feel at Home — Asymmetric 3-image editorial composition pairing
 * the genuine Single Room photograph (unmistakably badged) with two distinct,
 * non-repeated illustrative concept panels.
 */
export const APlaceToFeelAtHomeBand: React.FC<{
  onExploreRooms: () => void;
}> = ({ onExploreRooms }) => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="feel-at-home-heading"
      className="relative ivory-editorial-band py-8 sm:py-10 lg:py-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-11 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.62, ease: LUXURY_EASE }}
            className="lg:col-span-5 space-y-3.5 text-left"
          >
            <div className="kicker-label">
              <span className="w-5 h-[1.5px] bg-[#C5A059]" />
              <span>A PLACE TO FEEL AT HOME</span>
            </div>
            <h2
              id="feel-at-home-heading"
              className="heading-section text-[#102A1C]"
            >
              <MaskedWordReveal text="Familiar Warmth" delay={0.04} stagger={0.05} />
              <br />
              <span className="italic font-normal text-[#856626]">
                <MaskedWordReveal text="Away From Home" delay={0.18} stagger={0.05} />
              </span>
            </h2>
            <GoldRuleDraw widthClass="w-20" delay={0.28} />
            <p className="text-lead text-[#4A5568]">
              From clean, furnished rooms ready for everyday study to quiet morning corners bathed in natural light, ISHANVI balances privacy with a dependable sense of belonging.
            </p>
            <div className="space-y-2 pt-0.5 text-xs sm:text-sm text-[#3F4A43]">
              <p className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-2 w-3.5 h-[1.5px] bg-[#C5A059] shrink-0" />
                <span>Supplied room collage paired with clear, visit-first transparency.</span>
              </p>
              <p className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-2 w-3.5 h-[1.5px] bg-[#C5A059] shrink-0" />
                <span>Walking distance from ISMS Sankalp Business School, Ambegaon Bk, Pune.</span>
              </p>
            </div>
            <div className="pt-1.5">
              <MagneticButton>
                <button
                  type="button"
                  onClick={onExploreRooms}
                  className="btn-primary group cursor-pointer"
                >
                  <span>Explore All Rooms</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right Asymmetric 3-Image Floating Composition */}
          <div className="lg:col-span-7 relative perspective-stage">
            <div className="grid grid-cols-12 gap-3.5 sm:gap-5 items-end">
              {/* Primary Supplied Showcase Collage */}
              <ParallaxDepthOffset offset={-8} className="col-span-12 sm:col-span-7">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.65, ease: LUXURY_EASE }}
                >
                  <TiltCard maxTilt={3} className="rounded-3xl gold-frame-offset">
                    <div className="relative z-10 aspect-[4/3] w-full rounded-3xl overflow-hidden border-[3px] border-white shadow-xl bg-[#FAF8F5] ring-1 ring-[#102A1C]/12 card-gold-sheen">
                      <CinemaIrisReveal className="absolute inset-0 w-full h-full" initialScale={1.07}>
                        <ParallaxFrame offset={10} className="absolute inset-0 w-full h-full">
                          <img
                            src="/assets/images/hero_slide_flyer_clean.jpg"
                            alt="Showcase collage featuring supplied room photographs from ISHANVI Hostel"
                            className="w-full h-full object-cover object-[72%_center]"
                            loading="lazy"
                            decoding="async"
                          />
                        </ParallaxFrame>
                      </CinemaIrisReveal>
                      <span className="absolute bottom-2.5 left-2.5 z-20 inline-flex items-center gap-1.5 max-w-[calc(100%-20px)] px-2.5 py-1 rounded-full bg-white/95 border border-[#102A1C]/20 text-[10px] leading-tight font-bold uppercase tracking-[0.07em] text-[#102A1C] shadow-md pointer-events-none">
                        <CheckCircle2 className="w-3 h-3 text-[#102A1C] shrink-0" aria-hidden="true" />
                        <span>Showcase Collage · Supplied Room Photos</span>
                      </span>
                    </div>
                  </TiltCard>
                </motion.div>
              </ParallaxDepthOffset>

              {/* Stacked Genuine Supplied Room Detail Plates */}
              <div className="col-span-12 sm:col-span-5 grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-1 gap-3.5 sm:gap-4">
                <ParallaxDepthOffset offset={12}>
                  <motion.div
                    initial={{ opacity: 0, y: prefersReduced ? 0 : 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.6, delay: 0.08, ease: LUXURY_EASE }}
                  >
                    <TiltCard maxTilt={3.2} className="rounded-2xl">
                      <figure className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border-2 border-white shadow-lg bg-[#0B2216] group">
                        <ClipRevealFrame direction="right" delay={0.08} className="absolute inset-0 w-full h-full">
                          <img
                            src="/assets/images/supplied_twin_room_windows_enhanced.jpg"
                            alt="Daylight twin-bed room windows angle at ISHANVI Hostel"
                            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                            decoding="async"
                          />
                        </ClipRevealFrame>
                        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#07170E]/82 to-transparent pointer-events-none" />
                        <figcaption className="absolute bottom-2.5 left-3 right-3 text-[10.5px] font-semibold tracking-[0.06em] text-[#FDFBF7] pointer-events-none">
                          Natural Daylight &amp; Ventilation
                        </figcaption>
                      </figure>
                    </TiltCard>
                  </motion.div>
                </ParallaxDepthOffset>

                <ParallaxDepthOffset offset={6}>
                  <motion.div
                    initial={{ opacity: 0, y: prefersReduced ? 0 : 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.6, delay: 0.16, ease: LUXURY_EASE }}
                  >
                    <TiltCard maxTilt={3.2} className="rounded-2xl">
                      <figure className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border-2 border-white shadow-lg bg-[#0B2216] group">
                        <ClipRevealFrame direction="right" delay={0.14} className="absolute inset-0 w-full h-full">
                          <img
                            src="/assets/images/supplied_twin_room_wardrobe_enhanced.jpg"
                            alt="Twin-bed room mirrored wooden wardrobe and parallel beds at ISHANVI Hostel"
                            className="w-full h-full object-cover object-[30%_center] transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                            decoding="async"
                          />
                        </ClipRevealFrame>
                        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#07170E]/82 to-transparent pointer-events-none" />
                        <figcaption className="absolute bottom-2.5 left-3 right-3 text-[10.5px] font-semibold tracking-[0.06em] text-[#FDFBF7] pointer-events-none">
                          Wooden Wardrobe &amp; Parallel Beds
                        </figcaption>
                      </figure>
                    </TiltCard>
                  </motion.div>
                </ParallaxDepthOffset>
              </div>
            </div>

            <p className="mt-3 text-left sm:text-right image-source-note">
              Supplied room collage and twin-bed room angles shown · Confirm exact room unit on visit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * E. A Closer Look — Full-bleed poetic architectural interlude giving the
 * homepage a focused cinema breath and dissolving directly into GallerySection (#102A1C).
 */
export const ACloserLookInterlude: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="closer-look-heading"
      className="relative w-full py-9 sm:py-12 lg:py-14 overflow-hidden bg-[#0D2417] text-white"
    >
      <BrandedArchitecturalBackdrop tone="emerald" motif="arch" className="opacity-65" />
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 52% 62% at 24% 48%, rgba(223,183,108,0.14), transparent 72%)',
        }}
        className={`absolute inset-0 pointer-events-none ${prefersReduced ? '' : 'animate-veil-drift'}`}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Cinema Quote */}
          <div className="lg:col-span-5 text-center lg:text-left space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, ease: LUXURY_EASE }}
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFB76C]"
            >
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>A Closer Look</span>
            </motion.div>

            <h2
              id="closer-look-heading"
              className="font-serif text-2xl sm:text-3xl lg:text-[2.35rem] font-normal italic leading-[1.24] text-[#FDFBF7]"
            >
              <MaskedWordReveal
                text="Space to focus deeply, rest soundly, and step into each day with quiet confidence."
                delay={0.08}
                stagger={0.032}
              />
            </h2>

            <GoldRuleDraw
              widthClass="w-20"
              align="left"
              tone="dark"
              delay={0.28}
              className="mx-auto lg:mx-0"
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, delay: 0.24, ease: LUXURY_EASE }}
              className="text-xs sm:text-sm text-[#D7D2C6] leading-relaxed max-w-md mx-auto lg:mx-0"
            >
              Daylit interiors and calm residential order near ISMS Sankalp Business School — Ambegaon Bk, Pune.
            </motion.p>
          </div>

          {/* Right Vivid Unobstructed Cinema Reel Frame */}
          <motion.div
            initial={{ opacity: 0, x: prefersReduced ? 0 : 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="lg:col-span-7 perspective-stage"
          >
            <TiltCard maxTilt={2.2} className="rounded-3xl gold-frame-offset">
              <figure className="relative z-10 rounded-3xl overflow-hidden border border-[#DFB76C]/45 shadow-2xl bg-[#07170E]">
                <div className="relative aspect-[16/9] w-full overflow-hidden card-gold-sheen">
                  <CinematicVideo
                    slotId="HOME_HOSTEL_EXPERIENCE"
                    kenBurns={true}
                    kenBurnsVariant="b"
                    showPlaybackToggle={true}
                    allowMobileTapToPlay={true}
                    className="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/45 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#FDFBF7] pointer-events-none">
                    Motion Film · Supplied Daylight Room
                  </span>
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-2.5 bg-[#081910] border-t border-[#DFB76C]/20 text-[11px] text-[#EAE3D2]/85">
                  <span className="font-medium text-[#DFB76C]">Widescreen Interior Study</span>
                  <span className="text-[#D7D2C6]/75">Rendered from supplied twin-bed room photo</span>
                </figcaption>
              </figure>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/**
 * F. Final Cinematic Closing — Quiet dark-emerald twilight epilogue echoing
 * the opening courtyard mood and flowing straight into Footer (#0E2016)
 * without duplicating BottomCtaSection's phone & address strip.
 */
export const CinematicClosingScene: React.FC<{
  onOpenEnquiry: (subject?: string) => void;
}> = ({ onOpenEnquiry }) => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="cinematic-closing-heading"
      className="relative bg-gradient-to-b from-[#081A10] via-[#0B1F14] to-[#0E2016] text-[#EFEAE1] py-9 sm:py-12 overflow-hidden"
    >
      <BrandedArchitecturalBackdrop tone="emerald" motif="compass" className="opacity-55" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Vivid Showcase Film Plate */}
          <motion.div
            initial={{ opacity: 0, x: prefersReduced ? 0 : -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl overflow-hidden border border-[#DFB76C]/40 shadow-2xl bg-[#07170E]">
              <div className="relative aspect-[16/9] w-full overflow-hidden card-gold-sheen">
                <CinematicVideo
                  slotId="CONTACT_CINEMATIC_CLOSING"
                  kenBurns={true}
                  kenBurnsVariant="b"
                  objectPosition="object-[68%_center]"
                  showPlaybackToggle={true}
                  allowMobileTapToPlay={true}
                  className="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/42 via-transparent to-transparent pointer-events-none" />
                <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-semibold uppercase tracking-[0.09em] text-[#FDFBF7] pointer-events-none">
                  Showcase Collage Film
                </span>
              </div>
              <div className="px-4 sm:px-5 py-2.5 bg-[#081910] border-t border-[#DFB76C]/20 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#EAE3D2]/85">
                <span className="text-[#DFB76C] font-medium">Near ISMS Sankalp · Ambegaon Bk</span>
                <span className="tabular-nums">{HOSTEL_INFO.visitingHours}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Epilogue Narrative */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-4 sm:space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFB76C]">
              <CharacterReveal text="Begin Your Next Chapter" delay={0.04} stagger={0.018} />
            </p>

            <h2
              id="cinematic-closing-heading"
              className="font-serif text-2xl sm:text-4xl lg:text-[2.5rem] font-bold leading-[1.16] text-white"
            >
              <MaskedWordReveal text="Experience ISHANVI" delay={0.04} stagger={0.055} />{' '}
              <span className="italic font-normal text-[#DFB76C]">
                <MaskedWordReveal text="In Person" delay={0.18} stagger={0.055} />
              </span>
            </h2>

            <GoldRuleDraw widthClass="w-20" align="left" tone="dark" delay={0.26} className="mx-auto lg:mx-0" />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, delay: 0.18, ease: LUXURY_EASE }}
              className="text-sm sm:text-base text-[#D7D2C6] leading-relaxed max-w-lg mx-auto lg:mx-0"
            >
              Walk through available Single, Double / Sharing, and Premium rooms, meet the warden, and experience the calm atmosphere firsthand near ISMS Sankalp Business School.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, delay: 0.24, ease: LUXURY_EASE }}
              className="pt-1 flex flex-col sm:flex-row items-center lg:items-center justify-center lg:justify-start gap-3 sm:gap-5"
            >
              <MagneticButton>
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onOpenEnquiry('Campus Visit')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#DFB76C] via-[#E8C680] to-[#DFB76C] text-[#051009] text-xs sm:text-sm font-bold shadow-[0_6px_22px_rgba(223,183,108,0.28)] hover:shadow-[0_10px_28px_rgba(223,183,108,0.4)] transition-shadow cursor-pointer min-h-[44px] group card-gold-sheen"
                >
                  <span>Schedule a Campus Visit</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </motion.button>
              </MagneticButton>

              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-[#CBD5E0]/90">
                <MapPin className="w-3.5 h-3.5 text-[#DFB76C] shrink-0" aria-hidden="true" />
                <span>{HOSTEL_INFO.phonePrimary}</span>
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Quiet end-credits horizon hairline flowing directly into Footer */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#DFB76C]/35 to-transparent pointer-events-none"
      />
    </section>
  );
};

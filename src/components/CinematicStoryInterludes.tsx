import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, MapPin, Compass, CheckCircle2 } from 'lucide-react';
import courtyardTwilightImg from '../assets/images/editorial_courtyard_twilight_1797999884661.jpg';
import readingCorridorImg from '../assets/images/editorial_reading_corridor_1797999888079.jpg';
import windowLightStudyImg from '../assets/images/editorial_window_light_study_1797999887245.jpg';
import eveningArchwayImg from '../assets/images/editorial_evening_archway_1797999888470.jpg';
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
  GoldRuleDraw,
  MagneticButton,
  CinematicBackdrop,
  EditorialDivider,
} from './CinematicReveal';

interface ConceptBadgeProps {
  label: string;
  positionClass?: string;
}

const ConceptBadge: React.FC<ConceptBadgeProps> = ({
  label,
  positionClass = 'bottom-2.5 right-2.5',
}) => (
  <span
    className={`absolute ${positionClass} z-20 inline-block max-w-[calc(100%-20px)] px-2.5 py-0.5 rounded-full bg-[#07170E]/82 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] leading-tight font-medium uppercase tracking-[0.09em] text-[#FDFBF7] shadow-sm pointer-events-none`}
  >
    {label}
  </span>
);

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
      className="relative bg-gradient-to-b from-[#0A1D12] via-[#0D2317] to-[#102A1C] text-[#EFEAE1] pt-11 pb-8 sm:pt-14 sm:pb-10 lg:pt-16 lg:pb-12 overflow-hidden"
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

        {/* Opposing Layered Editorial Diptych */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-center perspective-stage">
          {/* Left Primary Atmospheric Panel */}
          <ParallaxDepthOffset offset={-10} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: prefersReduced ? 0 : -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.68, ease: LUXURY_EASE }}
            >
              <TiltCard maxTilt={2.5} className="rounded-3xl gold-frame-offset">
                <div className="relative z-10 aspect-[16/10] w-full rounded-3xl overflow-hidden border border-[#DFB76C]/30 shadow-2xl bg-[#07170E] card-gold-sheen">
                  <ClipRevealFrame direction="left" className="absolute inset-0 w-full h-full">
                    <ParallaxFrame offset={14} className="absolute inset-0 w-full h-full">
                      <img
                        src={courtyardTwilightImg}
                        alt="Illustrative twilight courtyard concept with cream plaster walls, dark emerald shutters, and soft warm brass lanterns"
                        className="w-full h-full object-cover object-center"
                        loading="lazy"
                        decoding="async"
                      />
                    </ParallaxFrame>
                  </ClipRevealFrame>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/60 via-transparent to-transparent pointer-events-none" />
                  <ConceptBadge label="Illustrative Concept" positionClass="top-3 right-3" />
                  <div className="absolute bottom-3 left-3.5 right-3.5 z-20 pointer-events-none">
                    <p className="font-serif text-base sm:text-lg text-white leading-snug">
                      Evening Stillness &amp; Composed Atmosphere
                    </p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </ParallaxDepthOffset>

          {/* Right Offset Secondary Panel + Supporting Editorial Note */}
          <ParallaxDepthOffset offset={12} className="lg:col-span-5 space-y-4">
            <motion.div
              initial={{ opacity: 0, x: prefersReduced ? 0 : 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.68, delay: 0.1, ease: LUXURY_EASE }}
            >
              <TiltCard maxTilt={3} className="rounded-2xl">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#DFB76C]/28 shadow-xl bg-[#07170E] card-gold-sheen">
                  <ClipRevealFrame direction="right" delay={0.1} className="absolute inset-0 w-full h-full">
                    <CameraTrackFrame panX={12} scale={1.11} className="absolute inset-0 w-full h-full">
                      <img
                        src={readingCorridorImg}
                        alt="Illustrative sunlit interior hallway and warm wooden reading alcove concept"
                        className="w-full h-full object-cover object-center"
                        loading="lazy"
                        decoding="async"
                      />
                    </CameraTrackFrame>
                  </ClipRevealFrame>
                  <ConceptBadge label="Illustrative Concept" positionClass="top-2.5 right-2.5" />
                </div>
              </TiltCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.58, delay: 0.16, ease: LUXURY_EASE }}
              className="space-y-2.5 text-left px-1"
            >
              <p className="text-xs sm:text-sm text-[#D7D2C6] leading-relaxed">
                Thoughtful daylighting, quiet corridors, and well-kept shared spaces reflect a calm residential rhythm rather than a crowded dormitory. Exact room layouts and furnishings are confirmed in person during your campus visit.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-0.5">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry('Campus Walkthrough Enquiry')}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#DFB76C] hover:text-white transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C] rounded-md py-1"
                >
                  <span>Arrange a Personal Visit</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <span className="text-[10px] uppercase tracking-[0.1em] text-white/65">
                  Concept imagery for mood only
                </span>
              </div>
            </motion.div>
          </ParallaxDepthOffset>
        </div>

        {/* Quiet hairline transition separating emerald scenes */}
        <EditorialDivider tone="dark" className="pt-9 sm:pt-11 opacity-75" />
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
      className="relative ivory-editorial-band py-10 sm:py-14 lg:py-16 overflow-hidden"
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
                <span>Genuine room photography clearly separated from labeled mood concepts.</span>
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
              {/* Primary Genuine Single Room Photograph */}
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
                            src="/assets/images/room_single_auth.jpg"
                            alt="Actual Single Room photograph with wooden wardrobe and daylight window at ISHANVI Hostel"
                            className="w-full h-full object-cover object-center"
                            loading="lazy"
                            decoding="async"
                          />
                        </ParallaxFrame>
                      </CinemaIrisReveal>
                      <span className="absolute bottom-2.5 left-2.5 z-20 inline-flex items-center gap-1.5 max-w-[calc(100%-20px)] px-2.5 py-1 rounded-full bg-white/95 border border-[#102A1C]/20 text-[10px] leading-tight font-bold uppercase tracking-[0.07em] text-[#102A1C] shadow-md pointer-events-none">
                        <CheckCircle2 className="w-3 h-3 text-[#102A1C] shrink-0" aria-hidden="true" />
                        <span>Actual Room Photo · Single</span>
                      </span>
                    </div>
                  </TiltCard>
                </motion.div>
              </ParallaxDepthOffset>

              {/* Stacked Floating Illustrative Concept Panels (distinct non-repeated imagery) */}
              <div className="col-span-12 sm:col-span-5 grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-1 gap-3.5 sm:gap-4">
                <ParallaxDepthOffset offset={12}>
                  <motion.div
                    initial={{ opacity: 0, y: prefersReduced ? 0 : 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.6, delay: 0.08, ease: LUXURY_EASE }}
                  >
                    <TiltCard maxTilt={3.6} className="rounded-2xl">
                      <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border-2 border-white shadow-lg bg-[#FAF8F5] card-gold-sheen">
                        <ClipRevealFrame direction="right" delay={0.08} className="absolute inset-0 w-full h-full">
                          <CameraTrackFrame panX={7} scale={1.1} className="absolute inset-0 w-full h-full">
                            <img
                              src={windowLightStudyImg}
                              alt="Illustrative morning sunlight study desk concept with oak desk and linen curtain"
                              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                              loading="lazy"
                              decoding="async"
                            />
                          </CameraTrackFrame>
                        </ClipRevealFrame>
                        <ConceptBadge label="Illustrative Concept" positionClass="bottom-2 right-2" />
                      </div>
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
                    <TiltCard maxTilt={3.6} className="rounded-2xl">
                      <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border-2 border-white shadow-lg bg-[#FAF8F5] card-gold-sheen">
                        <ClipRevealFrame direction="right" delay={0.14} className="absolute inset-0 w-full h-full">
                          <img
                            src="/assets/images/amenity_study_lounge_1793879542441.jpg"
                            alt="Illustrative quiet study lounge concept for focused academic preparation"
                            className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                            loading="lazy"
                            decoding="async"
                          />
                        </ClipRevealFrame>
                        <ConceptBadge label="Illustrative Concept" positionClass="bottom-2 right-2" />
                      </div>
                    </TiltCard>
                  </motion.div>
                </ParallaxDepthOffset>
              </div>
            </div>

            <p className="mt-3 text-left sm:text-right image-source-note">
              Actual Single Room photograph shown alongside labeled mood concepts · Confirm exact room unit on visit.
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
      className="relative w-full min-h-[360px] sm:min-h-[420px] lg:min-h-[470px] flex items-center justify-center overflow-hidden bg-[#102A1C] text-white"
    >
      {/* Background image inside ParallaxFrame (badge pinned OUTSIDE) */}
      <ParallaxFrame offset={20} scaleRange={[1.07, 1.02]} className="absolute inset-0 w-full h-full">
        <img
          src={eveningArchwayImg}
          alt="Illustrative dusk architectural archway overlooking tranquil green hills near Pune"
          className={`w-full h-full object-cover object-[50%_46%] ${
            prefersReduced ? '' : 'animate-bg-drift'
          }`}
          loading="lazy"
          decoding="async"
        />
      </ParallaxFrame>

      {/* Atmospheric emerald scrims + soft champagne-gold center lens glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#07170E]/68 via-[#0A1E13]/42 to-[#102A1C]/92 pointer-events-none"
      />
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 52% 48% at 50% 48%, rgba(223,183,108,0.16), transparent 72%)',
        }}
        className={`absolute inset-0 pointer-events-none ${prefersReduced ? '' : 'animate-veil-drift'}`}
      />
      <div
        aria-hidden="true"
        className="hero-light-ray -top-20 left-[38%] w-[22%] h-[150%] opacity-35"
      />

      {/* Centered Cinema Quote */}
      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 py-12 pb-16 sm:py-16 text-center space-y-3.5">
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
          className="font-serif text-2xl sm:text-4xl lg:text-[2.6rem] font-normal italic leading-[1.24] text-[#FDFBF7] drop-shadow-sm"
        >
          <MaskedWordReveal
            text="Space to focus deeply, rest soundly, and step into each day with quiet confidence."
            delay={0.08}
            stagger={0.032}
          />
        </h2>

        <GoldRuleDraw widthClass="w-20" align="center" tone="dark" delay={0.32} />

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, delay: 0.28, ease: LUXURY_EASE }}
          className="text-xs sm:text-sm uppercase tracking-[0.14em] text-[#EAE3D2]/85"
        >
          Ambegaon Bk · Pune
        </motion.p>
      </div>

      {/* Permanent mobile-readable illustrative disclaimer outside ParallaxFrame */}
      <ConceptBadge
        label="Illustrative Concept"
        positionClass="bottom-3 right-3 sm:bottom-4 sm:right-5"
      />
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
  return (
    <section
      aria-labelledby="cinematic-closing-heading"
      className="relative bg-gradient-to-b from-[#081A10] via-[#0B1F14] to-[#0E2016] text-[#EFEAE1] pt-10 pb-12 sm:pt-14 sm:pb-16 overflow-hidden"
    >
      <CinematicBackdrop
        src={courtyardTwilightImg}
        tone="emerald"
        opacityClass="opacity-[0.18]"
        objectPosition="object-[50%_38%]"
        drift="b"
        label="Illustrative Concept Background"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4 sm:space-y-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFB76C]">
          Begin Your Next Chapter
        </p>

        <h2
          id="cinematic-closing-heading"
          className="font-serif text-2xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.16] text-white"
        >
          <MaskedWordReveal text="Experience ISHANVI" delay={0.04} stagger={0.055} />{' '}
          <span className="italic font-normal text-[#DFB76C]">
            <MaskedWordReveal text="In Person" delay={0.18} stagger={0.055} />
          </span>
        </h2>

        <GoldRuleDraw widthClass="w-20" align="center" tone="dark" delay={0.28} />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, delay: 0.2, ease: LUXURY_EASE }}
          className="text-xs sm:text-sm md:text-base text-[#D7D2C6] leading-relaxed max-w-xl mx-auto"
        >
          Walk through available rooms, meet the warden, and experience the calm atmosphere firsthand near ISMS Sankalp Business School.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, delay: 0.26, ease: LUXURY_EASE }}
          className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5"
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

          <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-[#CBD5E0]/85">
            <MapPin className="w-3.5 h-3.5 text-[#DFB76C] shrink-0" aria-hidden="true" />
            <span>Visiting Hours: {HOSTEL_INFO.visitingHours}</span>
          </span>
        </motion.div>
      </div>

      {/* Quiet end-credits horizon hairline flowing directly into Footer */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#DFB76C]/35 to-transparent pointer-events-none"
      />
    </section>
  );
};

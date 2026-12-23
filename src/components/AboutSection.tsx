import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, Sprout, ArrowRight } from 'lucide-react';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { TiltCard } from './TiltCard';
import {
  ParallaxFrame,
  ParallaxDepthOffset,
  ClipRevealFrame,
  CinemaIrisReveal,
  ChapterLabel,
  EditorialDivider,
  GoldRuleDraw,
  MaskedWordReveal,
  MagneticButton,
} from './CinematicReveal';
import { CinematicVideo } from './CinematicVideo';
import { BrandedArchitecturalPanel } from './BrandedArchitecturalPanel';
import { Home, MapPin } from 'lucide-react';

interface AboutSectionProps {
  onLearnMore?: () => void;
  isStandalonePage?: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onLearnMore,
  isStandalonePage = false,
}) => {
  const pillars = [
    {
      Icon: Sprout,
      title: 'Comfortable Living',
      detail: 'Ventilated rooms with natural daylight',
    },
    {
      Icon: Heart,
      title: 'Safe & Supportive',
      detail: '24/7 security focus & warden desk',
    },
    {
      Icon: Sparkles,
      title: 'Community Growth',
      detail: 'Calm peer circle for focus & rest',
    },
  ];

  const primarySrc = isStandalonePage
    ? '/assets/images/room_double_auth_clean.jpg'
    : '/assets/images/room_single_auth.jpg';
  const primaryAlt = isStandalonePage
    ? 'Twin sharing room with individual beds, curtains, and wooden wardrobe at ISHANVI Hostel Ambegaon Bk Pune'
    : 'Single room with study desk, wooden wardrobe, and daylight window at ISHANVI Hostel Ambegaon Bk Pune';

  const insetSrc = isStandalonePage
    ? '/assets/images/hero_ishanvi_facade_1793879538556.jpg'
    : '/assets/images/about_room_hd_1793946868308.jpg';
  const insetAlt = isStandalonePage
    ? 'Illustrative exterior concept render for ISHANVI Hostel & Accommodation in Ambegaon Bk, Pune'
    : 'Illustrative warm bedroom and study desk concept representing calm student living';

  return (
    <section
      id="about"
      className="section-space ivory-editorial-band relative overflow-hidden"
    >
      {/* Decorative subtle ambient gradients */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none -z-10 animate-float-ambient" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#102A1C]/5 rounded-full blur-3xl pointer-events-none -z-10 animate-float-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          {/* Left Layered Editorial Frame (Arched Primary + Concept Inset) */}
          <motion.div
            initial={{ opacity: 0, x: -28, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.72, ease: LUXURY_EASE }}
            className="lg:col-span-6 relative perspective-stage pb-4 sm:pb-8"
          >
            <TiltCard
              maxTilt={3}
              className="arch-editorial-frame gold-frame-offset"
            >
              <div className="relative z-10 arch-editorial-frame overflow-hidden shadow-xl border-4 border-white aspect-[4/3] max-h-[390px] w-full bg-[#FAF8F5] group card-gold-sheen">
                <CinemaIrisReveal className="w-full h-full" initialScale={1.07}>
                  <ParallaxFrame offset={14} className="w-full h-full">
                    {isStandalonePage ? (
                      <CinematicVideo
                        slotId="room-double-real"
                        posterSrc={primarySrc}
                        alt={primaryAlt}
                        priority
                        allowMobileTapToPlay
                        showPlaybackToggle
                        className="w-full h-full"
                        mediaClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <BrandedArchitecturalPanel
                        motif="arch"
                        Icon={Home}
                        kicker="Ambegaon Bk · Pune"
                        title="Calm & Homely Residence"
                        subtitle="Thoughtfully managed Single, Double & Premium living near ISMS Sankalp Business School."
                        footnote="Actual rooms shown on visit"
                        tone="emerald"
                        className="pb-12"
                      />
                    )}
                  </ParallaxFrame>
                </CinemaIrisReveal>
                <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3.5 left-4 z-10 px-3 py-1 rounded-full bg-[#07170E]/75 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FDFBF7]">
                  {isStandalonePage ? 'Twin Sharing View' : 'Ambegaon Bk Residence'}
                </div>
              </div>
            </TiltCard>

            {/* Layered Secondary Inset with Opposing Scroll Parallax */}
            <ParallaxDepthOffset
              offset={14}
              className="hidden sm:block absolute -bottom-2 right-2 lg:-right-3 z-20 w-[44%] max-w-[235px]"
            >
              <motion.figure
                initial={{ opacity: 0, y: 20, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.65, delay: 0.22, ease: LUXURY_EASE }}
                whileHover={{ y: -4 }}
                className="rounded-2xl overflow-hidden bg-white p-1.5 shadow-2xl border border-[#DFB76C]/45 transition-shadow hover:shadow-[0_24px_45px_-12px_rgba(16,42,28,0.28)]"
              >
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#102A1C] card-gold-sheen">
                  {isStandalonePage ? (
                    <CinematicVideo
                      slotId="hero-facade-concept"
                      posterSrc={insetSrc}
                      alt={insetAlt}
                      isIllustrative
                      badge="Illustrative Concept"
                      className="w-full h-full"
                    />
                  ) : (
                    <BrandedArchitecturalPanel
                      motif="pillars"
                      Icon={MapPin}
                      kicker="Near Campus"
                      title="ISMS Sankalp"
                      subtitle="Ambegaon Bk · 411066"
                      tone="ivory"
                      compact
                    />
                  )}
                </div>
                <figcaption className="px-1.5 pt-1.5 pb-0.5 text-[10px] font-medium text-[#4A5568] flex items-center justify-between gap-2">
                  <span className="truncate">
                    {isStandalonePage ? 'Exterior Concept' : 'Prime Location'}
                  </span>
                  <span className="text-[#856626] shrink-0">
                    {isStandalonePage ? 'Concept' : 'Pune'}
                  </span>
                </figcaption>
              </motion.figure>
            </ParallaxDepthOffset>

            {/* Editorial Location Anchor */}
            <p className="mt-3 image-source-note text-center sm:text-left">
              {isStandalonePage ? (
                <>
                  Primary frame: Twin sharing room view
                  <span className="hidden sm:inline"> · Inset concept visual is illustrative only.</span>
                </>
              ) : (
                <>Visit in person during 9:00 AM – 8:00 PM to view actual rooms and layouts.</>
              )}
            </p>

            <div className="absolute -bottom-8 -left-8 w-56 h-56 bg-[#C5A059]/20 rounded-full blur-3xl pointer-events-none animate-float-ambient -z-10" />
          </motion.div>

          {/* Right Narrative Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, delay: 0.08, ease: LUXURY_EASE }}
            className={`lg:col-span-6 space-y-4 ${isStandalonePage ? 'text-center lg:text-left' : ''}`}
          >
            {isStandalonePage ? (
              <ChapterLabel
                chapter="01"
                label="ABOUT ISHANVI"
                centered={true}
                className="lg:justify-start"
              />
            ) : (
              <div className="kicker-label">
                <span className="w-5 h-[1.5px] bg-[#C5A059]" />
                <span>ABOUT ISHANVI</span>
              </div>
            )}

            <h2 className="heading-section text-[#102A1C]">
              <MaskedWordReveal text="More Than Just" delay={0.04} stagger={0.045} />
              <br className="hidden sm:block" />{' '}
              <MaskedWordReveal text="A Stay — A Better Tomorrow" delay={0.18} stagger={0.045} />
            </h2>
            <GoldRuleDraw
              widthClass="w-20"
              delay={0.28}
              align={isStandalonePage ? 'center' : 'left'}
              className={isStandalonePage ? 'lg:mx-0' : ''}
            />

            <p className={`text-lead ${isStandalonePage ? 'mx-auto lg:mx-0' : ''}`}>
              At ISHANVI Hostel &amp; Accommodation, we provide a safe, comfortable and homely environment for students and working professionals near ISMS Sankalp Business School, Ambegaon Bk, Pune. Our focus is on creating a supportive community where you can live, learn and grow with confidence.
            </p>

            {isStandalonePage && (
              <p className="text-body text-[#4A5568] leading-relaxed">
                Moving to a new city for management studies, engineering, or your first career role brings real responsibilities for both residents and families. We keep everyday living straightforward — clear room categories, structured entry guidelines, accessible warden support, and honest on-site walkthroughs before you decide.
              </p>
            )}

            <EditorialDivider className="py-1" />

            {/* 3 Unboxed Architectural Pillars */}
            <div className="grid grid-cols-1 xs:grid-cols-3 gap-3 sm:gap-5 pt-0.5">
              {pillars.map(({ Icon, title, detail }, idx) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.48, delay: 0.14 + idx * 0.08, ease: LUXURY_EASE }}
                  whileHover={{ y: -3 }}
                  className="flex xs:flex-col items-center xs:items-center sm:items-start gap-3 xs:gap-2 text-left xs:text-center sm:text-left group cursor-default"
                >
                  <div className="w-11 h-11 rounded-full bg-white border border-[#EAE3D2] flex items-center justify-center text-[#C5A059] group-hover:bg-[#102A1C] group-hover:text-[#DFB76C] shrink-0 shadow-2xs transition-colors duration-300">
                    <Icon className="w-5 h-5 stroke-[1.75] transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="heading-card text-xs sm:text-sm text-[#102A1C] leading-snug">
                      {title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#5B6676] leading-snug">
                      {detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Action button */}
            {onLearnMore && (
              <div className={`pt-2 ${isStandalonePage ? 'flex justify-center lg:justify-start' : ''}`}>
                <MagneticButton>
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={onLearnMore}
                    className="btn-primary group card-gold-sheen"
                  >
                    <span>{isStandalonePage ? 'Schedule a Residence Visit' : 'Know More'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.button>
                </MagneticButton>
              </div>
            )}
          </motion.div>
        </div>

        {/* Dedicated /about Editorial Photo Diptych (Showcase vs Concept Clarity) */}
        {isStandalonePage && (
          <motion.div
            id="about-transparency"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="mt-12 sm:mt-16 pt-10 border-t border-[#EFEAE1] space-y-6 scroll-mt-24"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1.5">
                <ChapterLabel chapter="02" label="SPACE & TRANSPARENCY" />
                <h3 className="heading-section text-[#102A1C]">
                  <MaskedWordReveal text="Showcase & Concept Clarity" delay={0.06} stagger={0.045} />
                </h3>
                <GoldRuleDraw widthClass="w-16" delay={0.2} />
              </div>
              <p className="text-body-sm text-[#5B6676] max-w-md">
                Every illustrative mood visual is labeled clearly across the site so families know exactly what to verify in person during a tour.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
              <figure className="md:col-span-7 flex flex-col gap-2">
                <div className="relative overflow-hidden rounded-3xl border border-[#EFEAE1] shadow-md bg-[#FAF8F5] flex-1">
                  <ClipRevealFrame direction="left" className="w-full h-full">
                    <ParallaxFrame
                      offset={12}
                      className="aspect-[16/10] md:aspect-auto md:h-full md:min-h-[260px] lg:min-h-[300px] w-full"
                    >
                      <img
                        src="/assets/images/hero_slide_flyer_clean.jpg"
                        alt="ISHANVI Hostel showcase collage presenting room views"
                        className="w-full h-full object-cover object-[72%_center]"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                      />
                    </ParallaxFrame>
                  </ClipRevealFrame>
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 px-1 image-source-note">
                  <span className="font-semibold text-[#102A1C]">
                    Room Showcase Visual
                  </span>
                  <span>Ambegaon Bk, Pune · Confirm unit layout on visit</span>
                </figcaption>
              </figure>

              <figure className="md:col-span-5 flex flex-col gap-2">
                <div className="relative overflow-hidden rounded-3xl bg-[#102A1C] border border-[#EFEAE1] shadow-md flex-1">
                  <ClipRevealFrame direction="right" delay={0.12} className="w-full h-full">
                    <ParallaxFrame
                      offset={14}
                      className="aspect-[16/10] md:aspect-auto md:h-full md:min-h-[260px] lg:min-h-[300px] w-full"
                    >
                      <CinematicVideo
                        slotId="about-room-concept"
                        posterSrc="/assets/images/about_room_hd_1793946868308.jpg"
                        alt="Illustrative study bedroom concept representing quiet academic living"
                        isIllustrative
                        showBadge={false}
                        className="w-full h-full"
                      />
                    </ParallaxFrame>
                  </ClipRevealFrame>
                  <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-[#07170E]/82 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.1em] text-[#FDFBF7] pointer-events-none">
                    Illustrative Concept
                  </span>
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 px-1 image-source-note">
                  <span className="font-semibold text-[#102A1C]">
                    Quiet Study Inspiration
                  </span>
                  <span>Illustrative Concept Only</span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        )}

        {/* Dedicated /about Vision & Student-Ready Spaces Band */}
        {isStandalonePage && (
          <motion.div
            id="about-vision"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="mt-12 sm:mt-16 pt-10 border-t border-[#EFEAE1] space-y-6 scroll-mt-24"
          >
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <ChapterLabel chapter="03" label="VISION & PHILOSOPHY" centered />
              <h3 className="heading-section text-[#102A1C]">
                <MaskedWordReveal text="Comfort, Independence & Calm Community" delay={0.05} stagger={0.042} />
              </h3>
              <GoldRuleDraw widthClass="w-20" align="center" delay={0.22} />
              <p className="text-lead text-[#5B6676]">
                A supportive residence respects both personal quiet time and the friendships that shape student and early-career life in Pune.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 perspective-stage">
              <motion.figure
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, delay: 0.05, ease: LUXURY_EASE }}
                className="flex flex-col"
              >
                <TiltCard maxTilt={2.8} className="w-full flex-1 flex flex-col rounded-3xl overflow-hidden bg-white border border-[#EFEAE1] shadow-md">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#102A1C] card-gold-sheen">
                    <ClipRevealFrame direction="left" className="w-full h-full">
                      <ParallaxFrame offset={12} className="w-full h-full">
                        <img
                          src="/assets/images/cta_room_hd_1793946882156.jpg"
                          alt="Illustrative sunlit personal study bedroom concept representing calm independent living"
                          className="w-full h-full object-cover object-center"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                        />
                      </ParallaxFrame>
                    </ClipRevealFrame>
                    <span className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full bg-[#07170E]/82 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.08em] text-[#FDFBF7] pointer-events-none">
                      Illustrative Concept
                    </span>
                  </div>
                  <figcaption className="p-5 sm:p-6 space-y-1.5 text-left">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#856626] block">
                      Personal Independence
                    </span>
                    <h4 className="heading-card text-lg text-[#102A1C]">
                      A Quiet Corner to Unwind &amp; Focus
                    </h4>
                    <p className="text-body-sm text-[#4A5568] leading-relaxed">
                      Designed for students and professionals who appreciate an orderly, well-lit personal space after demanding classes or workdays.
                    </p>
                  </figcaption>
                </TiltCard>
              </motion.figure>

              <motion.figure
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, delay: 0.12, ease: LUXURY_EASE }}
                className="flex flex-col"
              >
                <TiltCard maxTilt={2.8} className="w-full flex-1 flex flex-col rounded-3xl overflow-hidden bg-white border border-[#EFEAE1] shadow-md">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#102A1C] card-gold-sheen">
                    <ClipRevealFrame direction="right" className="w-full h-full">
                      <ParallaxFrame offset={12} className="w-full h-full">
                        <CinematicVideo
                          slotId="study-lounge-concept"
                          posterSrc="/assets/images/amenity_study_lounge_1793879542441.jpg"
                          alt="Illustrative quiet reading and study room concept supporting academic discipline"
                          isIllustrative
                          showBadge={false}
                          className="w-full h-full"
                        />
                      </ParallaxFrame>
                    </ClipRevealFrame>
                    <span className="absolute top-3 right-3 z-20 px-2.5 py-0.5 rounded-full bg-[#07170E]/82 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.08em] text-[#FDFBF7] pointer-events-none">
                      Illustrative Concept
                    </span>
                  </div>
                  <figcaption className="p-5 sm:p-6 space-y-1.5 text-left">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#856626] block">
                      Thoughtful Environments
                    </span>
                    <h4 className="heading-card text-lg text-[#102A1C]">
                      Guided by Academic Rhythm
                    </h4>
                    <p className="text-body-sm text-[#4A5568] leading-relaxed">
                      From quiet hours to Wi-Fi and backup power support, daily living is structured around exams, projects, and steady routines. Confirm exact spaces on visit.
                    </p>
                  </figcaption>
                </TiltCard>
              </motion.figure>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};



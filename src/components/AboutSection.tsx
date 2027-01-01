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
import { BrandedArchitecturalPanel } from './BrandedArchitecturalPanel';
import { CinematicVideo } from './CinematicVideo';
import { HOSTEL_INFO } from '../data/hostelData';
import { MapPin } from 'lucide-react';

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

  return (
    <>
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
                    <img
                      src="/assets/images/supplied_twin_room_windows_enhanced.jpg"
                      alt="Supplied photograph of twin-bed room with wooden wardrobe, two curtained windows, and ceiling fan at ISHANVI Hostel"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      loading={isStandalonePage ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </ParallaxFrame>
                </CinemaIrisReveal>
                <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/68 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3.5 left-4 z-10 px-3 py-1 rounded-full bg-[#07170E]/82 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FDFBF7] max-w-[calc(100%-32px)] sm:max-w-[54%] leading-tight">
                  Supplied Twin-Bed Room Photo
                </div>
              </div>
            </TiltCard>

            {/* Layered Secondary Inset with Opposing Scroll Parallax */}
            <ParallaxDepthOffset
              offset={14}
              className="hidden sm:block absolute -bottom-3 right-1 lg:-right-4 z-20 w-[40%] max-w-[215px]"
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
                  <BrandedArchitecturalPanel
                    motif="pillars"
                    Icon={MapPin}
                    kicker="Near Campus"
                    title="ISMS Sankalp"
                    subtitle="Ambegaon Bk · 411066"
                    tone="ivory"
                    compact
                  />
                </div>
                <figcaption className="px-1.5 pt-1.5 pb-0.5 text-[10px] font-medium text-[#4A5568] flex items-center justify-between gap-2">
                  <span className="truncate">Prime Location</span>
                  <span className="text-[#856626] shrink-0">Pune</span>
                </figcaption>
              </motion.figure>
            </ParallaxDepthOffset>

            {/* Editorial Location Anchor */}
            <p className="mt-3 image-source-note text-center sm:text-left sm:max-w-[56%] leading-relaxed">
              Supplied twin-bed room view shown above. Visit {HOSTEL_INFO.visitingHours} to inspect all room layouts.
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
            className="mt-8 sm:mt-11 pt-8 border-t border-[#EFEAE1] space-y-6 scroll-mt-24"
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
                Only supplied unedited photographs and the disclosed showcase collage are shown here so families know exactly what to verify in person during a tour.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
              <figure className="md:col-span-7 flex flex-col gap-2">
                <div className="relative overflow-hidden rounded-3xl border border-[#E6DEC8] shadow-md bg-[#F6F1E7] flex-1">
                  <ClipRevealFrame direction="left" className="w-full h-full">
                    <div className="aspect-[16/10] md:aspect-auto md:h-[340px] lg:h-[380px] w-full flex items-center justify-center p-2 sm:p-3 bg-[#F6F1E7]">
                      <img
                        src="/assets/images/hero_slide_flyer_clean.jpg"
                        alt="ISHANVI Hostel showcase collage presenting supplied twin-bed room photos"
                        className="w-full h-full object-contain object-center"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </ClipRevealFrame>
                  <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.09em] text-[#FDFBF7] pointer-events-none max-w-[calc(100%-24px)] text-right leading-tight">
                    Showcase Collage · Supplied Room Photos
                  </span>
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 px-1 image-source-note">
                  <span className="font-semibold text-[#102A1C]">
                    Showcase Collage · Supplied Room Photos
                  </span>
                  <span>Ambegaon Bk, Pune · Confirm unit layout on visit</span>
                </figcaption>
              </figure>

              <figure className="md:col-span-5 flex flex-col gap-2">
                <div className="relative overflow-hidden rounded-3xl bg-[#102A1C] border border-[#EFEAE1] shadow-md flex-1">
                  <ClipRevealFrame direction="right" delay={0.12} className="w-full h-full">
                    <ParallaxFrame
                      offset={10}
                      className="aspect-[16/10] md:aspect-auto md:h-[340px] lg:h-[380px] w-full"
                    >
                      <CinematicVideo
                        slotId="ABOUT_STORY_FILM"
                        className="w-full h-full"
                        kenBurns={true}
                        kenBurnsVariant="b"
                        showPlaybackToggle={true}
                        allowMobileTapToPlay={true}
                      />
                    </ParallaxFrame>
                  </ClipRevealFrame>
                  <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.09em] text-[#FDFBF7] pointer-events-none">
                    Motion Film · Supplied Room Photos
                  </span>
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 px-1 image-source-note">
                  <span className="font-semibold text-[#102A1C]">
                    Twin-Bed Room · Motion Film
                  </span>
                  <span>Rendered from supplied angles</span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        )}
      </div>
    </section>

    {/* Dedicated /about Full-Width Deep-Emerald Vision & Philosophy Editorial Band */}
    {isStandalonePage && (
      <section
        id="about-vision"
        className="section-space-lg bg-[#0D2518] text-white relative overflow-hidden scroll-mt-24"
      >
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(197,160,89,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.04),transparent_55%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-7 sm:space-y-8">
          {/* Editorial Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/15 pb-8"
          >
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFB76C]">
                <span className="font-mono tabular-nums">03</span>
                <span className="w-6 h-px bg-[#DFB76C]/60" />
                <span>VISION &amp; PHILOSOPHY</span>
              </div>
              <h3 className="heading-section text-white">
                <MaskedWordReveal text="Comfort, Independence & Calm Community" delay={0.05} stagger={0.042} />
              </h3>
              <GoldRuleDraw widthClass="w-20" delay={0.22} />
            </div>
            <p className="text-sm sm:text-base text-[#E6ECE8]/85 max-w-md leading-relaxed">
              A supportive residence respects both personal quiet time and the friendships that shape student and early-career life in Pune.
            </p>
          </motion.div>

          {/* Asymmetric 2-Column Editorial Split */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-0 items-start">
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, delay: 0.05, ease: LUXURY_EASE }}
              className="md:col-span-6 md:pr-10 lg:pr-14 space-y-4"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-serif text-5xl sm:text-6xl text-[#DFB76C]/90 leading-none tabular-nums">
                  01
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFB76C]/80">
                  Personal Independence
                </span>
              </div>
              <div className="w-12 h-px bg-[#DFB76C]/50" />
              <h4 className="font-serif text-2xl sm:text-[1.7rem] text-white leading-snug">
                A Quiet Corner to Unwind &amp; Focus
              </h4>
              <p className="text-sm sm:text-[15px] text-[#DCE4DF]/88 leading-relaxed max-w-lg">
                Designed for students and professionals who appreciate an orderly, well-lit personal space after demanding classes or workdays.
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-1 text-xs text-[#DFB76C]/90">
                <span>Orderly spaces</span>
                <span aria-hidden="true">·</span>
                <span>Natural daylight focus</span>
                <span aria-hidden="true">·</span>
                <span>Confirm unit layout on visit</span>
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, delay: 0.14, ease: LUXURY_EASE }}
              className="md:col-span-6 pt-8 md:pt-0 border-t md:border-t-0 md:border-l border-white/15 md:pl-10 lg:pl-14 space-y-4"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-serif text-5xl sm:text-6xl text-[#DFB76C]/90 leading-none tabular-nums">
                  02
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFB76C]/80">
                  Thoughtful Environments
                </span>
              </div>
              <div className="w-12 h-px bg-[#DFB76C]/50" />
              <h4 className="font-serif text-2xl sm:text-[1.7rem] text-white leading-snug">
                Guided by Academic Rhythm
              </h4>
              <p className="text-sm sm:text-[15px] text-[#DCE4DF]/88 leading-relaxed max-w-lg">
                From quiet hours to Wi-Fi and backup power support, daily living is structured around exams, projects, and steady routines. Confirm exact spaces on visit.
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-1 text-xs text-[#DFB76C]/90">
                <span>Wi-Fi &amp; backup power</span>
                <span aria-hidden="true">·</span>
                <span>Quiet-hour structure</span>
                <span aria-hidden="true">·</span>
                <span>On-site warden guidance</span>
              </div>
            </motion.article>
          </div>

          {/* Visual Strip Anchoring the Deep-Emerald Vision Band */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <motion.figure
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-[#DFB76C]/35 shadow-2xl bg-[#07170E] group"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src="/assets/images/supplied_twin_room_windows_enhanced.jpg"
                  alt="Supplied photograph of twin-bed room windows and natural daylight at ISHANVI Hostel"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/65 via-transparent to-transparent pointer-events-none" />
                <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-semibold uppercase tracking-[0.09em] text-[#FDFBF7] pointer-events-none">
                  Supplied Twin-Bed Room · Daylight Angle
                </span>
                <figcaption className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F5EFE2]">
                  <span className="font-serif italic text-base text-white">Quiet, well-lit daily order</span>
                  <span className="text-[11px] uppercase tracking-[0.12em] text-[#DFB76C]">Ambegaon Bk · Pune</span>
                </figcaption>
              </div>
            </motion.figure>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.6, delay: 0.1, ease: LUXURY_EASE }}
              className="lg:col-span-5 rounded-3xl border border-[#DFB76C]/30 bg-gradient-to-br from-[#123322] via-[#0F2A1C] to-[#081A10] p-6 sm:p-8 flex flex-col justify-between gap-5"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFB76C]">
                  Residence Standards
                </span>
                <span className="font-serif text-4xl leading-none text-[#DFB76C]/40 tabular-nums select-none">
                  03
                </span>
              </div>
              <dl className="divide-y divide-white/12 text-xs sm:text-[13px]">
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#DCE4DF]/75">Accommodation</dt>
                  <dd className="font-semibold text-white text-right">Single · Double · Premium</dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#DCE4DF]/75">Security</dt>
                  <dd className="font-semibold text-[#DFB76C] text-right">24×7 Monitored Entry</dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#DCE4DF]/75">Location</dt>
                  <dd className="font-semibold text-white text-right">Near ISMS Sankalp</dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#DCE4DF]/75">Visiting Hours</dt>
                  <dd className="font-semibold text-white text-right tabular-nums">{HOSTEL_INFO.visitingHours}</dd>
                </div>
              </dl>
              <p className="text-[11px] text-[#DCE4DF]/75">
                Walk through available units in person before finalizing your stay.
              </p>
            </motion.div>
          </div>

          {/* Closing Editorial Pull-Quote Strip */}
          <div className="border-t border-white/15 pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <p className="font-serif italic text-lg sm:text-xl text-[#F5EFE2] max-w-2xl leading-relaxed">
              &ldquo;Honest representation online, calm living every day, and open family walkthroughs before every admission.&rdquo;
            </p>
            {onLearnMore && (
              <button
                type="button"
                onClick={onLearnMore}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#DFB76C] hover:bg-[#e7c682] text-[#0D2518] text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0 group"
              >
                <span>Arrange a Visit</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            )}
          </div>
        </div>
      </section>
    )}
    </>
  );
};



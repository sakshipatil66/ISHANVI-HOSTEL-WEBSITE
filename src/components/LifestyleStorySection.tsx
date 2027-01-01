import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Sun, BookOpen, Users, Moon, CheckCircle2, Sparkles } from 'lucide-react';
import { DAILY_LIFESTYLE_TIMELINE } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG, createDirectionalSlideVariants } from '../lib/motion';
import { TiltCard } from './TiltCard';
import { MaskedWordReveal, GoldRuleDraw } from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

const stageSlideVariants = createDirectionalSlideVariants(24);

interface LifestyleStorySectionProps {
  sectionId?: string;
}

export const LifestyleStorySection: React.FC<LifestyleStorySectionProps> = ({
  sectionId = 'amenities-lifestyle',
}) => {
  const prefersReduced = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [direction, setDirection] = useState(1);

  const getStepIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Sun className="w-5 h-5 text-[#DFB76C]" />;
      case 1:
        return <BookOpen className="w-5 h-5 text-[#DFB76C]" />;
      case 2:
        return <Users className="w-5 h-5 text-[#DFB76C]" />;
      case 3:
        return <Moon className="w-5 h-5 text-[#DFB76C]" />;
      default:
        return <Sun className="w-5 h-5 text-[#DFB76C]" />;
    }
  };

  const currentItem = DAILY_LIFESTYLE_TIMELINE[activeStep];

  const STEP_MEDIA = [
    {
      src: '/assets/images/supplied_twin_room_windows_enhanced.jpg',
      alt: 'Supplied photograph of sunlit twin-bed room with wooden wardrobe and two curtained windows',
      position: 'object-center',
      filter: '',
      scrim: 'from-[#07170E]/60 via-transparent to-[#07170E]/18',
      badge: 'Supplied Twin-Bed Room · Daylight',
    },
    {
      src: '/assets/images/supplied_twin_room_windows_enhanced.jpg',
      alt: 'Representative daylight corner angle of supplied twin-bed room for quiet study focus',
      position: 'object-[58%_60%]',
      filter: 'saturate-[0.95] contrast-[1.03]',
      scrim: 'from-[#07170E]/68 via-[#102A1C]/16 to-[#07170E]/20',
      badge: 'Representative Daylight Angle',
    },
    {
      src: '/assets/images/hero_slide_flyer_clean.jpg',
      alt: 'ISHANVI Hostel supplied showcase collage framed for evening balance; confirm shared lounge on visit',
      position: 'object-[76%_center]',
      filter: 'brightness-[0.96] contrast-[1.04]',
      scrim: 'from-[#07170E]/72 via-[#102A1C]/18 to-[#07170E]/22',
      badge: 'Showcase Collage · Supplied Room Photos',
    },
    {
      src: '/assets/images/supplied_twin_room_wardrobe_enhanced.jpg',
      alt: 'Representative twilight-graded view of supplied twin-bed room wardrobe and curtains for quiet hours',
      position: 'object-[30%_center]',
      filter: 'brightness-[0.72] contrast-[1.06] saturate-[0.88]',
      scrim: 'from-[#07170E]/82 via-[#102A1C]/28 to-[#07170E]/34',
      badge: 'Representative Room View · Quiet Hours',
    },
  ];
  const activeMedia = STEP_MEDIA[activeStep] ?? STEP_MEDIA[0];

  return (
    <section id={sectionId} className="section-space bg-[#FDFBF7] relative overflow-hidden scroll-mt-24">
      <BrandedArchitecturalBackdrop tone="ivory" motif="grid" />
      {/* Ambient background accent */}
      <div className="absolute top-10 right-0 w-96 h-96 bg-[#DFB76C]/10 rounded-full blur-3xl pointer-events-none animate-float-ambient" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="text-center max-w-3xl mx-auto mb-7 sm:mb-9"
        >
          <div className="kicker-label justify-center mb-2">
            <span className="w-5 h-[1.5px] bg-[#C5A059]" />
            <span>EVERYDAY LIVING AT ISHANVI</span>
            <span className="w-5 h-[1.5px] bg-[#C5A059]" />
          </div>
          <h2 className="heading-section text-[#102A1C]">
            <MaskedWordReveal
              text="A Day in the Life: Balanced Rhythm for Ambitious Minds"
              delay={0.05}
              stagger={0.038}
            />
          </h2>
          <p className="text-lead mt-2">
            Experience how our curated daily routine keeps you focused, active, and well-rested from morning to night.
          </p>
          <GoldRuleDraw widthClass="w-20" align="center" delay={0.22} className="mt-4" />
        </motion.div>

        {/* Interactive Story Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-center">
          {/* Left Column: Interactive Timeline Chapters with Vertical Gold Rail */}
          <div className="lg:col-span-5 relative lg:pl-7">
            <span
              aria-hidden="true"
              className="hidden lg:block absolute left-1.5 top-3 bottom-3 w-[2px] bg-[#DFB76C]/22 rounded-full"
            />
            <motion.span
              aria-hidden="true"
              animate={{
                scaleY: (activeStep + 1) / DAILY_LIFESTYLE_TIMELINE.length,
              }}
              transition={prefersReduced ? { duration: 0 } : { duration: 0.45, ease: LUXURY_EASE }}
              style={{ transformOrigin: 'top center' }}
              className="hidden lg:block absolute left-1.5 top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#DFB76C] to-[#856626] rounded-full shadow-[0_0_8px_rgba(223,183,108,0.45)]"
            />
            <div className="divide-y divide-[#DFD6C3] border-y border-[#DFD6C3]">
              {DAILY_LIFESTYLE_TIMELINE.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <motion.button
                    key={idx}
                    type="button"
                    aria-pressed={isActive}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: LUXURY_EASE }}
                    onClick={() => {
                      setDirection(idx >= activeStep ? 1 : -1);
                      setActiveStep(idx);
                    }}
                    className={`w-full text-left py-4 px-3 sm:px-4 transition-colors cursor-pointer flex items-start gap-3.5 relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-inset ${
                      isActive ? 'bg-[#102A1C]/[0.04]' : 'hover:bg-[#F4EFE6]/60'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId={prefersReduced ? undefined : 'activeTimelineBar'}
                        transition={prefersReduced ? { duration: 0 } : { duration: 0.35, ease: LUXURY_EASE }}
                        className="absolute inset-y-0 left-0 w-[3px] bg-[#102A1C]"
                      />
                    )}

                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors mt-0.5 ${
                        isActive
                          ? 'bg-[#102A1C] text-[#DFB76C] shadow-sm'
                          : 'bg-[#F4EFE6] text-[#102A1C] border border-[#DFD6C3]'
                      }`}
                    >
                      {getStepIcon(idx)}
                    </div>

                    <div className="w-full min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#856626] uppercase tracking-[0.14em] tabular-nums">
                          {step.time}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5B6676]">
                          {step.tag}
                        </span>
                      </div>
                      <h3 className={`heading-card text-sm sm:text-base mt-1 transition-colors ${isActive ? 'text-[#102A1C]' : 'text-[#2D3748]'}`}>
                        {step.title}
                      </h3>
                      <p className="text-body-sm text-[#4B5563] mt-0.5 line-clamp-2">{step.subtitle}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Visual Stage of the Moment */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="lg:col-span-7 perspective-stage"
          >
            <TiltCard maxTilt={2.5} className="bg-white rounded-3xl p-4 sm:p-6 border border-[#E2D9C8] shadow-xl overflow-hidden relative">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentItem.time}
                  custom={direction}
                  variants={prefersReduced ? undefined : stageSlideVariants}
                  initial={prefersReduced ? { opacity: 0 } : 'enter'}
                  animate={prefersReduced ? { opacity: 1 } : 'center'}
                  exit={prefersReduced ? { opacity: 0 } : 'exit'}
                  transition={prefersReduced ? { duration: 0.01 } : undefined}
                  className="space-y-4 sm:space-y-5 text-left"
                >
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] max-h-[290px] w-full bg-[#07170E] group">
                    <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
                      <img
                        src={activeMedia.src}
                        alt={activeMedia.alt}
                        className={`w-full h-full object-cover ${activeMedia.position} ${activeMedia.filter}`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className={`absolute inset-0 bg-gradient-to-t ${activeMedia.scrim} pointer-events-none`} />
                    {/* Non-overlapping responsive top badge row */}
                    <div className="absolute inset-x-2.5 top-2.5 sm:inset-x-4 sm:top-4 z-10 flex flex-wrap items-start justify-between gap-1.5 pointer-events-none">
                      <div className="bg-[#102A1C]/90 backdrop-blur-md text-white text-[10px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full border border-[#DFB76C]/30 flex items-center gap-1.5 shadow-md max-w-full">
                        <Sparkles className="w-3 h-3 text-[#DFB76C] shrink-0" />
                        <span className="truncate">{currentItem.time} · {currentItem.tag}</span>
                      </div>
                      <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-[#07170E]/85 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.08em] text-[#FDFBF7] shadow-sm whitespace-nowrap">
                        {activeMedia.badge}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left px-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="heading-card text-[#102A1C] text-lg sm:text-xl">
                        {currentItem.title}
                      </h3>
                      <span className="font-serif text-sm font-semibold text-[#856626] tabular-nums shrink-0">
                        0{activeStep + 1} / 0{DAILY_LIFESTYLE_TIMELINE.length}
                      </span>
                    </div>
                    <p className="text-body-sm font-bold text-[#856626]">{currentItem.subtitle}</p>
                    <p className="text-lead text-[#2D3748] pt-0.5 font-normal">
                      {currentItem.description}
                    </p>
                  </div>

                  <div className="pt-3 px-1 border-t border-[#EFEAE1] flex items-center gap-2 text-xs text-[#4A5568]">
                    <CheckCircle2 className="w-4 h-4 text-[#856626] shrink-0" />
                    <span className="font-medium text-[#2D3748]">Please confirm housekeeping and laundry arrangements during your visit</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

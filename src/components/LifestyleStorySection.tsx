import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Sun, BookOpen, Users, Moon, CheckCircle2, Sparkles } from 'lucide-react';
import { DAILY_LIFESTYLE_TIMELINE } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG, createDirectionalSlideVariants } from '../lib/motion';
import { TiltCard } from './TiltCard';
import { MaskedWordReveal, GoldRuleDraw } from './CinematicReveal';
import {
  BrandedArchitecturalBackdrop,
  BrandedArchitecturalPanel,
  type ArchitecturalMotif,
} from './BrandedArchitecturalPanel';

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

  const isHomepage = sectionId === 'home-daily-life';
  const STEP_MOTIFS: ArchitecturalMotif[] = ['arch', 'grid', 'horizon', 'compass'];
  const STEP_TONES: Array<'emerald' | 'deep'> = ['emerald', 'deep', 'emerald', 'deep'];
  const STEP_ICONS = [Sun, BookOpen, Users, Moon];
  const ActiveIcon = STEP_ICONS[activeStep] ?? Sun;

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
          {/* Left Column: Interactive Timeline Steps with Vertical Gold Rail */}
          <div className="lg:col-span-5 relative space-y-2.5 lg:pl-5">
            <span
              aria-hidden="true"
              className="hidden lg:block absolute left-1.5 top-4 bottom-4 w-[2px] bg-[#DFB76C]/22 rounded-full"
            />
            <motion.span
              aria-hidden="true"
              animate={{
                scaleY: (activeStep + 1) / DAILY_LIFESTYLE_TIMELINE.length,
              }}
              transition={prefersReduced ? { duration: 0 } : { duration: 0.45, ease: LUXURY_EASE }}
              style={{ transformOrigin: 'top center' }}
              className="hidden lg:block absolute left-1.5 top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#DFB76C] to-[#856626] rounded-full shadow-[0_0_8px_rgba(223,183,108,0.45)]"
            />
            {DAILY_LIFESTYLE_TIMELINE.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <motion.button
                  key={idx}
                  type="button"
                  aria-pressed={isActive}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: LUXURY_EASE }}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => {
                    setDirection(idx >= activeStep ? 1 : -1);
                    setActiveStep(idx);
                  }}
                  className={`w-full text-center p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex flex-col items-center gap-2 relative overflow-hidden ${
                    isActive
                      ? 'bg-white border-[#102A1C] shadow-lg ring-1 ring-[#102A1C]/15 sm:scale-[1.01]'
                      : 'bg-[#FAF8F5] border-[#EFEAE1] hover:bg-white hover:border-[#DFB76C]/60'
                  }`}
                >
                  {/* Active Indicator bar */}
                  {isActive && (
                    <motion.div
                      layoutId={prefersReduced ? undefined : 'activeTimelineBar'}
                      transition={prefersReduced ? { duration: 0 } : { duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute inset-x-0 top-0 h-1 bg-[#102A1C]"
                    />
                  )}

                  <div
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive ? 'bg-[#102A1C] text-[#DFB76C] shadow-md' : 'bg-[#F4EFE6] text-[#4A5568]'
                    }`}
                  >
                    {getStepIcon(idx)}
                  </div>

                  <div className="w-full min-w-0">
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <div className="flex items-center gap-1.5">
                        {isActive && (
                          <span className="w-2 h-2 rounded-full bg-[#DFB76C] ring-4 ring-[#DFB76C]/20 shrink-0" />
                        )}
                        <span className="text-xs font-bold text-[#856626] uppercase tracking-wider tabular-nums">
                          {step.time}
                        </span>
                      </div>
                      <span className="text-[11px] font-bold text-[#102A1C] bg-[#FAF8F5] px-2.5 py-0.5 rounded-full border border-[#E2D9C8] whitespace-nowrap">
                        {step.tag}
                      </span>
                    </div>
                    <h3 className="heading-card text-sm sm:text-base text-[#102A1C] mt-1">
                      {step.title}
                    </h3>
                    <p className="text-body-sm text-[#4B5563] mt-0.5 line-clamp-2">{step.subtitle}</p>
                  </div>
                </motion.button>
              );
            })}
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
                  className="space-y-4 sm:space-y-5 text-center"
                >
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] max-h-[290px] w-full bg-[#07170E] group">
                    {!isHomepage && currentItem.image ? (
                      <>
                        <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
                          <img
                            src={currentItem.image}
                            alt={currentItem.title}
                            className={`w-full h-full object-cover object-center ${prefersReduced ? '' : 'animate-bg-drift'}`}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                      </>
                    ) : (
                      <div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.02]">
                        <BrandedArchitecturalPanel
                          motif={STEP_MOTIFS[activeStep] ?? 'arch'}
                          Icon={ActiveIcon}
                          kicker={currentItem.tag}
                          title={currentItem.title}
                          subtitle="Confirm available spaces during your campus visit"
                          tone={STEP_TONES[activeStep] ?? 'emerald'}
                          className="pt-12"
                        />
                      </div>
                    )}
                    {/* Non-overlapping responsive top badge row */}
                    <div className="absolute inset-x-2.5 top-2.5 sm:inset-x-4 sm:top-4 z-10 flex flex-wrap items-start justify-between gap-1.5 pointer-events-none">
                      <div className="bg-[#102A1C]/90 backdrop-blur-md text-white text-[10px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full border border-[#DFB76C]/30 flex items-center gap-1.5 shadow-md max-w-full">
                        <Sparkles className="w-3 h-3 text-[#DFB76C] shrink-0" />
                        <span className="truncate">{currentItem.time} · {currentItem.tag}</span>
                      </div>
                      {!isHomepage && currentItem.badge && (
                        <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-[#07170E]/82 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.08em] text-[#FDFBF7] shadow-sm whitespace-nowrap">
                          {currentItem.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5 text-center">
                    <h3 className="heading-card text-[#102A1C] text-lg sm:text-xl">
                      {currentItem.title}
                    </h3>
                    <p className="text-body-sm font-bold text-[#856626]">{currentItem.subtitle}</p>
                    <p className="text-lead text-[#2D3748] pt-0.5 font-normal mx-auto">
                      {currentItem.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#EFEAE1] flex flex-wrap items-center justify-center gap-3 text-xs text-[#4A5568]">
                    <div className="flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#856626] shrink-0" />
                      <span className="font-medium text-[#2D3748]">Please confirm housekeeping and laundry arrangements during your visit</span>
                    </div>
                    <span className="font-bold text-[#102A1C] tabular-nums bg-[#FAF8F5] px-2.5 py-1 rounded-full border border-[#EFEAE1] shrink-0">
                      0{activeStep + 1} / 0{DAILY_LIFESTYLE_TIMELINE.length}
                    </span>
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

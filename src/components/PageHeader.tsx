import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import {
  MapPin,
  ShieldCheck,
  Sparkles,
  Zap,
  Phone,
  MessageSquare,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import { HOSTEL_INFO } from '../data/hostelData';
import { LUXURY_EASE } from '../lib/motion';
import { MaskedWordReveal, GoldRuleDraw, MagneticButton, useIsCoarsePointer } from './CinematicReveal';

export type PageHeaderVariant =
  | 'editorial'
  | 'architectural'
  | 'ivory'
  | 'dark-gallery'
  | 'masthead'
  | 'concierge';

interface PageHeaderProps {
  variant?: PageHeaderVariant;
  kicker: string;
  title: string;
  titleAccent?: string;
  subtitle: string;
  breadcrumb: string;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
  badge?: string;
  onNavigateHome?: () => void;
  onOpenEnquiry?: (roomName?: string) => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  kicker,
  title,
  titleAccent,
  subtitle,
  breadcrumb,
  imageSrc,
  imageAlt,
  imagePosition,
  badge,
  onNavigateHome,
  onOpenEnquiry,
}) => {
  const phoneHref = `tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`;
  const headerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const isCoarsePointer = useIsCoarsePointer();
  const parallaxActive = !prefersReduced && !isCoarsePointer;
  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const bgParallaxScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  return (
    <section
      ref={headerRef}
      className="hero-shell"
      aria-label={`${breadcrumb} Hero Header`}
    >
      <div className="hero-viewport">
        {/* Full-bleed photographic background with gentle Ken Burns drift, desktop scroll parallax, and readability overlays */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden [contain:paint]">
          {imageSrc && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0.72 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: LUXURY_EASE }}
              style={parallaxActive ? { y: bgParallaxY, scale: bgParallaxScale } : undefined}
              className="w-full h-full"
            >
              <img
                src={imageSrc}
                alt={imageAlt || breadcrumb}
                className={`w-full h-full object-cover ${imagePosition || 'object-center'} select-none ${prefersReduced ? '' : 'animate-bg-drift'}`}
                fetchPriority="high"
                loading="eager"
                decoding="async"
              />
            </motion.div>
          )}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[#05130B]/74" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#040E08]/92 via-[#05130B]/52 to-[#040E08]/74" />
            <div
              style={{
                background:
                  'radial-gradient(ellipse 60% 50% at 50% 35%, rgba(223,183,108,0.16), transparent 72%)',
              }}
              className={`absolute inset-0 ${prefersReduced ? '' : 'animate-veil-drift'}`}
            />
            {parallaxActive && (
              <div
                key={`page-sweep-${breadcrumb}`}
                aria-hidden="true"
                className="animate-hero-lens-sweep absolute inset-y-0 left-0 w-[55%] pointer-events-none"
              />
            )}
          </div>
        </div>

        {/* Optional illustrative badge on conceptual visuals */}
        {badge && (
          <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-6 z-30 pointer-events-none">
            <span className="inline-block max-w-full leading-tight px-3 py-1 rounded-full bg-black/65 backdrop-blur-sm border border-white/25 text-[11px] font-medium uppercase tracking-[0.12em] text-white/95 shadow-sm">
              {badge}
            </span>
          </div>
        )}

        {/* Centered Editorial Header Content */}
        <div
          className={`relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 sm:py-8 my-auto ${
            badge ? 'pt-11 pb-6' : 'py-6'
          }`}
        >
          <div className="max-w-3xl mx-auto space-y-2.5 sm:space-y-3 text-center">
            <motion.nav
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: LUXURY_EASE }}
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-1.5 text-xs font-medium text-slate-300"
            >
              <a
                href="/"
                onClick={(e) => {
                  if (onNavigateHome) {
                    e.preventDefault();
                    onNavigateHome();
                  }
                }}
                className="hover:text-[#DFB76C] transition-colors"
              >
                Home
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-[#DFB76C]/80 shrink-0" />
              <span className="text-[#DFB76C] font-semibold">{breadcrumb}</span>
            </motion.nav>

            <div className="space-y-2 sm:space-y-2.5">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: LUXURY_EASE }}
                className="flex items-center justify-center gap-2 sm:gap-2.5"
              >
                <motion.span
                  aria-hidden="true"
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: LUXURY_EASE }}
                  className="w-5 sm:w-7 h-[1.5px] bg-[#DFB76C] shadow-[0_0_8px_#DFB76C] shrink-0 origin-right"
                />
                <span className={`hero-kicker ${prefersReduced ? '' : 'animate-kicker-settle'}`}>{kicker}</span>
                <motion.span
                  aria-hidden="true"
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: LUXURY_EASE }}
                  className="w-5 sm:w-7 h-[1.5px] bg-[#DFB76C] shadow-[0_0_8px_#DFB76C] shrink-0 origin-left"
                />
              </motion.div>

              <h1 className="title-page text-white pb-1">
                <MaskedWordReveal text={title} immediate delay={0.12} stagger={0.055} />
                {titleAccent && (
                  <>
                    {' '}
                    <MaskedWordReveal
                      text={titleAccent}
                      immediate
                      delay={0.22}
                      stagger={0.055}
                      wordClassName="text-transparent bg-clip-text bg-gradient-to-r from-[#DFB76C] via-[#FFF3D6] to-[#E8C680] italic font-normal pr-0.5"
                    />
                  </>
                )}
              </h1>
              <GoldRuleDraw widthClass="w-20 sm:w-24" align="center" tone="dark" immediate delay={0.36} />

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.25, ease: LUXURY_EASE }}
                className="hero-subtitle max-w-2xl mx-auto"
              >
                {subtitle}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-1"
            >
              {onOpenEnquiry && (
                <MagneticButton>
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onOpenEnquiry(`${breadcrumb} Enquiry`)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-gradient-to-r from-[#DFB76C] via-[#E8C680] to-[#DFB76C] text-[#051009] text-xs sm:text-sm font-bold shadow-[0_4px_20px_rgba(223,183,108,0.35)] hover:shadow-[0_8px_28px_rgba(223,183,108,0.45)] transition-shadow cursor-pointer min-h-[44px] group card-gold-sheen"
                  >
                    <MessageSquare className="w-4 h-4 text-[#051009]" />
                    <span>Enquire Now</span>
                    <ArrowRight className="w-4 h-4 text-[#051009] transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.button>
                </MagneticButton>
              )}

              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                href={phoneHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-black/60 hover:bg-[#102A1C] text-white border border-[#DFB76C]/60 hover:border-[#DFB76C] text-xs sm:text-sm font-semibold backdrop-blur-md shadow-md transition-colors cursor-pointer min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-[#DFB76C]" />
                <span>Call: {HOSTEL_INFO.phonePrimary}</span>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Original bottom ivory highlight strip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.36, ease: LUXURY_EASE }}
        className="relative z-20 w-full bg-[#FAF8F5] border-t border-[#DFB76C]/30 text-[#102A1C] py-2 sm:py-2.5 px-3 sm:px-6 lg:px-8 shadow-md shrink-0"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex-1 flex items-center justify-start md:justify-center lg:justify-start gap-1.5 sm:gap-3 text-xs font-semibold overflow-x-auto no-scrollbar py-0.5">
            {[
              { Icon: MapPin, label: 'Near ISMS Sankalp' },
              { Icon: ShieldCheck, label: '24/7 Security' },
              { Icon: Sparkles, label: 'Housekeeping Support' },
              { Icon: Zap, label: 'Wi-Fi & Power Backup' },
            ].map(({ Icon, label }, idx) => (
              <motion.div
                key={label}
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.4 + idx * 0.055, ease: LUXURY_EASE }}
                className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3 rounded-full bg-white border border-[#EFEAE1] text-[#102A1C] text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 shadow-2xs"
              >
                <Icon className="w-3.5 h-3.5 text-[#DFB76C] shrink-0" />
                <span>{label}</span>
              </motion.div>
            ))}
          </div>

          <a
            href={phoneHref}
            className="text-xs font-bold text-[#102A1C] hover:text-[#8C6D2D] transition-colors items-center gap-1.5 shrink-0 whitespace-nowrap hidden sm:flex"
          >
            <span>Call Admissions:</span>
            <span className="font-mono text-[#8C6D2D]">
              {HOSTEL_INFO.phonePrimary}
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

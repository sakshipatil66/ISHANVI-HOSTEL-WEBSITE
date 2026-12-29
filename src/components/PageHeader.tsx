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
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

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
  backdropMotif?: 'grid' | 'arch' | 'compass';
  onNavigateHome?: () => void;
  onOpenEnquiry?: (roomName?: string) => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  variant = 'dark-gallery',
  kicker,
  title,
  titleAccent,
  subtitle,
  breadcrumb,
  imageSrc,
  imageAlt,
  imagePosition,
  badge,
  backdropMotif,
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

  // Surface and alignment distinctions per route variant
  const isLight = !imageSrc && (variant === 'ivory' || variant === 'masthead');
  const isLeftAligned =
    variant === 'editorial' || variant === 'architectural' || variant === 'concierge';

  const bgGradientClass =
    variant === 'ivory'
      ? 'bg-gradient-to-br from-[#FAF6EE] via-[#F4ECDD] to-[#EAE0CC]'
      : variant === 'masthead'
        ? 'bg-gradient-to-b from-[#F6F0E3] via-[#F1E8D5] to-[#E9DDC3]'
        : variant === 'architectural'
          ? 'bg-gradient-to-br from-[#06150E] via-[#0B2217] to-[#123123]'
          : variant === 'concierge'
            ? 'bg-gradient-to-br from-[#071910] via-[#0E281B] to-[#163826]'
            : variant === 'editorial'
              ? 'bg-gradient-to-br from-[#071C12] via-[#0E2A1C] to-[#153724]'
              : 'bg-gradient-to-br from-[#030C07] via-[#091D12] to-[#112C1D]';

  const secondaryColumn = (() => {
    if (variant === 'editorial') {
      return (
        <div className="hidden lg:flex flex-col items-end justify-end text-right border-l border-[#DFB76C]/25 pl-8 py-2">
          <span className="font-serif text-7xl leading-none text-[#DFB76C]/30 tabular-nums select-none">
            01
          </span>
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFB76C]">
            Ambegaon Bk · Pune
          </p>
          <p className="mt-1 text-xs text-[#E5ECE7]/80 max-w-[200px]">
            Student &amp; working professional residence near ISMS Sankalp.
          </p>
        </div>
      );
    }
    if (variant === 'architectural') {
      return (
        <div className="hidden lg:block border-l border-[#DFB76C]/28 pl-8 py-1 text-left">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#DFB76C] mb-3">
            Room Categories
          </p>
          <ul className="space-y-2.5 text-xs text-[#E6ECE8]/90">
            <li className="flex items-baseline gap-3 border-b border-white/12 pb-2">
              <span className="font-mono text-[#DFB76C] tabular-nums">01</span>
              <span className="font-medium">Single Room · Private</span>
            </li>
            <li className="flex items-baseline gap-3 border-b border-white/12 pb-2">
              <span className="font-mono text-[#DFB76C] tabular-nums">02</span>
              <span className="font-medium">Double / Sharing · Twin</span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono text-[#DFB76C] tabular-nums">03</span>
              <span className="font-medium">Premium Room · Upgraded</span>
            </li>
          </ul>
        </div>
      );
    }
    if (variant === 'concierge') {
      return (
        <div className="hidden lg:block rounded-2xl border border-[#DFB76C]/32 bg-[#06160D]/72 backdrop-blur-sm p-6 text-left space-y-3 min-w-[270px]">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#DFB76C]">
            Direct Admissions Desk
          </p>
          <dl className="divide-y divide-white/12 text-xs">
            <div className="py-2 flex items-center justify-between gap-4">
              <dt className="text-[#CBD5CE]">Visiting Hours</dt>
              <dd className="font-semibold text-white">9 AM – 8 PM</dd>
            </div>
            <div className="py-2 flex items-center justify-between gap-4">
              <dt className="text-[#CBD5CE]">Helpline</dt>
              <dd className="font-mono font-semibold text-[#DFB76C]">{HOSTEL_INFO.phonePrimary}</dd>
            </div>
            <div className="py-2 flex items-center justify-between gap-4">
              <dt className="text-[#CBD5CE]">Location</dt>
              <dd className="font-semibold text-white">Ambegaon Bk</dd>
            </div>
          </dl>
        </div>
      );
    }
    return null;
  })();

  return (
    <section
      ref={headerRef}
      className="hero-shell"
      aria-label={`${breadcrumb} Hero Header`}
    >
      <div className={`hero-viewport ${isLight ? bgGradientClass : ''}`}>
        {/* Background layer */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden [contain:paint]">
          {imageSrc ? (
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
          ) : (
            <div className={`w-full h-full ${bgGradientClass}`}>
              <BrandedArchitecturalBackdrop
                tone={isLight ? 'warm-ivory' : 'emerald'}
                motif={backdropMotif || (variant === 'architectural' ? 'grid' : variant === 'concierge' ? 'compass' : 'arch')}
              />
            </div>
          )}

          {!isLight ? (
            <div className="absolute inset-0">
              <div className={`absolute inset-0 ${imageSrc ? 'bg-[#05130B]/74' : 'bg-[#05130B]/28'}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040E08]/90 via-[#05130B]/40 to-[#040E08]/68" />
              <div
                style={{
                  background:
                    variant === 'editorial' || variant === 'architectural'
                      ? 'radial-gradient(ellipse 52% 60% at 82% 45%, rgba(223,183,108,0.18), transparent 72%)'
                      : 'radial-gradient(ellipse 60% 50% at 50% 35%, rgba(223,183,108,0.16), transparent 72%)',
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
          ) : (
            <div className="absolute inset-0">
              <div
                style={{
                  background:
                    'radial-gradient(ellipse 58% 54% at 50% 38%, rgba(197,160,89,0.2), transparent 72%)',
                }}
                className="absolute inset-0"
              />
              {variant === 'masthead' && (
                <>
                  <div className="absolute inset-x-6 sm:inset-x-12 top-6 h-px bg-[#102A1C]/15" />
                  <div className="absolute inset-x-6 sm:inset-x-12 bottom-6 h-px bg-[#102A1C]/15" />
                </>
              )}
            </div>
          )}
        </div>

        {/* Dark gallery corner exhibition aperture hairlines */}
        {variant === 'dark-gallery' && (
          <div aria-hidden="true" className="hidden md:block absolute inset-6 z-10 pointer-events-none">
            <span className="absolute top-0 left-0 w-7 h-7 border-t border-l border-[#DFB76C]/45" />
            <span className="absolute top-0 right-0 w-7 h-7 border-t border-r border-[#DFB76C]/45" />
            <span className="absolute bottom-0 left-0 w-7 h-7 border-b border-l border-[#DFB76C]/45" />
            <span className="absolute bottom-0 right-0 w-7 h-7 border-b border-r border-[#DFB76C]/45" />
          </div>
        )}

        {/* Optional illustrative badge */}
        {badge && (
          <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-6 z-30 pointer-events-none">
            <span
              className={`inline-block max-w-full leading-tight px-3 py-1 rounded-full border text-[11px] font-medium uppercase tracking-[0.12em] shadow-sm ${
                isLight
                  ? 'bg-white/85 border-[#C5A059]/45 text-[#102A1C]'
                  : 'bg-black/65 backdrop-blur-sm border-white/25 text-white/95'
              }`}
            >
              {badge}
            </span>
          </div>
        )}

        {/* Header Content */}
        <div
          className={`relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 sm:py-8 my-auto ${
            badge ? 'pt-11 pb-6' : 'py-6'
          }`}
        >
          <div
            className={
              isLeftAligned && secondaryColumn
                ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'
                : 'max-w-3xl mx-auto'
            }
          >
            <div
              className={`space-y-2.5 sm:space-y-3 ${
                isLeftAligned && secondaryColumn
                  ? 'lg:col-span-8 text-center lg:text-left'
                  : 'text-center'
              }`}
            >
              <motion.nav
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.04, ease: LUXURY_EASE }}
                aria-label="Breadcrumb"
                className={`flex items-center gap-1.5 text-xs font-medium ${
                  isLeftAligned && secondaryColumn
                    ? 'justify-center lg:justify-start'
                    : 'justify-center'
                } ${isLight ? 'text-[#5B6676]' : 'text-slate-300'}`}
              >
                <a
                  href="/"
                  onClick={(e) => {
                    if (onNavigateHome) {
                      e.preventDefault();
                      onNavigateHome();
                    }
                  }}
                  className={isLight ? 'hover:text-[#102A1C] transition-colors' : 'hover:text-[#DFB76C] transition-colors'}
                >
                  Home
                </a>
                <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isLight ? 'text-[#856626]' : 'text-[#DFB76C]/80'}`} />
                <span className={`font-semibold ${isLight ? 'text-[#856626]' : 'text-[#DFB76C]'}`}>
                  {breadcrumb}
                </span>
              </motion.nav>

              <div className="space-y-2 sm:space-y-2.5">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: LUXURY_EASE }}
                  className={`flex items-center gap-2 sm:gap-2.5 ${
                    isLeftAligned && secondaryColumn
                      ? 'justify-center lg:justify-start'
                      : 'justify-center'
                  }`}
                >
                  <motion.span
                    aria-hidden="true"
                    initial={prefersReduced ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.55, delay: 0.1, ease: LUXURY_EASE }}
                    className={`w-5 sm:w-7 h-[1.5px] shrink-0 origin-right ${
                      isLight ? 'bg-[#856626]' : 'bg-[#DFB76C] shadow-[0_0_8px_#DFB76C]'
                    }`}
                  />
                  <span
                    className={`hero-kicker ${isLight ? '!text-[#856626]' : ''} ${
                      prefersReduced ? '' : 'animate-kicker-settle'
                    }`}
                  >
                    {kicker}
                  </span>
                  {(!isLeftAligned || !secondaryColumn) && (
                    <motion.span
                      aria-hidden="true"
                      initial={prefersReduced ? false : { scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.55, delay: 0.1, ease: LUXURY_EASE }}
                      className={`w-5 sm:w-7 h-[1.5px] shrink-0 origin-left ${
                        isLight ? 'bg-[#856626]' : 'bg-[#DFB76C] shadow-[0_0_8px_#DFB76C]'
                      }`}
                    />
                  )}
                </motion.div>

                <h1 className={`title-page pb-1 ${isLight ? 'text-[#102A1C]' : 'text-white'}`}>
                  <MaskedWordReveal text={title} immediate delay={0.12} stagger={0.055} />
                  {titleAccent && (
                    <>
                      {' '}
                      <MaskedWordReveal
                        text={titleAccent}
                        immediate
                        delay={0.22}
                        stagger={0.055}
                        wordClassName={
                          isLight
                            ? 'text-[#856626] italic font-normal pr-0.5'
                            : 'text-transparent bg-clip-text bg-gradient-to-r from-[#DFB76C] via-[#FFF3D6] to-[#E8C680] italic font-normal pr-0.5'
                        }
                      />
                    </>
                  )}
                </h1>
                <GoldRuleDraw
                  widthClass="w-20 sm:w-24"
                  align={isLeftAligned && secondaryColumn ? 'left' : 'center'}
                  tone={isLight ? 'light' : 'dark'}
                  immediate
                  delay={0.36}
                  className={isLeftAligned && secondaryColumn ? 'mx-auto lg:mx-0' : ''}
                />

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.25, ease: LUXURY_EASE }}
                  className={`hero-subtitle max-w-2xl ${
                    isLeftAligned && secondaryColumn ? 'mx-auto lg:mx-0' : 'mx-auto'
                  } ${isLight ? '!text-[#4A5568]' : ''}`}
                >
                  {subtitle}
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.34, ease: LUXURY_EASE }}
                className={`flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1 ${
                  isLeftAligned && secondaryColumn
                    ? 'justify-center lg:justify-start'
                    : 'justify-center'
                }`}
              >
                {onOpenEnquiry && (
                  <MagneticButton>
                    <motion.button
                      type="button"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onOpenEnquiry(`${breadcrumb} Enquiry`)}
                      className={
                        isLight
                          ? 'inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-[#102A1C] hover:bg-[#1B3B2B] text-[#FDFBF7] text-xs sm:text-sm font-bold shadow-md transition-colors cursor-pointer min-h-[44px] group'
                          : 'inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-gradient-to-r from-[#DFB76C] via-[#E8C680] to-[#DFB76C] text-[#051009] text-xs sm:text-sm font-bold shadow-[0_4px_20px_rgba(223,183,108,0.35)] hover:shadow-[0_8px_28px_rgba(223,183,108,0.45)] transition-shadow cursor-pointer min-h-[44px] group card-gold-sheen'
                      }
                    >
                      <MessageSquare className={`w-4 h-4 ${isLight ? 'text-[#DFB76C]' : 'text-[#051009]'}`} />
                      <span>Enquire Now</span>
                      <ArrowRight className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 ${isLight ? 'text-[#DFB76C]' : 'text-[#051009]'}`} />
                    </motion.button>
                  </MagneticButton>
                )}

                <motion.a
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  href={phoneHref}
                  className={
                    isLight
                      ? 'inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-white hover:bg-[#FAF6ED] text-[#102A1C] border border-[#C5A059]/60 text-xs sm:text-sm font-semibold shadow-2xs transition-colors cursor-pointer min-h-[44px]'
                      : 'inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-black/60 hover:bg-[#102A1C] text-white border border-[#DFB76C]/60 hover:border-[#DFB76C] text-xs sm:text-sm font-semibold backdrop-blur-md shadow-md transition-colors cursor-pointer min-h-[44px]'
                  }
                >
                  <Phone className={`w-4 h-4 ${isLight ? 'text-[#856626]' : 'text-[#DFB76C]'}`} />
                  <span>Call: {HOSTEL_INFO.phonePrimary}</span>
                </motion.a>
              </motion.div>
            </div>

            {isLeftAligned && secondaryColumn && (
              <div className="lg:col-span-4 flex justify-end">{secondaryColumn}</div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom highlight strip (harmonizes with light or dark header variant) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.36, ease: LUXURY_EASE }}
        className={`relative z-20 w-full py-2 sm:py-2.5 px-3 sm:px-6 lg:px-8 shadow-md shrink-0 border-t ${
          isLight
            ? 'bg-[#102A1C] border-[#DFB76C]/35 text-white'
            : 'bg-[#FAF8F5] border-[#DFB76C]/30 text-[#102A1C]'
        }`}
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
                className={`flex items-center gap-1.5 px-2.5 py-1 sm:px-3 rounded-full border text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 shadow-2xs ${
                  isLight
                    ? 'bg-white/10 border-[#DFB76C]/30 text-[#FDFBF7]'
                    : 'bg-white border-[#EFEAE1] text-[#102A1C]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-[#DFB76C] shrink-0" />
                <span>{label}</span>
              </motion.div>
            ))}
          </div>

          <a
            href={phoneHref}
            className={`text-xs font-bold transition-colors items-center gap-1.5 shrink-0 whitespace-nowrap hidden sm:flex ${
              isLight ? 'text-[#FDFBF7] hover:text-[#DFB76C]' : 'text-[#102A1C] hover:text-[#8C6D2D]'
            }`}
          >
            <span>Call Admissions:</span>
            <span className={`font-mono ${isLight ? 'text-[#DFB76C]' : 'text-[#8C6D2D]'}`}>
              {HOSTEL_INFO.phonePrimary}
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

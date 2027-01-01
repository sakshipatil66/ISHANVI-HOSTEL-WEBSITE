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

const CHAPTER_META: Record<PageHeaderVariant, { num: string; label: string; note: string }> = {
  editorial: {
    num: '01',
    label: 'Residence Story',
    note: 'Ambegaon Bk · Near ISMS Sankalp',
  },
  architectural: {
    num: '02',
    label: 'Room Categories',
    note: 'Single · Double / Sharing · Premium',
  },
  ivory: {
    num: '03',
    label: 'Daily Essentials',
    note: 'Wi-Fi · Security · Housekeeping',
  },
  'dark-gallery': {
    num: '04',
    label: 'Visual Archive',
    note: 'Supplied Room Views & Motion Films',
  },
  masthead: {
    num: '05',
    label: 'Resident Voices',
    note: 'Students · Professionals · Parents',
  },
  concierge: {
    num: '06',
    label: 'Admissions Desk',
    note: HOSTEL_INFO.visitingHours,
  },
};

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
  const mediaParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const mediaParallaxScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.07]);

  const isLight = variant === 'ivory' || variant === 'masthead';
  const meta = CHAPTER_META[variant];
  const isMediaLeft = variant === 'masthead';

  const surfaceClass = isLight
    ? variant === 'masthead'
      ? 'bg-[#F5EFE2] text-[#102A1C]'
      : 'bg-[#FAF6EE] text-[#102A1C]'
    : variant === 'dark-gallery'
      ? 'bg-[#07180F] text-[#FDFBF7]'
      : variant === 'architectural'
        ? 'bg-[#0B2116] text-[#FDFBF7]'
        : variant === 'concierge'
          ? 'bg-[#0C2518] text-[#FDFBF7]'
          : 'bg-[#0F2A1C] text-[#FDFBF7]';

  return (
    <section
      ref={headerRef}
      className={`relative w-full overflow-x-clip ${surfaceClass}`}
      aria-label={`${breadcrumb} Hero Header`}
    >
      {/* Subtle architectural background motif strictly on typography canvas */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-45">
        <BrandedArchitecturalBackdrop
          tone={isLight ? 'warm-ivory' : 'emerald'}
          motif={backdropMotif || (variant === 'architectural' ? 'grid' : variant === 'concierge' ? 'compass' : 'arch')}
        />
      </div>

      {/* Main Split Editorial Masthead */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-9 pb-7 sm:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center min-h-[320px] sm:min-h-[370px]">
          {/* Typography Column */}
          <div
            className={`lg:col-span-6 space-y-5 text-left ${
              isMediaLeft ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4'
            }`}
          >
            {/* Breadcrumb + Chapter Index */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: LUXURY_EASE }}
              className={`flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b ${
                isLight ? 'border-[#102A1C]/14' : 'border-[#DFB76C]/24'
              }`}
            >
              <nav
                aria-label="Breadcrumb"
                className={`flex items-center gap-1.5 text-xs font-medium ${
                  isLight ? 'text-[#526058]' : 'text-[#CBD6CF]'
                }`}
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
                <ChevronRight aria-hidden="true" className={`w-3.5 h-3.5 shrink-0 ${isLight ? 'text-[#856626]' : 'text-[#DFB76C]/80'}`} />
                <span className={`font-semibold ${isLight ? 'text-[#856626]' : 'text-[#DFB76C]'}`}>
                  {breadcrumb}
                </span>
              </nav>

              <span
                className={`font-mono text-[11px] uppercase tracking-[0.2em] tabular-nums ${
                  isLight ? 'text-[#856626]' : 'text-[#DFB76C]/90'
                }`}
              >
                {meta.num} / {meta.label}
              </span>
            </motion.div>

            {/* Kicker */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: LUXURY_EASE }}
              className="flex items-center gap-2.5"
            >
              <span
                aria-hidden="true"
                className={`w-7 h-[1.5px] shrink-0 ${isLight ? 'bg-[#8C6D2D]' : 'bg-[#DFB76C]'}`}
              />
              <span
                className={`text-[11px] font-bold uppercase tracking-[0.22em] ${
                  isLight ? 'text-[#856626]' : 'text-[#DFB76C]'
                }`}
              >
                {kicker}
              </span>
            </motion.div>

            {/* Monumental Playfair Display Headline */}
            <div className="space-y-2.5">
              <h1
                className={`font-serif text-[2.45rem] sm:text-5xl lg:text-[3.75rem] leading-[1.06] tracking-[-0.02em] font-medium ${
                  isLight ? 'text-[#102A1C]' : 'text-[#FDFBF7]'
                }`}
              >
                <MaskedWordReveal text={title} immediate delay={0.12} stagger={0.055} />
                {titleAccent && (
                  <>
                    {' '}
                    <span className="block sm:inline">
                      <MaskedWordReveal
                        text={titleAccent}
                        immediate
                        delay={0.22}
                        stagger={0.055}
                        wordClassName={
                          isLight
                            ? 'text-[#856626] italic font-normal'
                            : 'text-[#DFB76C] italic font-normal'
                        }
                      />
                    </span>
                  </>
                )}
              </h1>
              <GoldRuleDraw
                widthClass="w-20 sm:w-28"
                align="left"
                tone={isLight ? 'light' : 'dark'}
                immediate
                delay={0.34}
              />
            </div>

            {/* Editorial Subtitle */}
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.24, ease: LUXURY_EASE }}
              className={`text-sm sm:text-[15.5px] leading-[1.72] max-w-xl ${
                isLight ? 'text-[#3F4B43]' : 'text-[#E1E9E4]'
              }`}
            >
              {subtitle}
            </motion.p>

            {/* Action Row */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              {onOpenEnquiry && (
                <MagneticButton>
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onOpenEnquiry(`${breadcrumb} Enquiry`)}
                    className={
                      isLight
                        ? 'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#102A1C] hover:bg-[#1B3B2B] text-[#FDFBF7] text-xs sm:text-sm font-bold shadow-md transition-colors cursor-pointer min-h-[44px] group'
                        : 'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#DFB76C] via-[#E8C680] to-[#DFB76C] text-[#051009] text-xs sm:text-sm font-bold shadow-[0_6px_22px_rgba(223,183,108,0.3)] hover:shadow-[0_10px_28px_rgba(223,183,108,0.42)] transition-shadow cursor-pointer min-h-[44px] group card-gold-sheen'
                    }
                  >
                    <MessageSquare aria-hidden="true" className={`w-4 h-4 ${isLight ? 'text-[#DFB76C]' : 'text-[#051009]'}`} />
                    <span>Enquire Now</span>
                    <ArrowRight aria-hidden="true" className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 ${isLight ? 'text-[#DFB76C]' : 'text-[#051009]'}`} />
                  </motion.button>
                </MagneticButton>
              )}

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={phoneHref}
                className={
                  isLight
                    ? 'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#FAF6ED] text-[#102A1C] border border-[#C5A059]/60 text-xs sm:text-sm font-semibold transition-colors cursor-pointer min-h-[44px]'
                    : 'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-transparent hover:bg-white/10 text-[#FDFBF7] border border-[#DFB76C]/55 hover:border-[#DFB76C] text-xs sm:text-sm font-semibold transition-colors cursor-pointer min-h-[44px]'
                }
              >
                <Phone aria-hidden="true" className={`w-4 h-4 ${isLight ? 'text-[#856626]' : 'text-[#DFB76C]'}`} />
                <span className="tabular-nums">{HOSTEL_INFO.phonePrimary}</span>
              </motion.a>
            </motion.div>

            {/* Concierge Quick Ledger on /contact or Room Index on /rooms */}
            {variant === 'concierge' && (
              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-5 border-t border-[#DFB76C]/22 text-xs">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-[#DFB76C]">Visiting Hours</dt>
                  <dd className="mt-1 font-medium text-[#FDFBF7] tabular-nums">{HOSTEL_INFO.visitingHours}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-[#DFB76C]">Email Desk</dt>
                  <dd className="mt-1 font-medium text-[#FDFBF7] truncate">{HOSTEL_INFO.email}</dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-[#DFB76C]">Landmark</dt>
                  <dd className="mt-1 font-medium text-[#FDFBF7]">Near ISMS Sankalp</dd>
                </div>
              </dl>
            )}

            {variant === 'architectural' && (
              <div className="grid grid-cols-3 gap-3 pt-5 border-t border-[#DFB76C]/22 text-xs">
                {[
                  { num: '01', label: 'Single Room' },
                  { num: '02', label: 'Double / Sharing' },
                  { num: '03', label: 'Premium Room' },
                ].map((item) => (
                  <div key={item.num} className="space-y-0.5">
                    <span className="block font-mono text-[11px] text-[#DFB76C] tabular-nums">{item.num}</span>
                    <span className="block font-medium text-[#FDFBF7] leading-snug">{item.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Crisp Unobstructed Photographic Frame Column */}
          <div
            className={`lg:col-span-6 ${
              isMediaLeft ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.72, delay: 0.14, ease: LUXURY_EASE }}
              className="relative"
            >
              {/* Architectural corner frame accent */}
              <div
                aria-hidden="true"
                className={`hidden sm:block absolute -inset-2.5 pointer-events-none rounded-[28px] border ${
                  isLight ? 'border-[#C5A059]/35' : 'border-[#DFB76C]/32'
                }`}
              />

              <figure
                className={`relative overflow-hidden rounded-[22px] shadow-2xl aspect-[16/10] ${
                  isLight ? 'bg-[#EAE0CC]' : 'bg-[#05120A]'
                }`}
              >
                {imageSrc ? (
                  <motion.div
                    style={parallaxActive ? { y: mediaParallaxY, scale: mediaParallaxScale } : undefined}
                    className="w-full h-full will-change-transform"
                  >
                    <img
                      src={imageSrc}
                      alt={imageAlt || breadcrumb}
                      className={`w-full h-full object-cover ${imagePosition || 'object-center'} select-none`}
                      fetchPriority="high"
                      loading="eager"
                      decoding="async"
                    />
                  </motion.div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-10 text-center">
                    <div>
                      <p className="font-serif text-5xl text-[#DFB76C]/50 tabular-nums">{meta.num}</p>
                      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#8C6D2D]">{meta.label}</p>
                    </div>
                  </div>
                )}

                {/* Subtle bottom gradient ONLY for caption legibility — 82%+ of photo stays crystal clear */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#06140C]/80 via-[#06140C]/28 to-transparent pointer-events-none"
                />

                {badge && (
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-sm bg-[#06140C]/82 backdrop-blur-sm border border-[#DFB76C]/40 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FDFBF7] pointer-events-none">
                    {badge}
                  </span>
                )}

                <figcaption className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-3 text-[11px] text-[#FDFBF7]/95 pointer-events-none">
                  <span className="font-medium tracking-[0.04em] truncate">{meta.note}</span>
                  <span className="font-mono text-[#DFB76C] uppercase tracking-[0.14em] shrink-0">
                    Supplied View
                  </span>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Clean Hairline-Separated Editorial Spec Strip (zero pill capsules) */}
      <div
        className={`relative z-10 w-full border-y ${
          isLight
            ? 'bg-[#102A1C] border-[#DFB76C]/32 text-[#FDFBF7]'
            : 'bg-[#FAF8F5] border-[#E4D9C3] text-[#102A1C]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-current/12">
              {[
                { Icon: MapPin, label: 'Near ISMS Sankalp' },
                { Icon: ShieldCheck, label: '24/7 Security' },
                { Icon: Sparkles, label: 'Housekeeping Support' },
                { Icon: Zap, label: 'Wi-Fi & Power Backup' },
              ].map(({ Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center justify-center lg:justify-start gap-2.5 py-3 px-2 lg:px-5 text-[11.5px] sm:text-xs font-semibold tracking-[0.01em]"
                >
                  <Icon aria-hidden="true" className="w-3.5 h-3.5 text-[#DFB76C] shrink-0" />
                  <span className="truncate">{label}</span>
                </div>
              ))}
            </div>

            <a
              href={phoneHref}
              className={`hidden xl:inline-flex items-center gap-2 pl-5 py-3 border-l text-xs font-bold shrink-0 whitespace-nowrap transition-colors ${
                isLight
                  ? 'border-[#DFB76C]/25 text-[#FDFBF7] hover:text-[#DFB76C]'
                  : 'border-[#102A1C]/12 text-[#102A1C] hover:text-[#856626]'
              }`}
            >
              <span className="uppercase tracking-[0.14em] text-[10px] opacity-75">Admissions</span>
              <span className={`font-mono tabular-nums ${isLight ? 'text-[#DFB76C]' : 'text-[#856626]'}`}>
                {HOSTEL_INFO.phonePrimary}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

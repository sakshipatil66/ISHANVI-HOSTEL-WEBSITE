import React from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  ShieldCheck,
  Sparkles,
  Zap,
  Phone,
  MessageSquare,
  MessageCircle,
  ArrowRight,
  ChevronRight,
  Clock,
  Quote,
  Bed,
  Camera,
} from 'lucide-react';
import { HOSTEL_INFO } from '../data/hostelData';
import { LUXURY_EASE } from '../lib/motion';
import { TiltCard } from './TiltCard';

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
  variant = 'editorial',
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
  const isLight = variant === 'ivory' || variant === 'masthead';
  const phoneHref = `tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`;
  const whatsappHref = `https://wa.me/${HOSTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello ISHANVI Hostel, I would like to inquire about room availability.'
  )}`;

  const renderBreadcrumb = (align: 'left' | 'center' = 'left') => (
    <motion.nav
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.04, ease: LUXURY_EASE }}
      aria-label="Breadcrumb"
      className={`flex items-center ${align === 'center' ? 'justify-center' : 'justify-start'} gap-1.5 text-xs font-medium ${
        isLight ? 'text-[#5B6676]' : 'text-slate-300'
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
      <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isLight ? 'text-[#A8833E]' : 'text-[#DFB76C]/80'}`} />
      <span className={isLight ? 'text-[#856626] font-semibold' : 'text-[#DFB76C] font-semibold'}>
        {breadcrumb}
      </span>
    </motion.nav>
  );

  const renderActions = (align: 'left' | 'center' = 'left') => (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.28, ease: LUXURY_EASE }}
      className={`flex flex-wrap items-center ${align === 'center' ? 'justify-center' : 'justify-start'} gap-2.5 sm:gap-3 pt-1`}
    >
      {onOpenEnquiry && (
        <motion.button
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onOpenEnquiry(`${breadcrumb} Enquiry`)}
          className={`card-gold-sheen inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-shadow cursor-pointer min-h-[44px] group ${
            isLight
              ? 'bg-[#102A1C] text-white shadow-lg hover:bg-[#1B3B2B]'
              : 'bg-gradient-to-r from-[#DFB76C] via-[#E8C680] to-[#DFB76C] text-[#051009] shadow-[0_4px_20px_rgba(223,183,108,0.35)] hover:shadow-[0_8px_28px_rgba(223,183,108,0.45)]'
          }`}
        >
          <MessageSquare className={`w-4 h-4 ${isLight ? 'text-[#DFB76C]' : 'text-[#051009]'}`} />
          <span>Enquire Now</span>
          <ArrowRight className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 ${isLight ? 'text-[#DFB76C]' : 'text-[#051009]'}`} />
        </motion.button>
      )}

      <motion.a
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        href={phoneHref}
        className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer min-h-[44px] ${
          isLight
            ? 'bg-white hover:bg-[#FAF6ED] text-[#102A1C] border border-[#DFB76C]/60 shadow-sm'
            : 'bg-black/55 hover:bg-[#102A1C] text-white border border-[#DFB76C]/60 hover:border-[#DFB76C] backdrop-blur-md shadow-md'
        }`}
      >
        <Phone className={`w-4 h-4 ${isLight ? 'text-[#A8833E]' : 'text-[#DFB76C]'}`} />
        <span>Call: {HOSTEL_INFO.phonePrimary}</span>
      </motion.a>
    </motion.div>
  );

  const renderBottomStrip = () => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.34, ease: LUXURY_EASE }}
      className={`relative z-20 w-full py-2.5 px-3 sm:px-6 lg:px-8 shrink-0 border-t ${
        isLight
          ? 'bg-[#102A1C] border-[#DFB76C]/40 text-white'
          : 'bg-[#FAF8F5] border-[#DFB76C]/30 text-[#102A1C] shadow-md'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex-1 flex items-center justify-start md:justify-center lg:justify-start gap-1.5 sm:gap-3 text-xs font-semibold overflow-x-auto no-scrollbar py-0.5">
          {[
            { Icon: MapPin, label: 'Near ISMS Sankalp' },
            { Icon: ShieldCheck, label: '24/7 Security' },
            { Icon: Sparkles, label: 'Housekeeping Support' },
            { Icon: Zap, label: 'Wi-Fi & Power Backup' },
          ].map(({ Icon, label }) => (
            <div
              key={label}
              className={`flex items-center gap-1.5 px-2.5 py-1 sm:px-3 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 border ${
                isLight
                  ? 'bg-white/10 border-[#DFB76C]/35 text-[#FDFBF7]'
                  : 'bg-white border-[#EFEAE1] text-[#102A1C] shadow-2xs'
              }`}
            >
              <Icon className="w-3.5 h-3.5 text-[#DFB76C] shrink-0" />
              <span>{label}</span>
            </div>
          ))}
        </div>

        <a
          href={phoneHref}
          className={`text-xs font-bold transition-colors items-center gap-1.5 shrink-0 whitespace-nowrap hidden sm:flex ${
            isLight ? 'text-white hover:text-[#DFB76C]' : 'text-[#102A1C] hover:text-[#8C6D2D]'
          }`}
        >
          <span>Call Admissions:</span>
          <span className={`font-mono ${isLight ? 'text-[#DFB76C]' : 'text-[#8C6D2D]'}`}>
            {HOSTEL_INFO.phonePrimary}
          </span>
        </a>
      </div>
    </motion.div>
  );

  /* =========================================================
     VARIANT 1: /about — Editorial Magazine Split (Arched Photo)
     ========================================================= */
  if (variant === 'editorial') {
    return (
      <section className="relative w-full bg-gradient-to-br from-[#0A1E13] via-[#102A1C] to-[#07150D] text-white overflow-hidden" aria-label={`${breadcrumb} Header`}>
        <div className="absolute -top-28 -left-24 w-96 h-96 rounded-full bg-[#DFB76C]/10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4 text-left">
              {renderBreadcrumb('left')}
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-[1.5px] bg-[#DFB76C]" />
                <span className="hero-kicker">{kicker}</span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12, ease: LUXURY_EASE }}
                className="title-page text-white"
              >
                {title}{' '}
                {titleAccent && (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DFB76C] via-[#FFF3D6] to-[#E8C680] italic font-normal">
                    {titleAccent}
                  </span>
                )}
              </motion.h1>
              <p className="hero-subtitle max-w-xl">{subtitle}</p>
              {renderActions('left')}
            </div>

            {imageSrc && (
              <motion.div
                initial={{ opacity: 0, x: 24, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.16, ease: LUXURY_EASE }}
                className="lg:col-span-6 perspective-stage"
              >
                <TiltCard maxTilt={3.5} className="rounded-tl-[4.5rem] rounded-tr-3xl rounded-bl-3xl rounded-br-3xl gold-frame-offset">
                  <div className="relative z-10 rounded-tl-[4.5rem] rounded-tr-3xl rounded-bl-3xl rounded-br-3xl overflow-hidden border-2 border-[#DFB76C]/35 shadow-2xl aspect-[16/10] bg-[#07170E] card-gold-sheen">
                    <img
                      src={imageSrc}
                      alt={imageAlt || breadcrumb}
                      className={`w-full h-full object-cover ${imagePosition || 'object-center'}`}
                      fetchPriority="high"
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/60 via-transparent to-transparent pointer-events-none" />
                    {badge && (
                      <span className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 px-3 py-1 rounded-full bg-black/70 backdrop-blur-sm border border-[#DFB76C]/50 text-[11px] font-medium uppercase tracking-[0.12em] text-[#FDFBF7] shadow-sm">
                        {badge}
                      </span>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            )}
          </div>
        </div>
        {renderBottomStrip()}
      </section>
    );
  }

  /* =========================================================
     VARIANT 2: /rooms — Architectural Catalog Split
     ========================================================= */
  if (variant === 'architectural') {
    return (
      <section className="relative w-full bg-[#0E2016] text-white overflow-hidden" aria-label={`${breadcrumb} Header`}>
        <div className="absolute inset-0 editorial-grid-pattern opacity-25 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {imageSrc && (
              <motion.div
                initial={{ opacity: 0, x: -24, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.12, ease: LUXURY_EASE }}
                className="lg:col-span-5 order-2 lg:order-1 perspective-stage"
              >
                <TiltCard maxTilt={4} className="rounded-2xl gold-frame-offset">
                  <div className="relative z-10 rounded-2xl overflow-hidden border border-[#DFB76C]/40 shadow-2xl aspect-[4/3] bg-[#07170E] card-gold-sheen">
                    <img
                      src={imageSrc}
                      alt={imageAlt || breadcrumb}
                      className={`w-full h-full object-cover ${imagePosition || 'object-center'}`}
                      fetchPriority="high"
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/75 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#DFB76C]">
                        <Bed className="w-3.5 h-3.5" /> Single, Double &amp; Premium
                      </span>
                      <span className="font-mono text-[10px] text-white/75">03 OPTIONS</span>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            )}

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-4 text-left">
              {renderBreadcrumb('left')}
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-[1.5px] bg-[#DFB76C]" />
                <span className="hero-kicker">{kicker}</span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12, ease: LUXURY_EASE }}
                className="title-page text-white"
              >
                {title}{' '}
                {titleAccent && (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DFB76C] via-[#FFF3D6] to-[#E8C680] italic font-normal">
                    {titleAccent}
                  </span>
                )}
              </motion.h1>
              <p className="hero-subtitle max-w-2xl">{subtitle}</p>
              {renderActions('left')}
            </div>
          </div>
        </div>
        {renderBottomStrip()}
      </section>
    );
  }

  /* =========================================================
     VARIANT 3: /amenities — Refined Warm Ivory Editorial Header
     ========================================================= */
  if (variant === 'ivory') {
    return (
      <section className="relative w-full bg-gradient-to-br from-[#FAF6ED] via-[#FDFBF7] to-[#F2EADF] text-[#102A1C] overflow-hidden" aria-label={`${breadcrumb} Header`}>
        <div className="absolute inset-0 editorial-grid-pattern opacity-45 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full border border-[#C5A059]/30 pointer-events-none animate-aura-slow" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full border border-[#C5A059]/25 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative z-10 text-center space-y-4">
          {renderBreadcrumb('center')}
          <div className="flex items-center justify-center gap-2.5">
            <span className="w-7 h-[1.5px] bg-[#C5A059]" />
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#856626]">{kicker}</span>
            <span className="w-7 h-[1.5px] bg-[#C5A059]" />
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: LUXURY_EASE }}
            className="title-page text-[#102A1C] max-w-3xl mx-auto"
          >
            {title}{' '}
            {titleAccent && (
              <span className="text-[#856626] italic font-normal">{titleAccent}</span>
            )}
          </motion.h1>
          <p className="text-lead max-w-2xl mx-auto text-[#374151]">{subtitle}</p>
          {renderActions('center')}
        </div>
        {renderBottomStrip()}
      </section>
    );
  }

  /* =========================================================
     VARIANT 4: /gallery — Darkroom Studio Exhibition Header
     ========================================================= */
  if (variant === 'dark-gallery') {
    return (
      <section className="relative w-full bg-[#07140C] text-white overflow-hidden" aria-label={`${breadcrumb} Header`}>
        <div className="absolute top-0 right-1/4 w-[480px] h-[260px] rounded-full bg-[#DFB76C]/8 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-4 text-left">
              {renderBreadcrumb('left')}
              <div className="flex items-center gap-2.5">
                <Camera className="w-4 h-4 text-[#DFB76C]" />
                <span className="hero-kicker">{kicker}</span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12, ease: LUXURY_EASE }}
                className="title-page text-white"
              >
                {title}{' '}
                {titleAccent && (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DFB76C] via-[#FFF3D6] to-[#E8C680] italic font-normal">
                    {titleAccent}
                  </span>
                )}
              </motion.h1>
              <p className="hero-subtitle max-w-xl">{subtitle}</p>
              {renderActions('left')}
            </div>

            {imageSrc && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.16, ease: LUXURY_EASE }}
                className="lg:col-span-6 perspective-stage"
              >
                <TiltCard maxTilt={3.5} className="rounded-3xl border border-[#DFB76C]/35 p-2 bg-[#0D2316]/80 shadow-2xl">
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-[#040E08] card-gold-sheen">
                    <img
                      src={imageSrc}
                      alt={imageAlt || breadcrumb}
                      className={`w-full h-full object-cover ${imagePosition || 'object-[65%_center]'}`}
                      fetchPriority="high"
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-mono uppercase tracking-wider text-[#DFB76C]">
                      Curated View · Pune
                    </span>
                  </div>
                </TiltCard>
              </motion.div>
            )}
          </div>
        </div>
        {renderBottomStrip()}
      </section>
    );
  }

  /* =========================================================
     VARIANT 5: /reviews — Editorial Quote Masthead (Warm Cream)
     ========================================================= */
  if (variant === 'masthead') {
    return (
      <section className="relative w-full bg-gradient-to-b from-[#F5EFE3] via-[#FDFBF7] to-[#FDFBF7] text-[#102A1C] overflow-hidden" aria-label={`${breadcrumb} Header`}>
        <Quote
          aria-hidden="true"
          className="absolute -top-6 left-1/2 -translate-x-1/2 w-56 h-56 text-[#C5A059]/12 pointer-events-none"
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative z-10 text-center space-y-4">
          {renderBreadcrumb('center')}
          <div className="flex items-center justify-center gap-2.5">
            <span className="w-7 h-[1.5px] bg-[#C5A059]" />
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#856626]">{kicker}</span>
            <span className="w-7 h-[1.5px] bg-[#C5A059]" />
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: LUXURY_EASE }}
            className="title-page text-[#102A1C]"
          >
            {title}{' '}
            {titleAccent && (
              <span className="text-[#856626] italic font-normal">{titleAccent}</span>
            )}
          </motion.h1>
          <p className="text-lead max-w-2xl mx-auto text-[#374151]">{subtitle}</p>
          <div className="w-20 h-[2px] mx-auto bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />
          {renderActions('center')}
        </div>
        {renderBottomStrip()}
      </section>
    );
  }

  /* =========================================================
     VARIANT 6: /contact — Split Admissions Concierge Header
     ========================================================= */
  return (
    <section className="relative w-full bg-gradient-to-br from-[#07170E] via-[#102A1C] to-[#0B2014] text-white overflow-hidden" aria-label={`${breadcrumb} Header`}>
      <div className="absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-[#DFB76C]/10 blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 text-left">
            {renderBreadcrumb('left')}
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-[1.5px] bg-[#DFB76C]" />
              <span className="hero-kicker">{kicker}</span>
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: LUXURY_EASE }}
              className="title-page text-white"
            >
              {title}{' '}
              {titleAccent && (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DFB76C] via-[#FFF3D6] to-[#E8C680] italic font-normal">
                  {titleAccent}
                </span>
              )}
            </motion.h1>
            <p className="hero-subtitle max-w-xl">{subtitle}</p>
            {renderActions('left')}
          </div>

          {/* Concierge Direct Channels */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 perspective-stage">
            <TiltCard maxTilt={3}>
              <a
                href={phoneHref}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#143322]/90 border border-[#DFB76C]/30 hover:border-[#DFB76C] transition-colors shadow-lg"
              >
                <div className="w-11 h-11 rounded-xl bg-[#DFB76C]/15 border border-[#DFB76C]/45 flex items-center justify-center text-[#DFB76C] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#DFB76C] font-semibold">Direct Call</p>
                  <p className="font-serif text-base font-bold text-white">{HOSTEL_INFO.phonePrimary}</p>
                </div>
              </a>
            </TiltCard>

            <TiltCard maxTilt={3}>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#143322]/90 border border-[#DFB76C]/30 hover:border-[#25D366]/70 transition-colors shadow-lg"
              >
                <div className="w-11 h-11 rounded-xl bg-[#25D366]/15 border border-[#25D366]/45 flex items-center justify-center text-[#25D366] shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#DFB76C] font-semibold">WhatsApp Desk</p>
                  <p className="text-sm font-semibold text-white">Instant Room Enquiry</p>
                </div>
              </a>
            </TiltCard>

            <div className="sm:col-span-2 lg:col-span-1 flex items-center gap-3.5 p-4 rounded-2xl bg-[#0B1E13]/85 border border-white/15">
              <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-[#DFB76C] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#DFB76C] font-semibold">Visiting Hours</p>
                <p className="text-sm text-[#EAE3D2]">{HOSTEL_INFO.visitingHours}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {renderBottomStrip()}
    </section>
  );
};

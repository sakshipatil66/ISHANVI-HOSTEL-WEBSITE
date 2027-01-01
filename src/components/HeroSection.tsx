import React, { useEffect, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  MessageSquare,
  Bed,
  Wifi,
  BookOpen,
  ShieldCheck,
  Users,
  MapPin,
} from 'lucide-react';
import { HOSTEL_INFO } from '../data/hostelData';
import { LUXURY_EASE } from '../lib/motion';
import {
  MaskedWordReveal,
  GoldRuleDraw,
  MagneticButton,
  useIsCoarsePointer,
} from './CinematicReveal';

interface HeroSectionProps {
  onOpenEnquiry: (roomName?: string) => void;
  onExploreRooms?: () => void;
}

const HERO_IMAGE = {
  src: '/assets/images/hero_student_clean_hd.jpg',
  width: 1376,
  height: 768,
  alt: 'Student holding books inside a concept ISHANVI Hostel & Accommodation reception lobby with warm wooden slats, greenery, and illuminated signage',
  disclosure: 'Concept Preview · Illustrative Visual',
};

const HERO_CUTOUT_SRC = '/assets/images/hero_girl_cutout.png';

const HERO_COPY = {
  kicker: 'SAFE STAY · BETTER LIVING · BRIGHTER TOMORROW',
  title: 'A Comfortable Stay',
  titleAccent: 'For A Brighter Tomorrow',
  subtitle:
    'Safe, secure, and thoughtfully managed accommodation for students & working professionals. Prime location near ISMS Sankalp Business School, Ambegaon Bk, Pune.',
  primaryCta: 'Explore Rooms',
  secondaryCta: 'Enquire for Admission',
};

const TRUST_ITEMS = [
  { Icon: ShieldCheck, line1: 'Safe & Secure', line2: 'Environment' },
  { Icon: Users, line1: 'Homely & Friendly', line2: 'Community' },
  { Icon: MapPin, line1: 'Prime Location', line2: '& Easy Access' },
] as const;

const FEATURE_STRIP_ITEMS = [
  { label: 'Furnished Rooms', query: 'Furnished Rooms', Icon: Bed },
  { label: 'Wi-Fi Connectivity', query: 'Wi-Fi Connectivity', Icon: Wifi },
  { label: 'Study Area', query: 'Study Area', Icon: BookOpen },
  { label: '24/7 Security', query: '24/7 Security', Icon: ShieldCheck },
  { label: 'Students & Professionals', query: 'Students & Working Professionals', Icon: Users },
  { label: 'Near ISMS Sankalp', query: 'Prime Location', Icon: MapPin },
] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenEnquiry,
  onExploreRooms,
}) => {
  const prefersReduced = Boolean(useReducedMotion());
  const isCoarsePointer = useIsCoarsePointer();
  const [isDesktopWidth, setIsDesktopWidth] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(min-width: 768px)').matches
      : true
  );
  const [cutoutFailed, setCutoutFailed] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktopWidth(e.matches);
    setIsDesktopWidth(mq.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  // Restrained flat 2D desktop fine-pointer parallax (no 3D tilt, zero text drift)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 26, mass: 0.9 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 26, mass: 0.9 });

  const bgShiftX = useTransform(smoothX, [-1, 1], [6, -6]);
  const bgShiftY = useTransform(smoothY, [-1, 1], [4, -4]);

  const parallaxActive = !prefersReduced && !isCoarsePointer && isDesktopWidth;

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!parallaxActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      className="hero-shell"
      aria-label="ISHANVI Hostel Hero"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
    >
      {/* SINGLE-SCREEN CINEMATIC HERO VIEWPORT */}
      <div className="hero-viewport">
        {/* Bulletproof CSS background fallback prevents a black screen before hydration or on GPU errors */}
        <div
          className="hero-bg-fallback absolute inset-0 w-full h-full overflow-hidden bg-[#0A1F13]"
          style={{
            backgroundImage: `url('${HERO_IMAGE.src}')`,
            backgroundSize: 'cover',
            backgroundPosition: isDesktopWidth ? '68% 22%' : '66% 16%',
            backgroundRepeat: 'no-repeat',
          }}
        >
          {/* Shared full-bleed motion wrapper keeps background, light sweep, and girl cutout 100% locked */}
          <motion.div
            style={
              parallaxActive
                ? {
                    x: bgShiftX,
                    y: bgShiftY,
                    scale: 1.025,
                  }
                : undefined
            }
            className="absolute inset-0 w-full h-full overflow-hidden"
          >
            <motion.div
              initial={prefersReduced ? { scale: 1 } : { scale: 1.0 }}
              animate={
                prefersReduced
                  ? { scale: 1 }
                  : { scale: [1.0, 1.032, 1.0] }
              }
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : {
                      duration: 18,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              style={{
                transformOrigin: '68% 24%',
              }}
              className="relative w-full h-full"
            >
              {/* Layer 0: Untouched original reception photograph */}
              <img
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                width={HERO_IMAGE.width}
                height={HERO_IMAGE.height}
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                className="absolute inset-0 z-0 w-full h-full object-cover object-[66%_16%] md:object-[68%_22%] select-none pointer-events-none"
              />

              {/* Layer 1: Pure CSS warm signage glow & horizontal gold light sweep (zero SVG mask/blur bugs) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 z-[1] overflow-hidden pointer-events-none"
              >
                {/* Warm backlit illumination localized to the right-side ISHANVI signage wall */}
                <motion.div
                  initial={prefersReduced ? { opacity: 0.2 } : { opacity: 0.14 }}
                  animate={
                    prefersReduced
                      ? { opacity: 0.2 }
                      : { opacity: [0.14, 0.34, 0.18, 0.14] }
                  }
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 8.5, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="hidden md:block absolute top-[2%] right-[0%] w-[38%] h-[42%] rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at 58% 50%, rgba(255,244,212,0.52) 0%, rgba(223,183,108,0.22) 48%, rgba(223,183,108,0) 78%)',
                  }}
                />

                {/* Smooth horizontal gold light sweep passing strictly BEHIND the girl cutout */}
                {!prefersReduced && (
                  <div className="hidden md:block absolute top-[2%] right-[0%] w-[36%] h-[44%] overflow-hidden pointer-events-none">
                    <motion.div
                      initial={{ x: '-120%', opacity: 0 }}
                      animate={{
                        x: ['-120%', '260%'],
                        opacity: [0, 0.9, 0.9, 0],
                      }}
                      transition={{
                        duration: 3.4,
                        delay: 0.65,
                        repeat: Infinity,
                        repeatDelay: 4.2,
                        ease: [0.22, 0.61, 0.36, 1],
                        times: [0, 0.2, 0.8, 1],
                      }}
                      className="w-[45%] h-full -skew-x-12"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(223,183,108,0) 0%, rgba(255,247,226,0.38) 50%, rgba(223,183,108,0) 100%)',
                      }}
                    />
                  </div>
                )}

                {/* Gentle warm ambient breathing along the left wooden-slat background */}
                <motion.div
                  initial={prefersReduced ? { opacity: 0.14 } : { opacity: 0.1 }}
                  animate={
                    prefersReduced
                      ? { opacity: 0.14 }
                      : { opacity: [0.1, 0.28, 0.14, 0.1] }
                  }
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 11, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="absolute inset-y-0 left-0 w-[56%]"
                  style={{
                    background:
                      'radial-gradient(ellipse at 36% 40%, rgba(223,183,108,0.28) 0%, rgba(200,158,76,0.10) 52%, transparent 78%)',
                  }}
                />
              </div>

              {/* Layer 2: Untouched original RGBA girl cutout keeps face, hair, sweater & books shielded above the sweep */}
              {!cutoutFailed && (
                <img
                  src={HERO_CUTOUT_SRC}
                  alt=""
                  aria-hidden="true"
                  width={HERO_IMAGE.width}
                  height={HERO_IMAGE.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setCutoutFailed(true)}
                  className="absolute inset-0 z-[2] w-full h-full object-cover object-[66%_16%] md:object-[68%_22%] select-none pointer-events-none"
                />
              )}
            </motion.div>
          </motion.div>

          {/* Editorial dark forest-green & warm gold highlight overlays protecting HTML copy */}
          <div aria-hidden="true" className="absolute inset-0 z-[5] pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-[#05130B]/92 via-[#102A1C]/62 md:via-[#05130B]/46 to-[#05130B]/28 md:to-[#05130B]/6" />
            <div className="absolute inset-x-0 bottom-0 h-16 md:h-28 bg-gradient-to-t from-[#040E08]/68 md:from-[#040E08]/78 via-[#040E08]/18 md:via-[#040E08]/24 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-16 md:h-20 bg-gradient-to-b from-black/45 to-transparent" />
            <div className="absolute inset-y-0 left-0 w-full md:w-[55%] bg-[radial-gradient(ellipse_at_20%_45%,rgba(223,183,108,0.10),transparent_68%)]" />
          </div>
        </div>

        {/* Quiet architectural corner hairlines (desktop subtle gold accent, zero particles) */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-5 z-20 pointer-events-none"
        >
          <span className="cinema-aperture-corner top-0 left-0 border-t border-l rounded-tl-md opacity-70" />
          <span className="cinema-aperture-corner bottom-8 left-0 border-b border-l rounded-bl-md opacity-70" />
          <span className="cinema-aperture-corner bottom-8 right-0 border-b border-r rounded-br-md opacity-70" />
        </div>

        {/* Accessible background enquiry trigger */}
        <button
          type="button"
          onClick={() => onOpenEnquiry('Hero Admission Enquiry')}
          aria-label="Enquire about ISHANVI Hostel"
          title="Click to enquire about ISHANVI Hostel"
          className="absolute inset-0 z-10 w-full h-full cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFB76C]"
        />

        {/* Concept preview disclosure badge (transparent labeling for illustrative visual) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: LUXURY_EASE }}
          className="absolute top-3.5 right-3.5 sm:top-4 sm:right-6 z-30 pointer-events-none"
        >
          <span className="inline-block max-w-full leading-tight px-3 py-1 rounded-sm bg-[#07170E]/92 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#FDFBF7] shadow-md">
            {HERO_IMAGE.disclosure}
          </span>
        </motion.div>

        {/* FOREGROUND HTML EDITORIAL CONTENT (rock-steady, staggered entrance) */}
        <div className="flex relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-10 md:px-14 lg:px-16 pt-14 sm:pt-12 md:pt-8 pb-12 sm:pb-12 my-auto pointer-events-none">
          <div className="w-full min-w-0 max-w-2xl space-y-3 sm:space-y-3.5 md:space-y-4 text-left pointer-events-auto">
            <div className="min-w-0 space-y-1.5 sm:space-y-2">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: LUXURY_EASE }}
                className="flex min-w-0 items-center gap-2 sm:gap-2.5"
              >
                <motion.span
                  aria-hidden="true"
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: LUXURY_EASE }}
                  className="w-5 sm:w-7 h-[1.5px] bg-[#DFB76C] shadow-[0_0_8px_#DFB76C] shrink-0 origin-left"
                />
                <span className="hero-kicker min-w-0">{HERO_COPY.kicker}</span>
              </motion.div>

              <h1 className="title-page text-white max-w-full break-words">
                <span className="block">
                  <MaskedWordReveal
                    text={HERO_COPY.title}
                    immediate
                    delay={0.14}
                    stagger={0.055}
                  />
                </span>
                <span className="block pb-1.5">
                  <MaskedWordReveal
                    text={HERO_COPY.titleAccent}
                    immediate
                    delay={0.3}
                    stagger={0.055}
                    wordClassName="text-transparent bg-clip-text bg-gradient-to-r from-[#DFB76C] via-[#FFF3D6] to-[#E8C680] italic font-normal pr-0.5"
                  />
                </span>
              </h1>

              <GoldRuleDraw widthClass="w-20 sm:w-24" tone="dark" immediate delay={0.44} />

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.28, ease: LUXURY_EASE }}
                className="hero-subtitle max-w-xl"
              >
                {HERO_COPY.subtitle}
              </motion.p>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1"
            >
              <MagneticButton>
                <motion.button
                  type="button"
                  whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  onClick={() => {
                    if (onExploreRooms) {
                      onExploreRooms();
                    } else {
                      onOpenEnquiry('Room Enquiry');
                    }
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-gradient-to-r from-[#DFB76C] via-[#E8C680] to-[#DFB76C] text-[#051009] text-xs sm:text-sm font-bold shadow-[0_4px_20px_rgba(223,183,108,0.35)] hover:shadow-[0_8px_28px_rgba(223,183,108,0.45)] transition-shadow cursor-pointer min-h-[44px] group card-gold-sheen"
                >
                  <span>{HERO_COPY.primaryCta}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-4 h-4 text-[#051009] transition-transform duration-200 group-hover:translate-x-1"
                  />
                </motion.button>
              </MagneticButton>

              <motion.button
                type="button"
                whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                onClick={() => onOpenEnquiry('Admission Enquiry')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-black/60 hover:bg-[#102A1C] text-white border border-[#DFB76C]/60 hover:border-[#DFB76C] text-xs sm:text-sm font-semibold backdrop-blur-md shadow-md transition-colors cursor-pointer min-h-[44px]"
              >
                <MessageSquare aria-hidden="true" className="w-4 h-4 text-[#DFB76C] shrink-0" />
                <span>{HERO_COPY.secondaryCta}</span>
              </motion.button>
            </motion.div>

            {/* 3 Compact Trust Indicators */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.48, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 pt-1.5 sm:pt-2"
            >
              {TRUST_ITEMS.map(({ Icon, line1, line2 }) => (
                <div key={line1} className="flex items-center gap-2 text-left text-on-photo">
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/45 border border-[#DFB76C]/45 flex items-center justify-center shrink-0 backdrop-blur-xs">
                    <Icon aria-hidden="true" className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#DFB76C]" />
                  </span>
                  <span className="text-[10.5px] sm:text-[11px] leading-[1.25] font-medium text-[#FDFBF7]/95">
                    <span className="block font-semibold text-white">{line1}</span>
                    <span className="block text-[#EAE3D2]/85">{line2}</span>
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ELEVATED FLOATING IVORY FEATURE STRIP (6 non-food items) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.42, ease: LUXURY_EASE }}
        className="relative z-30 w-full bg-[#FDFBF7] px-3 sm:px-6 lg:px-8 pb-2.5 sm:pb-3 shrink-0"
      >
        <div className="max-w-7xl mx-auto -mt-5 sm:-mt-6 bg-white rounded-2xl border border-[#EAE3D2] shadow-[0_14px_34px_-12px_rgba(7,23,14,0.22)] px-2 py-2 sm:px-4 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex-1 min-w-0 flex items-center justify-start lg:grid lg:grid-cols-6 gap-1.5 sm:gap-2 lg:gap-0 lg:divide-x lg:divide-[#EFEAE1] text-[#102A1C] overflow-x-auto lg:overflow-visible no-scrollbar scroll-smooth touch-pan-x py-0.5">
            {FEATURE_STRIP_ITEMS.map(({ label, query, Icon }, idx) => (
              <motion.button
                key={label}
                type="button"
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.46 + idx * 0.04, ease: LUXURY_EASE }}
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                onClick={() => onOpenEnquiry(query)}
                className="flex lg:flex-col items-center justify-center gap-1.5 lg:gap-1 px-2.5 py-1.5 lg:px-2 lg:py-1 rounded-xl bg-[#FAF8F5] lg:bg-transparent border border-[#EAE3D2] lg:border-0 hover:bg-[#FAF6ED] text-[#102A1C] text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer group"
              >
                <Icon
                  aria-hidden="true"
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C5A059] shrink-0 transition-transform duration-200 group-hover:scale-110"
                />
                <span className="lg:text-center lg:leading-tight">{label}</span>
              </motion.button>
            ))}
          </div>

          <a
            href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
            className="text-xs font-bold text-[#102A1C] hover:text-[#8C6D2D] transition-colors items-center gap-1.5 pl-3 border-l border-[#EFEAE1] shrink-0 whitespace-nowrap hidden xl:flex"
            title="Call Admissions Reception"
          >
            <span>Call:</span>
            <span className="font-mono text-[#8C6D2D]">
              {HOSTEL_INFO.phonePrimary}
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

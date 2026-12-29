import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Bed,
  Users,
  Crown,
  ArrowRight,
  MessageSquare,
  Maximize2,
  X,
  Zap,
  Sparkles,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ROOMS_DATA, HOSTEL_INFO, RoomItem } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG, createDirectionalSlideVariants } from '../lib/motion';
import { useDialogFocus, isEditableEventTarget } from '../lib/useDialogFocus';
import { TiltCard } from './TiltCard';
import {
  ParallaxFrame,
  ClipRevealFrame,
  ChapterLabel,
  GoldRuleDraw,
  MaskedWordReveal,
} from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

interface RoomsSectionProps {
  onOpenEnquiry: (roomName?: string) => void;
  onViewAllRooms?: () => void;
  isStandalonePage?: boolean;
}

const roomInspectSlideVariants = createDirectionalSlideVariants(38);

export const RoomsSection: React.FC<RoomsSectionProps> = ({
  onOpenEnquiry,
  onViewAllRooms,
  isStandalonePage = false,
}) => {
  const [inspectingRoom, setInspectingRoom] = useState<RoomItem | null>(null);
  const [inspectDirection, setInspectDirection] = useState<number>(1);
  const [isInitialInspect, setIsInitialInspect] = useState<boolean>(false);
  const prefersReduced = useReducedMotion();
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const inspectingIndex = inspectingRoom
    ? ROOMS_DATA.findIndex((r) => r.id === inspectingRoom.id)
    : -1;

  const openInspection = (room: RoomItem) => {
    setIsInitialInspect(true);
    setInspectingRoom(room);
  };

  const closeInspection = useCallback(() => {
    setInspectingRoom(null);
    setIsInitialInspect(false);
  }, []);

  const showNextRoom = useCallback(() => {
    setIsInitialInspect(false);
    setInspectDirection(1);
    setInspectingRoom((prev) => {
      if (!prev) return null;
      const idx = ROOMS_DATA.findIndex((r) => r.id === prev.id);
      return ROOMS_DATA[(idx + 1) % ROOMS_DATA.length];
    });
  }, []);

  const showPrevRoom = useCallback(() => {
    setIsInitialInspect(false);
    setInspectDirection(-1);
    setInspectingRoom((prev) => {
      if (!prev) return null;
      const idx = ROOMS_DATA.findIndex((r) => r.id === prev.id);
      return ROOMS_DATA[(idx - 1 + ROOMS_DATA.length) % ROOMS_DATA.length];
    });
  }, []);

  const handleInspectTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleInspectTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartXRef.current;
    const dy = touch.clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) showNextRoom();
      else showPrevRoom();
    }
  };

  useDialogFocus({
    isOpen: inspectingRoom !== null,
    containerRef: lightboxRef,
    onClose: closeInspection,
    initialFocusRef: closeButtonRef,
  });

  useEffect(() => {
    if (!inspectingRoom) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isEditableEventTarget(e.target)) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        showNextRoom();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        showPrevRoom();
      } else if (e.key === 'Home') {
        e.preventDefault();
        e.stopPropagation();
        setIsInitialInspect(false);
        setInspectDirection(-1);
        setInspectingRoom(ROOMS_DATA[0]);
      } else if (e.key === 'End') {
        e.preventDefault();
        e.stopPropagation();
        setIsInitialInspect(false);
        setInspectDirection(1);
        setInspectingRoom(ROOMS_DATA[ROOMS_DATA.length - 1]);
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [inspectingRoom, showNextRoom, showPrevRoom]);

  const scrollToRoom = (e: React.MouseEvent<HTMLAnchorElement>, roomId: string) => {
    e.preventDefault();
    const el = document.getElementById(roomId);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  const getRoomIcon = (type: string) => {
    switch (type) {
      case 'bed':
        return <Bed className="w-5 h-5 text-[#C5A059]" />;
      case 'users':
        return <Users className="w-5 h-5 text-[#C5A059]" />;
      case 'crown':
        return <Crown className="w-5 h-5 text-[#C5A059]" />;
      default:
        return <Bed className="w-5 h-5 text-[#C5A059]" />;
    }
  };

  // DEDICATED ROOMS PAGE — SIMPLIFIED ALTERNATING LAYOUT MATCHING REFERENCE SCREENSHOTS
  if (isStandalonePage) {
    return (
      <section className="section-space-lg bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16 lg:space-y-20">
          {/* Quick-Jump Room Category Bar */}
          <nav aria-label="Jump to room category" className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {ROOMS_DATA.map((room, i) => (
              <motion.a
                key={room.id}
                href={`#${room.id}`}
                onClick={(e) => scrollToRoom(e, room.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full bg-white border border-[#EAE3D2] hover:border-[#C5A059] hover:bg-[#102A1C] hover:text-[#DFB76C] text-xs font-semibold text-[#102A1C] shadow-2xs transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
              >
                <span className="font-mono text-[10px] text-[#A8833E] group-hover:text-[#DFB76C]">0{i + 1}</span>
                <span>{room.name}</span>
              </motion.a>
            ))}
          </nav>

          {/* Room 1: Single Room (Image Left, Text Right) */}
          <motion.div
            id={ROOMS_DATA[0].id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-14 items-center w-full scroll-mt-24 perspective-stage"
          >
            <div className="lg:col-span-6 w-full min-w-0">
              <TiltCard maxTilt={3.5} className="rounded-2xl gold-frame-offset">
                <button
                  type="button"
                  onClick={() => openInspection(ROOMS_DATA[0])}
                  aria-label={`Inspect ${ROOMS_DATA[0].name} details`}
                  className="relative z-10 rounded-2xl overflow-hidden shadow-lg border border-[#DFD2B8] aspect-[4/3] w-full bg-gradient-to-br from-[#FAF6EE] via-[#F4ECDD] to-[#E9DFC9] group cursor-pointer block text-left card-gold-sheen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                >
                  <div className="w-full h-full p-5 sm:p-7 pb-14 sm:pb-14 flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.015]">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#856626]">
                          Private Occupancy · Specification Folio
                        </p>
                        <p className="font-serif text-2xl sm:text-3xl text-[#102A1C] leading-tight">
                          {ROOMS_DATA[0].name}
                        </p>
                      </div>
                      <span className="font-serif text-5xl sm:text-6xl leading-none text-[#856626]/28 tabular-nums select-none">
                        01
                      </span>
                    </div>

                    <dl className="divide-y divide-[#102A1C]/12 border-y border-[#102A1C]/15 text-[11px] sm:text-xs my-2">
                      <div className="py-1.5 sm:py-2 flex items-center justify-between gap-3">
                        <dt className="text-[#5B6676] uppercase tracking-[0.08em] text-[10px]">Occupancy</dt>
                        <dd className="font-semibold text-[#102A1C]">{ROOMS_DATA[0].occupancy}</dd>
                      </div>
                      <div className="py-1.5 sm:py-2 flex items-center justify-between gap-3">
                        <dt className="text-[#5B6676] uppercase tracking-[0.08em] text-[10px]">Bathroom</dt>
                        <dd className="font-semibold text-[#102A1C]">{ROOMS_DATA[0].bathroom}</dd>
                      </div>
                      <div className="py-1.5 sm:py-2 flex items-center justify-between gap-3">
                        <dt className="text-[#5B6676] uppercase tracking-[0.08em] text-[10px]">Room Size</dt>
                        <dd className="font-semibold text-[#102A1C]">{ROOMS_DATA[0].dimensions}</dd>
                      </div>
                    </dl>

                    <p className="text-[10px] sm:text-[11px] font-medium text-[#6B5A38] pr-28">
                      Architectural specification · Confirm exact layout on visit
                    </p>
                  </div>
                  <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#102A1C] border border-[#DFB76C]/45 text-[11px] font-medium text-[#FDFBF7] opacity-95 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <Maximize2 className="w-3.5 h-3.5 text-[#DFB76C]" />
                    <span>Inspect Room</span>
                  </span>
                </button>
              </TiltCard>
            </div>

            <div className="lg:col-span-6 w-full min-w-0 space-y-4 text-left">
              <div className="kicker-label">
                <span className="w-6 h-[1.5px] bg-[#C5A059]" />
                <span>{ROOMS_DATA[0].kicker}</span>
              </div>
              <h2 className="heading-section text-[#102A1C]">
                <MaskedWordReveal text={ROOMS_DATA[0].name} delay={0.05} stagger={0.05} />
              </h2>
              <GoldRuleDraw widthClass="w-16" delay={0.18} />
              <p className="text-lead text-[#4A5568] max-w-lg">
                {ROOMS_DATA[0].description}
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5B6676]">
                <span className="font-semibold text-[#102A1C]">{ROOMS_DATA[0].occupancy}</span>
                <span aria-hidden="true">·</span>
                <span>Bathroom: {ROOMS_DATA[0].bathroom}</span>
                <span aria-hidden="true">·</span>
                <span>Desk &amp; Wardrobe</span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#A8833E]">
                {ROOMS_DATA[0].priceNote}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(ROOMS_DATA[0].name)}
                  className="btn-primary !py-3 !px-6 text-xs sm:text-sm min-h-[44px] group"
                >
                  <MessageSquare className="w-4 h-4 text-[#DFB76C]" />
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Room 2: Double / Sharing Room (Text Left, Image Right) */}
          <motion.div
            id={ROOMS_DATA[1].id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-14 items-center w-full scroll-mt-24 perspective-stage"
          >
            <div className="lg:col-span-6 w-full min-w-0 order-2 lg:order-1 space-y-4 text-left">
              <div className="kicker-label">
                <span className="w-6 h-[1.5px] bg-[#C5A059]" />
                <span>{ROOMS_DATA[1].kicker}</span>
              </div>
              <h2 className="heading-section text-[#102A1C]">
                <MaskedWordReveal text={ROOMS_DATA[1].name} delay={0.05} stagger={0.05} />
              </h2>
              <GoldRuleDraw widthClass="w-16" delay={0.18} />
              <p className="text-lead text-[#4A5568] max-w-lg">
                {ROOMS_DATA[1].description}
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5B6676]">
                <span className="font-semibold text-[#102A1C]">{ROOMS_DATA[1].occupancy}</span>
                <span aria-hidden="true">·</span>
                <span>Bathroom: {ROOMS_DATA[1].bathroom}</span>
                <span aria-hidden="true">·</span>
                <span>Twin Beds</span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#A8833E]">
                {ROOMS_DATA[1].priceNote}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(ROOMS_DATA[1].name)}
                  className="btn-primary !py-3 !px-6 text-xs sm:text-sm min-h-[44px] group"
                >
                  <MessageSquare className="w-4 h-4 text-[#DFB76C]" />
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 w-full min-w-0 order-1 lg:order-2">
              <TiltCard maxTilt={3.5} className="rounded-2xl gold-frame-offset">
                <button
                  type="button"
                  onClick={() => openInspection(ROOMS_DATA[1])}
                  aria-label={`Inspect ${ROOMS_DATA[1].name} photo`}
                  className="relative z-10 rounded-2xl overflow-hidden shadow-lg border border-[#EFEAE1] aspect-[4/3] w-full bg-[#FAF8F5] group cursor-pointer block text-left card-gold-sheen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                >
                  <ClipRevealFrame direction="right" className="w-full h-full">
                    <ParallaxFrame offset={10} className="w-full h-full">
                      <motion.img
                        layoutId={prefersReduced ? undefined : `room-preview-${ROOMS_DATA[1].id}`}
                        src="/assets/images/supplied_twin_room_wardrobe.jpg"
                        alt="Supplied photograph of twin-bed room with wooden wardrobe, mirror, grey curtains, and two individual beds at ISHANVI Hostel Ambegaon Bk Pune"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        loading="eager"
                        decoding="async"
                      />
                    </ParallaxFrame>
                  </ClipRevealFrame>
                  <span className="absolute top-3 right-3 z-20 max-w-[calc(100%-24px)] px-2.5 py-1 rounded-full bg-[#07170E]/85 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] leading-tight font-semibold uppercase tracking-[0.09em] text-[#FDFBF7] shadow-sm pointer-events-none text-center">
                    Supplied Twin-Bed Room Photo
                  </span>
                  <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#07170E]/75 backdrop-blur-sm border border-[#DFB76C]/45 text-[11px] font-medium text-white opacity-90 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <Maximize2 className="w-3.5 h-3.5 text-[#DFB76C]" />
                    <span>Inspect Room</span>
                  </span>
                </button>
              </TiltCard>
            </div>
          </motion.div>

          {/* Room 3: Premium Room (Image Left, Text Right) */}
          <motion.div
            id={ROOMS_DATA[2].id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-14 items-center w-full scroll-mt-24 perspective-stage"
          >
            <div className="lg:col-span-6 w-full min-w-0">
              <TiltCard maxTilt={3.5} className="rounded-2xl gold-frame-offset">
                <button
                  type="button"
                  onClick={() => openInspection(ROOMS_DATA[2])}
                  aria-label={`Inspect ${ROOMS_DATA[2].name} details`}
                  className="relative z-10 rounded-2xl overflow-hidden shadow-lg border border-[#D3C099] aspect-[4/3] w-full bg-gradient-to-br from-[#F3E9D4] via-[#EAE0C8] to-[#DDD0B2] group cursor-pointer block text-left card-gold-sheen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                >
                  <div className="w-full h-full p-5 sm:p-7 pb-14 sm:pb-14 flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.015]">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#7A5D24]">
                          Upgraded Category · Specification Folio
                        </p>
                        <p className="font-serif text-2xl sm:text-3xl text-[#102A1C] leading-tight">
                          {ROOMS_DATA[2].name}
                        </p>
                      </div>
                      <span className="font-serif text-5xl sm:text-6xl leading-none text-[#102A1C]/18 tabular-nums select-none">
                        03
                      </span>
                    </div>

                    <dl className="divide-y divide-[#102A1C]/14 border-y border-[#102A1C]/18 text-[11px] sm:text-xs my-2">
                      <div className="py-1.5 sm:py-2 flex items-center justify-between gap-3">
                        <dt className="text-[#4F5954] uppercase tracking-[0.08em] text-[10px]">Occupancy</dt>
                        <dd className="font-semibold text-[#102A1C]">{ROOMS_DATA[2].occupancy}</dd>
                      </div>
                      <div className="py-1.5 sm:py-2 flex items-center justify-between gap-3">
                        <dt className="text-[#4F5954] uppercase tracking-[0.08em] text-[10px]">Bathroom</dt>
                        <dd className="font-semibold text-[#102A1C]">{ROOMS_DATA[2].bathroom}</dd>
                      </div>
                      <div className="py-1.5 sm:py-2 flex items-center justify-between gap-3">
                        <dt className="text-[#4F5954] uppercase tracking-[0.08em] text-[10px]">Room Size</dt>
                        <dd className="font-semibold text-[#102A1C]">{ROOMS_DATA[2].dimensions}</dd>
                      </div>
                    </dl>

                    <p className="text-[10px] sm:text-[11px] font-medium text-[#54472A] pr-28">
                      Architectural specification · Confirm exact unit on visit
                    </p>
                  </div>
                  <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#102A1C] border border-[#DFB76C]/45 text-[11px] font-medium text-[#FDFBF7] opacity-95 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <Maximize2 className="w-3.5 h-3.5 text-[#DFB76C]" />
                    <span>Inspect Room</span>
                  </span>
                </button>
              </TiltCard>
            </div>

            <div className="lg:col-span-6 w-full min-w-0 space-y-4 text-left">
              <div className="kicker-label">
                <span className="w-6 h-[1.5px] bg-[#C5A059]" />
                <span>{ROOMS_DATA[2].kicker}</span>
              </div>
              <h2 className="heading-section text-[#102A1C]">
                <MaskedWordReveal text={ROOMS_DATA[2].name} delay={0.05} stagger={0.05} />
              </h2>
              <GoldRuleDraw widthClass="w-16" delay={0.18} />
              <p className="text-lead text-[#4A5568] max-w-lg">
                {ROOMS_DATA[2].description}
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5B6676]">
                <span className="font-semibold text-[#102A1C]">{ROOMS_DATA[2].occupancy}</span>
                <span aria-hidden="true">·</span>
                <span>Bathroom: {ROOMS_DATA[2].bathroom}</span>
                <span aria-hidden="true">·</span>
                <span>Confirm layout on visit</span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#A8833E]">
                {ROOMS_DATA[2].priceNote}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(ROOMS_DATA[2].name)}
                  className="btn-primary !py-3 !px-6 text-xs sm:text-sm min-h-[44px] group"
                >
                  <MessageSquare className="w-4 h-4 text-[#DFB76C]" />
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Quick Visual Walkthrough Note for Families */}
          <motion.div
            id="rooms-verify"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
            className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center rounded-3xl bg-white border border-[#EFEAE1] p-5 sm:p-7 shadow-sm scroll-mt-24"
          >
            <div className="md:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-[#EFEAE1] bg-[#FAF8F5]">
                <ClipRevealFrame direction="left" className="w-full h-full">
                  <div className="aspect-[16/9] w-full bg-[#FAF8F5]">
                    <img
                      src="/assets/images/hero_slide_flyer_clean.jpg"
                      alt="ISHANVI Hostel supplied showcase collage displaying two angles of the twin-bed room"
                      className="w-full h-full object-contain object-center"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </ClipRevealFrame>
                <span className="absolute top-2.5 right-2.5 z-10 max-w-[calc(100%-20px)] px-2.5 py-0.5 rounded-full bg-[#07170E]/85 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] leading-tight font-semibold uppercase tracking-[0.08em] text-[#FDFBF7] pointer-events-none text-center">
                  Showcase Collage · Supplied Room Photos
                </span>
              </div>
            </div>
            <div className="md:col-span-7 space-y-2.5 text-left">
              <ChapterLabel chapter="02" label="VERIFY IN PERSON" />
              <h2 className="heading-card text-lg sm:text-xl text-[#102A1C]">
                See Every Room Before You Decide
              </h2>
              <p className="text-body text-[#4A5568] leading-relaxed">
                Room layouts, natural light, study desk placement, and washroom attachments can vary by unit. Visit our Ambegaon Bk residence during visiting hours ({HOSTEL_INFO.visitingHours}) to inspect available rooms directly with the warden.
              </p>
              <p className="image-source-note">
                Note: The showcase collage displays two views of the same supplied twin-bed room. Please inspect Single, Double / Sharing, and Premium units in person during your visit.
              </p>
            </div>
          </motion.div>

          {/* Informational Section: What is Included with Every Room */}
          <motion.div
            id="rooms-inclusions"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="relative overflow-hidden rounded-3xl bg-[#FAF8F5] border border-[#EFEAE1] p-5 pb-10 sm:p-7 sm:pb-11 lg:p-8 lg:pb-11 space-y-6 sm:space-y-7 scroll-mt-24 shadow-sm"
          >
            <BrandedArchitecturalBackdrop tone="warm-ivory" motif="arch" />
            <div className="relative z-10 text-center max-w-2xl mx-auto space-y-2">
              <div className="kicker-label justify-center mb-1">
                <span className="w-5 h-[1.5px] bg-[#C5A059]" />
                <span>TRANSPARENT AMENITIES</span>
                <span className="w-5 h-[1.5px] bg-[#C5A059]" />
              </div>
              <h2 className="heading-section text-[#102A1C]">
                <MaskedWordReveal text="What's Included In Every Room Stay" delay={0.05} stagger={0.045} />
              </h2>
              <GoldRuleDraw widthClass="w-20" align="center" delay={0.2} />
              <p className="text-lead text-sm sm:text-base text-[#5B6676] mx-auto">
                Please confirm room inclusions, utilities, and fee details during your enquiry or campus visit.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {[
                {
                  Icon: Zap,
                  title: 'Power & Wi-Fi Support',
                  desc: 'Wi-Fi connectivity and backup power support for everyday study needs. Please confirm exact specifications during your visit.',
                },
                {
                  Icon: Sparkles,
                  title: 'Housekeeping Support',
                  desc: 'Housekeeping and upkeep support for rooms and shared areas — confirm cleaning schedules during your visit.',
                },
                {
                  Icon: ShieldCheck,
                  title: '24/7 Security & Warden',
                  desc: 'Monitored entry gate, visitor register records, and approachable on-site warden support.',
                },
              ].map(({ Icon, title, desc }, idx) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.48, delay: idx * 0.08, ease: LUXURY_EASE }}
                  whileHover={{ y: -4 }}
                  className="p-5 bg-white rounded-2xl border border-[#EFEAE1] hover:border-[#DFB76C]/80 hover:shadow-md transition-all duration-300 shadow-2xs space-y-2 text-center flex flex-col items-center"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#EFEAE1] text-[#C5A059] flex items-center justify-center mx-auto">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="heading-card text-sm sm:text-base text-[#102A1C]">{title}</h3>
                  <p className="text-xs text-[#5B6676] leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Study & Storage Storytelling Band */}
          <motion.div
            id="rooms-study-storage"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="space-y-6 scroll-mt-24"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1.5 text-left">
                <ChapterLabel chapter="03" label="STUDY & STORAGE DETAILS" />
                <h2 className="heading-section text-[#102A1C]">
                  <MaskedWordReveal text="Everyday Space for Books, Work & Rest" delay={0.05} stagger={0.045} />
                </h2>
                <GoldRuleDraw widthClass="w-16" delay={0.2} />
              </div>
              <p className="text-body-sm text-[#5B6676] max-w-md text-left sm:text-right">
                The supplied twin-bed room photograph shows window light and wooden wardrobe storage — confirm exact furnishings per room category on visit.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 perspective-stage">
              <TiltCard maxTilt={2.8} className="rounded-3xl overflow-hidden bg-white border border-[#EFEAE1] shadow-md flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#FAF5E8] via-[#F2E9D5] to-[#E8DAC0] p-6 sm:p-8 flex flex-col justify-between text-left border-b border-[#E6DEC8]">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#856626]">
                      Study Corner · Quiet Rhythm
                    </p>
                    <span className="font-serif text-4xl sm:text-5xl leading-none text-[#102A1C]/15 tabular-nums select-none">
                      01
                    </span>
                  </div>
                  <p className="font-serif italic text-xl sm:text-2xl text-[#102A1C] leading-snug max-w-sm">
                    &ldquo;Focused light, quiet rhythm, steady daily preparation.&rdquo;
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium text-[#5B5240] border-t border-[#102A1C]/12 pt-3">
                    <span>Desk setup</span>
                    <span aria-hidden="true">·</span>
                    <span>Wi-Fi &amp; backup power</span>
                    <span aria-hidden="true">·</span>
                    <span>Confirm on visit</span>
                  </div>
                </div>
                <div className="p-5 sm:p-6 space-y-1.5 text-left">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#856626] block">
                    Reading &amp; Calm
                  </span>
                  <h3 className="heading-card text-lg text-[#102A1C]">
                    Daylit Corners for Focused Preparation
                  </h3>
                  <p className="text-body-sm text-[#4A5568] leading-relaxed">
                    A calm personal corner helps residents stay organized during exam seasons, online classes, or hybrid workdays. Confirm desk availability for your chosen room category.
                  </p>
                </div>
              </TiltCard>

              <TiltCard maxTilt={2.8} className="rounded-3xl overflow-hidden bg-white border border-[#EFEAE1] shadow-md flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#102A1C] card-gold-sheen">
                  <ClipRevealFrame direction="right" className="w-full h-full">
                    <ParallaxFrame offset={12} className="w-full h-full">
                      <img
                        src="/assets/images/supplied_twin_room_windows.jpg"
                        alt="Supplied photograph of twin-bed room showing wooden wardrobe storage and curtained daylight windows"
                        className="w-full h-full object-cover object-center"
                        loading="lazy"
                        decoding="async"
                      />
                    </ParallaxFrame>
                  </ClipRevealFrame>
                  <span className="absolute top-3 right-3 z-10 max-w-[calc(100%-24px)] px-2.5 py-0.5 rounded-full bg-[#07170E]/85 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] leading-tight font-semibold uppercase tracking-[0.08em] text-[#FDFBF7] pointer-events-none text-center">
                    Supplied Twin-Bed Room Photo
                  </span>
                </div>
                <div className="p-5 sm:p-6 space-y-1.5 text-left">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#856626] block">
                    Storage &amp; Order
                  </span>
                  <h3 className="heading-card text-lg text-[#102A1C]">
                    Practical Wardrobe &amp; Daily Organization
                  </h3>
                  <p className="text-body-sm text-[#4A5568] leading-relaxed">
                    Dedicated cupboard space keeps academic essentials and luggage tucked neatly away. Verify cupboard size, locks, and layout directly during your walkthrough.
                  </p>
                </div>
              </TiltCard>
            </div>
          </motion.div>
        </div>

        {/* FULL IMAGE INSPECTION LIGHTBOX MODAL */}
        <AnimatePresence>
          {inspectingRoom && (
            <motion.div
              ref={lightboxRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="room-lightbox-title"
              aria-describedby="room-lightbox-desc"
              tabIndex={-1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
              onClick={closeInspection}
            >
              <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
                {inspectingRoom.name}, {inspectingIndex + 1} of {ROOMS_DATA.length} room categories
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeInspection}
                aria-label="Close image inspection"
                className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C]"
              >
                <X className="w-5 h-5" />
              </button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={(e) => {
                  e.stopPropagation();
                  showPrevRoom();
                }}
                aria-label="Previous room category"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/65 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C]"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={(e) => {
                  e.stopPropagation();
                  showNextRoom();
                }}
                aria-label="Next room category"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/65 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C]"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </motion.button>

              <div
                className="max-w-5xl w-full max-h-[92vh] flex flex-col items-center justify-center relative px-12 sm:px-16 touch-pan-y"
                onClick={(e) => e.stopPropagation()}
                onTouchStart={handleInspectTouchStart}
                onTouchEnd={handleInspectTouchEnd}
              >
                <AnimatePresence mode="wait" custom={inspectDirection}>
                  <motion.div
                    key={inspectingRoom.id}
                    custom={inspectDirection}
                    variants={isInitialInspect || prefersReduced ? undefined : roomInspectSlideVariants}
                    initial={isInitialInspect ? { opacity: 0, scale: 0.95 } : prefersReduced ? { opacity: 0 } : 'enter'}
                    animate={isInitialInspect ? { opacity: 1, scale: 1 } : prefersReduced ? { opacity: 1 } : 'center'}
                    exit={isInitialInspect ? { opacity: 0, scale: 0.95 } : prefersReduced ? { opacity: 0 } : 'exit'}
                    transition={{ duration: prefersReduced ? 0.14 : 0.28, ease: LUXURY_EASE }}
                    className="w-full flex flex-col items-center"
                  >
                    <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-black max-h-[70vh] flex items-center justify-center w-full max-w-[680px]">
                      {inspectingRoom.image ? (
                        <>
                          <motion.img
                            layoutId={
                              !prefersReduced && isInitialInspect
                                ? `room-preview-${inspectingRoom.id}`
                                : undefined
                            }
                            src={inspectingRoom.image}
                            alt={inspectingRoom.name}
                            transition={{ duration: prefersReduced ? 0.01 : 0.4, ease: LUXURY_EASE }}
                            className="max-w-full max-h-[70vh] object-contain rounded-2xl select-none"
                          />
                          {inspectingRoom.badge && (
                            <span className="absolute top-3 left-3 max-w-[calc(100%-24px)] px-2.5 py-1 rounded-full bg-[#07170E]/85 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] leading-tight font-semibold uppercase tracking-[0.09em] text-[#FDFBF7] pointer-events-none">
                              {inspectingRoom.badge}
                            </span>
                          )}
                        </>
                      ) : (
                        <div
                          className={`w-full aspect-[4/3] max-h-[68vh] rounded-2xl p-6 sm:p-10 flex flex-col justify-between text-left border ${
                            inspectingRoom.id === 'premium-room'
                              ? 'bg-gradient-to-br from-[#F3E9D4] via-[#EAE0C8] to-[#DDD0B2] border-[#D3C099]'
                              : 'bg-gradient-to-br from-[#FAF6EE] via-[#F4ECDD] to-[#E9DFC9] border-[#DFD2B8]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#856626]">
                                {inspectingRoom.kicker}
                              </p>
                              <p className="font-serif text-3xl sm:text-4xl text-[#102A1C] mt-1">
                                {inspectingRoom.name}
                              </p>
                            </div>
                            <span className="font-serif text-6xl sm:text-7xl leading-none text-[#102A1C]/15 tabular-nums select-none">
                              {inspectingRoom.id === 'premium-room' ? '03' : '01'}
                            </span>
                          </div>
                          <dl className="divide-y divide-[#102A1C]/15 border-y border-[#102A1C]/18 text-xs sm:text-sm my-4">
                            <div className="py-2.5 flex items-center justify-between gap-4">
                              <dt className="text-[#5B6676] uppercase tracking-[0.08em] text-[11px]">Occupancy</dt>
                              <dd className="font-semibold text-[#102A1C]">{inspectingRoom.occupancy}</dd>
                            </div>
                            <div className="py-2.5 flex items-center justify-between gap-4">
                              <dt className="text-[#5B6676] uppercase tracking-[0.08em] text-[11px]">Bathroom</dt>
                              <dd className="font-semibold text-[#102A1C]">{inspectingRoom.bathroom}</dd>
                            </div>
                            <div className="py-2.5 flex items-center justify-between gap-4">
                              <dt className="text-[#5B6676] uppercase tracking-[0.08em] text-[11px]">Room Size</dt>
                              <dd className="font-semibold text-[#102A1C]">{inspectingRoom.dimensions}</dd>
                            </div>
                          </dl>
                          <p className="text-xs text-[#54472A]">
                            Confirm exact room photos and furnishings during your campus visit ({HOSTEL_INFO.visitingHours}) · Ambegaon Bk, Pune
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-white px-2 text-center sm:text-left">
                      <div>
                        <h3 id="room-lightbox-title" className="font-serif text-base sm:text-lg font-bold text-[#DFB76C]">
                          {inspectingRoom.name} — Room Preview
                        </h3>
                        <p id="room-lightbox-desc" className="text-white/75 text-xs font-sans">
                          {inspectingRoom.tagline} · {inspectingRoom.occupancy} · Ambegaon Bk, Pune
                        </p>
                        <p className="text-[11px] text-white/60 tabular-nums mt-0.5">
                          {inspectingIndex + 1} of {ROOMS_DATA.length} room categories
                        </p>
                      </div>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          const name = inspectingRoom.name;
                          closeInspection();
                          onOpenEnquiry(name);
                        }}
                        className="px-5 py-2.5 rounded-full bg-[#DFB76C] text-[#0E2016] text-xs font-bold transition-colors cursor-pointer flex items-center gap-2 min-h-[44px] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Enquire for this Room</span>
                      </motion.button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    );
  }

  // HOMEPAGE 3-CARD LAYOUT (MATCHING SCREENSHOT WITH FIXED PROPORTIONS & ZERO CUT-OFF)
  return (
    <section id="rooms" className="section-space bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-7 sm:mb-9 gap-4"
        >
          <div>
            <div className="kicker-label mb-2">
              <span className="w-5 h-[1.5px] bg-[#C5A059]" />
              <span>OUR ROOMS</span>
            </div>
            <h2 className="heading-section text-[#102A1C]">
              <MaskedWordReveal text="Rooms Designed" delay={0.04} stagger={0.05} />
              <br className="hidden sm:block" />{' '}
              <MaskedWordReveal text="For Your Comfort" delay={0.16} stagger={0.05} />
            </h2>
            <GoldRuleDraw widthClass="w-20" delay={0.28} className="mt-3" />
          </div>

          {onViewAllRooms && (
            <button
              type="button"
              onClick={onViewAllRooms}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#102A1C] hover:text-[#856626] transition-colors cursor-pointer group self-start sm:self-auto"
            >
              <span>View All Rooms</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          )}
        </motion.div>

        {/* 3 Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 perspective-stage">
          {ROOMS_DATA.map((room, idx) => (
            <motion.div
              key={room.id}
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 26, rotateX: 6, transformPerspective: 1000 }
              }
              whileInView={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, rotateX: 0, transformPerspective: 1000 }
              }
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.62, delay: idx * 0.09, ease: LUXURY_EASE }}
              className="flex"
            >
              <TiltCard
                maxTilt={4.2}
                depth3d={true}
                className="w-full bg-white rounded-3xl shadow-md hover:shadow-2xl hover:border-[#DFB76C]/85 transition-all duration-300 border border-[#EFEAE1] group cursor-pointer flex flex-col"
              >
                <article className="relative flex flex-col flex-1">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(room.name)}
                    aria-label={`Enquire about ${room.name}`}
                    className="absolute inset-0 z-30 cursor-pointer rounded-3xl bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#102A1C]"
                  />
                    <div className={`relative aspect-[4/3] w-full overflow-hidden rounded-t-[calc(1.5rem-1px)] ${
                      room.id === 'sharing-room' ? 'bg-[#07170E] card-gold-sheen' : room.id === 'single-room' ? 'bg-gradient-to-br from-[#FAF6EE] via-[#F4EDE0] to-[#EAE0CC]' : 'bg-gradient-to-br from-[#F2E9D8] via-[#EBE0CA] to-[#E2D3B5]'
                    }`}>
                      {room.id === 'sharing-room' ? (
                        <>
                          <img
                            src="/assets/images/supplied_twin_room_wardrobe.jpg"
                            alt="Supplied photograph of twin-bed room with wooden wardrobe, mirror, grey curtains, and two parallel beds at ISHANVI Hostel"
                            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/45 via-transparent to-transparent pointer-events-none" />
                          <span className="absolute top-3 right-3 z-20 px-2.5 py-0.5 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#FDFBF7] shadow-sm pointer-events-none max-w-[calc(100%-24px)] leading-tight text-center">
                            Supplied Twin-Bed Room Photo
                          </span>
                        </>
                      ) : (
                        <div className="relative w-full h-full p-5 sm:p-6 flex flex-col justify-between text-left border-b border-[#C5A059]/25">
                          <div className="flex items-start justify-between gap-3">
                            <span className="font-serif text-5xl sm:text-6xl leading-none text-[#8C6D2D]/80 tabular-nums select-none">
                              0{idx + 1}
                            </span>
                            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7A5B1F] text-right max-w-[140px] leading-snug">
                              {room.id === 'single-room' ? 'Private Occupancy' : 'Upgraded Category'}
                            </span>
                          </div>

                          <div className="space-y-2.5">
                            <p className="font-serif italic text-lg sm:text-xl text-[#102A1C] leading-snug">
                              {room.id === 'single-room'
                                ? 'Quiet Focus & Personal Space'
                                : 'Extra Comfort & Generous Room'}
                            </p>
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-2 border-t border-[#102A1C]/12 text-[11px] text-[#3F4A43]">
                              <span className="font-semibold text-[#102A1C]">{room.occupancy}</span>
                              <span aria-hidden="true">·</span>
                              <span>{room.id === 'single-room' ? 'Study Desk Ready' : 'Upgraded Layout'}</span>
                            </div>
                            <p className="text-[10px] uppercase tracking-[0.12em] text-[#6B5B3A]">
                              Architectural Preview · Confirm unit on visit
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Card Footer Bar */}
                    <div className="p-4 sm:p-5 flex items-center justify-between gap-3 bg-white rounded-b-[calc(1.5rem-1px)] border-t border-[#EFEAE1]/60 mt-auto tilt-depth-layer-sm">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-[#FAF8F5] flex items-center justify-center shrink-0 group-hover:bg-[#102A1C] group-hover:text-white transition-colors duration-300">
                          {getRoomIcon(room.iconType)}
                        </div>
                        <div className="min-w-0">
                          <h3 className="heading-card text-[#102A1C] group-hover:text-[#1B3B2B] transition-colors truncate">
                            {room.name}
                          </h3>
                          <p className="text-caption mt-0.5 truncate">{room.tagline}</p>
                        </div>
                      </div>

                      <div className="w-8 h-8 rounded-full bg-[#8C6D2D] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:bg-[#102A1C] transition-colors duration-300">
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          <p className="mt-4 text-center image-source-note">
            Supplied twin-bed room photo shown on Double / Sharing only · Single and Premium room units are confirmed in person during 9:00 AM – 8:00 PM visits.
          </p>
        </div>
    </section>
  );
};

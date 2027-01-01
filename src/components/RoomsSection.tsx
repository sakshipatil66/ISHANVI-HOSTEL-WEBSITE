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
import { CinematicVideo } from './CinematicVideo';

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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-9 sm:space-y-12 lg:space-y-14">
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
                <span className="font-mono text-[10px] text-[#856626] group-hover:text-[#DFB76C]">0{i + 1}</span>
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
                  data-photo-slot="SINGLE_ROOM_PHOTO"
                  data-photo-status="representative-supplied"
                  className="relative z-10 rounded-2xl overflow-hidden shadow-xl border border-[#DFB76C]/45 aspect-[16/10] w-full bg-[#07170E] group cursor-pointer block text-left card-gold-sheen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                >
                  <img
                    src="/assets/images/supplied_twin_room_windows_enhanced.jpg"
                    alt="Representative daylight view from supplied twin-bed room at ISHANVI Hostel; confirm private Single Room unit on visit"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/82 via-[#07170E]/18 to-[#07170E]/20 pointer-events-none" />
                  <span className="absolute top-3.5 left-3.5 z-20 max-w-[calc(100%-28px)] px-2.5 py-1 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] leading-tight font-semibold uppercase tracking-[0.09em] text-[#FDFBF7] shadow-sm pointer-events-none">
                    Representative View · Twin-Bed Room
                  </span>
                  <div className="absolute bottom-3.5 left-3.5 right-36 sm:right-40 z-20 text-left pointer-events-none">
                    <p className="font-serif text-base sm:text-xl font-bold text-[#FDFBF7] leading-tight">
                      {ROOMS_DATA[0].occupancy}
                    </p>
                    <p className="text-[10.5px] sm:text-[11px] text-[#E6E0D0] leading-snug mt-0.5">
                      Confirm private unit on visit
                    </p>
                  </div>
                  <span className="absolute bottom-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#102A1C]/92 backdrop-blur-sm border border-[#DFB76C]/50 text-[11px] font-medium text-[#FDFBF7] opacity-95 group-hover:opacity-100 transition-opacity pointer-events-none">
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
              <p className="text-xs sm:text-sm font-medium text-[#856626]">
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
            <div className="lg:col-span-5 w-full min-w-0 order-2 lg:order-1 space-y-4 text-left">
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
              <p className="text-xs sm:text-sm font-medium text-[#856626]">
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

            <div className="lg:col-span-7 w-full min-w-0 order-1 lg:order-2">
              <TiltCard maxTilt={2.6} className="rounded-2xl gold-frame-offset">
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-[#DFB76C]/45 aspect-[16/10] w-full bg-[#07170E] group text-left card-gold-sheen">
                  <button
                    type="button"
                    onClick={() => openInspection(ROOMS_DATA[1])}
                    aria-label={`Inspect ${ROOMS_DATA[1].name} photo`}
                    className="absolute inset-0 z-10 cursor-pointer bg-transparent rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#102A1C]"
                  />
                  <CinematicVideo
                    slotId="ROOMS_CINEMATIC_SHOWCASE"
                    priority={true}
                    kenBurns={true}
                    kenBurnsVariant="a"
                    showPlaybackToggle={true}
                    allowMobileTapToPlay={true}
                    className="w-full h-full"
                    mediaClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 right-3.5 z-20 max-w-[calc(100%-28px)] px-2.5 py-1 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] leading-tight font-semibold uppercase tracking-[0.09em] text-[#FDFBF7] shadow-sm pointer-events-none text-center">
                    Motion Film · Supplied Room Photos
                  </span>
                  <span className="absolute bottom-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#07170E]/80 backdrop-blur-sm border border-[#DFB76C]/45 text-[11px] font-medium text-white opacity-95 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <Maximize2 className="w-3.5 h-3.5 text-[#DFB76C]" />
                    <span>Inspect Room</span>
                  </span>
                </div>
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
                  data-photo-slot="PREMIUM_ROOM_PHOTO"
                  data-photo-status="representative-supplied"
                  className="relative z-10 rounded-2xl overflow-hidden shadow-xl border border-[#DFB76C]/45 aspect-[16/10] w-full bg-[#07170E] group cursor-pointer block text-left card-gold-sheen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                >
                  <img
                    src="/assets/images/hero_slide_flyer_clean.jpg"
                    alt="ISHANVI Hostel supplied room showcase collage; confirm Premium Room unit layout on visit"
                    className="w-full h-full object-cover object-[76%_center] transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/82 via-[#07170E]/16 to-[#07170E]/20 pointer-events-none" />
                  <span className="absolute top-3.5 left-3.5 z-20 max-w-[calc(100%-28px)] px-2.5 py-1 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] leading-tight font-semibold uppercase tracking-[0.09em] text-[#FDFBF7] shadow-sm pointer-events-none">
                    Showcase Collage · Confirm Premium Unit
                  </span>
                  <div className="absolute bottom-3.5 left-3.5 right-36 sm:right-40 z-20 text-left pointer-events-none">
                    <p className="font-serif text-base sm:text-xl font-bold text-[#FDFBF7] leading-tight">
                      {ROOMS_DATA[2].occupancy === ROOMS_DATA[2].dimensions
                        ? 'Upgraded Comfort Category'
                        : `${ROOMS_DATA[2].occupancy} · ${ROOMS_DATA[2].dimensions}`}
                    </p>
                    <p className="text-[10.5px] sm:text-[11px] text-[#E6E0D0] leading-snug mt-0.5">
                      Confirm exact Premium unit on visit
                    </p>
                  </div>
                  <span className="absolute bottom-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#102A1C]/92 backdrop-blur-sm border border-[#DFB76C]/50 text-[11px] font-medium text-[#FDFBF7] opacity-95 group-hover:opacity-100 transition-opacity pointer-events-none">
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
              <p className="text-xs sm:text-sm font-medium text-[#856626]">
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

          {/* Quick Visual Walkthrough Note for Families — Deep Emerald Split Banner */}
          <motion.div
            id="rooms-verify"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 rounded-[24px] overflow-hidden bg-[#102A1C] text-white border border-[#DFB76C]/35 shadow-2xl scroll-mt-24"
          >
            <div className="lg:col-span-6 bg-[#F6F1E7] p-1.5 sm:p-2 flex items-center justify-center relative">
              <div className="relative overflow-hidden rounded-xl w-full aspect-[16/9]">
                <ClipRevealFrame direction="left" className="w-full h-full">
                  <img
                    src="/assets/images/hero_slide_flyer_clean.jpg"
                    alt="ISHANVI Hostel supplied showcase collage displaying two angles of the twin-bed room"
                    className="w-full h-full object-contain object-center"
                    loading="lazy"
                    decoding="async"
                  />
                </ClipRevealFrame>
              </div>
              <span className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-sm bg-[#07170E]/88 border border-[#DFB76C]/45 text-[10px] font-semibold uppercase tracking-[0.09em] text-[#FDFBF7] pointer-events-none">
                Showcase Collage · Supplied Room Photos
              </span>
            </div>
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-9 flex flex-col justify-center space-y-3.5 text-left">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFB76C]">
                02 · Verify In Person
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#FDFBF7] leading-tight">
                See Every Room Before You Decide
              </h2>
              <p className="text-sm sm:text-[15px] text-[#DCE5DF] leading-relaxed">
                Room layouts, natural light, study desk placement, and washroom attachments can vary by unit. Visit our Ambegaon Bk residence during visiting hours ({HOSTEL_INFO.visitingHours}) to inspect available rooms directly with the warden.
              </p>
              <p className="text-xs text-[#DFB76C]/90 pt-3 border-t border-[#DFB76C]/22">
                Note: The showcase collage displays two views of the same supplied twin-bed room. Inspect Single, Double / Sharing, and Premium units in person during your visit.
              </p>
            </div>
          </motion.div>

          {/* Informational Section: Open 3-Column Hairline Inclusions Band (Zero White Card Boxes) */}
          <motion.div
            id="rooms-inclusions"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="relative py-7 sm:py-9 border-y border-[#102A1C]/15 space-y-6 scroll-mt-24"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-2 text-left">
                <div className="kicker-label">
                  <span className="w-5 h-[1.5px] bg-[#C5A059]" />
                  <span>TRANSPARENT AMENITIES</span>
                </div>
                <h2 className="heading-section text-[#102A1C]">
                  <MaskedWordReveal text="What's Included In Every Room Stay" delay={0.05} stagger={0.045} />
                </h2>
                <GoldRuleDraw widthClass="w-20" align="left" delay={0.2} />
              </div>
              <p className="text-xs sm:text-sm text-[#5B6676] max-w-md text-left lg:text-right">
                Please confirm room inclusions, utilities, and fee details during your enquiry or campus visit.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#102A1C]/14 border-t border-[#102A1C]/14">
              {[
                {
                  num: '01',
                  Icon: Zap,
                  title: 'Power & Wi-Fi Support',
                  desc: 'Wi-Fi connectivity and backup power support for everyday study needs. Please confirm exact specifications during your visit.',
                },
                {
                  num: '02',
                  Icon: Sparkles,
                  title: 'Housekeeping Support',
                  desc: 'Housekeeping and upkeep support for rooms and shared areas — confirm cleaning schedules during your visit.',
                },
                {
                  num: '03',
                  Icon: ShieldCheck,
                  title: '24/7 Security & Warden',
                  desc: 'Monitored entry gate, visitor register records, and approachable on-site warden support.',
                },
              ].map(({ num, Icon, title, desc }, idx) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.48, delay: idx * 0.08, ease: LUXURY_EASE }}
                  className={`py-7 space-y-3 text-left ${
                    idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-serif text-3xl text-[#C5A059] tabular-nums leading-none">{num}</span>
                    <Icon className="w-5 h-5 text-[#102A1C]/70" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#102A1C]">{title}</h3>
                  <p className="text-xs sm:text-[13.5px] text-[#4A5568] leading-relaxed">{desc}</p>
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
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#102A1C] card-gold-sheen">
                  <ClipRevealFrame direction="left" className="w-full h-full">
                    <ParallaxFrame offset={12} className="w-full h-full">
                      <img
                        src="/assets/images/supplied_twin_room_wardrobe_enhanced.jpg"
                        alt="Supplied photograph of twin-bed room wooden wardrobe with mirror and window light at ISHANVI Hostel"
                        className="w-full h-full object-cover object-[22%_center]"
                        loading="lazy"
                        decoding="async"
                      />
                    </ParallaxFrame>
                  </ClipRevealFrame>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/68 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute top-3 right-3 z-10 max-w-[calc(100%-24px)] px-2.5 py-0.5 rounded-full bg-[#07170E]/85 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] leading-tight font-semibold uppercase tracking-[0.08em] text-[#FDFBF7] pointer-events-none text-center">
                    Supplied Twin-Bed Room · Wardrobe &amp; Light
                  </span>
                  <p className="absolute bottom-3 left-3.5 right-3.5 z-10 text-[11px] font-medium text-[#F4EFE4] pointer-events-none">
                    Representative interior angle · Confirm desk setup on visit
                  </p>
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
                        src="/assets/images/supplied_twin_room_windows_enhanced.jpg"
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
                        <div className="relative w-full aspect-[16/10] max-h-[68vh] rounded-2xl overflow-hidden border border-[#DFB76C]/35 bg-[#07170E]">
                          <img
                            src={
                              inspectingRoom.id === 'premium-room'
                                ? '/assets/images/hero_slide_flyer_clean.jpg'
                                : '/assets/images/supplied_twin_room_windows_enhanced.jpg'
                            }
                            alt={`Representative supplied view for ${inspectingRoom.name}; confirm exact unit during campus visit`}
                            className={`w-full h-full object-cover ${
                              inspectingRoom.id === 'premium-room'
                                ? 'object-[76%_center]'
                                : 'object-center'
                            } select-none`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/90 via-[#07170E]/20 to-[#07170E]/30 pointer-events-none" />
                          <span className="absolute top-3 left-3 max-w-[calc(100%-24px)] px-2.5 py-1 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] leading-tight font-semibold uppercase tracking-[0.09em] text-[#FDFBF7] pointer-events-none">
                            {inspectingRoom.id === 'premium-room'
                              ? 'Showcase Collage · Confirm Premium Unit'
                              : 'Representative View · Twin-Bed Room Shown'}
                          </span>
                          <div className="absolute bottom-4 left-4 right-4 text-left space-y-1.5 pointer-events-none">
                            <p className="font-serif text-xl sm:text-2xl text-[#FDFBF7] leading-tight">
                              {inspectingRoom.name} — {inspectingRoom.occupancy}
                            </p>
                            <p className="text-xs text-[#E8E2D4]">
                              {inspectingRoom.bathroom} · {inspectingRoom.dimensions} · Confirm exact unit on visit ({HOSTEL_INFO.visitingHours})
                            </p>
                          </div>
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

        {/* Asymmetric Featured Magazine Showcase (7-col Live Double/Sharing Film + 5-col Single & Premium Folios) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Lead Feature: Double / Sharing Room (7 Columns) */}
          {(() => {
            const featured = ROOMS_DATA[1];
            return (
              <motion.div
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.62, ease: LUXURY_EASE }}
                className="lg:col-span-7 flex"
              >
                <TiltCard
                  maxTilt={2.6}
                  className="w-full rounded-[24px] bg-[#102A1C] text-white border border-[#DFB76C]/35 shadow-2xl flex flex-col overflow-hidden group"
                >
                  <article className="relative flex flex-col flex-1">
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(featured.name)}
                      aria-label={`Enquire about ${featured.name}`}
                      className="absolute inset-0 z-10 cursor-pointer rounded-[24px] bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFB76C]"
                    />
                    <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] flex-1 w-full overflow-hidden bg-[#07170E] card-gold-sheen">
                      <CinematicVideo
                        slotId="HOME_ROOMS_SHOWCASE"
                        kenBurns={true}
                        kenBurnsVariant="b"
                        showPlaybackToggle={true}
                        allowMobileTapToPlay={true}
                        className="w-full h-full"
                        mediaClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#102A1C] via-[#102A1C]/40 to-transparent pointer-events-none" />
                      <span className="absolute top-3.5 right-3.5 z-20 px-2.5 py-1 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-semibold uppercase tracking-[0.09em] text-[#FDFBF7] shadow-sm pointer-events-none">
                        Motion Film · Supplied Room Photos
                      </span>
                    </div>

                    <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#DFB76C]/22">
                      <div className="space-y-1.5 text-left">
                        <div className="flex items-center gap-2 text-[#DFB76C]">
                          {getRoomIcon(featured.iconType)}
                          <span className="text-[10.5px] font-bold uppercase tracking-[0.18em]">
                            02 · {featured.kicker}
                          </span>
                        </div>
                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FDFBF7] group-hover:text-[#DFB76C] transition-colors">
                          {featured.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#DCE5DF] max-w-md">
                          {featured.tagline} · {featured.occupancy} · {featured.bathroom}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#DFB76C] shrink-0">
                        <span>Enquire</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })()}

          {/* Stacked Photo-Led Preview Cards: Single & Premium (5 Columns, honest representative-supplied) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {[
              {
                room: ROOMS_DATA[0],
                num: '01',
                slot: 'SINGLE_ROOM_PHOTO',
                note: 'Private Occupancy · Quiet Focus',
                src: '/assets/images/supplied_twin_room_windows_enhanced.jpg',
                position: 'object-center',
                badge: 'Representative · Twin-Bed Room',
              },
              {
                room: ROOMS_DATA[2],
                num: '03',
                slot: 'PREMIUM_ROOM_PHOTO',
                note: 'Upgraded Category · Generous Layout',
                src: '/assets/images/hero_slide_flyer_clean.jpg',
                position: 'object-[76%_center]',
                badge: 'Showcase Collage · Confirm Unit',
              },
            ].map(({ room, num, slot, note, src, position, badge }, idx) => (
              <motion.article
                key={room.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.56, delay: (idx + 1) * 0.08, ease: LUXURY_EASE }}
                data-photo-slot={slot}
                data-photo-status="representative-supplied"
                className="relative flex-1 rounded-[22px] overflow-hidden bg-white border border-[#DFD2B8] hover:border-[#8C6D2D] shadow-lg transition-colors group flex flex-col text-left"
              >
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(room.name)}
                  aria-label={`Enquire about ${room.name}`}
                  className="absolute inset-0 z-10 cursor-pointer rounded-[22px] bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#102A1C]"
                />
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#07170E]">
                  <img
                    src={src}
                    alt={`${badge} for ${room.name} at ISHANVI Hostel`}
                    className={`w-full h-full object-cover ${position} transition-transform duration-700 ease-out group-hover:scale-105`}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/68 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute top-3 right-3 z-20 px-2.5 py-0.5 rounded-sm bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/45 text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#FDFBF7] pointer-events-none">
                    {badge}
                  </span>
                  <span className="absolute bottom-2.5 left-3.5 z-20 font-serif text-2xl leading-none text-[#DFB76C] tabular-nums select-none pointer-events-none">
                    {num}
                  </span>
                </div>

                <div className="p-5 flex-1 flex items-center justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#856626] block">
                      {note}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#102A1C] group-hover:text-[#1B3B2B] transition-colors truncate">
                      {room.name}
                    </h3>
                    <p className="text-[11px] text-[#5B6676]">
                      Representative supplied view · Confirm unit on visit
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-[#102A1C] text-[#DFB76C] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <p className="mt-5 text-center image-source-note">
          Genuine supplied twin-bed room photos are used as representative views with transparent labels · Confirm Single, Double / Sharing, and Premium units during {HOSTEL_INFO.visitingHours} visits.
        </p>
      </div>
    </section>
  );
};

import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
} from 'lucide-react';
import { ROOMS_DATA, HOSTEL_INFO, RoomItem } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { useDialogFocus } from '../lib/useDialogFocus';
import { TiltCard } from './TiltCard';
import {
  ParallaxFrame,
  ClipRevealFrame,
  ChapterLabel,
  MaskedWordReveal,
  CinematicBackdrop,
} from './CinematicReveal';

interface RoomsSectionProps {
  onOpenEnquiry: (roomName?: string) => void;
  onViewAllRooms?: () => void;
  isStandalonePage?: boolean;
}

export const RoomsSection: React.FC<RoomsSectionProps> = ({
  onOpenEnquiry,
  onViewAllRooms,
  isStandalonePage = false,
}) => {
  const [inspectingRoom, setInspectingRoom] = useState<RoomItem | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeInspection = useCallback(() => setInspectingRoom(null), []);

  useDialogFocus({
    isOpen: inspectingRoom !== null,
    containerRef: lightboxRef,
    onClose: closeInspection,
    initialFocusRef: closeButtonRef,
  });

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

  // Fine-tuned individual object positioning to keep beds, wardrobes, and windows in optimal view
  const getRoomObjectPosition = (id: string) => {
    switch (id) {
      case 'single-room':
        return 'object-center';
      case 'sharing-room':
        return 'object-[center_38%]';
      case 'premium-room':
        return 'object-center';
      default:
        return 'object-center';
    }
  };

  // DEDICATED ROOMS PAGE — SIMPLIFIED ALTERNATING LAYOUT MATCHING REFERENCE SCREENSHOTS
  if (isStandalonePage) {
    return (
      <section className="section-space-lg bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16 lg:space-y-20">
          {/* Quick-Jump Room Category Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 -mb-4 sm:-mb-6">
            {ROOMS_DATA.map((room, i) => (
              <a
                key={room.id}
                href={`#${room.id}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#EAE3D2] hover:border-[#C5A059] hover:bg-[#102A1C] hover:text-[#DFB76C] text-xs font-semibold text-[#102A1C] shadow-2xs transition-all"
              >
                <span className="font-mono text-[10px] text-[#A8833E]">0{i + 1}</span>
                <span>{room.name}</span>
              </a>
            ))}
          </div>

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
                  onClick={() => setInspectingRoom(ROOMS_DATA[0])}
                  aria-label={`Inspect ${ROOMS_DATA[0].name} photo`}
                  className="relative z-10 rounded-2xl overflow-hidden shadow-lg border border-[#EFEAE1] aspect-[4/3] w-full bg-[#FAF8F5] group cursor-pointer block text-left card-gold-sheen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                >
                  <motion.img
                    layoutId={`room-preview-${ROOMS_DATA[0].id}`}
                    src={ROOMS_DATA[0].image}
                    alt="Furnished Single Room with private study desk and wooden wardrobe at ISHANVI Hostel Ambegaon Bk Pune"
                    className={`w-full h-full object-cover ${getRoomObjectPosition(ROOMS_DATA[0].id)} transition-transform duration-700 group-hover:scale-105`}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    decoding="async"
                  />
                  <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#07170E]/75 backdrop-blur-sm border border-[#DFB76C]/45 text-[11px] font-medium text-white opacity-90 group-hover:opacity-100 transition-opacity pointer-events-none">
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
                {ROOMS_DATA[0].name}
              </h2>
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
                {ROOMS_DATA[1].name}
              </h2>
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
                  onClick={() => setInspectingRoom(ROOMS_DATA[1])}
                  aria-label={`Inspect ${ROOMS_DATA[1].name} photo`}
                  className="relative z-10 rounded-2xl overflow-hidden shadow-lg border border-[#EFEAE1] aspect-[4/3] w-full bg-[#FAF8F5] group cursor-pointer block text-left card-gold-sheen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                >
                  <motion.img
                    layoutId={`room-preview-${ROOMS_DATA[1].id}`}
                    src={ROOMS_DATA[1].image}
                    alt="Furnished Double Sharing Twin Room layout at ISHANVI Hostel Ambegaon Bk Pune"
                    className={`w-full h-full object-cover ${getRoomObjectPosition(ROOMS_DATA[1].id)} transition-transform duration-700 group-hover:scale-105`}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    decoding="async"
                  />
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
                  onClick={() => setInspectingRoom(ROOMS_DATA[2])}
                  aria-label={`Inspect ${ROOMS_DATA[2].name} preview`}
                  className="relative z-10 rounded-2xl overflow-hidden shadow-lg border border-[#EFEAE1] aspect-[4/3] w-full bg-[#FAF8F5] group cursor-pointer block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                >
                  {ROOMS_DATA[2].image ? (
                    <>
                      <motion.img
                        layoutId={`room-preview-${ROOMS_DATA[2].id}`}
                        src={ROOMS_DATA[2].image}
                        alt="Premium Room illustrative preview with study desk, balcony view, and warm lighting at ISHANVI Hostel Ambegaon Bk Pune"
                        className={`w-full h-full object-cover ${getRoomObjectPosition(ROOMS_DATA[2].id)} transition-transform duration-500 group-hover:scale-105`}
                        referrerPolicy="no-referrer"
                        loading="eager"
                        decoding="async"
                      />
                      {ROOMS_DATA[2].badge && (
                        <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-[#07170E]/80 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.1em] text-[#FDFBF7] shadow-sm pointer-events-none">
                          {ROOMS_DATA[2].badge}
                        </span>
                      )}
                      <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#07170E]/75 backdrop-blur-sm border border-[#DFB76C]/45 text-[11px] font-medium text-white opacity-90 group-hover:opacity-100 transition-opacity pointer-events-none">
                        <Maximize2 className="w-3.5 h-3.5 text-[#DFB76C]" />
                        <span>Inspect Room</span>
                      </span>
                    </>
                  ) : (
                    <span className="w-full h-full bg-gradient-to-br from-[#07170E] via-[#102A1C] to-[#0A1E13] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
                      <span className="absolute -top-16 -right-16 w-48 h-48 rounded-full border border-[#DFB76C]/20 pointer-events-none" />
                      <span className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full border border-[#DFB76C]/15 pointer-events-none" />
                      <span className="w-20 h-20 rounded-full bg-[#DFB76C]/10 border border-[#DFB76C]/40 flex items-center justify-center mb-3 shadow-[0_0_24px_rgba(223,183,108,0.16)]">
                        <Crown className="w-9 h-9 text-[#DFB76C]" />
                      </span>
                      <span className="block font-serif text-xl sm:text-2xl font-bold text-[#DFB76C]">
                        {ROOMS_DATA[2].name}
                      </span>
                      <span className="block text-[11px] uppercase tracking-[0.16em] text-[#EAE3D2]/85 mt-1.5">
                        Confirm Room View on Visit
                      </span>
                    </span>
                  )}
                </button>
              </TiltCard>
            </div>

            <div className="lg:col-span-6 w-full min-w-0 space-y-4 text-left">
              <div className="kicker-label">
                <span className="w-6 h-[1.5px] bg-[#C5A059]" />
                <span>{ROOMS_DATA[2].kicker}</span>
              </div>
              <h2 className="heading-section text-[#102A1C]">
                {ROOMS_DATA[2].name}
              </h2>
              <p className="text-lead text-[#4A5568] max-w-lg">
                {ROOMS_DATA[2].description}
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5B6676]">
                <span className="font-semibold text-[#102A1C]">{ROOMS_DATA[2].occupancy}</span>
                <span aria-hidden="true">·</span>
                <span>Bathroom: {ROOMS_DATA[2].bathroom}</span>
                <span aria-hidden="true">·</span>
                <span>Illustrative Preview</span>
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
                  <ParallaxFrame
                    offset={10}
                    className="aspect-[16/10] w-full"
                  >
                    <img
                      src="/assets/images/room_double_sharing_1793879541459.jpg"
                      alt="Illustrative twin-sharing room with study desks concept"
                      className="w-full h-full object-cover object-center animate-bg-drift"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                    />
                  </ParallaxFrame>
                </ClipRevealFrame>
                <span className="absolute top-2.5 right-2.5 z-10 px-2.5 py-0.5 rounded-full bg-[#07170E]/80 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] font-medium uppercase tracking-[0.1em] text-[#FDFBF7] pointer-events-none">
                  Illustrative Concept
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
                Note: Concept and styled preview images carry clear labels; actual furnishings are confirmed on visit.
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
            className="relative overflow-hidden rounded-3xl bg-[#FAF8F5] border border-[#EFEAE1] p-5 sm:p-7 lg:p-8 space-y-6 sm:space-y-7 scroll-mt-24 shadow-sm"
          >
            <CinematicBackdrop
              src="/assets/images/room_premium_suite_1793879541092.jpg"
              tone="warm-ivory"
              opacityClass="opacity-[0.22]"
              drift="b"
              label="Illustrative Concept Background"
            />
            <div className="relative z-10 text-center max-w-2xl mx-auto space-y-2">
              <div className="kicker-label justify-center mb-1">
                <span className="w-5 h-[1.5px] bg-[#C5A059]" />
                <span>TRANSPARENT AMENITIES</span>
                <span className="w-5 h-[1.5px] bg-[#C5A059]" />
              </div>
              <h2 className="heading-section text-[#102A1C]">What's Included In Every Room Stay</h2>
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
                  Everyday Space for Books, Work &amp; Rest
                </h2>
              </div>
              <p className="text-body-sm text-[#5B6676] max-w-md text-left sm:text-right">
                Concept visuals illustrate typical study-friendly and wardrobe arrangements — confirm exact furnishings per room on visit.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 perspective-stage">
              <TiltCard maxTilt={2.8} className="rounded-3xl overflow-hidden bg-white border border-[#EFEAE1] shadow-md flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#102A1C] card-gold-sheen">
                  <ClipRevealFrame direction="left" className="w-full h-full">
                    <ParallaxFrame offset={12} className="w-full h-full">
                      <img
                        src="/assets/images/cta_room_hd_1793946882156.jpg"
                        alt="Illustrative sunlit room corner with bookshelf and quiet reading atmosphere"
                        className="w-full h-full object-cover object-center animate-bg-drift"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                      />
                    </ParallaxFrame>
                  </ClipRevealFrame>
                  <span className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full bg-[#07170E]/82 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.08em] text-[#FDFBF7] pointer-events-none">
                    Illustrative Concept
                  </span>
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
                        src="/assets/images/room_single_deluxe_1793879539915.jpg"
                        alt="Illustrative single bedroom layout showing tall wooden wardrobe and compact desk"
                        className="w-full h-full object-cover object-center animate-bg-drift-alt"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                      />
                    </ParallaxFrame>
                  </ClipRevealFrame>
                  <span className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full bg-[#07170E]/82 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.08em] text-[#FDFBF7] pointer-events-none">
                    Illustrative Concept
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
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 10 }}
                transition={{ duration: 0.28, ease: LUXURY_EASE }}
                className="max-w-5xl w-full max-h-[92vh] flex flex-col items-center justify-center relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeInspection}
                  aria-label="Close image inspection"
                  className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-black max-h-[75vh] flex items-center justify-center">
                  {inspectingRoom.image ? (
                    <motion.img
                      layoutId={`room-preview-${inspectingRoom.id}`}
                      src={inspectingRoom.image}
                      alt={inspectingRoom.name}
                      transition={{ duration: 0.42, ease: LUXURY_EASE }}
                      className="max-w-full max-h-[75vh] object-contain rounded-2xl select-none"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full max-w-[540px] aspect-[4/3] bg-gradient-to-br from-[#07170E] via-[#102A1C] to-[#0A1E13] flex flex-col items-center justify-center p-8 text-center">
                      <div className="w-20 h-20 rounded-full bg-[#DFB76C]/12 border border-[#DFB76C]/40 flex items-center justify-center mb-4">
                        {getRoomIcon(inspectingRoom.iconType)}
                      </div>
                      <p className="font-serif text-2xl font-bold text-[#DFB76C]">
                        {inspectingRoom.name}
                      </p>
                      <p className="text-xs uppercase tracking-[0.16em] text-[#EAE3D2]/85 mt-2">
                        Confirm room photos during your campus visit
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
                      {inspectingRoom.tagline} · Ambegaon Bk, Pune
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      const name = inspectingRoom.name;
                      setInspectingRoom(null);
                      onOpenEnquiry(name);
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#DFB76C] text-[#0E2016] text-xs font-bold transition-colors cursor-pointer flex items-center gap-2 min-h-[42px] shrink-0"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Enquire for this Room</span>
                  </motion.button>
                </div>
              </motion.div>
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
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, delay: idx * 0.09, ease: LUXURY_EASE }}
              className="flex"
            >
              <TiltCard
                maxTilt={4}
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
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[calc(1.5rem-1px)] bg-[#FAF8F5] card-gold-sheen">
                      {room.image ? (
                        <>
                          <img
                            src={room.image}
                            alt={`${room.name} — ${room.tagline} at ISHANVI Hostel Ambegaon Bk Pune${room.badge ? ` (${room.badge})` : ''}`}
                            className={`w-full h-full object-cover ${getRoomObjectPosition(room.id)} transition-transform duration-700 ease-out group-hover:scale-105`}
                            referrerPolicy="no-referrer"
                            loading="eager"
                            decoding="async"
                          />
                          {room.badge && (
                            <span className="absolute top-3 right-3 z-20 px-2.5 py-0.5 rounded-full bg-[#07170E]/80 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.1em] text-[#FDFBF7] shadow-sm pointer-events-none">
                              {room.badge}
                            </span>
                          )}
                        </>
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#07170E] via-[#102A1C] to-[#0A1E13] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
                          <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full border border-[#DFB76C]/20 pointer-events-none" />
                          <div className="w-16 h-16 rounded-full bg-[#DFB76C]/12 border border-[#DFB76C]/45 flex items-center justify-center mb-3 transition-transform duration-500 group-hover:scale-105 shadow-[0_0_20px_rgba(223,183,108,0.18)]">
                            <Crown className="w-7 h-7 text-[#DFB76C]" />
                          </div>
                          <p className="font-serif text-lg sm:text-xl font-bold text-[#DFB76C]">
                            {room.name}
                          </p>
                          <p className="text-[11px] uppercase tracking-[0.14em] text-[#EAE3D2]/85 mt-1.5">
                            View Room on Campus Visit
                          </p>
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
            Single and Double room views shown above · Premium Room displays a clearly labeled illustrative preview. Confirm exact layouts during your visit.
          </p>
        </div>
    </section>
  );
};

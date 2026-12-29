import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Check,
  Maximize2,
  Users,
  Bath,
  Sparkles,
  MessageSquare,
  ArrowRight,
  Columns3,
  LayoutPanelLeft,
} from 'lucide-react';
import { ROOMS_DATA, HOSTEL_INFO } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG, createDirectionalSlideVariants } from '../lib/motion';
import { TiltCard } from './TiltCard';
import { MaskedWordReveal, GoldRuleDraw } from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

const tabPanelVariants = createDirectionalSlideVariants(26);

interface RoomComparisonSectionProps {
  onOpenEnquiry: (roomName?: string) => void;
}

export const RoomComparisonSection: React.FC<RoomComparisonSectionProps> = ({ onOpenEnquiry }) => {
  const [selectedRoomId, setSelectedRoomId] = useState<string>('single-room');
  const [viewMode, setViewMode] = useState<'focus' | 'matrix'>('focus');
  const [direction, setDirection] = useState<number>(1);
  const prefersReduced = useReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const selectedIndex = Math.max(
    0,
    ROOMS_DATA.findIndex((r) => r.id === selectedRoomId)
  );
  const selectedRoom = ROOMS_DATA[selectedIndex] || ROOMS_DATA[0];

  const selectRoomByIndex = (nextIdx: number, moveFocus = false, explicitDir?: number) => {
    const normalized = (nextIdx + ROOMS_DATA.length) % ROOMS_DATA.length;
    setDirection(explicitDir ?? (normalized >= selectedIndex ? 1 : -1));
    setSelectedRoomId(ROOMS_DATA[normalized].id);
    if (moveFocus) {
      tabRefs.current[normalized]?.focus();
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectRoomByIndex(idx + 1, true, 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectRoomByIndex(idx - 1, true, -1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectRoomByIndex(0, true, -1);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectRoomByIndex(ROOMS_DATA.length - 1, true, 1);
    }
  };

  const handleCardTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleCardTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartXRef.current;
    const dy = touch.clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0) selectRoomByIndex(selectedIndex + 1, false, 1);
      else selectRoomByIndex(selectedIndex - 1, false, -1);
    }
  };

  return (
    <section id="rooms-compare" className="section-space-lg bg-[#FDFBF7] relative overflow-hidden scroll-mt-24">
      <BrandedArchitecturalBackdrop tone="ivory" motif="grid" />
      {/* Decorative ambient aura */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#DFB76C]/12 rounded-full blur-3xl pointer-events-none animate-float-ambient" />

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
            <span>A CLOSER LOOK AT YOUR STAY</span>
            <span className="w-5 h-[1.5px] bg-[#C5A059]" />
          </div>
          <h2 className="heading-section text-[#102A1C]">
            <MaskedWordReveal text="Compare Our Room Categories" delay={0.05} stagger={0.045} />
          </h2>
          <GoldRuleDraw widthClass="w-20" align="center" delay={0.2} className="mt-2.5" />
          <p className="text-lead mt-2.5">
            Select a room category to review its layout, occupancy, and typical features. Please confirm exact room specifications during your campus visit.
          </p>

          {/* Controls Row: Room Tabs + Focus / Side-by-Side Toggle */}
          <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
            {viewMode === 'focus' && (
              <div
                role="tablist"
                aria-label="Room categories"
                className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 bg-white rounded-2xl sm:rounded-full border border-[#E2D9C8] shadow-sm relative max-w-full"
              >
                {ROOMS_DATA.map((room, idx) => {
                  const isSelected = selectedRoomId === room.id;
                  return (
                    <button
                      key={room.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      id={`room-tab-${room.id}`}
                      role="tab"
                      type="button"
                      aria-selected={isSelected}
                      aria-controls={`room-tabpanel-${room.id}`}
                      tabIndex={isSelected ? 0 : -1}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      onClick={() => selectRoomByIndex(idx)}
                      className={`relative px-3.5 sm:px-5 py-2 sm:py-2.5 min-h-[40px] rounded-full text-xs font-bold transition-colors cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-1 ${
                        isSelected
                          ? 'text-[#DFB76C]'
                          : 'text-[#1F2937] hover:text-[#102A1C] hover:bg-[#FAF8F5]'
                      }`}
                    >
                      {isSelected && (
                        <motion.div
                          layoutId={prefersReduced ? undefined : 'activeRoomTabIndicator'}
                          className="absolute inset-0 bg-[#102A1C] rounded-full border border-[#DFB76C]/40 shadow-md -z-10"
                          transition={
                            prefersReduced
                              ? { duration: 0.01 }
                              : { type: 'spring', stiffness: 400, damping: 30 }
                          }
                        />
                      )}
                      {room.name}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Compact View Mode Toggle */}
            <div
              role="group"
              aria-label="Comparison layout"
              className="inline-flex items-center gap-1 p-1 bg-[#FAF6ED] rounded-full border border-[#E2D9C8]"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'focus'}
                onClick={() => setViewMode('focus')}
                className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-full text-[11px] font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] ${
                  viewMode === 'focus' ? 'text-[#102A1C]' : 'text-[#5B6676] hover:text-[#102A1C]'
                }`}
              >
                {viewMode === 'focus' && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'roomViewModePill'}
                    transition={
                      prefersReduced
                        ? { duration: 0.01 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full bg-white shadow-xs border border-[#DFB76C]/45"
                  />
                )}
                <LayoutPanelLeft className="w-3.5 h-3.5 relative z-10 text-[#A8833E]" />
                <span className="relative z-10">Focus View</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'matrix'}
                onClick={() => setViewMode('matrix')}
                className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-full text-[11px] font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] ${
                  viewMode === 'matrix' ? 'text-[#102A1C]' : 'text-[#5B6676] hover:text-[#102A1C]'
                }`}
              >
                {viewMode === 'matrix' && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'roomViewModePill'}
                    transition={
                      prefersReduced
                        ? { duration: 0.01 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full bg-white shadow-xs border border-[#DFB76C]/45"
                  />
                )}
                <Columns3 className="w-3.5 h-3.5 relative z-10 text-[#A8833E]" />
                <span className="relative z-10">Compare All</span>
              </button>
            </div>
          </div>
        </motion.div>

        <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {viewMode === 'focus'
            ? `Showing ${selectedRoom.name} (${selectedIndex + 1} of ${ROOMS_DATA.length})`
            : `Comparing all ${ROOMS_DATA.length} room categories`}
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'focus' ? (
            /* Selected Room Interactive Showcase */
            <motion.div
              key="focus-mode"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: prefersReduced ? 0.14 : 0.28, ease: LUXURY_EASE }}
              onTouchStart={handleCardTouchStart}
              onTouchEnd={handleCardTouchEnd}
              className="bg-white rounded-3xl p-4 sm:p-6 lg:p-8 border border-[#E2D9C8] shadow-xl overflow-hidden touch-pan-y"
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={selectedRoom.id}
                  id={`room-tabpanel-${selectedRoom.id}`}
                  role="tabpanel"
                  aria-labelledby={`room-tab-${selectedRoom.id}`}
                  custom={direction}
                  variants={prefersReduced ? undefined : tabPanelVariants}
                  initial={prefersReduced ? { opacity: 0 } : 'enter'}
                  animate={prefersReduced ? { opacity: 1 } : 'center'}
                  exit={prefersReduced ? { opacity: 0 } : 'exit'}
                  transition={{ duration: prefersReduced ? 0.14 : 0.28, ease: LUXURY_EASE }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-7 lg:gap-9 items-center w-full"
                >
                  {/* Left Column: Room Photo with Non-Overlapping Badges */}
                  <div className="w-full min-w-0 perspective-stage">
                    <TiltCard maxTilt={3.5} className="rounded-2xl gold-frame-offset">
                      <div className="relative z-10 rounded-2xl overflow-hidden shadow-lg border-4 border-[#FAF8F5] aspect-[16/10] max-h-[310px] w-full bg-[#07170E] group card-gold-sheen">
                        {selectedRoom.image ? (
                          <>
                            <img
                              src={selectedRoom.image}
                              alt={`Supplied photograph of twin-bed room (${selectedRoom.name}) at ISHANVI Hostel Ambegaon Bk Pune`}
                              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                              loading="eager"
                              decoding="async"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/45 via-transparent to-transparent pointer-events-none" />
                            {selectedRoom.badge && (
                              <span className="absolute bottom-2.5 right-2.5 z-10 max-w-[calc(100%-20px)] px-2.5 py-0.5 rounded-full bg-[#07170E]/85 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] leading-tight font-semibold uppercase tracking-[0.08em] text-[#FDFBF7] pointer-events-none text-center">
                                {selectedRoom.badge}
                              </span>
                            )}
                          </>
                        ) : (
                          <div
                            className={`w-full h-full flex flex-col justify-between p-5 sm:p-6 pt-14 sm:pt-14 text-left ${
                              selectedRoom.id === 'premium-room'
                                ? 'bg-gradient-to-br from-[#F3E9D4] via-[#EAE0C8] to-[#DDD0B2]'
                                : 'bg-gradient-to-br from-[#FAF6EE] via-[#F4ECDD] to-[#E9DFC9]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#856626]">
                                  {selectedRoom.kicker}
                                </p>
                                <p className="font-serif text-2xl sm:text-3xl text-[#102A1C] leading-tight mt-1">
                                  {selectedRoom.name}
                                </p>
                              </div>
                              <span className="font-serif text-5xl sm:text-6xl leading-none text-[#102A1C]/15 tabular-nums select-none">
                                {selectedRoom.id === 'premium-room' ? '03' : '01'}
                              </span>
                            </div>
                            <div className="space-y-2 border-t border-[#102A1C]/15 pt-3">
                              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs font-medium text-[#2C3530]">
                                <span>{selectedRoom.occupancy}</span>
                                <span aria-hidden="true">·</span>
                                <span>{selectedRoom.bathroom}</span>
                                <span aria-hidden="true">·</span>
                                <span>{selectedRoom.dimensions}</span>
                              </div>
                              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#856626]">
                                Architectural Specification · Confirm unit on visit
                              </p>
                            </div>
                          </div>
                        )}
                        <div className="absolute top-2.5 left-2.5 max-w-[calc(100%-20px)] bg-[#102A1C]/90 backdrop-blur-md px-2.5 sm:px-3 py-1 rounded-full text-white text-[10px] sm:text-xs font-semibold border border-[#DFB76C]/30 flex items-center gap-1.5 shadow-md">
                          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#DFB76C] shrink-0" />
                          <span className="truncate">{selectedRoom.tagline}</span>
                        </div>
                      </div>
                    </TiltCard>
                    <p className="mt-2.5 text-center text-[11px] text-[#5B6676] sm:hidden">
                      Swipe left or right to compare categories ({selectedIndex + 1} / {ROOMS_DATA.length})
                    </p>
                  </div>

                  {/* Right Column: In-Depth Specs */}
                  <div className="w-full min-w-0 space-y-5 text-center">
                    <div>
                      <div className="kicker-label justify-center mb-1">
                        <span className="w-4 h-[1.5px] bg-[#C5A059]" />
                        <span>{selectedRoom.kicker}</span>
                        <span className="w-4 h-[1.5px] bg-[#C5A059]" />
                      </div>
                      <h3 className="heading-card text-xl sm:text-2xl text-[#102A1C]">
                        {selectedRoom.name}
                      </h3>
                      <p className="text-lead mt-1.5 mx-auto">
                        {selectedRoom.description}
                      </p>
                    </div>

                    {/* Specs Matrix */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 py-3.5 border-y border-[#EFEAE1] text-xs text-[#2C3530]">
                      <motion.div whileHover={{ y: -2 }} className="flex flex-col items-center justify-center text-center gap-1.5 p-3 rounded-xl bg-[#FAF8F5]/70">
                        <Maximize2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-caption">Room Size</p>
                          <p className="font-semibold text-xs sm:text-sm text-[#102A1C]">{selectedRoom.dimensions}</p>
                        </div>
                      </motion.div>
                      <motion.div whileHover={{ y: -2 }} className="flex flex-col items-center justify-center text-center gap-1.5 p-3 rounded-xl bg-[#FAF8F5]/70">
                        <Users className="w-4 h-4 text-[#C5A059] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-caption">Occupancy</p>
                          <p className="font-semibold text-xs sm:text-sm text-[#102A1C]">{selectedRoom.occupancy}</p>
                        </div>
                      </motion.div>
                      <motion.div whileHover={{ y: -2 }} className="flex flex-col items-center justify-center text-center gap-1.5 p-3 rounded-xl bg-[#FAF8F5]/70">
                        <Bath className="w-4 h-4 text-[#C5A059] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-caption">Bathroom</p>
                          <p className="font-semibold text-xs sm:text-sm text-[#102A1C]">{selectedRoom.bathroom}</p>
                        </div>
                      </motion.div>
                    </div>

                    {/* In-Room Inclusions Checklist */}
                    <div className="space-y-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#102A1C]">
                        Included In-Room Furnishings &amp; Features:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
                        {selectedRoom.furnishings.map((f, i) => (
                          <div key={i} className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#2D3748] text-center">
                            <Check className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Trigger */}
                    <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-2.5 sm:gap-3">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onOpenEnquiry(selectedRoom.name)}
                        className="btn-primary group cursor-pointer w-full sm:w-auto justify-center"
                      >
                        <MessageSquare className="w-4 h-4 text-[#DFB76C]" />
                        <span>Enquire for {selectedRoom.name}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </motion.button>
                      <motion.a
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
                        className="btn-secondary w-full sm:w-auto justify-center"
                      >
                        <span>Call Warden: {HOSTEL_INFO.phonePrimary}</span>
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          ) : (
            /* Side-by-Side Comparison Matrix */
            <motion.div
              key="matrix-mode"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: prefersReduced ? 0.14 : 0.28, ease: LUXURY_EASE }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
            >
              {ROOMS_DATA.map((room, idx) => {
                const isHighlighted = room.id === selectedRoomId;
                return (
                  <motion.article
                    key={room.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReduced ? 0.14 : 0.34,
                      delay: prefersReduced ? 0 : idx * 0.05,
                      ease: LUXURY_EASE,
                    }}
                    onClick={() => setSelectedRoomId(room.id)}
                    onFocus={() => setSelectedRoomId(room.id)}
                    className={`flex flex-col rounded-3xl bg-white border overflow-hidden transition-all cursor-pointer ${
                      isHighlighted
                        ? 'border-[#C5A059] shadow-xl ring-1 ring-[#C5A059]/30'
                        : 'border-[#E2D9C8] shadow-md hover:border-[#DFB76C]/80 hover:shadow-lg'
                    }`}
                  >
                    <div className="relative aspect-[16/10] bg-[#07170E] overflow-hidden">
                      {room.image ? (
                        <>
                          <img
                            src={room.image}
                            alt={`Supplied photograph of twin-bed room (${room.name}) at ISHANVI Hostel`}
                            className="w-full h-full object-cover object-center"
                            loading="lazy"
                            decoding="async"
                          />
                          {room.badge && (
                            <span className="absolute top-2.5 right-2.5 max-w-[calc(100%-20px)] px-2.5 py-0.5 rounded-full bg-[#07170E]/85 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] leading-tight font-semibold uppercase tracking-[0.08em] text-[#FDFBF7] text-center">
                              {room.badge}
                            </span>
                          )}
                        </>
                      ) : (
                        <div
                          className={`w-full h-full flex flex-col justify-between p-4 pb-11 text-left ${
                            room.id === 'premium-room'
                              ? 'bg-gradient-to-br from-[#F3E9D4] via-[#EAE0C8] to-[#DDD0B2]'
                              : 'bg-gradient-to-br from-[#FAF6EE] via-[#F4ECDD] to-[#E9DFC9]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#856626]">
                              {room.tagline}
                            </p>
                            <span className="font-serif text-4xl leading-none text-[#102A1C]/15 tabular-nums select-none">
                              0{idx + 1}
                            </span>
                          </div>
                          <div className="border-t border-[#102A1C]/15 pt-2">
                            <p className="text-[11px] font-semibold text-[#102A1C]">
                              Architectural Preview
                            </p>
                            <p className="text-[10px] text-[#5B6676]">
                              Confirm exact unit on visit
                            </p>
                          </div>
                        </div>
                      )}
                      <span className="absolute bottom-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-full bg-[#102A1C]/90 border border-[#DFB76C]/30 text-[10px] font-mono font-bold text-[#DFB76C]">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col gap-4">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#856626]">
                          {room.kicker}
                        </p>
                        <h3 className="heading-card text-lg text-[#102A1C] mt-0.5">
                          {room.name}
                        </h3>
                        <p className="text-xs text-[#5B6676] mt-1 leading-relaxed">
                          {room.description}
                        </p>
                      </div>

                      <dl className="divide-y divide-[#EFEAE1] text-xs border-y border-[#EFEAE1]">
                        <div className="py-2 flex items-center justify-between gap-2">
                          <dt className="text-[#5B6676]">Occupancy</dt>
                          <dd className="font-semibold text-[#102A1C] text-right">{room.occupancy}</dd>
                        </div>
                        <div className="py-2 flex items-center justify-between gap-2">
                          <dt className="text-[#5B6676]">Bathroom</dt>
                          <dd className="font-semibold text-[#102A1C] text-right">{room.bathroom}</dd>
                        </div>
                        <div className="py-2 flex items-center justify-between gap-2">
                          <dt className="text-[#5B6676]">Room Size</dt>
                          <dd className="font-semibold text-[#102A1C] text-right">{room.dimensions}</dd>
                        </div>
                      </dl>

                      <ul className="space-y-1.5 text-xs text-[#2D3748] flex-1">
                        {room.furnishings.map((f, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-1 space-y-2">
                        <p className="text-[11px] font-medium text-[#856626] text-center">
                          {room.priceNote}
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenEnquiry(room.name);
                          }}
                          className="btn-primary w-full min-h-[44px] justify-center group"
                        >
                          <MessageSquare className="w-4 h-4 text-[#DFB76C]" />
                          <span>Enquire</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

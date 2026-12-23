import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Maximize2, Users, Bath, Sparkles, MessageSquare, ArrowRight } from 'lucide-react';
import { ROOMS_DATA, HOSTEL_INFO } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG, createDirectionalSlideVariants } from '../lib/motion';
import { TiltCard } from './TiltCard';
import { MaskedWordReveal, CinematicBackdrop } from './CinematicReveal';

const tabPanelVariants = createDirectionalSlideVariants(26);

interface RoomComparisonSectionProps {
  onOpenEnquiry: (roomName?: string) => void;
}

export const RoomComparisonSection: React.FC<RoomComparisonSectionProps> = ({ onOpenEnquiry }) => {
  const [selectedRoomId, setSelectedRoomId] = useState<string>('single-room');
  const [direction, setDirection] = useState<number>(1);

  const selectedRoom =
    ROOMS_DATA.find((r) => r.id === selectedRoomId) || ROOMS_DATA[0];

  return (
    <section id="rooms-compare" className="section-space-lg bg-[#FDFBF7] relative overflow-hidden scroll-mt-24">
      <CinematicBackdrop
        src="/assets/images/room_double_sharing_1793879541459.jpg"
        tone="ivory"
        opacityClass="opacity-[0.18]"
        drift="a"
        label="Illustrative Concept Background"
      />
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
          <p className="text-lead mt-2">
            Select a room category to review its layout, occupancy, and typical features. Please confirm exact room specifications during your campus visit.
          </p>

          {/* Interactive Room Tabs with layoutId smooth transition */}
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-5 sm:mt-6 p-1.5 bg-white rounded-2xl sm:rounded-full border border-[#E2D9C8] shadow-sm relative max-w-full">
            {ROOMS_DATA.map((room) => {
              const isSelected = selectedRoomId === room.id;
              return (
                <button
                  key={room.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    const prevIdx = ROOMS_DATA.findIndex((r) => r.id === selectedRoomId);
                    const nextIdx = ROOMS_DATA.findIndex((r) => r.id === room.id);
                    setDirection(nextIdx >= prevIdx ? 1 : -1);
                    setSelectedRoomId(room.id);
                  }}
                  className={`relative px-3.5 sm:px-5 py-2 sm:py-2.5 min-h-[40px] rounded-full text-xs font-bold transition-all cursor-pointer z-10 ${
                    isSelected
                      ? 'text-[#DFB76C]'
                      : 'text-[#1F2937] hover:text-[#102A1C] hover:bg-[#FAF8F5]'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeRoomTabIndicator"
                      className="absolute inset-0 bg-[#102A1C] rounded-full border border-[#DFB76C]/40 shadow-md -z-10"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  {room.name}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Selected Room Interactive Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, delay: 0.08, ease: LUXURY_EASE }}
          className="bg-white rounded-3xl p-4 sm:p-6 lg:p-8 border border-[#E2D9C8] shadow-xl overflow-hidden"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={selectedRoom.id}
              custom={direction}
              variants={tabPanelVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-7 lg:gap-9 items-center w-full"
            >
              {/* Left Column: Room Photo with Non-Overlapping Badges */}
              <div className="w-full min-w-0 perspective-stage">
                <TiltCard maxTilt={3.5} className="rounded-2xl gold-frame-offset">
                  <div className="relative z-10 rounded-2xl overflow-hidden shadow-lg border-4 border-[#FAF8F5] aspect-[16/10] max-h-[310px] w-full bg-[#FAF8F5] group card-gold-sheen">
                    {selectedRoom.image ? (
                      <>
                        <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
                          <img
                            src={selectedRoom.image}
                            alt={selectedRoom.name}
                            className="w-full h-full object-cover object-center animate-bg-drift"
                            referrerPolicy="no-referrer"
                            loading="eager"
                            decoding="async"
                          />
                        </div>
                        {selectedRoom.badge && (
                          <span className="absolute bottom-2.5 right-2.5 z-20 px-2.5 py-0.5 rounded-full bg-[#07170E]/82 backdrop-blur-sm border border-[#DFB76C]/50 text-[10px] font-medium uppercase tracking-[0.08em] text-[#FDFBF7] shadow-sm pointer-events-none">
                            {selectedRoom.badge}
                          </span>
                        )}
                      </>
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#07170E] via-[#102A1C] to-[#0A1E13] flex flex-col items-center justify-center p-6 text-center">
                        <div className="w-16 h-16 rounded-full bg-[#DFB76C]/12 border border-[#DFB76C]/40 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(223,183,108,0.16)]">
                          <Sparkles className="w-7 h-7 text-[#DFB76C]" />
                        </div>
                        <p className="font-serif text-xl sm:text-2xl font-bold text-[#DFB76C]">
                          {selectedRoom.name}
                        </p>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-[#EAE3D2]/85 mt-1.5">
                          Confirm Exact Layout on Campus Visit
                        </p>
                      </div>
                    )}
                    <div className="absolute top-2.5 left-2.5 max-w-[calc(100%-20px)] bg-[#102A1C]/90 backdrop-blur-md px-2.5 sm:px-3 py-1 rounded-full text-white text-[10px] sm:text-xs font-semibold border border-[#DFB76C]/30 flex items-center gap-1.5 shadow-md">
                      <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#DFB76C] shrink-0" />
                      <span className="truncate">{selectedRoom.tagline}</span>
                    </div>
                  </div>
                </TiltCard>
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
                      <p className="font-semibold text-xs sm:text-sm text-[#102A1C]">Confirm on Visit</p>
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
      </div>
    </section>
  );
};

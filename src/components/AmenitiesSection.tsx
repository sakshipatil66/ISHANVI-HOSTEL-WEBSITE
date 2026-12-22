
import React from 'react';
import { motion } from 'motion/react';
import {
  Wifi,
  ShieldCheck,
  Shirt,
  Armchair,
  BookOpen,
  Dumbbell,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { AMENITIES_LIST } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { TiltCard } from './TiltCard';

interface AmenitiesSectionProps {
  isStandalonePage?: boolean;
}

export const AmenitiesSection: React.FC<AmenitiesSectionProps> = ({
  isStandalonePage = false,
}) => {
  const getAmenityIcon = (name: string) => {
    switch (name) {
      case 'Wifi':
        return <Wifi className="w-6 h-6 text-[#C5A059]" />;
      case 'Shield':
        return <ShieldCheck className="w-6 h-6 text-[#C5A059]" />;
      case 'Shirt':
        return <Shirt className="w-6 h-6 text-[#C5A059]" />;
      case 'Sofa':
        return <Armchair className="w-6 h-6 text-[#C5A059]" />;
      case 'BookOpen':
        return <BookOpen className="w-6 h-6 text-[#C5A059]" />;
      case 'Dumbbell':
        return <Dumbbell className="w-6 h-6 text-[#C5A059]" />;
      case 'MapPin':
        return <MapPin className="w-6 h-6 text-[#C5A059]" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-[#C5A059]" />;
    }
  };

  return (
    <section
      id="amenities"
      className={`${
        isStandalonePage ? 'section-space-lg' : 'section-space'
      } bg-[#FDFBF7]`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="text-center max-w-2xl mx-auto mb-6 sm:mb-9"
        >
          <div className="kicker-label justify-center mb-2">
            <span className="w-5 h-[1.5px] bg-[#C5A059]" />
            <span>AMENITIES</span>
            <span className="w-5 h-[1.5px] bg-[#C5A059]" />
          </div>

          <h2 className="heading-section text-[#102A1C]">
            Everything You Need <br className="hidden sm:block" />
            For A Comfortable Stay
          </h2>

          {isStandalonePage && (
            <p className="mt-3 text-lead max-w-xl mx-auto">
              Please confirm available utilities, Wi-Fi plan details, and
              housekeeping arrangements during your visit.
            </p>
          )}
        </motion.div>

        {/* 7 AMENITIES */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-x-3 gap-y-3 sm:gap-x-5 sm:gap-y-5">
          {AMENITIES_LIST.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.5,
                delay: idx * 0.05,
                ease: LUXURY_EASE,
              }}
              whileHover={{ y: -5, scale: 1.03 }}
              className="flex min-w-0 flex-col items-center justify-center text-center space-y-2 sm:space-y-3 group cursor-pointer p-2 sm:p-2.5 rounded-2xl hover:bg-white/70 transition-colors"
            >
              <div className="w-14 h-14 sm:w-15 sm:h-15 shrink-0 rounded-2xl bg-white border border-[#EFEAE1] shadow-2xs flex items-center justify-center group-hover:scale-108 group-hover:-rotate-3 group-hover:bg-[#102A1C] group-hover:border-[#102A1C] group-hover:text-[#DFB76C] transition-all duration-300 group-hover:shadow-lg">
                {getAmenityIcon(item.iconName)}
              </div>

              <h3 className="heading-card text-xs sm:text-sm text-[#102A1C] leading-snug group-hover:text-[#8C6D2D] transition-colors">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* DEDICATED AMENITIES PAGE FACILITIES */}
        {isStandalonePage && (
          <div className="mt-8 sm:mt-10 pt-8 sm:pt-10 border-t border-[#EFEAE1]/80">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="text-center mb-6 sm:mb-8"
            >
              <div className="inline-flex items-center gap-2 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="text-xs font-bold text-[#856626] uppercase tracking-[0.18em]">
                  RESIDENCE HIGHLIGHTS
                </span>
              </div>

              <h2 className="heading-section text-[#102A1C] mt-1">
                Focused Living &amp; Resident Support
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 perspective-stage">

              {/* STUDY LOUNGE */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, delay: 0.09, ease: LUXURY_EASE }}
                className="flex"
              >
                <TiltCard maxTilt={3.5} className="w-full group rounded-2xl overflow-hidden bg-white border border-[#EFEAE1] shadow-sm hover:shadow-xl hover:border-[#DFB76C]/80 transition-all duration-300 flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden relative bg-[#FAF8F5] card-gold-sheen">
                    <img
                      src="/assets/images/room_single_auth.jpg"
                      alt="Quiet single room with study desk and chair at ISHANVI Hostel Ambegaon Bk Pune"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="p-4 sm:p-5 space-y-1.5 flex-1 text-center">
                    <span className="text-[11px] font-bold text-[#856626] uppercase tracking-wider block">
                      Study &amp; Focus
                    </span>
                    <h3 className="heading-card text-base text-[#102A1C] group-hover:text-[#8C6D2D] transition-colors">
                      Study &amp; Focus Environment
                    </h3>
                    <p className="text-body-sm text-[#5A655F]">
                      Quiet study-friendly atmosphere with Wi-Fi connectivity.
                      Please confirm dedicated study room details during your visit.
                    </p>
                  </div>
                </TiltCard>
              </motion.div>

              {/* SECURITY */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, delay: 0.16, ease: LUXURY_EASE }}
                className="flex"
              >
                <TiltCard maxTilt={3.5} className="w-full group rounded-2xl overflow-hidden bg-white border border-[#EFEAE1] shadow-sm hover:shadow-xl hover:border-[#DFB76C]/80 transition-all duration-300 flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden relative bg-gradient-to-br from-[#0B1F14] via-[#133221] to-[#08150E] flex flex-col items-center justify-center">
                    <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full border border-[#DFB76C]/20 pointer-events-none" />
                    <div className="w-16 h-16 rounded-full bg-[#DFB76C]/12 border border-[#DFB76C]/45 flex items-center justify-center shadow-[0_0_20px_rgba(223,183,108,0.16)]">
                      <ShieldCheck className="w-8 h-8 text-[#DFB76C]" />
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#DFB76C]/80 mt-2.5">
                      ISHANVI Security Focus
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 space-y-1.5 flex-1 text-center">
                    <span className="text-[11px] font-bold text-[#856626] uppercase tracking-wider block">
                      24×7 Safety
                    </span>
                    <h3 className="heading-card text-base text-[#102A1C] group-hover:text-[#8C6D2D] transition-colors">
                      Supervised Reception &amp; Entry
                    </h3>
                    <p className="text-body-sm text-[#5A655F]">
                      Monitored entry, visitor entry register, and on-site warden
                      support. Please confirm security protocols during your visit.
                    </p>
                  </div>
                </TiltCard>
              </motion.div>

              {/* FITNESS */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, delay: 0.23, ease: LUXURY_EASE }}
                className="flex"
              >
                <TiltCard maxTilt={3.5} className="w-full group rounded-2xl overflow-hidden bg-white border border-[#EFEAE1] shadow-sm hover:shadow-xl hover:border-[#DFB76C]/80 transition-all duration-300 flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden relative bg-gradient-to-br from-[#0B1F14] via-[#133221] to-[#08150E] flex flex-col items-center justify-center">
                    <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full border border-[#DFB76C]/20 pointer-events-none" />
                    <div className="w-16 h-16 rounded-full bg-[#DFB76C]/12 border border-[#DFB76C]/45 flex items-center justify-center shadow-[0_0_20px_rgba(223,183,108,0.16)]">
                      <Dumbbell className="w-8 h-8 text-[#DFB76C]" />
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#DFB76C]/80 mt-2.5">
                      Confirm on Campus Visit
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 space-y-1.5 flex-1 text-center">
                    <span className="text-[11px] font-bold text-[#856626] uppercase tracking-wider block">
                      Wellness &amp; Recreation
                    </span>
                    <h3 className="heading-card text-base text-[#102A1C] group-hover:text-[#8C6D2D] transition-colors">
                      Wellness &amp; Recreation
                    </h3>
                    <p className="text-body-sm text-[#5A655F]">
                      Please confirm available wellness, common, or recreation
                      facilities during your campus visit.
                    </p>
                  </div>
                </TiltCard>
              </motion.div>

            </div>
          </div>
        )}
      </div>
    </section>
  );
};

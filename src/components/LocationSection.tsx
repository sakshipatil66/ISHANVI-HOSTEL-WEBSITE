import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Clock, Building, Train, BookOpen, Stethoscope, ShoppingBag, ExternalLink, ShieldCheck } from 'lucide-react';
import { HOSTEL_INFO, NEARBY_CONNECTIVITY } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import {
  MaskedWordReveal,
  GoldRuleDraw,
} from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

export const LocationSection: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'transit':
        return <Train className="w-4 h-4 text-[#102A1C] group-hover:text-[#DFB76C] transition-colors" />;
      case 'education':
        return <Building className="w-4 h-4 text-[#102A1C] group-hover:text-[#DFB76C] transition-colors" />;
      case 'study':
        return <BookOpen className="w-4 h-4 text-[#102A1C] group-hover:text-[#DFB76C] transition-colors" />;
      case 'health':
        return <Stethoscope className="w-4 h-4 text-[#102A1C] group-hover:text-[#DFB76C] transition-colors" />;
      case 'convenience':
        return <ShoppingBag className="w-4 h-4 text-[#102A1C] group-hover:text-[#DFB76C] transition-colors" />;
      default:
        return <MapPin className="w-4 h-4 text-[#102A1C] group-hover:text-[#DFB76C] transition-colors" />;
    }
  };

  return (
    <section id="contact-location" className="section-space bg-[#F4EFE6]/70 border-y border-[#EFEAE1] relative overflow-hidden scroll-mt-24">
      <BrandedArchitecturalBackdrop tone="warm-ivory" motif="grid" />
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 -right-24 w-80 h-80 bg-[#DFB76C]/10 rounded-full blur-3xl pointer-events-none animate-float-ambient" />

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
            <span>STRATEGIC NEIGHBORHOOD</span>
            <span className="w-5 h-[1.5px] bg-[#C5A059]" />
          </div>
          <h2 className="heading-section text-[#102A1C]">
            <MaskedWordReveal
              text="Prime Campus Location: Ambegaon Bk, Pune"
              delay={0.05}
              stagger={0.042}
            />
          </h2>
          <GoldRuleDraw widthClass="w-20" align="center" delay={0.22} className="mt-2.5" />
          <p className="text-lead mt-2.5">
            Conveniently positioned right near ISMS Sankalp Business School with immediate access to public transit, grocery markets, libraries, and healthcare clinics.
          </p>
        </motion.div>

        {/* 2-Column Location Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Proximity Metrics in Compact 2-Column Subgrid */}
          <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3 text-center">
              <h3 className="heading-card text-[#102A1C] mb-1 flex flex-col items-center justify-center gap-0.5 text-center">
                <span>Nearby Colleges &amp; Transit Nodes</span>
                <span className="text-xs font-semibold text-[#8C6D2D] shrink-0">Proximity Overview</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {NEARBY_CONNECTIVITY.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: LUXURY_EASE }}
                    whileHover={{ y: -2, borderColor: '#102A1C' }}
                    className="p-3.5 rounded-2xl bg-white border border-[#EFEAE1] shadow-xs flex flex-col items-center text-center justify-between gap-2 transition-all group"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] border border-[#EFEAE1] flex items-center justify-center shrink-0 group-hover:bg-[#102A1C] group-hover:text-white transition-colors">
                      {getIcon(item.type)}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-semibold text-[#102A1C] group-hover:text-[#8C6D2D] transition-colors leading-snug">{item.name}</h4>
                      <p className="text-[11px] text-[#5B6676] flex items-center justify-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3 text-[#C5A059] shrink-0" />
                        <span>{item.time}</span>
                      </p>
                    </div>

                    <span className="text-[11px] font-bold text-[#102A1C] bg-[#FAF8F5] group-hover:bg-[#102A1C] group-hover:text-[#DFB76C] px-2.5 py-0.5 rounded-full border border-[#EFEAE1] whitespace-nowrap tabular-nums transition-colors shrink-0">
                      {item.distance}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, delay: 0.25, ease: LUXURY_EASE }}
              whileHover={{ y: -2 }}
              className="p-3.5 sm:p-4 rounded-2xl bg-white border border-[#EFEAE1] text-xs text-[#5A655F] flex flex-col items-center text-center gap-1.5 shadow-2xs"
            >
              <div className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E6DEC8] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#856626]" />
              </div>
              <div>
                <strong className="text-[#102A1C]">Safe Walking Corridor:</strong> Well-lit streets, regular auto-rickshaw stands, and peaceful residential student neighborhood.
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visual Location Showcase & Contact */}
          <motion.div
            initial={{ opacity: 0, x: 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="bg-white rounded-3xl p-4 sm:p-6 border border-[#EFEAE1] shadow-lg flex-1 flex flex-col justify-between space-y-4 text-center">
              <div>
                <div className="flex flex-col items-center justify-center gap-1.5 mb-3">
                  <div className="flex items-center justify-center gap-2 min-w-0">
                    <MapPin className="w-5 h-5 text-[#C5A059] shrink-0" />
                    <h3 className="heading-card text-[#102A1C]">Campus Address</h3>
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#856626] shrink-0">
                    Near ISMS Sankalp · Ambegaon Bk
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#5A655F] leading-relaxed mb-4 text-center max-w-md mx-auto">
                  {HOSTEL_INFO.address}
                </p>

                {/* Expanded Verified Interactive Google Map Embed */}
                <div className="rounded-2xl overflow-hidden w-full bg-[#102A1C] border border-[#E6DEC8] mb-4 shadow-sm">
                  <div className="px-4 py-2.5 text-white text-xs bg-[#102A1C] flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[#DFB76C]/25">
                    <p className="font-serif font-semibold text-sm text-[#DFB76C]">Ambegaon Bk, Pune 411066</p>
                    <p className="text-[11px] text-white/90">Visiting Hours: {HOSTEL_INFO.visitingHours}</p>
                  </div>
                  <div className="relative h-[320px] sm:h-[360px] lg:h-[390px] w-full bg-[#F5EFE2]">
                    <iframe
                      title="ISHANVI Hostel Location near ISMS Sankalp Ambegaon Pune"
                      src="https://maps.google.com/maps?q=ISMS+Sankalp+Business+School+Ambegaon+Bk+Pune+411066&t=&z=15&ie=UTF8&iwloc=&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#5A655F] text-center">
                  <div className="flex flex-col items-center justify-center gap-0.5 p-2 rounded-xl bg-[#FAF8F5] border border-[#EFEAE1]">
                    <span className="text-[#5B6676] text-[11px]">Standard Gate Hours</span>
                    <span className="font-semibold text-[#102A1C]">{HOSTEL_INFO.gateCurfew}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-0.5 p-2 rounded-xl bg-[#FAF8F5] border border-[#EFEAE1]">
                    <span className="text-[#5B6676] text-[11px]">Admissions Helpline</span>
                    <a
                      href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
                      className="font-semibold text-[#102A1C] hover:text-[#8C6D2D] transition-colors"
                    >
                      {HOSTEL_INFO.phonePrimary}
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={HOSTEL_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#102A1C] hover:bg-[#1B3B2B] text-white text-xs font-semibold shadow-md transition-all cursor-pointer min-h-[44px]"
                >
                  <Navigation className="w-4 h-4 text-[#DFB76C]" />
                  <span>Open Direct Directions in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

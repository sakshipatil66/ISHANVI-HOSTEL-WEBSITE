import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Clock, Building, Train, BookOpen, Stethoscope, ShoppingBag, ExternalLink, ShieldCheck } from 'lucide-react';
import { HOSTEL_INFO, NEARBY_CONNECTIVITY } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { MaskedWordReveal, GoldRuleDraw } from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

export const LocationSection: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'transit':
        return <Train aria-hidden="true" className="w-4 h-4 text-[#DFB76C]" />;
      case 'education':
        return <Building aria-hidden="true" className="w-4 h-4 text-[#DFB76C]" />;
      case 'study':
        return <BookOpen aria-hidden="true" className="w-4 h-4 text-[#DFB76C]" />;
      case 'health':
        return <Stethoscope aria-hidden="true" className="w-4 h-4 text-[#DFB76C]" />;
      case 'convenience':
        return <ShoppingBag aria-hidden="true" className="w-4 h-4 text-[#DFB76C]" />;
      default:
        return <MapPin aria-hidden="true" className="w-4 h-4 text-[#DFB76C]" />;
    }
  };

  return (
    <section id="contact-location" className="section-space bg-[#F4EFE6]/70 border-y border-[#EFEAE1] relative overflow-hidden scroll-mt-24">
      <BrandedArchitecturalBackdrop tone="warm-ivory" motif="grid" />
      <div className="absolute top-1/3 -right-24 w-80 h-80 bg-[#DFB76C]/10 rounded-full blur-3xl pointer-events-none animate-float-ambient" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="text-center max-w-3xl mx-auto mb-8 sm:mb-10"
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

        {/* 2-Column Editorial Location Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
          {/* Left Column: Open Hairline-Ruled Proximity Directory */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#102A1C]/20">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#102A1C]">
                  Nearby Colleges &amp; Transit Nodes
                </h3>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#856626] shrink-0">
                  Proximity Directory
                </span>
              </div>

              <div className="divide-y divide-[#D8CEB9] border-b border-[#D8CEB9]">
                {NEARBY_CONNECTIVITY.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.42, delay: idx * 0.05, ease: LUXURY_EASE }}
                    className="group flex items-center justify-between gap-4 py-4 px-1.5 hover:bg-[#FDFBF7]/65 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-[#102A1C] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        {getIcon(item.type)}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-serif text-sm sm:text-base font-bold text-[#102A1C] leading-snug">
                          {item.name}
                        </h4>
                        <p className="text-xs text-[#5B6676] flex items-center gap-1.5 mt-0.5">
                          <Clock aria-hidden="true" className="w-3 h-3 text-[#C5A059] shrink-0" />
                          <span>{item.time}</span>
                        </p>
                      </div>
                    </div>

                    <span className="font-serif text-sm sm:text-base font-bold text-[#856626] whitespace-nowrap tabular-nums shrink-0">
                      {item.distance}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quiet Neighborhood Note */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, delay: 0.2, ease: LUXURY_EASE }}
              className="flex items-start gap-3.5 pt-2"
            >
              <div className="w-9 h-9 rounded-full bg-[#102A1C]/8 border border-[#C5A059]/40 flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck aria-hidden="true" className="w-4 h-4 text-[#856626]" />
              </div>
              <div className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                <strong className="text-[#102A1C] font-semibold">Safe Walking Corridor:</strong>{' '}
                Well-lit streets, regular auto-rickshaw stands, and peaceful residential student neighborhood.
              </div>
            </motion.div>
          </div>

          {/* Right Column: Framed Interactive Google Map Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E2D9C8] shadow-lg flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#EFEAE1]">
                  <div className="flex items-center gap-2 min-w-0">
                    <MapPin aria-hidden="true" className="w-4 h-4 text-[#C5A059] shrink-0" />
                    <h3 className="font-serif text-lg font-bold text-[#102A1C]">Campus Address</h3>
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#856626]">
                    Near ISMS Sankalp · Ambegaon Bk
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                  {HOSTEL_INFO.address}
                </p>

                {/* Interactive Google Map Embed */}
                <div className="rounded-2xl overflow-hidden w-full bg-[#102A1C] border border-[#E6DEC8] shadow-sm">
                  <div className="px-4 py-2.5 text-white text-xs bg-[#102A1C] flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[#DFB76C]/25">
                    <p className="font-serif font-semibold text-sm text-[#DFB76C]">Ambegaon Bk, Pune 411066</p>
                    <p className="text-[11px] text-white/90">Visiting Hours: {HOSTEL_INFO.visitingHours}</p>
                  </div>
                  <div className="relative h-[270px] sm:h-[300px] lg:h-[315px] w-full bg-[#F5EFE2]">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#EFEAE1] text-xs">
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.12em] text-[#5B6676]">
                      Standard Gate Hours
                    </span>
                    <span className="font-semibold text-[#102A1C] mt-0.5 block">
                      {HOSTEL_INFO.gateCurfew}
                    </span>
                  </div>
                  <div className="sm:text-right">
                    <span className="block text-[11px] uppercase tracking-[0.12em] text-[#5B6676]">
                      Admissions Helpline
                    </span>
                    <a
                      href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
                      className="font-semibold text-[#102A1C] hover:text-[#8C6D2D] transition-colors mt-0.5 inline-block"
                    >
                      {HOSTEL_INFO.phonePrimary}
                    </a>
                  </div>
                </div>
              </div>

              <motion.a
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                href={HOSTEL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#102A1C] hover:bg-[#1B3B2B] text-white text-xs font-semibold shadow-md transition-all cursor-pointer min-h-[44px]"
              >
                <Navigation aria-hidden="true" className="w-4 h-4 text-[#DFB76C]" />
                <span>Open Direct Directions in Google Maps</span>
                <ExternalLink aria-hidden="true" className="w-3.5 h-3.5" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

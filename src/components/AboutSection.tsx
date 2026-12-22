import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, Sprout, ArrowRight } from 'lucide-react';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';

import { TiltCard } from './TiltCard';

interface AboutSectionProps {
  onLearnMore?: () => void;
  isStandalonePage?: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onLearnMore,
  isStandalonePage = false,
}) => {
  const pillars = [
    { Icon: Sprout, title: 'Comfortable Living' },
    { Icon: Heart, title: 'Safe & Supportive' },
    { Icon: Sparkles, title: 'Community Growth' },
  ];

  return (
    <section id="about" className="section-space bg-[#FDFBF7] relative overflow-hidden">
      {/* Decorative subtle floating ambient gradients */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none -z-10 animate-float-ambient" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#102A1C]/5 rounded-full blur-3xl pointer-events-none -z-10 animate-float-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 lg:gap-12 items-center">
          {/* Left Room Image with Arched Framing, Offset Gold Border & Subtle 3D Tilt */}
          <motion.div
            initial={{ opacity: 0, x: -28, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="lg:col-span-6 relative perspective-stage"
          >
            <TiltCard maxTilt={3.5} className="rounded-tl-3xl rounded-tr-[4.5rem] rounded-bl-3xl rounded-br-3xl gold-frame-offset">
              <div className="relative z-10 rounded-tl-3xl rounded-tr-[4.5rem] rounded-bl-3xl rounded-br-3xl overflow-hidden shadow-xl border-4 border-white aspect-[16/10] sm:aspect-[4/3] max-h-[360px] bg-[#FAF8F5] group card-gold-sheen">
                <img
                  src={
                    isStandalonePage
                      ? '/assets/images/room_double_auth_clean.jpg'
                      : '/assets/images/room_single_auth.jpg'
                  }
                  alt={
                    isStandalonePage
                      ? 'Twin sharing room with individual beds, curtains, and wooden wardrobe at ISHANVI Hostel Ambegaon Bk Pune'
                      : 'Single room with study desk, wooden wardrobe, and daylight window at ISHANVI Hostel Ambegaon Bk Pune'
                  }
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/65 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10 px-3 py-1.5 rounded-full bg-[#07170E]/75 backdrop-blur-sm border border-[#DFB76C]/45 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FDFBF7]">
                  {isStandalonePage ? 'Twin Sharing View' : 'Single Room View'}
                </div>
              </div>
            </TiltCard>

            {/* Floating Editorial Highlight Card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, delay: 0.25, ease: LUXURY_EASE }}
              className="hidden sm:flex items-center gap-3 absolute -bottom-4 right-4 z-20 px-4 py-3 rounded-2xl bg-[#102A1C] text-white border border-[#DFB76C]/40 shadow-xl"
            >
              <div className="text-right">
                <p className="font-serif text-sm font-bold text-[#DFB76C] leading-tight">Near ISMS Sankalp</p>
                <p className="text-[11px] text-[#EAE3D2]/85">Ambegaon Bk, Pune</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-[#DFB76C]/15 border border-[#DFB76C]/45 flex items-center justify-center text-[#DFB76C] shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
            </motion.div>

            {/* Ambient golden halo */}
            <div className="absolute -bottom-8 -left-8 w-56 h-56 bg-[#C5A059]/20 rounded-full blur-3xl pointer-events-none animate-float-ambient -z-10" />
          </motion.div>

          {/* Right Content with Staggered Entrance */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, delay: 0.08, ease: LUXURY_EASE }}
            className={`lg:col-span-6 space-y-3.5 ${isStandalonePage ? 'text-center' : ''}`}
          >
            <div className={`kicker-label ${isStandalonePage ? 'justify-center' : ''}`}>
              <span className="w-5 h-[1.5px] bg-[#C5A059]" />
              <span>ABOUT ISHANVI</span>
              {isStandalonePage && <span className="w-5 h-[1.5px] bg-[#C5A059]" />}
            </div>

            <h2 className="heading-section text-[#102A1C]">
              More Than Just <br className="hidden sm:block" />
              A Stay – A Better Tomorrow
            </h2>

            <p className={`text-lead ${isStandalonePage ? 'mx-auto' : ''}`}>
              At Ishanvi Hostel & Accommodation, we provide a safe, comfortable and homely environment for students and working professionals. Our focus is on creating a supportive community where you can live, learn and grow with confidence.
            </p>

            {/* 3 Pillars with staggered entrance & smooth icon hover */}
            <div className="grid grid-cols-1 xs:grid-cols-3 gap-2.5 sm:gap-4 pt-2">
              {pillars.map(({ Icon, title }, idx) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.48, delay: 0.14 + idx * 0.08, ease: LUXURY_EASE }}
                  whileHover={{ y: -4 }}
                  className={`flex transition-all cursor-default group rounded-2xl bg-white/80 border border-[#EFEAE1] hover:border-[#DFB76C] hover:shadow-md ${
                    isStandalonePage
                      ? 'flex-col items-center justify-center text-center gap-2 p-3 sm:p-3.5'
                      : 'xs:flex-col items-center xs:items-center sm:items-start gap-3 xs:gap-2 text-left xs:text-center sm:text-left p-3 xs:p-2.5 sm:p-3'
                  }`}
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FAF8F5] border border-[#EFEAE1] flex items-center justify-center text-[#C5A059] group-hover:bg-[#102A1C] group-hover:text-[#DFB76C] shrink-0 shadow-2xs transition-colors duration-300">
                    <Icon className="w-5 h-5 stroke-[1.75] transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <h3 className="heading-card text-xs sm:text-sm text-[#102A1C] leading-snug">
                    {title}
                  </h3>
                </motion.div>
              ))}
            </div>

            {/* Action button */}
            <div className={`pt-2 ${isStandalonePage ? 'flex justify-center' : ''}`}>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onLearnMore}
                className="btn-primary group"
              >
                <span>Know More</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};


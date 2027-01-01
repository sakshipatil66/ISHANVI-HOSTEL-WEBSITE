import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronDown, Search, MessageSquare, Phone, HelpCircle, Sparkles } from 'lucide-react';
import { FAQS_DATA, HOSTEL_INFO, FaqItem } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { MaskedWordReveal, GoldRuleDraw } from './CinematicReveal';

interface FaqSectionProps {
  onOpenEnquiry: (roomName?: string) => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenEnquiry }) => {
  const [openQuestion, setOpenQuestion] = useState<string | null>(
    FAQS_DATA[0]?.question ?? null
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const prefersReduced = useReducedMotion();

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'location', label: 'Location' },
    { id: 'rooms', label: 'Rooms & Booking' },
    { id: 'security', label: 'Security & Curfew' },
    { id: 'amenities', label: 'Amenities & Wi-Fi' },
    { id: 'admission', label: 'Admissions & KYC' },
  ];

  const filteredFaqs = useMemo(() => {
    return FAQS_DATA.filter((faq: FaqItem) => {
      const matchesCategory =
        selectedCategory === 'all' ||
        faq.category?.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const toggleFaq = (question: string) => {
    setOpenQuestion((prev) => (prev === question ? null : question));
  };

  return (
    <section id="contact-faq" className="section-space bg-[#FDFBF7] relative overflow-hidden scroll-mt-24">
      {/* Decorative ambient light */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#DFB76C]/10 rounded-full blur-3xl pointer-events-none animate-float-ambient" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="text-center mb-6 sm:mb-7"
        >
          <div className="kicker-label justify-center mb-2">
            <span className="w-5 h-[1.5px] bg-[#C5A059]" />
            <span>ADMISSIONS &amp; RESIDENCE FAQ</span>
            <span className="w-5 h-[1.5px] bg-[#C5A059]" />
          </div>
          <h2 className="heading-section text-[#102A1C]">
            <MaskedWordReveal text="Frequently Asked Questions" delay={0.04} stagger={0.045} />
          </h2>
          <GoldRuleDraw widthClass="w-20" align="center" delay={0.2} className="mt-2.5" />
          <p className="text-lead mt-2.5 max-w-xl mx-auto">
            Everything students and parents need to know about tariffs, housekeeping, study hours, security, and room bookings in Ambegaon Bk, Pune.
          </p>
        </motion.div>

        {/* Search & Category Filter Controls */}
        <div className="space-y-3.5 mb-6">
          {/* Search Box */}
          <div className="relative max-w-lg mx-auto">
            <Search aria-hidden="true" className="w-4 h-4 text-[#5B6676] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Search frequently asked questions"
              placeholder="Search questions (e.g. curfew, Wi-Fi, laundry, admission)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-16 py-2.5 rounded-full bg-white border border-[#EFEAE1] text-sm text-[#102A1C] placeholder:text-[#5B6676] shadow-2xs focus:outline-none focus:border-[#102A1C] focus:ring-2 focus:ring-[#DFB76C]/30 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search query"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2 py-1 min-h-[36px] text-xs text-[#5B6676] hover:text-[#102A1C] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    const nextFirst = FAQS_DATA.find(
                      (faq) =>
                        cat.id === 'all' ||
                        faq.category?.toLowerCase() === cat.id.toLowerCase()
                    );
                    setOpenQuestion(nextFirst?.question ?? null);
                  }}
                  className={`relative px-4 py-2 min-h-[40px] rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-[#DFB76C]'
                      : 'bg-white text-[#4A5568] hover:text-[#102A1C] border border-[#EFEAE1] hover:border-[#DFB76C]/60'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={prefersReduced ? undefined : 'activeFaqCategory'}
                      transition={
                        prefersReduced
                          ? { duration: 0.01 }
                          : { duration: 0.35, ease: LUXURY_EASE }
                      }
                      className="absolute inset-0 rounded-full bg-[#102A1C] shadow-md border border-[#DFB76C]/40"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <p role="status" aria-live="polite" className="sr-only">
          {filteredFaqs.length} {filteredFaqs.length === 1 ? 'question' : 'questions'} shown
        </p>

        {/* Structured Questions Accordion */}
        {filteredFaqs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 text-center bg-white rounded-2xl border border-[#EFEAE1] space-y-2 shadow-xs"
          >
            <HelpCircle className="w-8 h-8 text-[#C5A059] mx-auto" />
            <p className="text-sm font-semibold text-[#102A1C]">No matching questions found</p>
            <p className="text-xs text-[#5B6676]">
              Try searching with another keyword or contact our admissions warden directly.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="btn-secondary !py-2 !px-4 text-xs mt-2 min-h-[44px] cursor-pointer"
            >
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <div className="divide-y divide-[#DFD6C3] border-y border-[#DFD6C3] bg-white/75 rounded-2xl overflow-hidden shadow-xs px-4 sm:px-7">
            {filteredFaqs.map((faq: FaqItem, index: number) => {
              const isOpen = openQuestion === faq.question;
              return (
                <motion.div
                  key={faq.question}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.36, delay: Math.min(index, 6) * 0.03, ease: LUXURY_EASE }}
                  className="transition-colors"
                >
                  <button
                    type="button"
                    id={`faq-trigger-${index}`}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => toggleFaq(faq.question)}
                    className="w-full py-5 sm:py-6 text-left flex items-center justify-between gap-4 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-inset"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-baseline gap-3.5 sm:gap-5 min-w-0">
                      <span className={`font-serif text-sm sm:text-base font-bold tabular-nums shrink-0 transition-colors ${isOpen ? 'text-[#102A1C]' : 'text-[#856626]'}`}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-base sm:text-lg font-bold text-[#102A1C] group-hover:text-[#856626] leading-snug transition-colors">
                        {faq.question}
                      </span>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#102A1C] border-[#102A1C] text-[#DFB76C] rotate-180'
                          : 'bg-[#FDFBF7] border-[#DFD6C3] text-[#102A1C] group-hover:border-[#C5A059]'
                      }`}
                    >
                      <ChevronDown aria-hidden="true" className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-8 sm:pl-11 pr-2 sm:pr-12 text-sm text-[#4A5568] leading-relaxed space-y-3 text-left">
                          <p className="max-w-3xl">{faq.answer}</p>
                          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-[#5B6676]">
                            <span className="flex items-center gap-1.5 capitalize">
                              <Sparkles aria-hidden="true" className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                              Category: {faq.category || 'General Residence'}
                            </span>
                            <button
                              type="button"
                              onClick={() => onOpenEnquiry(faq.question)}
                              className="text-[#856626] font-semibold hover:text-[#102A1C] hover:underline cursor-pointer transition-colors"
                            >
                              Need further clarity? Enquire →
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Direct Contact Assistance Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, delay: 0.08, ease: LUXURY_EASE }}
          className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#FAF8F5] border border-[#EFEAE1] text-center space-y-2 shadow-xs"
        >
          <h3 className="heading-card text-sm sm:text-base text-[#102A1C]">
            Still have an unanswered question about admissions?
          </h3>
          <p className="text-xs text-[#5B6676] max-w-md mx-auto">
            Our admissions warden is directly reachable by phone and WhatsApp to discuss room availability and booking.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
              className="btn-primary !py-2.5 !px-4 text-xs min-h-[44px]"
            >
              <Phone aria-hidden="true" className="w-3.5 h-3.5 text-[#DFB76C]" />
              <span>Call: {HOSTEL_INFO.phonePrimary}</span>
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href={`https://wa.me/${HOSTEL_INFO.whatsappNumber}?text=${encodeURIComponent('Hello ISHANVI, I have a query regarding hostel admissions.')}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp with ISHANVI Hostel (${HOSTEL_INFO.phonePrimary}), opens in a new tab`}
              className="btn-secondary !py-2.5 !px-4 text-xs !text-[#102A1C] hover:!border-[#15803D] min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
            >
              <MessageSquare aria-hidden="true" className="w-3.5 h-3.5 text-[#15803D]" />
              <span>Chat on WhatsApp</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

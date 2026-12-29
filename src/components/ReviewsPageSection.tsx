import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Star,
  Quote,
  ShieldCheck,
  Info,
  GraduationCap,
  Heart,
  Plus,
  X,
  Send,
  Building,
} from 'lucide-react';
import { TESTIMONIALS_LIST, TestimonialItem } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import { useDialogFocus } from '../lib/useDialogFocus';
import { TiltCard } from './TiltCard';
import {
  ChapterLabel,
  GoldRuleDraw,
  MaskedWordReveal,
} from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';

interface ReviewsPageSectionProps {
  onOpenEnquiry: (roomName?: string) => void;
}

export const ReviewsPageSection: React.FC<ReviewsPageSectionProps> = ({ onOpenEnquiry }) => {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'students' | 'parents' | 'professionals'>('all');
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [reviewsList, setReviewsList] = useState<TestimonialItem[]>(TESTIMONIALS_LIST);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const resetTimerRef = useRef<number | null>(null);

  // Form state
  const [formName, setFormName] = useState('');
  const [formRole, setFormRole] = useState<'Student' | 'Parent' | 'Working Professional'>('Student');
  const [formInstitution, setFormInstitution] = useState('');
  const [formQuote, setFormQuote] = useState('');
  const [formRating, setFormRating] = useState(5);
  const [formErrors, setFormErrors] = useState<{ name?: string; quote?: string }>({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  const closeSubmitModal = useCallback(() => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
    setIsSubmitModalOpen(false);
    setFormSubmitted(false);
    setFormErrors({});
  }, []);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  useDialogFocus({
    isOpen: isSubmitModalOpen,
    containerRef: dialogRef,
    onClose: closeSubmitModal,
    initialFocusRef: closeButtonRef,
  });

  const filterReviews = () => {
    if (selectedCategory === 'all') return reviewsList;
    if (selectedCategory === 'students') {
      return reviewsList.filter(
        (r) => r.role.toLowerCase().includes('student') || r.institution?.toLowerCase().includes('scholar')
      );
    }
    if (selectedCategory === 'parents') {
      return reviewsList.filter((r) => r.role.toLowerCase().includes('parent'));
    }
    if (selectedCategory === 'professionals') {
      return reviewsList.filter((r) => r.role.toLowerCase().includes('professional'));
    }
    return reviewsList;
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: { name?: string; quote?: string } = {};
    if (!formName.trim()) {
      errs.name = 'Please enter your full name.';
    }
    if (!formQuote.trim()) {
      errs.quote = 'Please share your review feedback before previewing.';
    }
    setFormErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const newReview: TestimonialItem = {
      id: `user-${Date.now()}`,
      author: formName.trim(),
      role: formRole,
      institution: formInstitution.trim() || `${formRole}, Ambegaon Bk`,
      quote: formQuote.trim(),
      rating: formRating,
      roomType: formRole,
    };

    setReviewsList((prev) => [newReview, ...prev]);
    setFormSubmitted(true);
    setFormName('');
    setFormInstitution('');
    setFormQuote('');
    setFormRating(5);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      resetTimerRef.current = null;
      setFormSubmitted(false);
      setIsSubmitModalOpen(false);
    }, 3200);
  };

  const displayedReviews = filterReviews();

  return (
    <section id="reviews-summary" className="section-space bg-[#FDFBF7] text-[#102A1C] relative overflow-hidden scroll-mt-24">
      <BrandedArchitecturalBackdrop tone="ivory" motif="arch" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7 sm:space-y-9 relative z-10">
        <h2 className="sr-only">Resident &amp; Parent Reviews</h2>
        {/* Scorecard & Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Main Rating Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="lg:col-span-5 bg-gradient-to-br from-[#102A1C] to-[#1B3B2B] text-white p-5 sm:p-7 rounded-3xl border border-[#DFB76C]/30 shadow-xl flex flex-col justify-between text-center items-center"
          >
            <div className="w-full">
              <div className="flex items-center justify-center gap-2 text-[#DFB76C] text-xs font-bold uppercase tracking-widest mb-3">
                <ShieldCheck className="w-4 h-4 text-[#DFB76C] shrink-0" />
                <span>RESIDENT &amp; PARENT FEEDBACK</span>
              </div>
              <div className="flex items-baseline justify-center gap-3">
                <span className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">Shared Voices</span>
              </div>
              <GoldRuleDraw tone="dark" widthClass="w-20" align="center" delay={0.18} className="mt-3" />
              <p className="text-xs sm:text-sm text-slate-200 mt-3 leading-relaxed max-w-md mx-auto">
                Feedback shared by students, parents, and working professionals regarding their stay at ISHANVI Hostel near ISMS Sankalp Business School.
              </p>
            </div>

            <div className="w-full pt-5 sm:pt-6 mt-5 sm:mt-6 border-t border-white/15 flex flex-col items-center justify-center gap-3 text-center">
              <div className="text-center min-w-0">
                <p className="text-xs text-slate-300">Community Feedback</p>
                <p className="font-bold text-sm text-[#DFB76C]">Schedule a Visit to See Firsthand</p>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsSubmitModalOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#DFB76C] hover:bg-[#EAC885] text-[#102A1C] text-xs font-bold transition-colors shadow-md cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Write a Review (Preview)</span>
              </motion.button>
              <p className="text-[11px] text-slate-300 max-w-xs leading-snug">
                Session preview only — reviews are not saved, published, or sent to management.
              </p>
            </div>
          </motion.div>

          {/* 4 Living Highlights */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 perspective-stage">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, delay: 0.05, ease: LUXURY_EASE }}
              className="flex"
            >
              <TiltCard maxTilt={2.5} className="w-full p-4 sm:p-5 rounded-2xl bg-white border border-[#EFEAE1] shadow-2xs hover:shadow-md hover:border-[#DFB76C]/60 transition-all space-y-2 flex flex-col justify-center text-center items-center">
                <div className="w-full">
                  <div className="w-10 h-10 rounded-full bg-[#FAF8F5] text-[#8C6D2D] border border-[#EFEAE1] flex items-center justify-center mb-2 mx-auto">
                    <ShieldCheck className="w-5 h-5 text-[#8C6D2D]" />
                  </div>
                  <h3 className="heading-card text-base text-[#102A1C]">Safety &amp; Security</h3>
                  <p className="text-xs sm:text-[13px] text-[#5B6676] leading-relaxed mt-1.5">
                    24/7 security focus, gate entry guidelines, and accessible warden support. Confirm on-site measures during your visit.
                  </p>
                </div>
              </TiltCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, delay: 0.12, ease: LUXURY_EASE }}
              className="flex"
            >
              <TiltCard maxTilt={2.5} className="w-full p-4 sm:p-5 rounded-2xl bg-white border border-[#EFEAE1] shadow-2xs hover:shadow-md hover:border-[#DFB76C]/60 transition-all space-y-2 flex flex-col justify-center text-center items-center">
                <div className="w-full">
                  <div className="w-10 h-10 rounded-full bg-[#FAF8F5] text-[#8C6D2D] border border-[#EFEAE1] flex items-center justify-center mb-2 mx-auto">
                    <Heart className="w-5 h-5 text-[#8C6D2D]" />
                  </div>
                  <h3 className="heading-card text-base text-[#102A1C]">Wi-Fi &amp; Power Backup</h3>
                  <p className="text-xs sm:text-[13px] text-[#5B6676] leading-relaxed mt-1.5">
                    Wi-Fi connectivity and power backup support designed for everyday convenience. Confirm plan details during your visit.
                  </p>
                </div>
              </TiltCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, delay: 0.19, ease: LUXURY_EASE }}
              className="flex"
            >
              <TiltCard maxTilt={2.5} className="w-full p-4 sm:p-5 rounded-2xl bg-white border border-[#EFEAE1] shadow-2xs hover:shadow-md hover:border-[#DFB76C]/60 transition-all space-y-2 flex flex-col justify-center text-center items-center">
                <div className="w-full">
                  <div className="w-10 h-10 rounded-full bg-[#FAF8F5] text-[#8C6D2D] border border-[#EFEAE1] flex items-center justify-center mb-2 mx-auto">
                    <GraduationCap className="w-5 h-5 text-[#8C6D2D]" />
                  </div>
                  <h3 className="heading-card text-base text-[#102A1C]">Study Environment</h3>
                  <p className="text-xs sm:text-[13px] text-[#5B6676] leading-relaxed mt-1.5">
                    Calm atmosphere supporting exam preparation and coursework. Confirm dedicated study spaces during your campus visit.
                  </p>
                </div>
              </TiltCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.5, delay: 0.26, ease: LUXURY_EASE }}
              className="flex"
            >
              <TiltCard maxTilt={2.5} className="w-full p-4 sm:p-5 rounded-2xl bg-white border border-[#EFEAE1] shadow-2xs hover:shadow-md hover:border-[#DFB76C]/60 transition-all space-y-2 flex flex-col justify-center text-center items-center">
                <div className="w-full">
                  <div className="w-10 h-10 rounded-full bg-[#FAF8F5] text-[#8C6D2D] border border-[#EFEAE1] flex items-center justify-center mb-2 mx-auto">
                    <Building className="w-5 h-5 text-[#8C6D2D]" />
                  </div>
                  <h3 className="heading-card text-base text-[#102A1C]">Housekeeping Support</h3>
                  <p className="text-xs sm:text-[13px] text-[#5B6676] leading-relaxed mt-1.5">
                    Regular cleaning support for common areas and rooms. Confirm housekeeping and laundry schedules during your visit.
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </div>

        {/* Branded Architectural Community Perspective Banner */}
        <motion.div
          id="reviews-community"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="relative rounded-3xl overflow-hidden border border-[#DFB76C]/35 shadow-xl bg-gradient-to-br from-[#0A2014] via-[#102A1C] to-[#173827] min-h-[240px] sm:min-h-[260px] flex items-center scroll-mt-24"
        >
          <BrandedArchitecturalBackdrop tone="emerald" motif="arch" />
          <div
            style={{
              background:
                'radial-gradient(ellipse 55% 65% at 22% 50%, rgba(223,183,108,0.16), transparent 70%)',
            }}
            className={`absolute inset-0 pointer-events-none ${prefersReduced ? '' : 'animate-veil-drift'}`}
          />
          <span className="absolute top-3.5 left-3.5 w-4 h-4 border-t border-l border-[#DFB76C]/50 pointer-events-none z-10" aria-hidden="true" />
          <span className="absolute top-3.5 right-3.5 w-4 h-4 border-t border-r border-[#DFB76C]/50 pointer-events-none z-10" aria-hidden="true" />
          <span className="absolute bottom-3.5 left-3.5 w-4 h-4 border-b border-l border-[#DFB76C]/50 pointer-events-none z-10" aria-hidden="true" />
          <span className="absolute bottom-3.5 right-3.5 w-4 h-4 border-b border-r border-[#DFB76C]/50 pointer-events-none z-10" aria-hidden="true" />
          <div className="relative z-10 w-full p-6 sm:p-10">
            <div className="max-w-xl space-y-2.5 text-left">
              <ChapterLabel chapter="01" label="COMMUNITY PERSPECTIVE" tone="dark" />
              <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-snug text-on-photo">
                <MaskedWordReveal
                  text="Calm Routines, Reachable Support, and"
                  delay={0.04}
                  stagger={0.04}
                />{' '}
                <MaskedWordReveal
                  text="Parent Confidence"
                  delay={0.22}
                  stagger={0.05}
                  wordClassName="italic font-normal text-[#DFB76C]"
                />
              </h3>
              <p className="text-xs sm:text-sm text-[#EAE3D2]/90 leading-relaxed max-w-md text-on-photo">
                Explore unedited feedback shared by students, working professionals, and parents below — or filter by resident group.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div id="reviews-list" className="flex flex-col items-center justify-center gap-3 pt-4 border-b border-[#EFEAE1] pb-5 text-center scroll-mt-24">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {(
              [
                { id: 'all', label: 'All Reviews' },
                { id: 'students', label: 'Student Scholars' },
                { id: 'parents', label: 'Parents & Families' },
                { id: 'professionals', label: 'Working Professionals' },
              ] as const
            ).map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative px-4 py-2 min-h-[40px] rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-[#DFB76C]'
                      : 'bg-white text-[#4A5568] hover:text-[#102A1C] hover:bg-[#FAF8F5] border border-[#EFEAE1]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={prefersReduced ? undefined : 'activeReviewTab'}
                      transition={prefersReduced ? { duration: 0 } : { duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-[#102A1C] shadow-md border border-[#DFB76C]/40"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          <span className="text-xs text-[#5B6676]">
            Showing <strong>{displayedReviews.length}</strong> reviews
          </span>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 perspective-stage">
          <AnimatePresence mode="popLayout">
            {displayedReviews.map((item, idx) => {
              const initials = item.author
                .split(' ')
                .map((n) => n[0])
                .join('');
              const surfaceTone = idx % 3;
              const isDarkCard = surfaceTone === 1;
              const isChampagneCard = surfaceTone === 2;
              const cardClasses = isDarkCard
                ? 'w-full bg-gradient-to-br from-[#0F271A] via-[#133121] to-[#0B1E14] text-white rounded-2xl p-5 sm:p-6 border border-[#DFB76C]/35 shadow-md hover:shadow-xl hover:border-[#DFB76C]/70 transition-all flex flex-col justify-between space-y-4 sm:space-y-5 group text-left'
                : isChampagneCard
                  ? 'w-full bg-gradient-to-br from-[#F7F0E2] via-[#F2E9D5] to-[#EAE0C8] text-[#102A1C] rounded-2xl p-5 sm:p-6 border border-[#DECFA8] shadow-xs hover:shadow-xl hover:border-[#C5A059] transition-all flex flex-col justify-between space-y-4 sm:space-y-5 group text-left'
                  : 'w-full bg-white text-[#102A1C] rounded-2xl p-5 sm:p-6 border border-[#EFEAE1] shadow-xs hover:shadow-xl hover:border-[#DFB76C]/70 transition-all flex flex-col justify-between space-y-4 sm:space-y-5 group text-left';

              return (
                <motion.div
                  key={item.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                  transition={{ duration: prefersReduced ? 0.01 : 0.42, delay: prefersReduced ? 0 : idx * 0.04, ease: LUXURY_EASE }}
                  className="flex"
                >
                  <TiltCard
                    maxTilt={3.5}
                    depth3d={true}
                    className={cardClasses}
                  >
                    <div className="space-y-2.5 sm:space-y-3 w-full">
                      <div className="flex items-center justify-between gap-2">
                        <Quote
                          className={`w-6 h-6 sm:w-7 sm:h-7 transition-colors ${
                            isDarkCard
                              ? 'text-[#DFB76C]/70 group-hover:text-[#DFB76C]'
                              : isChampagneCard
                                ? 'text-[#856626]/55 group-hover:text-[#856626]'
                                : 'text-[#DFB76C]/55 group-hover:text-[#C5A059]'
                          }`}
                        />
                        <span
                          className={`font-serif text-lg leading-none tabular-nums select-none ${
                            isDarkCard ? 'text-[#DFB76C]/45' : 'text-[#102A1C]/18'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <p
                        className={`text-body leading-relaxed italic text-left md:min-h-[84px] ${
                          isDarkCard ? 'text-[#EEF3EF]' : 'text-[#334155]'
                        }`}
                      >
                        "{item.quote}"
                      </p>
                    </div>

                    <div
                      className={`w-full pt-4 sm:pt-5 border-t flex flex-wrap items-center justify-between gap-3 text-left ${
                        isDarkCard
                          ? 'border-white/15'
                          : isChampagneCard
                            ? 'border-[#102A1C]/15'
                            : 'border-[#EFEAE1]/80'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full font-serif font-bold text-sm flex items-center justify-center border-2 shrink-0 transition-colors shadow-xs ${
                            isDarkCard
                              ? 'bg-[#DFB76C] text-[#0D2518] border-[#DFB76C]/60'
                              : 'bg-[#102A1C] text-[#DFB76C] border-[#DFB76C]/40 group-hover:bg-[#1B3B2B]'
                          }`}
                        >
                          {initials}
                        </div>
                        <div className="min-w-0">
                          <h3
                            className={`heading-card text-sm ${
                              isDarkCard ? 'text-white' : 'text-[#102A1C]'
                            }`}
                          >
                            {item.author}
                          </h3>
                          <p
                            className={`text-caption truncate ${
                              isDarkCard ? 'text-[#CBD5CE]' : 'text-[#5B6676]'
                            }`}
                          >
                            {item.institution || item.role}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-0.5 shrink-0" aria-label={`${item.rating} out of 5 stars`}>
                        {[...Array(item.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              isDarkCard
                                ? 'fill-[#DFB76C] text-[#DFB76C]'
                                : 'fill-[#C5A059] text-[#C5A059]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Quiet Image-Led Visit Invitation Strip */}
        <motion.div
          id="reviews-visit"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="rounded-3xl overflow-hidden bg-white border border-[#EFEAE1] shadow-md grid grid-cols-1 lg:grid-cols-12 items-stretch scroll-mt-24"
        >
          <div className="lg:col-span-5 relative overflow-hidden bg-gradient-to-br from-[#F3E9D4] via-[#EAE0C8] to-[#DDD0B2] p-6 sm:p-8 flex flex-col justify-between text-left border-b lg:border-b-0 lg:border-r border-[#D3C099]">
            <div className="flex items-start justify-between gap-4">
              <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#7A5D24]">
                Ambegaon Bk · Pune
              </p>
              <span className="font-serif text-5xl leading-none text-[#102A1C]/15 tabular-nums select-none">
                02
              </span>
            </div>
            <div className="my-4 space-y-1.5">
              <p className="font-serif text-2xl sm:text-3xl text-[#102A1C] leading-tight">
                Visit In Person
              </p>
              <p className="text-xs sm:text-sm text-[#4F5954]">
                Near ISMS Sankalp Business School
              </p>
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A5D24] border-t border-[#102A1C]/15 pt-3">
              Open Daily · 9:00 AM – 8:00 PM
            </p>
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center items-start text-left space-y-3">
            <ChapterLabel chapter="02" label="SEE IT FIRSTHAND" />
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#102A1C]">
              <MaskedWordReveal text="Experience ISHANVI in Person Before You Decide" delay={0.05} stagger={0.04} />
            </h3>
            <GoldRuleDraw widthClass="w-16" delay={0.2} />
            <p className="text-body-sm text-[#4A5568] leading-relaxed max-w-xl">
              Stories from students and parents offer helpful perspective, and nothing replaces walking through available rooms, meeting the warden, and checking surroundings near ISMS Sankalp directly.
            </p>
            <div className="pt-1">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenEnquiry('Campus Visit')}
                className="btn-primary !py-2.5 !px-5 text-xs sm:text-sm min-h-[44px] cursor-pointer"
              >
                <span>Schedule a Campus Visit</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Review Submission Modal */}
      <AnimatePresence>
        {isSubmitModalOpen && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-modal-title"
            aria-describedby="review-modal-notice"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: LUXURY_EASE }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={closeSubmitModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-8 border border-[#EFEAE1] shadow-2xl relative max-h-[92vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeSubmitModal}
                className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center rounded-full text-[#5B6676] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                aria-label="Close review preview modal"
              >
                <X className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait">
                {formSubmitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: LUXURY_EASE }}
                    className="text-center py-8 space-y-3"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#102A1C] text-[#DFB76C] flex items-center justify-center mx-auto shadow-md">
                      <Info className="w-7 h-7" />
                    </div>
                    <h3 id="review-modal-title" className="heading-card text-xl text-[#102A1C]">
                      Session Preview Added
                    </h3>
                    <p id="review-modal-notice" className="text-xs sm:text-sm text-[#5B6676] leading-relaxed max-w-sm mx-auto">
                      This review is displayed temporarily in your current browser session only. It has not been permanently saved, published, or received by hostel management, and will disappear when you reload or leave this page.
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={closeSubmitModal}
                        className="px-5 py-2 text-xs font-semibold text-[#102A1C] bg-[#F4EFE6] hover:bg-[#EAE3D2] rounded-full transition-colors cursor-pointer"
                      >
                        Close Preview
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleReviewSubmit}
                    noValidate
                    className="space-y-4"
                  >
                <div className="space-y-1 pr-8">
                  <div className="kicker-label">
                    <span className="w-4 h-[1.5px] bg-[#C5A059]" />
                    <span>LOCAL PREVIEW</span>
                  </div>
                  <h3 id="review-modal-title" className="heading-card text-xl text-[#102A1C]">
                    Preview a Resident Review
                  </h3>
                  <p className="text-xs text-[#5B6676]">
                    See how your feedback would look on this page.
                  </p>
                </div>

                <div
                  id="review-modal-notice"
                  className="p-3 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/45 text-[11px] sm:text-xs text-[#102A1C] flex items-start gap-2 leading-relaxed"
                >
                  <Info className="w-4 h-4 text-[#856626] shrink-0 mt-0.5" />
                  <span>
                    <strong>Session preview only:</strong> Reviews entered here are displayed locally for this visit only. They are not permanently saved, published, or received by hostel management.
                  </span>
                </div>

                <div>
                  <label htmlFor="review-name" className="block text-xs font-bold text-[#102A1C] mb-1">
                    Your Full Name *
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    autoComplete="name"
                    aria-invalid={Boolean(formErrors.name)}
                    aria-describedby={formErrors.name ? 'review-name-error' : undefined}
                    value={formName}
                    onChange={(e) => {
                      setFormName(e.target.value);
                      if (formErrors.name) setFormErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="e.g. Aditi Sharma"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#102A1C] placeholder:text-[#64748B] focus:outline-none focus:border-[#102A1C] bg-[#FAF8F5] ${
                      formErrors.name ? 'border-red-400 bg-red-50' : 'border-[#EFEAE1]'
                    }`}
                  />
                  {formErrors.name && (
                    <p id="review-name-error" role="alert" className="text-[11px] text-red-600 font-medium mt-1">
                      {formErrors.name}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="review-role" className="block text-xs font-bold text-[#102A1C] mb-1">
                      You Are A *
                    </label>
                    <select
                      id="review-role"
                      value={formRole}
                      onChange={(e) => setFormRole(e.target.value as 'Student' | 'Parent' | 'Working Professional')}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#EFEAE1] text-sm text-[#102A1C] focus:outline-none focus:border-[#102A1C] bg-[#FAF8F5]"
                    >
                      <option value="Student">Student</option>
                      <option value="Parent">Parent</option>
                      <option value="Working Professional">Working Professional</option>
                    </select>
                  </div>

                  <div>
                    <span id="review-rating-label" className="block text-xs font-bold text-[#102A1C] mb-1">
                      Star Rating
                    </span>
                    <div
                      role="group"
                      aria-labelledby="review-rating-label"
                      className="flex items-center gap-1 py-2"
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormRating(star)}
                          aria-pressed={star === formRating}
                          className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] rounded min-w-[36px] min-h-[36px] flex items-center justify-center"
                          aria-label={`Rate ${star} ${star === 1 ? 'star' : 'stars'}`}
                        >
                          <Star
                            className={`w-5 h-5 ${
                              star <= formRating
                                ? 'fill-[#DFB76C] text-[#DFB76C]'
                                : 'text-slate-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="review-institution" className="block text-xs font-bold text-[#102A1C] mb-1">
                    College / Organization
                  </label>
                  <input
                    id="review-institution"
                    type="text"
                    autoComplete="organization"
                    value={formInstitution}
                    onChange={(e) => setFormInstitution(e.target.value)}
                    placeholder="e.g. ISMS Sankalp Business School"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#EFEAE1] text-sm text-[#102A1C] placeholder:text-[#64748B] focus:outline-none focus:border-[#102A1C] bg-[#FAF8F5]"
                  />
                </div>

                <div>
                  <label htmlFor="review-quote" className="block text-xs font-bold text-[#102A1C] mb-1">
                    Your Review &amp; Feedback *
                  </label>
                  <textarea
                    id="review-quote"
                    required
                    rows={4}
                    aria-invalid={Boolean(formErrors.quote)}
                    aria-describedby={formErrors.quote ? 'review-quote-error' : undefined}
                    value={formQuote}
                    onChange={(e) => {
                      setFormQuote(e.target.value);
                      if (formErrors.quote) setFormErrors((prev) => ({ ...prev, quote: undefined }));
                    }}
                    placeholder="Describe your stay, room comfort, safety, study environment, and staff friendliness..."
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#102A1C] placeholder:text-[#64748B] focus:outline-none focus:border-[#102A1C] bg-[#FAF8F5] ${
                      formErrors.quote ? 'border-red-400 bg-red-50' : 'border-[#EFEAE1]'
                    }`}
                  />
                  {formErrors.quote && (
                    <p id="review-quote-error" role="alert" className="text-[11px] text-red-600 font-medium mt-1">
                      {formErrors.quote}
                    </p>
                  )}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-3 min-h-[44px] rounded-full bg-[#102A1C] text-white text-xs font-bold hover:bg-[#1B3B2B] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[#DFB76C]" />
                  <span>Add Session Preview</span>
                </motion.button>
              </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

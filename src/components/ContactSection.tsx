import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Phone, Mail, MapPin, Send, CheckCircle2, Check, Copy, MessageSquare, Clock } from 'lucide-react';
import { HOSTEL_INFO, ROOMS_DATA } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import {
  ParallaxFrame,
  ClipRevealFrame,
  ChapterLabel,
  GoldRuleDraw,
  MaskedWordReveal,
  MagneticButton,
} from './CinematicReveal';
import { BrandedArchitecturalBackdrop } from './BrandedArchitecturalPanel';
import { CinematicVideo } from './CinematicVideo';

type ContactField = 'name' | 'phone' | 'email';

const validateContactField = (field: ContactField, value: string): string => {
  const trimmed = value.trim();
  if (field === 'name') {
    return trimmed ? '' : 'Please enter your name.';
  }
  if (field === 'phone') {
    const phoneDigits = value.replace(/\D/g, '');
    if (
      !trimmed ||
      !/^\+?[0-9\s-]+$/.test(trimmed) ||
      phoneDigits.length < 10 ||
      phoneDigits.length > 13
    ) {
      return 'Please enter a valid mobile number.';
    }
    return '';
  }
  if (field === 'email') {
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address.';
    }
    return '';
  }
  return '';
};

interface ContactSectionProps {
  initialRoom?: string;
  isStandalonePage?: boolean;
}

const VALID_ROOM_NAMES = ROOMS_DATA.map((r) => r.name);
const resolveRoomSelection = (value?: string) =>
  value && VALID_ROOM_NAMES.includes(value) ? value : 'Single Room';
const resolveEnquiryContext = (value?: string) =>
  value && !VALID_ROOM_NAMES.includes(value) ? value : '';

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialRoom,
  isStandalonePage = false,
}) => {
  const [enquiryContext, setEnquiryContext] = useState<string>(() =>
    resolveEnquiryContext(initialRoom)
  );

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    residentType: 'Student',
    preferredRoom: resolveRoomSelection(initialRoom),
    moveInDate: '',
    message: '',
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      preferredRoom: resolveRoomSelection(initialRoom),
    }));
    setEnquiryContext(resolveEnquiryContext(initialRoom));
  }, [initialRoom]);

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [token, setToken] = useState('');
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [statusAnnouncement, setStatusAnnouncement] = useState('');
  const prefersReduced = useReducedMotion();

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleFieldChange = (field: ContactField, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field] || errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateContactField(field, value) }));
    }
  };

  const handleFieldBlur = (field: ContactField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateContactField(field, formData[field]) }));
  };

  const isFieldValid = (field: ContactField) =>
    Boolean(touched[field]) && !errors[field] && Boolean(formData[field].trim());

  const validate = () => {
    const order: ContactField[] = ['name', 'phone', 'email'];
    const errs: Partial<Record<ContactField, string>> = {};
    order.forEach((field) => {
      const msg = validateContactField(field, formData[field]);
      if (msg) errs[field] = msg;
    });
    setTouched({ name: true, phone: true, email: true });
    setErrors(errs);

    const firstInvalid = order.find((field) => Boolean(errs[field]));
    if (firstInvalid) {
      const refMap: Record<ContactField, React.RefObject<HTMLInputElement | null>> = {
        name: nameRef,
        phone: phoneRef,
        email: emailRef,
      };
      refMap[firstInvalid].current?.focus();
      const count = Object.keys(errs).length;
      setStatusAnnouncement(
        `Please fix ${count} ${count === 1 ? 'field' : 'fields'} before preparing your enquiry.`
      );
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const ref = `ISH-${Math.floor(1000 + Math.random() * 9000)}`;
    setToken(ref);
    setCopied(false);
    setCopyError(false);
    setSubmitted(true);
    setStatusAnnouncement(
      `Enquiry details prepared locally with reference ${ref}. Continue via WhatsApp, email, or phone to reach admissions.`
    );
  };

  const resetForm = () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    setSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      residentType: 'Student',
      preferredRoom: resolveRoomSelection(initialRoom),
      moveInDate: '',
      message: '',
    });
    setEnquiryContext(resolveEnquiryContext(initialRoom));
    setErrors({});
    setTouched({});
    setToken('');
    setCopied(false);
    setCopyError(false);
    setStatusAnnouncement('');
  };

  const summaryMessage = `Hello ISHANVI Hostel Admissions,\n\nI am enquiring about accommodation:\n- Name: ${formData.name}\n- Phone: ${formData.phone}\n- Email: ${formData.email}\n- Category: ${formData.residentType}${enquiryContext ? `\n- Enquiry Type: ${enquiryContext}` : ''}\n- Preferred Room: ${formData.preferredRoom}${formData.moveInDate ? `\n- Move-In Date: ${formData.moveInDate}` : ''}\n- Reference ID: ${token}\n- Note: ${formData.message || 'Please share tariff & availability'}`;

  const whatsappSuccessLink = `https://wa.me/${HOSTEL_INFO.whatsappNumber}?text=${encodeURIComponent(summaryMessage)}`;
  const mailtoSuccessLink = `mailto:${HOSTEL_INFO.email}?subject=${encodeURIComponent(
    `Enquiry: ${enquiryContext || formData.preferredRoom} (${token})`
  )}&body=${encodeURIComponent(summaryMessage)}`;

  const handleCopySummary = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      setCopyError(false);
      setStatusAnnouncement('Enquiry summary copied to clipboard.');
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
      setCopyError(true);
      setStatusAnnouncement('Could not copy automatically. Please use WhatsApp, email, or phone.');
    }
  };

  return (
    <section id="contact" className={`${isStandalonePage ? 'section-space-lg' : 'section-space'} bg-[#FDFBF7] relative overflow-hidden scroll-mt-24`}>
      <BrandedArchitecturalBackdrop tone="ivory" motif="grid" />
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-[#DFB76C]/10 rounded-full blur-3xl pointer-events-none animate-float-ambient" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="text-center max-w-2xl mx-auto mb-7 sm:mb-9"
        >
          <div className="kicker-label justify-center mb-2">
            <span className="w-5 h-[1.5px] bg-[#C5A059]" />
            <span>CONTACT US</span>
            <span className="w-5 h-[1.5px] bg-[#C5A059]" />
          </div>
          <h2 className="heading-section text-[#102A1C]">
            <MaskedWordReveal text="Get In Touch With Ishanvi" delay={0.05} stagger={0.045} />
          </h2>
          <GoldRuleDraw widthClass="w-20" align="center" delay={0.2} className="mt-2.5" />
          <p className="mt-2.5 text-lead max-w-xl mx-auto">
            We are here to answer questions, share room pricing, and schedule your campus tour.
          </p>
        </motion.div>

        {/* Image-Led Visit Walkthrough Strip on Standalone /contact Page */}
        {isStandalonePage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="mb-8 sm:mb-10 rounded-3xl overflow-hidden bg-white border border-[#EFEAE1] shadow-md grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-6 flex flex-col bg-[#0E2619] border-b lg:border-b-0 lg:border-r border-[#EFEAE1]">
              <div className="relative overflow-hidden aspect-[16/9] w-full bg-[#0A1E13] flex-1">
                <ClipRevealFrame direction="left" className="w-full h-full">
                  <ParallaxFrame offset={8} className="w-full h-full">
                    <CinematicVideo
                      slotId="CONTACT_CINEMATIC_CLOSING"
                      objectFit="object-cover"
                      priority={true}
                      kenBurns={true}
                      kenBurnsVariant="a"
                      showPlaybackToggle={true}
                      allowMobileTapToPlay={true}
                      className="w-full h-full"
                    />
                  </ParallaxFrame>
                </ClipRevealFrame>
                <span className="absolute top-2.5 right-2.5 z-10 max-w-[calc(100%-20px)] px-2.5 py-1 rounded-full bg-[#07170E]/88 backdrop-blur-sm border border-[#DFB76C]/55 text-[10px] font-semibold uppercase tracking-[0.06em] leading-tight text-[#FDFBF7] shadow-sm pointer-events-none text-center">
                  Showcase Collage Film
                </span>
              </div>
              <div className="px-4 sm:px-5 py-3 text-white flex flex-wrap items-center justify-between gap-2 bg-[#102A1C] border-t border-[#DFB76C]/20">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#DFB76C]">
                  Ambegaon Bk, Pune
                </p>
                <p className="font-serif text-sm font-bold text-[#FDFBF7] tabular-nums">
                  Daily Visits · {HOSTEL_INFO.visitingHours}
                </p>
              </div>
            </div>
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center space-y-5">
              <div className="space-y-1.5">
                <ChapterLabel chapter="01" label="YOUR VISIT GUIDE" />
                <h3 className="heading-card text-lg sm:text-2xl text-[#102A1C]">
                  Three Simple Steps to Confirm Your Stay
                </h3>
                <GoldRuleDraw widthClass="w-16" delay={0.18} />
              </div>
              <div className="divide-y divide-[#EFEAE1] pt-1">
                {[
                  {
                    step: '01',
                    title: 'Connect',
                    desc: `Call or WhatsApp ${HOSTEL_INFO.phonePrimary} to check current room availability.`,
                  },
                  {
                    step: '02',
                    title: 'Walk Through',
                    desc: 'Inspect available rooms, furnishings, and security setup in person.',
                  },
                  {
                    step: '03',
                    title: 'Confirm Details',
                    desc: 'Review inclusions, house rules, and required KYC documents directly.',
                  },
                ].map((item, stepIdx) => (
                  <motion.div
                    key={item.step}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{
                      duration: prefersReduced ? 0.01 : 0.45,
                      delay: prefersReduced ? 0 : 0.08 + stepIdx * 0.08,
                      ease: LUXURY_EASE,
                    }}
                    className="py-3 first:pt-0 last:pb-0 flex items-start gap-4"
                  >
                    <span className="font-serif text-xl font-bold text-[#9A7428] tabular-nums shrink-0 leading-none pt-0.5">
                      {item.step}
                    </span>
                    <div className="space-y-0.5">
                      <h4 className="text-xs sm:text-sm font-bold text-[#102A1C]">
                        {item.title}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-[#5B6676] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-8 items-start">
          {/* Left: Deep-Emerald Architectural Concierge Panel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="lg:col-span-5"
          >
            <div className="bg-gradient-to-br from-[#0F2A1C] via-[#123322] to-[#0A1E13] text-white rounded-[24px] p-7 sm:p-9 border border-[#DFB76C]/35 shadow-2xl space-y-6 text-left">
              <div className="space-y-2 pb-5 border-b border-[#DFB76C]/22">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#DFB76C] block">
                  Direct Admissions
                </span>
                <h3 className="font-serif text-2xl sm:text-[1.75rem] font-bold text-[#FDFBF7] leading-snug">
                  Campus &amp; Enquiry Desk
                </h3>
                <p className="text-xs sm:text-sm text-[#D6E0DA] leading-relaxed">
                  Reach out directly for current availability, room walkthroughs, and admissions assistance.
                </p>
              </div>

              <dl className="divide-y divide-white/12 text-xs sm:text-sm">
                <div className="py-4 first:pt-0 flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#DFB76C] shrink-0 mt-1" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#DFB76C]">
                      Call Now for Enquiry
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
                        className="text-base font-bold text-white hover:text-[#DFB76C] transition-colors tabular-nums"
                      >
                        {HOSTEL_INFO.phonePrimary}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#DFB76C] shrink-0 mt-1" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#DFB76C]">
                      Email Admissions
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${HOSTEL_INFO.email}`}
                        className="font-semibold text-[#FDFBF7] hover:text-[#DFB76C] transition-colors break-all"
                      >
                        {HOSTEL_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#DFB76C] shrink-0 mt-1" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#DFB76C]">
                      Hostel Location
                    </dt>
                    <dd className="mt-0.5 text-[#E5EDE8] leading-relaxed font-medium">
                      {HOSTEL_INFO.address}
                    </dd>
                  </div>
                </div>

                <div className="py-4 last:pb-0 flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#DFB76C] shrink-0 mt-1" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#DFB76C]">
                      Visiting Hours
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#FDFBF7] tabular-nums">
                      {HOSTEL_INFO.visitingHours}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Direct WhatsApp Action */}
              <div className="pt-2">
                <motion.a
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  href={`https://wa.me/${HOSTEL_INFO.whatsappNumber}?text=${encodeURIComponent('Hello ISHANVI Hostel, I would like to inquire about room availability.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Chat with us on WhatsApp at ${HOSTEL_INFO.phonePrimary} (opens in a new tab)`}
                  className="w-full min-h-[46px] flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-gradient-to-r from-[#DFB76C] via-[#E8C680] to-[#DFB76C] text-[#07170E] text-xs sm:text-sm font-bold transition-shadow shadow-[0_6px_22px_rgba(223,183,108,0.28)] hover:shadow-[0_10px_28px_rgba(223,183,108,0.4)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#102A1C]"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Chat with Us on WhatsApp</span>
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Right: Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, delay: 0.08, ease: LUXURY_EASE }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#EFEAE1] shadow-lg">
              <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
                {statusAnnouncement}
              </div>
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
                    animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -8 }}
                    transition={{ duration: prefersReduced ? 0.01 : 0.35, ease: LUXURY_EASE }}
                    className="text-center py-8 space-y-4"
                  >
                    <motion.div
                      initial={prefersReduced ? undefined : { scale: 0.6, opacity: 0 }}
                      animate={prefersReduced ? undefined : { scale: 1, opacity: 1 }}
                      transition={{ duration: 0.38, ease: LUXURY_EASE }}
                      className="w-14 h-14 rounded-full bg-[#15803D]/12 text-[#15803D] flex items-center justify-center mx-auto"
                    >
                      <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                    </motion.div>
                    <h3 className="font-serif text-2xl font-bold text-[#102A1C]">
                      Enquiry Details Prepared Locally
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5B6676] max-w-md mx-auto leading-relaxed">
                      Prepared for <strong>{formData.name}</strong> ({enquiryContext || formData.preferredRoom}). Local reference ID: <span className="font-mono font-bold text-[#102A1C]">{token}</span>. <strong>The hostel has not received this enquiry yet</strong> — please continue via WhatsApp, email, or phone below to contact admissions.
                    </p>
                    {/* Real WhatsApp, Email & Phone Handoff */}
                    <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#EFEAE1] max-w-md mx-auto space-y-2.5 text-center">
                      <p className="text-xs font-semibold text-[#102A1C] text-center">
                        Send these details directly to ISHANVI Admissions:
                      </p>
                      <a
                        href={whatsappSuccessLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Continue via WhatsApp to ${HOSTEL_INFO.phonePrimary} (opens in a new tab)`}
                        className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold transition-all shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                      >
                        <MessageSquare className="w-4 h-4" aria-hidden="true" />
                        <span>Continue via WhatsApp ({HOSTEL_INFO.phonePrimary})</span>
                      </a>
                      <a
                        href={mailtoSuccessLink}
                        className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-white border border-[#EFEAE1] hover:border-[#102A1C] text-[#102A1C] text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#856626]" aria-hidden="true" />
                        <span>Email Admissions ({HOSTEL_INFO.email})</span>
                      </a>
                      <a
                        href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
                        className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-white border border-[#EFEAE1] hover:border-[#102A1C] text-[#102A1C] text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#856626]" aria-hidden="true" />
                        <span>Or Call Admissions Directly ({HOSTEL_INFO.phonePrimary})</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="w-full min-h-[42px] flex items-center justify-center gap-2 py-2 px-4 rounded-full bg-[#F4EFE6] hover:bg-[#EAE3D2] text-[#102A1C] text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                            <span className="text-[#15803D]">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy Summary &amp; Ref ({token})</span>
                          </>
                        )}
                      </button>
                      {copyError && (
                        <p role="alert" className="text-[11px] text-red-700 text-center font-medium">
                          Could not access clipboard. Please continue via WhatsApp, email, or phone.
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-5 py-2.5 min-h-[44px] text-xs font-semibold text-[#102A1C] bg-[#F4EFE6] rounded-full hover:bg-[#EAE3D2] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                      >
                        Prepare Another Enquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: prefersReduced ? 0.01 : 0.25 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5 text-left"
                  >
                    <div className="pb-3.5 border-b border-[#EAE1CF] space-y-1">
                      <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#8C6D2D] block">
                        Enquiry Form
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-[#102A1C]">
                        Online Room Enquiry
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-name" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#102A1C] mb-1.5">
                          Full Name *
                        </label>
                        <div className="relative">
                          <input
                            ref={nameRef}
                            id="contact-name"
                            type="text"
                            autoComplete="name"
                            required
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? 'contact-name-error' : undefined}
                            value={formData.name}
                            onChange={(e) => handleFieldChange('name', e.target.value)}
                            onBlur={() => handleFieldBlur('name')}
                            placeholder="Your full name"
                            className={`w-full px-4 pr-10 py-3 rounded-xl border text-sm text-[#102A1C] placeholder:text-[#6B7280] text-left focus:ring-2 focus:ring-[#102A1C]/25 focus:border-[#102A1C] focus:outline-none bg-[#FAF8F5] transition-colors ${
                              errors.name
                                ? 'border-red-500 bg-red-50'
                                : isFieldValid('name')
                                ? 'border-[#15803D]/60'
                                : 'border-[#E2D9C8]'
                            }`}
                          />
                          {isFieldValid('name') && (
                            <CheckCircle2
                              aria-hidden="true"
                              className="w-4 h-4 text-[#15803D] absolute right-3 top-3.5 pointer-events-none"
                            />
                          )}
                        </div>
                        <AnimatePresence initial={false}>
                          {errors.name && (
                            <motion.p
                              id="contact-name-error"
                              role="alert"
                              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -3 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                              transition={{ duration: prefersReduced ? 0.01 : 0.18 }}
                              className="text-[11px] text-red-700 font-medium mt-1.5"
                            >
                              {errors.name}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label htmlFor="contact-phone" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#102A1C] mb-1.5">
                          Mobile Phone Number *
                        </label>
                        <div className="relative">
                          <input
                            ref={phoneRef}
                            id="contact-phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            required
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                            value={formData.phone}
                            onChange={(e) => handleFieldChange('phone', e.target.value)}
                            onBlur={() => handleFieldBlur('phone')}
                            placeholder="+91 98XXX XXXXX"
                            className={`w-full px-4 pr-10 py-3 rounded-xl border text-sm text-[#102A1C] placeholder:text-[#6B7280] text-left focus:ring-2 focus:ring-[#102A1C]/25 focus:border-[#102A1C] focus:outline-none bg-[#FAF8F5] transition-colors ${
                              errors.phone
                                ? 'border-red-500 bg-red-50'
                                : isFieldValid('phone')
                                ? 'border-[#15803D]/60'
                                : 'border-[#E2D9C8]'
                            }`}
                          />
                          {isFieldValid('phone') && (
                            <CheckCircle2
                              aria-hidden="true"
                              className="w-4 h-4 text-[#15803D] absolute right-3 top-3.5 pointer-events-none"
                            />
                          )}
                        </div>
                        <AnimatePresence initial={false}>
                          {errors.phone && (
                            <motion.p
                              id="contact-phone-error"
                              role="alert"
                              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -3 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                              transition={{ duration: prefersReduced ? 0.01 : 0.18 }}
                              className="text-[11px] text-red-700 font-medium mt-1.5"
                            >
                              {errors.phone}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-email" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#102A1C] mb-1.5">
                          Email Address *
                        </label>
                        <div className="relative">
                          <input
                            ref={emailRef}
                            id="contact-email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            required
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'contact-email-error' : undefined}
                            value={formData.email}
                            onChange={(e) => handleFieldChange('email', e.target.value)}
                            onBlur={() => handleFieldBlur('email')}
                            placeholder="you@example.com"
                            className={`w-full px-4 pr-10 py-3 rounded-xl border text-sm text-[#102A1C] placeholder:text-[#6B7280] text-left focus:ring-2 focus:ring-[#102A1C]/25 focus:border-[#102A1C] focus:outline-none bg-[#FAF8F5] transition-colors ${
                              errors.email
                                ? 'border-red-500 bg-red-50'
                                : isFieldValid('email')
                                ? 'border-[#15803D]/60'
                                : 'border-[#E2D9C8]'
                            }`}
                          />
                          {isFieldValid('email') && (
                            <CheckCircle2
                              aria-hidden="true"
                              className="w-4 h-4 text-[#15803D] absolute right-3 top-3.5 pointer-events-none"
                            />
                          )}
                        </div>
                        <AnimatePresence initial={false}>
                          {errors.email && (
                            <motion.p
                              id="contact-email-error"
                              role="alert"
                              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -3 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                              transition={{ duration: prefersReduced ? 0.01 : 0.18 }}
                              className="text-[11px] text-red-700 font-medium mt-1.5"
                            >
                              {errors.email}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label htmlFor="contact-room" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#102A1C] mb-1.5">
                          Room Preference
                        </label>
                        <select
                          id="contact-room"
                          value={formData.preferredRoom}
                          onChange={(e) => setFormData({ ...formData, preferredRoom: resolveRoomSelection(e.target.value) })}
                          className="w-full px-4 py-3 rounded-xl border border-[#E2D9C8] text-sm text-[#102A1C] text-left focus:ring-2 focus:ring-[#102A1C]/25 focus:border-[#102A1C] focus:outline-none bg-[#FAF8F5]"
                        >
                          {ROOMS_DATA.map((room) => (
                            <option key={room.id} value={room.name}>
                              {room.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#102A1C] mb-1.5">
                        Message / Special Query
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Ask about move-in date, room availability, or fee structure..."
                        className="w-full px-4 py-3 rounded-xl border border-[#E2D9C8] text-sm text-[#102A1C] placeholder:text-[#6B7280] text-left focus:ring-2 focus:ring-[#102A1C]/25 focus:border-[#102A1C] focus:outline-none bg-[#FAF8F5]"
                      />
                    </div>

                    <p id="contact-local-notice" className="text-[11.5px] text-[#5B6676] leading-relaxed">
                      Details are prepared locally in your browser. In the next step, please continue via WhatsApp, email, or phone to reach the hostel — enquiries are not received until you send them.
                    </p>

                    <MagneticButton className="w-full">
                      <motion.button
                        whileHover={prefersReduced ? undefined : { y: -2 }}
                        whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                        type="submit"
                        aria-describedby="contact-local-notice"
                        className="btn-primary w-full min-h-[46px] cursor-pointer card-gold-sheen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                      >
                        <Send className="w-4 h-4 text-[#DFB76C]" aria-hidden="true" />
                        <span>Prepare Enquiry Details</span>
                      </motion.button>
                    </MagneticButton>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

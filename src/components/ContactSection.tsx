import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, Send, CheckCircle2, MessageSquare, Clock } from 'lucide-react';
import { HOSTEL_INFO, ROOMS_DATA } from '../data/hostelData';
import { LUXURY_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import {
  ParallaxFrame,
  ClipRevealFrame,
  ChapterLabel,
  MaskedWordReveal,
  MagneticButton,
  CinematicBackdrop,
} from './CinematicReveal';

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
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [token, setToken] = useState('');

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name.';
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (
      !formData.phone.trim() ||
      !/^\+?[0-9\s-]+$/.test(formData.phone.trim()) ||
      phoneDigits.length < 10 ||
      phoneDigits.length > 13
    ) {
      errs.phone = 'Please enter a valid mobile number.';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const ref = `ISH-${Math.floor(1000 + Math.random() * 9000)}`;
    setToken(ref);
    setSubmitted(true);
  };

  const resetForm = () => {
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
  };

  return (
    <section id="contact" className={`${isStandalonePage ? 'section-space-lg' : 'section-space'} bg-[#FDFBF7] relative overflow-hidden scroll-mt-24`}>
      <CinematicBackdrop
        src="/assets/images/amenity_study_lounge_1793879542441.jpg"
        tone="ivory"
        opacityClass="opacity-[0.18]"
        drift="b"
        label="Illustrative Concept Background"
      />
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
          <p className="mt-2 text-lead max-w-xl mx-auto">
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
            <div className="lg:col-span-5 relative overflow-hidden aspect-[16/10] lg:aspect-auto lg:min-h-[220px] bg-[#07170E]">
              <ClipRevealFrame direction="left" className="w-full h-full lg:absolute lg:inset-0">
                <ParallaxFrame offset={10} className="w-full h-full">
                  <img
                    src="/assets/images/hero_slide_flyer_clean.jpg"
                    alt="ISHANVI Hostel room showcase visual near ISMS Sankalp, Ambegaon Bk, Pune"
                    className="w-full h-full object-cover object-[72%_center]"
                    referrerPolicy="no-referrer"
                    loading="eager"
                    decoding="async"
                  />
                </ParallaxFrame>
              </ClipRevealFrame>
              <div className="absolute inset-0 bg-gradient-to-t from-[#07170E]/75 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 right-4 z-10 text-white text-on-photo">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#DFB76C]">
                  Ambegaon Bk, Pune
                </p>
                <p className="font-serif text-base font-bold">
                  Daily Visits · {HOSTEL_INFO.visitingHours}
                </p>
              </div>
            </div>
            <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-center space-y-4">
              <div className="space-y-1">
                <ChapterLabel chapter="01" label="YOUR VISIT GUIDE" />
                <h3 className="heading-card text-lg sm:text-xl text-[#102A1C]">
                  Three Simple Steps to Confirm Your Stay
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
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
                ].map((item) => (
                  <div key={item.step} className="space-y-1">
                    <span className="font-serif text-lg font-bold text-[#856626] tabular-nums">
                      {item.step}
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold text-[#102A1C]">
                      {item.title}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-[#5B6676] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-8 items-start">
          {/* Left: Contact Info matching official banner */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#EFEAE1] shadow-md space-y-5 text-center">
              <h3 className="heading-card !text-xl text-[#102A1C]">
                Campus &amp; Enquiry Desk
              </h3>

              <div className="space-y-3 pt-0.5">
                <motion.a
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.45, delay: 0.08, ease: LUXURY_EASE }}
                  whileHover={{ y: -2 }}
                  href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
                  className="flex flex-col items-center text-center gap-2 p-4 rounded-xl bg-[#FAF8F5] border border-[#EFEAE1] hover:border-[#102A1C] transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-[#102A1C] text-[#DFB76C] flex items-center justify-center shrink-0 shadow-xs">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#4B5563]">Call Now for Enquiry</p>
                    <p className="text-sm font-bold text-[#102A1C]">
                      {HOSTEL_INFO.phonePrimary}
                    </p>
                  </div>
                </motion.a>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.45, delay: 0.16, ease: LUXURY_EASE }}
                  className="flex flex-col items-center text-center gap-2 p-4 rounded-xl bg-[#FAF8F5] border border-[#E2D9C8]"
                >
                  <div className="w-10 h-10 rounded-full bg-[#102A1C] text-[#DFB76C] flex items-center justify-center shrink-0 shadow-xs">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#4B5563]">Hostel Location</p>
                    <p className="text-xs sm:text-[13px] font-bold text-[#102A1C] leading-snug">
                      {HOSTEL_INFO.address}
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.45, delay: 0.24, ease: LUXURY_EASE }}
                  className="flex flex-col items-center text-center gap-2 p-4 rounded-xl bg-[#FAF8F5] border border-[#E2D9C8]"
                >
                  <div className="w-10 h-10 rounded-full bg-[#102A1C] text-[#DFB76C] flex items-center justify-center shrink-0 shadow-xs">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#4B5563]">Visiting Hours</p>
                    <p className="text-xs sm:text-[13px] font-bold text-[#102A1C]">
                      {HOSTEL_INFO.visitingHours}
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Direct WhatsApp Action */}
              <div className="pt-2">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={`https://wa.me/${HOSTEL_INFO.whatsappNumber}?text=${encodeURIComponent('Hello ISHANVI Hostel, I would like to inquire about room availability.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold transition-all shadow-md cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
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
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -8 }}
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="text-center py-8 space-y-4"
                  >
                  <div className="w-14 h-14 rounded-full bg-[#102A1C]/10 text-[#102A1C] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-[#102A1C]" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#102A1C]">
                    Enquiry Details Prepared Locally
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5B6676] max-w-md mx-auto leading-relaxed">
                    Prepared for <strong>{formData.name}</strong> ({enquiryContext || formData.preferredRoom}). Local reference ID: <span className="font-mono font-bold text-[#102A1C]">{token}</span>. <strong>The hostel has not received this enquiry yet</strong> — please continue via WhatsApp or phone below to contact admissions.
                  </p>
                  {/* Real WhatsApp & Phone Handoff */}
                  <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#EFEAE1] max-w-md mx-auto space-y-3 text-center">
                    <p className="text-xs font-semibold text-[#102A1C] text-center">
                      Send these details directly to ISHANVI Admissions:
                    </p>
                    <a
                      href={`https://wa.me/${HOSTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
                        `Hello ISHANVI Hostel Admissions,\n\nI am enquiring about accommodation:\n- Name: ${formData.name}\n- Phone: ${formData.phone}\n- Email: ${formData.email}\n- Category: ${formData.residentType}${enquiryContext ? `\n- Enquiry Type: ${enquiryContext}` : ''}\n- Preferred Room: ${formData.preferredRoom}\n- Reference ID: ${token}\n- Note: ${formData.message || 'Please share tariff & availability'}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-all shadow-md"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Continue via WhatsApp ({HOSTEL_INFO.phonePrimary})</span>
                    </a>
                    <a
                      href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
                      className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-white border border-[#EFEAE1] hover:border-[#102A1C] text-[#102A1C] text-xs font-semibold transition-all"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>Or Call Admissions Directly ({HOSTEL_INFO.phonePrimary})</span>
                    </a>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-5 py-2.5 min-h-[44px] text-xs font-semibold text-[#102A1C] bg-[#F4EFE6] rounded-full hover:bg-[#EAE3D2] transition-colors cursor-pointer"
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
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                >
                  <h3 className="heading-card text-lg sm:text-xl text-[#102A1C] pb-2 border-b border-[#EFEAE1] text-center">
                    Online Room Enquiry
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#102A1C] mb-1 text-center">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        required
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                        }}
                        placeholder="Your Name"
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#102A1C] placeholder:text-[#64748B] text-center focus:ring-2 focus:ring-[#102A1C] focus:outline-none bg-[#FAF8F5] ${
                          errors.name ? 'border-red-400 bg-red-50' : 'border-[#EFEAE1]'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" className="text-[11px] text-red-600 font-medium mt-0.5 text-center">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#102A1C] mb-1 text-center">
                        Mobile Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                        }}
                        placeholder="+91 98XXX XXXXX"
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#102A1C] placeholder:text-[#64748B] text-center focus:ring-2 focus:ring-[#102A1C] focus:outline-none bg-[#FAF8F5] ${
                          errors.phone ? 'border-red-400 bg-red-50' : 'border-[#EFEAE1]'
                        }`}
                      />
                      {errors.phone && (
                        <p id="contact-phone-error" role="alert" className="text-[11px] text-red-600 font-medium mt-0.5 text-center">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#102A1C] mb-1 text-center">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                        }}
                        placeholder="you@example.com"
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#102A1C] placeholder:text-[#64748B] text-center focus:ring-2 focus:ring-[#102A1C] focus:outline-none bg-[#FAF8F5] ${
                          errors.email ? 'border-red-400 bg-red-50' : 'border-[#EFEAE1]'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" role="alert" className="text-[11px] text-red-600 font-medium mt-0.5 text-center">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-room" className="block text-xs font-semibold text-[#102A1C] mb-1 text-center">
                        Room Preference
                      </label>
                      <select
                        id="contact-room"
                        value={formData.preferredRoom}
                        onChange={(e) => setFormData({ ...formData, preferredRoom: resolveRoomSelection(e.target.value) })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#EFEAE1] text-sm text-[#102A1C] text-center focus:ring-2 focus:ring-[#102A1C] focus:outline-none bg-[#FAF8F5]"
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
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#102A1C] mb-1 text-center">
                      Message / Special Query
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Ask about move-in date, room availability, or fee structure..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#EFEAE1] text-sm text-[#102A1C] placeholder:text-[#64748B] text-center focus:ring-2 focus:ring-[#102A1C] focus:outline-none bg-[#FAF8F5]"
                    />
                  </div>

                  <p id="contact-local-notice" className="text-[11px] text-[#5B6676] text-center leading-relaxed">
                    Details are prepared locally in your browser. In the next step, please continue via WhatsApp or phone to reach the hostel — enquiries are not received until you send them.
                  </p>

                  <MagneticButton className="w-full">
                    <motion.button
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      aria-describedby="contact-local-notice"
                      className="btn-primary w-full min-h-[44px] cursor-pointer card-gold-sheen"
                    >
                      <Send className="w-3.5 h-3.5" />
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

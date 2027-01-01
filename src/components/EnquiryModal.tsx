
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  X,
  CheckCircle2,
  Check,
  Copy,
  Send,
  Calendar,
  User,
  Phone,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { ROOMS_DATA, HOSTEL_INFO } from '../data/hostelData';
import { LUXURY_EASE } from '../lib/motion';
import { useDialogFocus } from '../lib/useDialogFocus';

type EnquiryField = 'name' | 'phone' | 'email' | 'moveInDate';

const getTodayIso = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const validateEnquiryField = (field: EnquiryField, value: string, todayIso: string): string => {
  const trimmed = value.trim();
  if (field === 'name') {
    return trimmed ? '' : 'Full name is required.';
  }
  if (field === 'phone') {
    const phoneDigits = value.replace(/\D/g, '');
    if (
      !trimmed ||
      !/^\+?[0-9\s-]+$/.test(trimmed) ||
      phoneDigits.length < 10 ||
      phoneDigits.length > 13
    ) {
      return 'Enter a valid mobile number.';
    }
    return '';
  }
  if (field === 'email') {
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Valid email is required.';
    }
    return '';
  }
  if (field === 'moveInDate') {
    if (!value) return 'Select tentative move-in date.';
    if (value < todayIso) return 'Choose today or a future date.';
    return '';
  }
  return '';
};

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRoom?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  initialRoom,
}) => {
  const validRoomNames = ROOMS_DATA.map((r) => r.name);
  const resolveRoomSelection = (value?: string) =>
    value && validRoomNames.includes(value) ? value : 'Single Room';
  const resolveEnquiryContext = (value?: string) =>
    value && !validRoomNames.includes(value) ? value : '';

  const [enquiryContext, setEnquiryContext] = useState<string>(() =>
    resolveEnquiryContext(initialRoom)
  );

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    room: resolveRoomSelection(initialRoom),
    moveInDate: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<EnquiryField, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<EnquiryField, boolean>>>({});
  const [token, setToken] = useState('');
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [statusAnnouncement, setStatusAnnouncement] = useState('');
  const prefersReduced = useReducedMotion();
  const todayIso = getTodayIso();

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const moveInDateRef = useRef<HTMLInputElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setFormData((prev) => ({
      ...prev,
      room: resolveRoomSelection(initialRoom),
    }));
    setEnquiryContext(resolveEnquiryContext(initialRoom));
  }, [initialRoom, isOpen]);

  const handleFieldChange = (field: EnquiryField, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field] || errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateEnquiryField(field, value, todayIso),
      }));
    }
  };

  const handleFieldBlur = (field: EnquiryField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateEnquiryField(field, formData[field], todayIso),
    }));
  };

  const isFieldValid = (field: EnquiryField) =>
    Boolean(touched[field]) && !errors[field] && Boolean(formData[field].trim());

  const validate = () => {
    const order: EnquiryField[] = ['name', 'phone', 'email', 'moveInDate'];
    const errs: Partial<Record<EnquiryField, string>> = {};
    order.forEach((field) => {
      const msg = validateEnquiryField(field, formData[field], todayIso);
      if (msg) errs[field] = msg;
    });

    setTouched({ name: true, phone: true, email: true, moveInDate: true });
    setErrors(errs);

    const firstInvalid = order.find((field) => Boolean(errs[field]));
    if (firstInvalid) {
      const refMap: Record<EnquiryField, React.RefObject<HTMLInputElement | null>> = {
        name: nameRef,
        phone: phoneRef,
        email: emailRef,
        moveInDate: moveInDateRef,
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

    const generatedToken = `ISH-${Math.floor(1000 + Math.random() * 9000)}`;

    setToken(generatedToken);
    setCopied(false);
    setCopyError(false);
    setSubmitted(true);
    setStatusAnnouncement(
      `Enquiry details prepared locally with reference ${generatedToken}. Continue via WhatsApp, email, or phone to reach admissions.`
    );
  };

  const handleClose = useCallback(() => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    setSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      room: resolveRoomSelection(initialRoom),
      moveInDate: '',
      notes: '',
    });
    setEnquiryContext(resolveEnquiryContext(initialRoom));
    setErrors({});
    setTouched({});
    setToken('');
    setCopied(false);
    setCopyError(false);
    setStatusAnnouncement('');
    onClose();
  }, [initialRoom, onClose]);

  useDialogFocus({
    isOpen,
    containerRef: dialogRef,
    onClose: handleClose,
    initialFocusRef: closeButtonRef,
  });

  const whatsappMessage = `Hello ISHANVI Hostel Admissions,

I am enquiring about room booking:

- Name: ${formData.name}
- Phone: ${formData.phone}
- Email: ${formData.email}${enquiryContext ? `\n- Enquiry Type: ${enquiryContext}` : ''}
- Room Preference: ${formData.room}
- Move-In Date: ${formData.moveInDate}
- Reference ID: ${token}`;

  const whatsappLink = `https://wa.me/${HOSTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const mailtoSubject = `Enquiry: ${enquiryContext || formData.room} (${token})`;
  const mailtoLink = `mailto:${HOSTEL_INFO.email}?subject=${encodeURIComponent(
    mailtoSubject
  )}&body=${encodeURIComponent(whatsappMessage)}`;

  const handleCopySummary = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(whatsappMessage);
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
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          aria-describedby="enquiry-modal-desc"
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.25, ease: LUXURY_EASE }}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={handleClose}
        >
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 14 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.32, ease: LUXURY_EASE }}
            className="bg-white rounded-3xl max-w-lg w-full border border-[#EFEAE1] shadow-2xl overflow-hidden relative max-h-[92dvh] flex flex-col min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
              {statusAnnouncement}
            </div>
            {/* Header */}
            <div className="bg-[#102A1C] text-white p-5 sm:p-6 relative shrink-0">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB76C]"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#DFB76C] mb-1">
                <MessageSquare aria-hidden="true" className="w-3.5 h-3.5" />
                <span>Admissions &amp; Enquiry</span>
              </div>

              <h2 id="enquiry-modal-title" className="heading-card text-xl sm:text-2xl font-bold !text-white pr-8">
                Enquire for {enquiryContext || formData.room || 'Accommodation'}
              </h2>

              <p id="enquiry-modal-desc" className="text-xs text-[#EAE3D2] mt-1">
                {HOSTEL_INFO.address}
              </p>
            </div>

            {/* Scrollable Content */}
            <div className="p-5 sm:p-6 overflow-y-auto overscroll-contain flex-1 min-h-0">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
                    animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: prefersReduced ? 0.01 : 0.3, ease: LUXURY_EASE }}
                    className="text-center py-4 space-y-4"
                  >
                    <motion.div
                      initial={prefersReduced ? undefined : { scale: 0.6, opacity: 0 }}
                      animate={prefersReduced ? undefined : { scale: 1, opacity: 1 }}
                      transition={{ duration: 0.38, ease: LUXURY_EASE }}
                      className="w-14 h-14 rounded-full bg-[#15803D]/12 text-[#15803D] flex items-center justify-center mx-auto"
                    >
                      <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                    </motion.div>

                    <h3 className="heading-card text-xl text-[#102A1C]">
                      Enquiry Details Prepared Locally
                    </h3>

                    <p className="text-xs text-[#5B6676] max-w-sm mx-auto leading-relaxed">
                      Prepared for <strong>{formData.name}</strong> ({formData.room}). Local reference:{' '}
                      <span className="font-mono font-bold text-[#102A1C]">
                        {token}
                      </span>
                      . <strong>The hostel has not received this enquiry yet</strong> — please continue via WhatsApp, email, or phone below to contact admissions.
                    </p>

                    <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#EFEAE1] space-y-2.5 text-left">
                      <p className="text-xs font-semibold text-[#102A1C] text-center">
                        Send these details directly to Admissions:
                      </p>

                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Continue via WhatsApp to ${HOSTEL_INFO.phonePrimary} (opens in a new tab)`}
                        className="w-full min-h-[46px] flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold transition-all shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                      >
                        <MessageSquare className="w-4 h-4" aria-hidden="true" />
                        <span>Continue via WhatsApp</span>
                      </a>

                      <a
                        href={mailtoLink}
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
                        <span>Call Reception ({HOSTEL_INFO.phonePrimary})</span>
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
                        onClick={handleClose}
                        className="px-6 py-2.5 min-h-[44px] text-xs font-semibold text-[#102A1C] bg-[#F4EFE6] hover:bg-[#EAE3D2] rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                      >
                        Close
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: prefersReduced ? 0.01 : 0.22 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    {/* Full Name */}
                    <div>
                      <label htmlFor="enquiry-modal-name" className="block text-xs font-semibold text-[#102A1C] mb-1">
                        Full Name *
                      </label>

                      <div className="relative">
                        <User aria-hidden="true" className="w-4 h-4 text-[#4B5563] absolute left-3 top-3" />

                        <input
                          ref={nameRef}
                          id="enquiry-modal-name"
                          type="text"
                          autoComplete="name"
                          required
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'enquiry-modal-name-error' : undefined}
                          value={formData.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          onBlur={() => handleFieldBlur('name')}
                          placeholder="Resident or Parent Name"
                          className={`w-full pl-9 pr-9 py-2.5 text-sm text-[#102A1C] placeholder:text-[#5B6676] rounded-lg border focus:ring-2 focus:ring-[#102A1C] focus:outline-none bg-[#FAF8F5] transition-colors ${
                            errors.name
                              ? 'border-red-500 bg-red-50'
                              : isFieldValid('name')
                              ? 'border-[#15803D]/60'
                              : 'border-[#EFEAE1]'
                          }`}
                        />
                        {isFieldValid('name') && (
                          <CheckCircle2
                            aria-hidden="true"
                            className="w-4 h-4 text-[#15803D] absolute right-3 top-3 pointer-events-none"
                          />
                        )}
                      </div>

                      <AnimatePresence initial={false}>
                        {errors.name && (
                          <motion.p
                            id="enquiry-modal-name-error"
                            role="alert"
                            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -3 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                            transition={{ duration: prefersReduced ? 0.01 : 0.18 }}
                            className="text-[11px] text-red-700 font-medium mt-1"
                          >
                            {errors.name}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Phone and Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="enquiry-modal-phone" className="block text-xs font-semibold text-[#102A1C] mb-1">
                          Phone Number *
                        </label>

                        <div className="relative">
                          <Phone aria-hidden="true" className="w-4 h-4 text-[#4B5563] absolute left-3 top-3" />

                          <input
                            ref={phoneRef}
                            id="enquiry-modal-phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            required
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? 'enquiry-modal-phone-error' : undefined}
                            value={formData.phone}
                            onChange={(e) => handleFieldChange('phone', e.target.value)}
                            onBlur={() => handleFieldBlur('phone')}
                            placeholder="+91 98XXX XXXXX"
                            className={`w-full pl-9 pr-9 py-2.5 text-sm text-[#102A1C] placeholder:text-[#5B6676] rounded-lg border focus:ring-2 focus:ring-[#102A1C] focus:outline-none bg-[#FAF8F5] transition-colors ${
                              errors.phone
                                ? 'border-red-500 bg-red-50'
                                : isFieldValid('phone')
                                ? 'border-[#15803D]/60'
                                : 'border-[#EFEAE1]'
                            }`}
                          />
                          {isFieldValid('phone') && (
                            <CheckCircle2
                              aria-hidden="true"
                              className="w-4 h-4 text-[#15803D] absolute right-3 top-3 pointer-events-none"
                            />
                          )}
                        </div>

                        <AnimatePresence initial={false}>
                          {errors.phone && (
                            <motion.p
                              id="enquiry-modal-phone-error"
                              role="alert"
                              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -3 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                              transition={{ duration: prefersReduced ? 0.01 : 0.18 }}
                              className="text-[11px] text-red-700 font-medium mt-1"
                            >
                              {errors.phone}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div>
                        <label htmlFor="enquiry-modal-email" className="block text-xs font-semibold text-[#102A1C] mb-1">
                          Email *
                        </label>

                        <div className="relative">
                          <Mail aria-hidden="true" className="w-4 h-4 text-[#4B5563] absolute left-3 top-3" />

                          <input
                            ref={emailRef}
                            id="enquiry-modal-email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            required
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'enquiry-modal-email-error' : undefined}
                            value={formData.email}
                            onChange={(e) => handleFieldChange('email', e.target.value)}
                            onBlur={() => handleFieldBlur('email')}
                            placeholder="name@email.com"
                            className={`w-full pl-9 pr-9 py-2.5 text-sm text-[#102A1C] placeholder:text-[#5B6676] rounded-lg border focus:ring-2 focus:ring-[#102A1C] focus:outline-none bg-[#FAF8F5] transition-colors ${
                              errors.email
                                ? 'border-red-500 bg-red-50'
                                : isFieldValid('email')
                                ? 'border-[#15803D]/60'
                                : 'border-[#EFEAE1]'
                            }`}
                          />
                          {isFieldValid('email') && (
                            <CheckCircle2
                              aria-hidden="true"
                              className="w-4 h-4 text-[#15803D] absolute right-3 top-3 pointer-events-none"
                            />
                          )}
                        </div>

                        <AnimatePresence initial={false}>
                          {errors.email && (
                            <motion.p
                              id="enquiry-modal-email-error"
                              role="alert"
                              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -3 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                              transition={{ duration: prefersReduced ? 0.01 : 0.18 }}
                              className="text-[11px] text-red-700 font-medium mt-1"
                            >
                              {errors.email}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Room and Move-In Date */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="enquiry-modal-room" className="block text-xs font-semibold text-[#102A1C] mb-1">
                          Room Preference
                        </label>

                        <select
                          id="enquiry-modal-room"
                          value={formData.room}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              room: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2.5 text-sm text-[#102A1C] rounded-lg border border-[#EFEAE1] bg-[#FAF8F5] focus:outline-none focus:ring-2 focus:ring-[#102A1C]"
                        >
                          {ROOMS_DATA.map((r) => (
                            <option key={r.id} value={r.name}>
                              {r.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="enquiry-modal-movein" className="block text-xs font-semibold text-[#102A1C] mb-1">
                          Move-In Date *
                        </label>

                        <div className="relative">
                          <Calendar aria-hidden="true" className="w-4 h-4 text-[#5B6676] absolute left-3 top-3" />

                          <input
                            ref={moveInDateRef}
                            id="enquiry-modal-movein"
                            type="date"
                            min={todayIso}
                            required
                            aria-invalid={Boolean(errors.moveInDate)}
                            aria-describedby={errors.moveInDate ? 'enquiry-modal-movein-error' : undefined}
                            value={formData.moveInDate}
                            onChange={(e) => handleFieldChange('moveInDate', e.target.value)}
                            onBlur={() => handleFieldBlur('moveInDate')}
                            className={`w-full pl-9 pr-3 py-2.5 text-sm text-[#102A1C] rounded-lg border focus:ring-2 focus:ring-[#102A1C] focus:outline-none bg-[#FAF8F5] transition-colors ${
                              errors.moveInDate
                                ? 'border-red-500 bg-red-50'
                                : isFieldValid('moveInDate')
                                ? 'border-[#15803D]/60'
                                : 'border-[#EFEAE1]'
                            }`}
                          />
                        </div>

                        <AnimatePresence initial={false}>
                          {errors.moveInDate && (
                            <motion.p
                              id="enquiry-modal-movein-error"
                              role="alert"
                              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -3 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
                              transition={{ duration: prefersReduced ? 0.01 : 0.18 }}
                              className="text-[11px] text-red-700 font-medium mt-1"
                            >
                              {errors.moveInDate}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <p id="enquiry-modal-local-notice" className="text-[11px] text-[#5B6676] text-center leading-relaxed">
                      Details are prepared locally in your browser. Please continue through WhatsApp, email, or phone on the next screen to actually contact the hostel.
                    </p>

                    {/* Submit Button */}
                    <div className="pt-1 pb-1">
                      <motion.button
                        whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                        whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                        type="submit"
                        aria-describedby="enquiry-modal-local-notice"
                        className="btn-primary w-full min-h-[46px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
                      >
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Prepare Enquiry Details</span>
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

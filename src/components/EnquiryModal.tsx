
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  CheckCircle2,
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
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [token, setToken] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setFormData((prev) => ({
      ...prev,
      room: resolveRoomSelection(initialRoom),
    }));
    setEnquiryContext(resolveEnquiryContext(initialRoom));
  }, [initialRoom, isOpen]);

  const validate = () => {
    const errs: Record<string, string> = {};

    if (!formData.name.trim()) {
      errs.name = 'Full name is required.';
    }

    const phoneDigits = formData.phone.replace(/\D/g, '');

    if (
      !formData.phone.trim() ||
      !/^\+?[0-9\s-]+$/.test(formData.phone.trim()) ||
      phoneDigits.length < 10 ||
      phoneDigits.length > 13
    ) {
      errs.phone = 'Enter a valid mobile number.';
    }

    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      errs.email = 'Valid email is required.';
    }

    if (!formData.moveInDate) {
      errs.moveInDate = 'Select tentative move-in date.';
    }

    setErrors(errs);

    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const generatedToken = `ISH-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    setToken(generatedToken);
    setSubmitted(true);
  };

  const handleClose = useCallback(() => {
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
    setToken('');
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
          transition={{ duration: 0.25, ease: LUXURY_EASE }}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.32, ease: LUXURY_EASE }}
            className="bg-white rounded-3xl max-w-lg w-full border border-[#EFEAE1] shadow-2xl overflow-hidden relative max-h-[92dvh] flex flex-col min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-[#102A1C] text-white p-5 sm:p-6 relative shrink-0">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer flex items-center justify-center"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#DFB76C] mb-1">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Admissions &amp; Enquiry</span>
              </div>

              <h3 id="enquiry-modal-title" className="heading-card text-xl sm:text-2xl font-bold !text-white pr-8">
                Enquire for {enquiryContext || formData.room || 'Accommodation'}
              </h3>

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
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: LUXURY_EASE }}
                    className="text-center py-4 space-y-4"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#102A1C]/10 text-[#102A1C] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8 text-[#102A1C]" />
                    </div>

                    <h4 className="heading-card text-xl text-[#102A1C]">
                      Enquiry Details Prepared Locally
                    </h4>

                    <p className="text-xs text-[#5B6676] max-w-sm mx-auto leading-relaxed">
                      Prepared for <strong>{formData.name}</strong> ({formData.room}). Local reference:{' '}
                      <span className="font-mono font-bold text-[#102A1C]">
                        {token}
                      </span>
                      . <strong>The hostel has not received this enquiry yet</strong> — please continue via WhatsApp or phone below to contact admissions.
                    </p>

                    <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#EFEAE1] space-y-2.5 text-left">
                      <p className="text-xs font-semibold text-[#102A1C] text-center">
                        Send these details directly to Admissions:
                      </p>

                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full min-h-[46px] flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-all shadow-md"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Continue via WhatsApp</span>
                      </a>

                      <a
                        href={`tel:${HOSTEL_INFO.phonePrimary.replace(
                          /[^0-9+]/g,
                          ''
                        )}`}
                        className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-white border border-[#EFEAE1] hover:border-[#102A1C] text-[#102A1C] text-xs font-semibold transition-all"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span>
                          Call Reception ({HOSTEL_INFO.phonePrimary})
                        </span>
                      </a>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={handleClose}
                        className="px-6 py-2.5 min-h-[44px] text-xs font-semibold text-[#102A1C] bg-[#F4EFE6] hover:bg-[#EAE3D2] rounded-full transition-colors cursor-pointer"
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
                    transition={{ duration: 0.22 }}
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
                          id="enquiry-modal-name"
                          type="text"
                          autoComplete="name"
                          required
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'enquiry-modal-name-error' : undefined}
                          value={formData.name}
                          onChange={(e) => {
                            setFormData({
                              ...formData,
                              name: e.target.value,
                            });
                            if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                          }}
                          placeholder="Resident or Parent Name"
                          className={`w-full pl-9 pr-3 py-2.5 text-sm text-[#102A1C] placeholder:text-[#64748B] rounded-lg border focus:ring-2 focus:ring-[#102A1C] focus:outline-none bg-[#FAF8F5] ${
                            errors.name
                              ? 'border-red-400 bg-red-50'
                              : 'border-[#EFEAE1]'
                          }`}
                        />
                      </div>

                      {errors.name && (
                        <p id="enquiry-modal-name-error" role="alert" className="text-[11px] text-red-600 font-medium mt-0.5">
                          {errors.name}
                        </p>
                      )}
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
                            id="enquiry-modal-phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            required
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? 'enquiry-modal-phone-error' : undefined}
                            value={formData.phone}
                            onChange={(e) => {
                              setFormData({
                                ...formData,
                                phone: e.target.value,
                              });
                              if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                            }}
                            placeholder="+91 98XXX XXXXX"
                            className={`w-full pl-9 pr-3 py-2.5 text-sm text-[#102A1C] placeholder:text-[#64748B] rounded-lg border focus:ring-2 focus:ring-[#102A1C] focus:outline-none bg-[#FAF8F5] ${
                              errors.phone
                                ? 'border-red-400 bg-red-50'
                                : 'border-[#EFEAE1]'
                            }`}
                          />
                        </div>

                        {errors.phone && (
                          <p id="enquiry-modal-phone-error" role="alert" className="text-[11px] text-red-600 font-medium mt-0.5">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="enquiry-modal-email" className="block text-xs font-semibold text-[#102A1C] mb-1">
                          Email *
                        </label>

                        <div className="relative">
                          <Mail aria-hidden="true" className="w-4 h-4 text-[#4B5563] absolute left-3 top-3" />

                          <input
                            id="enquiry-modal-email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            required
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'enquiry-modal-email-error' : undefined}
                            value={formData.email}
                            onChange={(e) => {
                              setFormData({
                                ...formData,
                                email: e.target.value,
                              });
                              if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                            }}
                            placeholder="name@email.com"
                            className={`w-full pl-9 pr-3 py-2.5 text-sm text-[#102A1C] placeholder:text-[#64748B] rounded-lg border focus:ring-2 focus:ring-[#102A1C] focus:outline-none bg-[#FAF8F5] ${
                              errors.email
                                ? 'border-red-400 bg-red-50'
                                : 'border-[#EFEAE1]'
                            }`}
                          />
                        </div>

                        {errors.email && (
                          <p id="enquiry-modal-email-error" role="alert" className="text-[11px] text-red-600 font-medium mt-0.5">
                            {errors.email}
                          </p>
                        )}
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
                            id="enquiry-modal-movein"
                            type="date"
                            required
                            aria-invalid={Boolean(errors.moveInDate)}
                            aria-describedby={errors.moveInDate ? 'enquiry-modal-movein-error' : undefined}
                            value={formData.moveInDate}
                            onChange={(e) => {
                              setFormData({
                                ...formData,
                                moveInDate: e.target.value,
                              });
                              if (errors.moveInDate) setErrors((prev) => ({ ...prev, moveInDate: '' }));
                            }}
                            className={`w-full pl-9 pr-3 py-2.5 text-sm text-[#102A1C] rounded-lg border focus:ring-2 focus:ring-[#102A1C] focus:outline-none bg-[#FAF8F5] ${
                              errors.moveInDate
                                ? 'border-red-400 bg-red-50'
                                : 'border-[#EFEAE1]'
                            }`}
                          />
                        </div>

                        {errors.moveInDate && (
                          <p id="enquiry-modal-movein-error" role="alert" className="text-[11px] text-red-600 font-medium mt-0.5">
                            {errors.moveInDate}
                          </p>
                        )}
                      </div>
                    </div>

                    <p id="enquiry-modal-local-notice" className="text-[11px] text-[#5B6676] text-center leading-relaxed">
                      Details are prepared locally in your browser. Please continue through WhatsApp or phone on the next screen to actually contact the hostel.
                    </p>

                    {/* Submit Button */}
                    <div className="pt-1 pb-1">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        aria-describedby="enquiry-modal-local-notice"
                        className="btn-primary w-full min-h-[46px]"
                      >
                        <Send className="w-3.5 h-3.5" />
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

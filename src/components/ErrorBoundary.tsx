import React from 'react';
import { HOSTEL_INFO } from '../data/hostelData';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const phoneHref = `tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`;
    const whatsappHref = `https://wa.me/${HOSTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
      'Hello ISHANVI Hostel, I need assistance with accommodation enquiry.'
    )}`;

    return (
      <div className="min-h-screen bg-[#FDFBF7] text-[#102A1C] flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full bg-white border border-[#EFEAE1] rounded-3xl p-8 shadow-lg text-center space-y-5">
          <img
            src={HOSTEL_INFO.logoUrl}
            alt="ISHANVI Hostel & Accommodation"
            width={1600}
            height={533}
            className="h-12 w-auto mx-auto object-contain mix-blend-multiply"
          />
          <div className="space-y-2">
            <h1 className="font-serif text-2xl font-bold text-[#102A1C]">
              Something went wrong
            </h1>
            <p className="text-sm text-[#4A5568] leading-relaxed">
              The page encountered an unexpected issue. Please reload the page, or contact our admissions desk directly.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-primary w-full min-h-[44px]"
            >
              Reload Page
            </button>
            <a
              href={phoneHref}
              className="btn-secondary w-full min-h-[44px]"
            >
              Call {HOSTEL_INFO.phonePrimary}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Continue via WhatsApp to ${HOSTEL_INFO.phonePrimary} (opens in a new tab)`}
              className="w-full min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
            >
              Continue via WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  }
}

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { MessageSquare, ArrowRight, Menu, X, Phone } from 'lucide-react';
import { HOSTEL_INFO } from '../data/hostelData';
import { LUXURY_EASE } from '../lib/motion';
import { MagneticButton } from './CinematicReveal';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  onOpenEnquiry: (roomName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  setActivePage,
  onOpenEnquiry,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredNavId, setHoveredNavId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'about', label: 'About Us', path: '/about' },
    { id: 'rooms', label: 'Rooms', path: '/rooms' },
    { id: 'amenities', label: 'Amenities', path: '/amenities' },
    { id: 'gallery', label: 'Gallery', path: '/gallery' },
    { id: 'reviews', label: 'Reviews', path: '/reviews' },
    { id: 'contact', label: 'Contact Us', path: '/contact' },
  ];

  const handleNavClick = (id: string) => {
    setActivePage(id);
    setMobileMenuOpen(false);
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    if (
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    e.preventDefault();
    handleNavClick(id);
  };

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: LUXURY_EASE }}
      className={`sticky top-0 z-50 backdrop-blur-md border-b transition-all duration-300 ${
        scrolled
          ? 'bg-[#FDFBF7]/98 border-[#DFB76C]/35 shadow-md'
          : 'bg-[#FDFBF7]/92 border-[#EFEAE1] shadow-2xs'
      }`}
    >
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          const main = document.getElementById('main-content');
          if (main) {
            main.focus({ preventScroll: true });
            main.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#102A1C] focus:text-[#DFB76C] focus:text-xs focus:font-bold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#DFB76C]"
      >
        Skip to main content
      </a>
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-2 lg:gap-4 transition-all duration-300 ${
            scrolled
              ? 'h-14 sm:h-[62px] lg:h-[66px]'
              : 'h-16 sm:h-[70px] lg:h-[76px]'
          }`}
        >
          {/* Left Column: Brand Logo */}
          <div className="flex items-center justify-start xl:flex-1 min-w-0 shrink-0">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="inline-flex items-center text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2 rounded-lg group shrink-0 py-1"
              title="ISHANVI Hostel & Accommodation - Home"
            >
              <img
                src={HOSTEL_INFO.logoUrl}
                alt="ISHANVI Hostel & Accommodation"
                width={1600}
                height={533}
                className="h-9 sm:h-10 lg:h-11 xl:h-12 w-auto object-contain max-w-[132px] xs:max-w-[155px] sm:max-w-[180px] lg:max-w-[185px] xl:max-w-[215px] mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.01]"
                fetchPriority="high"
                decoding="async"
              />
            </a>
          </div>

          {/* Center Column: Desktop Navigation Menu */}
          <nav
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredNavId(null)}
            className="hidden lg:flex items-center justify-center gap-0.5 xl:gap-1.5 h-full shrink-0 relative z-10"
          >
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              const isHovered = hoveredNavId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  onMouseEnter={() => setHoveredNavId(link.id)}
                  onFocus={() => setHoveredNavId(link.id)}
                  onBlur={() => setHoveredNavId(null)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative flex items-center h-full px-2 xl:px-3 text-[13px] xl:text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#102A1C] ${
                    isActive
                      ? 'text-[#102A1C] font-bold'
                      : 'text-[#4A5568] hover:text-[#102A1C]'
                  }`}
                >
                  {isHovered && !isActive && (
                    <motion.span
                      layoutId={prefersReduced ? undefined : 'navHoverPill'}
                      aria-hidden="true"
                      className="absolute inset-x-1 top-1/2 -translate-y-1/2 h-9 rounded-full bg-[#FAF3E3] -z-10"
                      transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId={prefersReduced ? undefined : 'activeNavIndicator'}
                      className="absolute bottom-0 left-2 right-2 xl:left-2.5 xl:right-2.5 h-[2.5px] bg-[#C5A059] rounded-full shadow-[0_0_6px_rgba(197,160,89,0.7)]"
                      transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Column (Desktop): Contact Phone + Enquire Button */}
          <div className="hidden lg:flex items-center justify-end xl:flex-1 gap-2 xl:gap-3 shrink-0">
            <a
              href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
              className="h-10 w-10 xl:w-auto px-0 xl:px-3.5 rounded-full border border-[#EFEAE1] hover:border-[#C5A059] bg-white/80 hover:bg-white text-[#102A1C] text-xs xl:text-[13px] font-semibold transition-all inline-flex items-center justify-center gap-1.5 shadow-2xs whitespace-nowrap cursor-pointer shrink-0"
              title={`Call Admissions Reception: ${HOSTEL_INFO.phonePrimary}`}
              aria-label={`Call Admissions Reception: ${HOSTEL_INFO.phonePrimary}`}
            >
              <Phone aria-hidden="true" className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <span className="hidden xl:inline tabular-nums">{HOSTEL_INFO.phonePrimary}</span>
            </a>

            <MagneticButton strength={0.18}>
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="h-10 px-3.5 xl:px-5 rounded-full bg-[#102A1C] hover:bg-[#1B3B2B] text-white text-xs xl:text-[13px] font-bold shadow-sm hover:shadow-md transition-all inline-flex items-center justify-center gap-1.5 xl:gap-2 whitespace-nowrap shrink-0 cursor-pointer hover:-translate-y-0.5 active:scale-95 group"
              >
                <MessageSquare aria-hidden="true" className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#DFB76C] shrink-0" />
                <span>Enquire Now</span>
                <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 shrink-0 text-[#DFB76C] transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </MagneticButton>
          </div>

          {/* Right Column (Tablet & Mobile): Perfectly Aligned Compact Cluster */}
          <div className="flex lg:hidden items-center justify-end gap-2 sm:gap-2.5 shrink-0">
            <a
              href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-full text-xs font-semibold text-[#102A1C] bg-white border border-[#EFEAE1] hover:border-[#102A1C] transition-colors shrink-0 shadow-2xs"
              title="Call Reception"
            >
              <Phone aria-hidden="true" className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <span className="tabular-nums whitespace-nowrap">{HOSTEL_INFO.phonePrimary}</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="h-10 px-3.5 sm:px-4 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-[#102A1C] hover:bg-[#1B3B2B] active:scale-95 rounded-full transition-all shadow-xs shrink-0 cursor-pointer leading-none whitespace-nowrap"
            >
              <MessageSquare aria-hidden="true" className="w-3.5 h-3.5 text-[#DFB76C] shrink-0 hidden xs:inline-block" />
              <span>Enquire</span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="h-10 w-10 inline-flex items-center justify-center text-[#102A1C] bg-white/80 hover:bg-[#F4EFE6] rounded-full border border-[#EFEAE1] transition-colors cursor-pointer shrink-0 active:scale-95"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.span
                    key="close-icon"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.16, ease: LUXURY_EASE }}
                    className="inline-flex"
                  >
                    <X aria-hidden="true" className="w-5 h-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu-icon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.16, ease: LUXURY_EASE }}
                    className="inline-flex"
                  >
                    <Menu aria-hidden="true" className="w-5 h-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Animated Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-x-0 top-full h-[100dvh] bg-[#07170E]/35 backdrop-blur-[2px] z-40"
            />
            <motion.nav
              id="mobile-navigation-drawer"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              className="lg:hidden relative z-50 bg-[#FDFBF7] border-b border-[#EFEAE1] overflow-hidden shadow-xl"
            >
              <div className="px-4 py-4 space-y-1.5 max-h-[calc(100dvh-64px)] overflow-y-auto no-scrollbar">
              {navLinks.map((link, idx) => {
                const isActive = activePage === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={link.path}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.03, ease: LUXURY_EASE }}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left py-3 px-3.5 rounded-xl text-sm font-semibold transition-colors min-h-[44px] flex items-center justify-between ${
                      isActive
                        ? 'text-[#102A1C] bg-[#FAF6ED] border border-[#DFB76C]/45 font-bold'
                        : 'text-[#4A5568] hover:text-[#102A1C] hover:bg-white/80'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[#C5A059]" />}
                  </motion.a>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: 0.18, ease: LUXURY_EASE }}
                className="pt-3 border-t border-[#EFEAE1] space-y-2.5"
              >
                <a
                  href={`tel:${HOSTEL_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 text-xs font-bold text-[#102A1C] bg-white border border-[#EFEAE1] hover:border-[#C5A059] rounded-full shadow-2xs transition-colors min-h-[44px]"
                >
                  <Phone aria-hidden="true" className="w-4 h-4 text-[#C5A059]" />
                  <span>Call: {HOSTEL_INFO.phonePrimary}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenEnquiry();
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 text-xs font-bold text-white bg-[#102A1C] hover:bg-[#1B3B2B] active:scale-95 rounded-full shadow-md transition-all min-h-[44px] cursor-pointer group"
                >
                  <MessageSquare aria-hidden="true" className="w-4 h-4 text-[#DFB76C]" />
                  <span>Enquire for Room</span>
                  <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </motion.div>
            </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

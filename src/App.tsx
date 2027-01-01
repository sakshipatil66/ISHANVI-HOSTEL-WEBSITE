
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { MotionConfig, AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { CinemaAtmosphere } from './components/CinemaAtmosphere';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EditorialInterlude } from './components/EditorialInterlude';
import { ExperiencePillarsSection } from './components/ExperiencePillarsSection';
import { RoomsSection } from './components/RoomsSection';
import { RoomComparisonSection } from './components/RoomComparisonSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { LifestyleStorySection } from './components/LifestyleStorySection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LocationSection } from './components/LocationSection';
import { FaqSection } from './components/FaqSection';
import { BottomCtaSection } from './components/BottomCtaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { PageHeader } from './components/PageHeader';
import { OpeningLogoIntro } from './components/OpeningLogoIntro';
import { ReviewsPageSection } from './components/ReviewsPageSection';
import { HomeResidentProfilesSection } from './components/HomeResidentProfilesSection';
import { HomeLivingExperienceSection } from './components/HomeLivingExperienceSection';
import { HomeSafetySection } from './components/HomeSafetySection';
import { HomeCommunityBand } from './components/HomeCommunityBand';
import {
  AmbientGlowBridge,
  ChapterProgressRail,
  ChapterRailItem,
} from './components/CinematicReveal';
import {
  TheIshanviExperienceInterlude,
  APlaceToFeelAtHomeBand,
  ACloserLookInterlude,
  CinematicClosingScene,
} from './components/CinematicStoryInterludes';
import { BrandFilmChapters } from './components/BrandFilmChapters';
import { MessageCircle } from 'lucide-react';
import { HOSTEL_INFO } from './data/hostelData';
import { CURTAIN_EASE } from './lib/motion';

const PAGE_CHAPTER_RAILS: Partial<Record<PageRoute, { tone: 'light' | 'dark'; items: ChapterRailItem[] }>> = {
  about: {
    tone: 'light',
    items: [
      { id: 'about', chapter: '01', label: 'Story' },
      { id: 'about-transparency', chapter: '02', label: 'Clarity' },
      { id: 'about-vision', chapter: '03', label: 'Vision' },
      { id: 'about-promise', chapter: '04', label: 'Promise' },
      { id: 'about-pillars', chapter: '05', label: 'Pillars' },
      { id: 'about-why', chapter: '06', label: 'Why Us' },
    ],
  },
  rooms: {
    tone: 'light',
    items: [
      { id: 'single-room', chapter: '01', label: 'Single' },
      { id: 'sharing-room', chapter: '02', label: 'Double' },
      { id: 'premium-room', chapter: '03', label: 'Premium' },
      { id: 'rooms-verify', chapter: '04', label: 'Verify' },
      { id: 'rooms-inclusions', chapter: '05', label: 'Included' },
      { id: 'rooms-study-storage', chapter: '06', label: 'Study' },
      { id: 'rooms-compare', chapter: '07', label: 'Compare' },
    ],
  },
  amenities: {
    tone: 'light',
    items: [
      { id: 'amenities', chapter: '01', label: 'Overview' },
      { id: 'amenities-spotlights', chapter: '02', label: 'Highlights' },
      { id: 'amenities-lifestyle', chapter: '03', label: 'Daily Life' },
    ],
  },
  gallery: {
    tone: 'dark',
    items: [
      { id: 'gallery-featured', chapter: '01', label: 'Featured' },
      { id: 'gallery-exhibition', chapter: '02', label: 'Exhibition' },
    ],
  },
  reviews: {
    tone: 'light',
    items: [
      { id: 'reviews-summary', chapter: '01', label: 'Overview' },
      { id: 'reviews-community', chapter: '02', label: 'Spotlight' },
      { id: 'reviews-list', chapter: '03', label: 'Feedback' },
      { id: 'reviews-visit', chapter: '04', label: 'Visit' },
    ],
  },
  contact: {
    tone: 'light',
    items: [
      { id: 'contact', chapter: '01', label: 'Enquiry' },
      { id: 'contact-location', chapter: '02', label: 'Location' },
      { id: 'contact-faq', chapter: '03', label: 'FAQ' },
    ],
  },
};

export type PageRoute =
  | 'home'
  | 'about'
  | 'rooms'
  | 'amenities'
  | 'gallery'
  | 'reviews'
  | 'contact';

export const ROUTE_PATH_MAP: Record<string, PageRoute> = {
  '/': 'home',
  '/home': 'home',
  '/about': 'about',
  '/about-us': 'about',
  '/rooms': 'rooms',
  '/rooms-and-pricing': 'rooms',
  '/accommodation': 'rooms',
  '/amenities': 'amenities',
  '/facilities': 'amenities',
  '/gallery': 'gallery',
  '/photos': 'gallery',
  '/reviews': 'reviews',
  '/testimonials': 'reviews',
  '/contact': 'contact',
  '/contact-us': 'contact',
  '/admissions': 'contact',
};

export const PAGE_TO_PATH: Record<PageRoute, string> = {
  home: '/',
  about: '/about',
  rooms: '/rooms',
  amenities: '/amenities',
  gallery: '/gallery',
  reviews: '/reviews',
  contact: '/contact',
};

interface PageSeoData {
  title: string;
  description: string;
  keywords: string;
  path: string;
}

export const PAGE_SEO_MAP: Record<PageRoute, PageSeoData> = {
  home: {
    title: 'ISHANVI Hostel | Ambegaon Bk, Pune near ISMS Sankalp',
    description:
      'Safe, secure hostel accommodation in Ambegaon Bk, Pune near ISMS Sankalp Business School. Furnished single & sharing rooms, 24/7 security, and Wi-Fi.',
    keywords:
      'Hostel in Ambegaon Pune, Hostel and Accommodation in Pune, Accommodation near ISMS Sankalp Business School, Hostel near Ambegaon Budruk, Student hostel Pune, Working professional hostel Katraj Pune',
    path: '/',
  },
  about: {
    title: 'About Us | ISHANVI Hostel & Accommodation, Ambegaon Pune',
    description:
      'Learn about ISHANVI Hostel & Accommodation near ISMS Sankalp Business School, Ambegaon Bk, Pune, focused on calm, secure, and supportive living.',
    keywords:
      'About ISHANVI Hostel, Hostel Ambegaon Pune background, student accommodation values, safe hostel near ISMS Sankalp, hostel facilities Pune',
    path: '/about',
  },
  rooms: {
    title: 'Rooms & Enquiries | Single & Sharing | ISHANVI Hostel Pune',
    description:
      'Explore Single, Double, and Premium Rooms at ISHANVI Hostel in Ambegaon Bk Pune. Contact us for pricing, current availability, and room details on visit.',
    keywords:
      'Hostel rooms in Ambegaon Pune, Single room hostel Pune, Double sharing hostel near ISMS Sankalp, Premium room hostel, hostel room price Ambegaon',
    path: '/rooms',
  },
  amenities: {
    title: 'Amenities & Facilities | Wi-Fi & Security | ISHANVI Hostel',
    description:
      'Learn about everyday living amenities at ISHANVI Hostel in Ambegaon Pune, including Wi-Fi connectivity, 24/7 security focus, and housekeeping support.',
    keywords:
      'Hostel amenities Pune, hostel with Wi-Fi Ambegaon, secure hostel Ambegaon Bk, student hostel near ISMS Sankalp',
    path: '/amenities',
  },
  gallery: {
    title: 'Photo Gallery | Rooms & Living Spaces | ISHANVI Hostel Pune',
    description:
      'Browse ISHANVI Hostel room views alongside representative concept visuals of living spaces and amenities in Ambegaon Bk, Pune.',
    keywords:
      'Hostel photos Ambegaon Pune, room pictures ISHANVI hostel, hostel gallery Pune, student room photos ISMS Sankalp',
    path: '/gallery',
  },
  reviews: {
    title: 'Resident & Parent Reviews | ISHANVI Hostel Ambegaon Pune',
    description:
      'Read feedback shared by students, parents, and working professionals about ISHANVI Hostel near ISMS Sankalp Business School in Ambegaon Bk, Pune.',
    keywords:
      'Hostel reviews Ambegaon Pune, ISHANVI hostel feedback, student feedback ISMS Sankalp hostel, safe hostel reviews Pune',
    path: '/reviews',
  },
  contact: {
    title: 'Contact & Admissions | ISHANVI Hostel Ambegaon Bk Pune',
    description:
      'Contact ISHANVI Hostel near ISMS Sankalp Business School, Ambegaon Bk, Pune. Call +91 74209 41414 for room details, enquiries, and campus tours.',
    keywords:
      'Contact ISHANVI Hostel, Hostel phone number Ambegaon, hostel address near ISMS Sankalp, book hostel room Pune, admissions desk ISHANVI',
    path: '/contact',
  },
};

/**
 * Determine the active page from the window location pathname or hash.
 */
function resolveLocationState(): { page: PageRoute; isNotFound: boolean } {
  if (typeof window === 'undefined') return { page: 'home', isNotFound: false };

  const pathname =
    window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';

  if (ROUTE_PATH_MAP[pathname]) {
    return { page: ROUTE_PATH_MAP[pathname], isNotFound: false };
  }

  const hash = window.location.hash
    .toLowerCase()
    .split('?')[0]
    .replace(/^#\/?/, '')
    .replace(/\/+$/, '');

  if (hash) {
    const hashPath = `/${hash}`;

    if (ROUTE_PATH_MAP[hashPath]) {
      return { page: ROUTE_PATH_MAP[hashPath], isNotFound: false };
    }
  }

  return { page: 'home', isNotFound: pathname !== '/' };
}

export default function App() {
  const initialRoute = resolveLocationState();
  const [activePage, setActivePage] = useState<PageRoute>(initialRoute.page);
  const [isNotFound, setIsNotFound] = useState<boolean>(initialRoute.isNotFound);

  const [isEnquiryModalOpen, setIsEnquiryModalOpen] =
    useState<boolean>(false);

  const [selectedRoomForEnquiry, setSelectedRoomForEnquiry] =
    useState<string | undefined>(undefined);

  const [routeAnnouncement, setRouteAnnouncement] = useState<string>('');
  const pendingScrollTopRef = useRef<boolean>(false);
  const prefersReducedMotion = useReducedMotion();

  // Cinematic intro plays only once on initial browser session entry.
  const [showLogoIntro, setShowLogoIntro] = useState<boolean>(() => {
    try {
      if (typeof window !== 'undefined') {
        const seen = sessionStorage.getItem('ishanvi_intro_seen');
        return seen !== 'true';
      }
    } catch {
      // Ignore storage errors.
    }

    return false;
  });

  const handleLogoIntroComplete = useCallback(() => {
    setShowLogoIntro(false);

    try {
      sessionStorage.setItem('ishanvi_intro_seen', 'true');
    } catch {
      // Ignore storage errors.
    }
  }, []);

  // Dynamically update SEO metadata for each page.
  useEffect(() => {
    const setMetaTag = (
      attrName: string,
      attrVal: string,
      contentVal: string
    ) => {
      let element = document.querySelector(
        `meta[${attrName}="${attrVal}"]`
      );

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }

      element.setAttribute('content', contentVal);
    };

    if (isNotFound) {
      const notFoundTitle = 'Page Not Found | ISHANVI Hostel';
      const notFoundDesc =
        'The requested page could not be found. Browse rooms, amenities, or contact ISHANVI Hostel near ISMS Sankalp Business School, Ambegaon Bk, Pune.';
      document.title = notFoundTitle;
      setMetaTag('name', 'robots', 'noindex, follow');
      setMetaTag('name', 'description', notFoundDesc);
      setMetaTag('property', 'og:title', notFoundTitle);
      setMetaTag('property', 'og:description', notFoundDesc);
      setMetaTag('name', 'twitter:title', notFoundTitle);
      setMetaTag('name', 'twitter:description', notFoundDesc);
      setRouteAnnouncement('Page not found');
      return;
    }

    const seo = PAGE_SEO_MAP[activePage] || PAGE_SEO_MAP.home;

    document.title = seo.title;
    setMetaTag('name', 'robots', 'index, follow');

    setMetaTag('name', 'description', seo.description);
    setMetaTag('name', 'keywords', seo.keywords);
    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.description);
    setMetaTag('name', 'twitter:title', seo.title);
    setMetaTag('name', 'twitter:description', seo.description);

    const canonicalUrl = `https://ishanvihostel.com${seo.path}`;

    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('name', 'twitter:url', canonicalUrl);

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }

    canonical.setAttribute('href', canonicalUrl);
    setRouteAnnouncement(`Navigated to ${seo.title}`);
  }, [activePage, isNotFound]);

  // Handle browser Back / Forward buttons and URL hash changes.
  useEffect(() => {
    const syncRouteFromLocation = () => {
      const next = resolveLocationState();
      setActivePage(next.page);
      setIsNotFound(next.isNotFound);
    };

    window.addEventListener('popstate', syncRouteFromLocation);
    window.addEventListener('hashchange', syncRouteFromLocation);

    return () => {
      window.removeEventListener('popstate', syncRouteFromLocation);
      window.removeEventListener('hashchange', syncRouteFromLocation);
    };
  }, []);

  // Multi-page navigation handler.
  const handlePageChange = useCallback((target: string) => {
    const normalized =
      target
        .trim()
        .toLowerCase()
        .split('?')[0]
        .replace(/^#/, '')
        .replace(/\/+$/, '') || '/';
    const withLeadingSlash = normalized.startsWith('/')
      ? normalized
      : `/${normalized}`;

    const page: PageRoute =
      ROUTE_PATH_MAP[normalized] ||
      ROUTE_PATH_MAP[withLeadingSlash] ||
      (normalized in PAGE_TO_PATH ? (normalized as PageRoute) : 'home');

    const path = PAGE_TO_PATH[page] || '/';

    try {
      const currentPath =
        window.location.pathname.replace(/\/+$/, '') || '/';
      if (currentPath !== path || window.location.hash) {
        window.history.pushState({ page }, '', path);
      }
    } catch {
      // Ignore history API restrictions in sandboxed origins.
    }

    pendingScrollTopRef.current = true;
    setIsNotFound(false);
    setActivePage((prev) => {
      if (prev === page && !isNotFound) {
        pendingScrollTopRef.current = false;
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
      return page;
    });
  }, [isNotFound, prefersReducedMotion]);

  const handleOpenEnquiry = (roomName?: string) => {
    setSelectedRoomForEnquiry(roomName);
    setIsEnquiryModalOpen(true);
  };

  const handleCloseEnquiry = () => {
    setIsEnquiryModalOpen(false);
    setSelectedRoomForEnquiry(undefined);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#222B25] font-sans selection:bg-[#102A1C] selection:text-[#DFB76C] overflow-x-clip">
        {/* Cinematic Logo Intro Animation */}
        {showLogoIntro && (
          <OpeningLogoIntro onComplete={handleLogoIntroComplete} />
        )}

        {/* Global subtle 35mm film grain & desktop optical vignette */}
        <CinemaAtmosphere />

        {/* Hairline Scroll Progress Bar */}
        <ScrollProgress />

        {/* Top Navigation Bar */}
        <Navbar
          activePage={activePage}
          setActivePage={handlePageChange}
          onOpenEnquiry={handleOpenEnquiry}
        />

        {/* Sticky Chapter Progress Rail on Long Inner Pages (xl+) */}
        {PAGE_CHAPTER_RAILS[activePage] && (
          <ChapterProgressRail
            key={`rail-${activePage}`}
            items={PAGE_CHAPTER_RAILS[activePage]!.items}
            tone={PAGE_CHAPTER_RAILS[activePage]!.tone}
          />
        )}

        {/* Screen-reader live region for SPA route announcements */}
        <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {routeAnnouncement}
        </div>

        <main id="main-content" className="flex-1 focus:outline-none scroll-mt-20" tabIndex={-1}>
          <AnimatePresence
            mode="wait"
            onExitComplete={() => {
              if (pendingScrollTopRef.current) {
                pendingScrollTopRef.current = false;
                window.scrollTo({ top: 0, behavior: 'auto' });
              }
            }}
          >
            <motion.div
              key={activePage}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, clipPath: 'inset(0% 0% 1.2% 0%)' }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8 }
              }
              transition={{
                duration: prefersReducedMotion ? 0.14 : 0.3,
                ease: CURTAIN_EASE,
              }}
              className="relative"
            >
              {/* Subtle Branded Gold Editorial Curtain Sweep on Route Entry */}
              {!prefersReducedMotion && (
                <motion.span
                  key={`sweep-${activePage}`}
                  aria-hidden="true"
                  initial={{ scaleX: 1, opacity: 0.85 }}
                  animate={{ scaleX: 0, opacity: 0 }}
                  transition={{ duration: 0.52, ease: CURTAIN_EASE }}
                  style={{ transformOrigin: 'right center' }}
                  className="pointer-events-none fixed top-0 inset-x-0 h-[3px] z-[60] bg-gradient-to-r from-[#102A1C] via-[#DFB76C] to-[#102A1C]"
                />
              )}

              {/* 404 NOT FOUND VIEW (unknown routes only; prevents soft-404 duplicate Home) */}
              {isNotFound && (
                <section className="w-full py-20 sm:py-28 px-5 sm:px-8 bg-[#FDFBF7] text-center">
                  <div className="max-w-xl mx-auto space-y-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6D2D]">
                      Error 404 · Route Not Found
                    </p>
                    <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#102A1C] tracking-tight">
                      We Couldn&rsquo;t Find That Page
                    </h1>
                    <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                      The address you opened doesn&rsquo;t match a page on ISHANVI Hostel &amp; Accommodation. Use the links below to continue exploring our rooms, amenities, or admissions desk.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => handlePageChange('home')}
                        className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#102A1C] hover:bg-[#1B3B2B] text-[#FDFBF7] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Return Home
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePageChange('rooms')}
                        className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#DFB76C] hover:bg-[#E8C680] text-[#07170E] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Explore Rooms
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePageChange('contact')}
                        className="min-h-[44px] px-6 py-2.5 rounded-full border border-[#102A1C]/25 text-[#102A1C] hover:bg-[#102A1C]/5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Contact Admissions
                      </button>
                    </div>
                  </div>
                </section>
              )}

              {/* PAGE 1: HOME */}
              {!isNotFound && activePage === 'home' && (
                <>
                  <HeroSection
                    onOpenEnquiry={handleOpenEnquiry}
                    onExploreRooms={() => handlePageChange('rooms')}
                  />

                  <AboutSection
                    onLearnMore={() => handlePageChange('about')}
                  />

                  <AmbientGlowBridge from="ivory" to="emerald" />

                  <TheIshanviExperienceInterlude
                    onOpenEnquiry={handleOpenEnquiry}
                  />

                  <HomeResidentProfilesSection
                    onOpenEnquiry={handleOpenEnquiry}
                  />

                  <AmbientGlowBridge from="emerald" to="ivory" />

                  <APlaceToFeelAtHomeBand
                    onExploreRooms={() => handlePageChange('rooms')}
                  />

                  <RoomsSection
                    onOpenEnquiry={handleOpenEnquiry}
                    onViewAllRooms={() => handlePageChange('rooms')}
                    isStandalonePage={false}
                  />

                  <AmenitiesSection isStandalonePage={false} />

                  <HomeLivingExperienceSection />

                  <LifestyleStorySection sectionId="home-daily-life" />

                  <AmbientGlowBridge from="ivory" to="emerald" />

                  <HomeCommunityBand
                    onExploreRooms={() => handlePageChange('rooms')}
                    onOpenEnquiry={handleOpenEnquiry}
                  />

                  <AmbientGlowBridge from="emerald" to="ivory" />

                  <HomeSafetySection
                    onOpenEnquiry={handleOpenEnquiry}
                  />

                  <AmbientGlowBridge from="ivory" to="emerald" />

                  <BrandFilmChapters onOpenEnquiry={handleOpenEnquiry} />

                  <ACloserLookInterlude />

                  <GallerySection
                    onViewAllGallery={() => handlePageChange('gallery')}
                    isStandalonePage={false}
                  />

                  <AmbientGlowBridge from="emerald" to="ivory" />

                  <TestimonialsSection />

                  <BottomCtaSection
                    onOpenEnquiry={handleOpenEnquiry}
                  />

                  <AmbientGlowBridge from="ivory" to="emerald" />

                  <CinematicClosingScene
                    onOpenEnquiry={handleOpenEnquiry}
                  />
                </>
              )}

              {/* PAGE 2: ABOUT US */}
              {activePage === 'about' && (
                <div className="w-full">
                  <PageHeader
                    variant="editorial"
                    breadcrumb="About Us"
                    kicker="OUR STORY & VALUES"
                    title="About ISHANVI"
                    titleAccent="Residence"
                    subtitle="Discover our philosophy of providing a peaceful sanctuary for scholars and professionals in Ambegaon Bk, Pune."
                    imageSrc="/assets/images/supplied_twin_room_wardrobe_enhanced.jpg"
                    imageAlt="Supplied twin-bed room wardrobe and daylight view at ISHANVI Hostel"
                    imagePosition="object-[30%_center]"
                    backdropMotif="arch"
                    onNavigateHome={() => handlePageChange('home')}
                    onOpenEnquiry={handleOpenEnquiry}
                  />

                  <AboutSection
                    onLearnMore={() => handlePageChange('contact')}
                    isStandalonePage={true}
                  />

                  <AmbientGlowBridge from="ivory" to="emerald" />
                  <EditorialInterlude />
                  <AmbientGlowBridge from="emerald" to="ivory" />
                  <ExperiencePillarsSection />

                  <WhyChooseSection
                    onOpenEnquiry={() =>
                      handleOpenEnquiry('Campus Visit')
                    }
                  />

                  <BottomCtaSection
                    onOpenEnquiry={handleOpenEnquiry}
                    centered={true}
                  />
                </div>
              )}

              {/* PAGE 3: ROOMS */}
              {activePage === 'rooms' && (
                <div className="w-full">
                  <PageHeader
                    variant="architectural"
                    breadcrumb="Rooms"
                    kicker="ACCOMMODATION & SPECIFICATIONS"
                    title="Rooms Designed"
                    titleAccent="For Your Comfort"
                    subtitle="Explore Single, Double, and Premium room categories at ISHANVI Hostel in Ambegaon Bk, Pune. Please confirm exact furnishings and specifications during your visit."
                    imageSrc="/assets/images/hero_slide_flyer_clean.jpg"
                    imageAlt="Showcase collage of supplied twin-bed room photographs at ISHANVI Hostel"
                    imagePosition="object-[72%_center]"
                    backdropMotif="grid"
                    onNavigateHome={() => handlePageChange('home')}
                    onOpenEnquiry={handleOpenEnquiry}
                  />

                  <RoomsSection
                    onOpenEnquiry={handleOpenEnquiry}
                    isStandalonePage={true}
                  />

                  <RoomComparisonSection
                    onOpenEnquiry={handleOpenEnquiry}
                  />

                  <BottomCtaSection
                    onOpenEnquiry={handleOpenEnquiry}
                    centered={true}
                  />
                </div>
              )}

              {/* PAGE 4: AMENITIES */}
              {activePage === 'amenities' && (
                <div className="w-full">
                  <PageHeader
                    variant="ivory"
                    breadcrumb="Amenities"
                    kicker="COMFORT IN EVERY DETAIL"
                    title="Comprehensive"
                    titleAccent="Living Amenities"
                    subtitle="Explore everyday living amenities supporting focused study, Wi-Fi connectivity, power backup, and security focus. Confirm specific facilities during your visit."
                    imageSrc="/assets/images/supplied_twin_room_windows_enhanced.jpg"
                    imageAlt="Natural daylight twin-bed room view at ISHANVI Hostel supporting calm daily living"
                    imagePosition="object-center"
                    badge="Supplied Room Photo"
                    backdropMotif="compass"
                    onNavigateHome={() => handlePageChange('home')}
                    onOpenEnquiry={handleOpenEnquiry}
                  />

                  <AmenitiesSection isStandalonePage={true} />
                  <LifestyleStorySection />

                  <BottomCtaSection
                    onOpenEnquiry={handleOpenEnquiry}
                    centered={true}
                  />
                </div>
              )}

              {/* PAGE 5: GALLERY */}
              {activePage === 'gallery' && (
                <div className="w-full">
                  <PageHeader
                    variant="dark-gallery"
                    breadcrumb="Gallery"
                    kicker="IMMERSIVE SPACES"
                    title="A Glimpse"
                    titleAccent="Of Our Spaces"
                    subtitle="Explore supplied ISHANVI twin-bed room views, the disclosed showcase collage, and branded residence overview panels."
                    imageSrc="/assets/images/supplied_twin_room_windows_enhanced.jpg"
                    imageAlt="Supplied twin-bed room windows and natural daylight view at ISHANVI Hostel"
                    imagePosition="object-center"
                    backdropMotif="grid"
                    onNavigateHome={() => handlePageChange('home')}
                    onOpenEnquiry={handleOpenEnquiry}
                  />

                  <GallerySection isStandalonePage={true} />

                  <AmbientGlowBridge from="emerald" to="ivory" />

                  <BottomCtaSection
                    onOpenEnquiry={handleOpenEnquiry}
                    centered={true}
                  />
                </div>
              )}

              {/* PAGE 6: REVIEWS */}
              {activePage === 'reviews' && (
                <div className="w-full">
                  <PageHeader
                    variant="masthead"
                    breadcrumb="Reviews"
                    kicker="RESIDENT VOICES & PARENT REVIEWS"
                    title="What Our Residents"
                    titleAccent="& Parents Say"
                    subtitle="Feedback and experiences shared by students, working professionals, and parents regarding ISHANVI Hostel."
                    imageSrc="/assets/images/supplied_twin_room_wardrobe_enhanced.jpg"
                    imageAlt="Supplied twin-bed room interior with wooden wardrobe at ISHANVI Hostel Ambegaon Bk Pune"
                    imagePosition="object-[30%_center]"
                    badge="Supplied Room Photo"
                    backdropMotif="arch"
                    onNavigateHome={() => handlePageChange('home')}
                    onOpenEnquiry={handleOpenEnquiry}
                  />

                  <ReviewsPageSection
                    onOpenEnquiry={handleOpenEnquiry}
                  />

                  <BottomCtaSection
                    onOpenEnquiry={handleOpenEnquiry}
                    centered={true}
                  />
                </div>
              )}

              {/* PAGE 7: CONTACT US */}
              {activePage === 'contact' && (
                <div className="w-full">
                  <PageHeader
                    variant="concierge"
                    breadcrumb="Contact Us"
                    kicker="REACH OUT DIRECTLY"
                    title="Contact &"
                    titleAccent="Admissions Desk"
                    subtitle="We welcome prospective residents and parents for room tours, pricing details, and admissions assistance near ISMS Sankalp."
                    imageSrc="/assets/images/hero_slide_flyer_clean.jpg"
                    imageAlt="Showcase collage of supplied twin-bed room views at ISHANVI Hostel Ambegaon Bk Pune"
                    imagePosition="object-[76%_58%]"
                    backdropMotif="compass"
                    onNavigateHome={() => handlePageChange('home')}
                    onOpenEnquiry={handleOpenEnquiry}
                  />

                  <ContactSection
                    initialRoom={selectedRoomForEnquiry}
                    isStandalonePage={true}
                  />

                  <LocationSection />

                  <FaqSection
                    onOpenEnquiry={handleOpenEnquiry}
                  />

                  <BottomCtaSection
                    onOpenEnquiry={handleOpenEnquiry}
                    centered={true}
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Global Footer */}
        <Footer
          onNavClick={handlePageChange}
          onOpenEnquiry={handleOpenEnquiry}
        />

        {/* Floating WhatsApp Action Widget
            Hidden on Contact page and while Enquiry Modal is open. */}
        {activePage !== 'contact' && !isEnquiryModalOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.4,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-30"
            style={{
              paddingBottom: 'env(safe-area-inset-bottom)',
            }}
          >
            <motion.a
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.94 }}
              href={`https://wa.me/${HOSTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Hello ISHANVI Hostel, I would like to inquire about room availability.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp with ISHANVI Hostel (${HOSTEL_INFO.phonePrimary}), opens in a new tab`}
              className="w-12 h-12 rounded-full bg-[#15803D] hover:bg-[#166534] text-white flex items-center justify-center shadow-2xl transition-all hover:shadow-[0_10px_28px_rgba(21,128,61,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#102A1C] focus-visible:ring-offset-2"
              title={`Chat on WhatsApp (${HOSTEL_INFO.phonePrimary})`}
            >
              <MessageCircle aria-hidden="true" className="w-6 h-6 fill-white text-[#15803D]" />
            </motion.a>
          </motion.div>
        )}

        {/* Booking & Enquiry Modal */}
        <EnquiryModal
          isOpen={isEnquiryModalOpen}
          onClose={handleCloseEnquiry}
          initialRoom={selectedRoomForEnquiry}
        />
      </div>
    </MotionConfig>
  );
}

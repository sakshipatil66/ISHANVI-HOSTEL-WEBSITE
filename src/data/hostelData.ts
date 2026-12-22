/**
 * ISHANVI Hostel & Accommodation - Residence Data
 */

export interface RoomItem {
  id: string;
  name: string;
  category: 'single' | 'sharing' | 'premium';
  kicker: string;
  tagline: string;
  priceNote: string;
  image: string;
  authenticImage?: string;
  iconType: 'bed' | 'users' | 'crown';
  description: string;
  highlights: string[];
  dimensions: string;
  occupancy: string;
  bathroom: string;
  furnishings: string[];
  badge?: string;
}

export interface AmenityItem {
  id: string;
  title: string;
  iconName: string;
  description: string;
  category?: 'daily' | 'study' | 'wellness' | 'security';
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  institution?: string;
  quote: string;
  rating: number;
  roomType?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export const HOSTEL_INFO = {
  name: 'ISHANVI',
  fullName: 'ISHANVI HOSTEL & ACCOMMODATION',
  logoUrl: '/assets/aistudio/WhatsApp_Image_2026-11-05_at_11.09.48_AM_ffe35bd4.jpeg',
  bannerUrl: '/assets/images/hero_slide_flyer_clean.jpg',
  tagline: 'SAFE STAY  |  BETTER LIVING  |  BRIGHTER TOMORROW',
  heroKicker: 'A SAFE PLACE FOR A BRIGHTER TOMORROW',
  heroTitle: 'Premium Hostel & Accommodation',
  heroSubtitle: 'Comfortable Living  |  Safe Environment  |  Brighter Future',
  phonePrimary: '+91 74209 41414',
  phoneSecondary: '+91 74209 41414',
  whatsappNumber: '917420941414',
  email: 'enquiry@ishanvihostel.com',
  address: 'Near ISMS Sankalp Business School, Ambegaon Bk, Pune - 411066',
  googleMapsUrl: 'https://maps.google.com/?q=Near+ISMS+Sankalp+Business+School,+Ambegaon+Bk,+Pune+-+411066',
  visitingHours: '9:00 AM – 8:00 PM (Every Day)',
  gateCurfew: '10:00 PM (Extension with prior warden intimation)',
};

export const ROOMS_DATA: RoomItem[] = [
  {
    id: 'single-room',
    name: 'Single Room',
    category: 'single',
    kicker: 'PRIVACY & PEACE',
    tagline: 'Privacy & Peace',
    priceNote: 'Enquire for pricing · Contact us for availability',
    image: '/assets/images/room_single_auth.jpg',
    authenticImage: '/assets/images/room_single_auth.jpg',
    iconType: 'bed',
    description: 'A private room for focused study or work, with a desk, storage and a cosy bed.',
    dimensions: 'Confirm on visit',
    occupancy: '1 Resident (Private)',
    bathroom: 'Confirm on visit',
    furnishings: [
      'Single bed with mattress',
      'Study desk and chair (confirm layout on visit)',
      'Wooden wardrobe storage',
      'Ceiling fan and daylight window',
    ],
    highlights: [
      'Private personal bedroom option',
      'Study desk and storage space',
      'Wooden wardrobe unit',
      'Wi-Fi access and ceiling fan ventilation',
      'Window with curtains for natural daylight',
    ],
  },
  {
    id: 'sharing-room',
    name: 'Double / Sharing Room',
    category: 'sharing',
    kicker: 'COMFORT WITH COMPANIONSHIP',
    tagline: 'Comfort with Companionship',
    priceNote: 'Enquire for pricing · Contact us for availability',
    image: '/assets/images/room_double_auth_clean.jpg',
    authenticImage: '/assets/images/room_double_auth_clean.jpg',
    iconType: 'users',
    description: 'A friendly shared room with individual beds and space for everyone.',
    dimensions: 'Confirm on visit',
    occupancy: '2 Residents (Twin Sharing)',
    bathroom: 'Confirm on visit',
    furnishings: [
      '2 Individual single beds with linens',
      'Study space (confirm desk setup on visit)',
      'Wardrobe storage (confirm layout on visit)',
      'Electrical points for daily use',
      'Practical twin-sharing room layout',
    ],
    highlights: [
      'Individual single beds in a shared layout',
      'Wardrobe storage space for residents',
      'Room setup suited for study and rest',
      'Housekeeping support (confirm schedule on visit)',
      'Clean and well-ventilated living environment',
    ],
  },
  {
    id: 'premium-room',
    name: 'Premium Room',
    category: 'premium',
    kicker: 'EXTRA COMFORT & SPACE',
    tagline: 'Extra Comfort & Space',
    priceNote: 'Enquire for pricing · Contact us for availability',
    image: '/assets/images/room_premium_suite_1793879541092.jpg',
    badge: 'Illustrative Preview',
    iconType: 'crown',
    description: 'An upgraded comfort room category — please confirm exact layout, space, and furnishings during your visit.',
    dimensions: 'Confirm on visit',
    occupancy: 'Confirm on visit',
    bathroom: 'Confirm on visit',
    furnishings: [
      'Comfortable bed with bedding',
      'Workstation setup (confirm furnishings on visit)',
      'Spacious wardrobe storage',
      'Extra space (confirm room layout on visit)',
      'Well-ventilated room (confirm window/layout on visit)',
    ],
    highlights: [
      'Spacious room category option',
      'Wooden cupboard storage',
      'Ideal for residents seeking extra comfort and space',
      'Natural light and airflow (confirm specific unit on visit)',
      'Utilities, housekeeping, and Wi-Fi — confirm inclusions on visit',
    ],
  },
];

export const FLOATING_FEATURES = [
  { title: 'Comfortable Rooms', icon: 'Bed' },
  { title: 'Wi-Fi Connectivity', icon: 'Wifi' },
  { title: 'Study Lounge', icon: 'BookOpen' },
  { title: '24/7 Security', icon: 'Shield' },
  { title: 'Supportive Community', icon: 'Users' },
  { title: 'Prime Location', icon: 'MapPin' },
];

export const AMENITIES_LIST: AmenityItem[] = [
  {
    id: 'wifi',
    title: 'Wi-Fi Connectivity',
    iconName: 'Wifi',
    description: 'Wi-Fi connectivity available across living areas; confirm plan details during your visit.',
    category: 'study',
  },
  {
    id: 'security',
    title: '24/7 Security',
    iconName: 'Shield',
    description: 'Round-the-clock security focus with gate control and warden support. Confirm camera coverage on visit.',
    category: 'security',
  },
  {
    id: 'laundry',
    title: 'Laundry Support',
    iconName: 'Shirt',
    description: 'Please confirm available laundry arrangements and washing support during your visit.',
    category: 'daily',
  },
  {
    id: 'lounge',
    title: 'Common Lounge',
    iconName: 'Sofa',
    description: 'Community living concept — please confirm shared lounge availability during your visit.',
    category: 'wellness',
  },
  {
    id: 'study',
    title: 'Study Environment',
    iconName: 'BookOpen',
    description: 'Quiet spaces suited for focused reading. Confirm dedicated study room availability on visit.',
    category: 'study',
  },
  {
    id: 'fitness',
    title: 'Wellness & Recreation',
    iconName: 'Dumbbell',
    description: 'Illustrative preview — please confirm available fitness or recreation facilities during your visit.',
    category: 'wellness',
  },
  {
    id: 'location',
    title: 'Prime Location',
    iconName: 'MapPin',
    description: 'Near ISMS Sankalp Business School in Ambegaon Bk with access to local transit.',
    category: 'daily',
  },
];

export const ISHANVI_EXPERIENCE_PILLARS = [
  {
    number: '01',
    title: 'Calm Study-Friendly Environment',
    description:
      'A thoughtfully planned residential environment designed to support quiet study routines. Please confirm quiet hours and study-space arrangements during your visit.',
    icon: 'BookOpen',
  },
  {
    number: '02',
    title: 'Cleanliness & Housekeeping Support',
    description:
      'Housekeeping arrangements and cleaning schedules for rooms and shared areas can be confirmed with the team during your visit.',
    icon: 'Sparkles',
  },
  {
    number: '03',
    title: 'Complete Parent Peace of Mind',
    description:
      '24/7 security focus, gate entry protocols, and accessible warden support help give parents peace of mind.',
    icon: 'ShieldCheck',
  },
  {
    number: '04',
    title: 'Practical Everyday Living',
    description:
      'Wi-Fi connectivity, power backup support, and housekeeping assistance designed to simplify daily routines. Confirm specifics during your visit.',
    icon: 'Zap',
  },
];

export const DAILY_LIFESTYLE_TIMELINE: Array<{
  time: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
  badge?: string;
}> = [
  {
    time: '07:30 AM',
    title: 'Fresh Morning Start & Quiet Prep',
    subtitle: 'Natural daylight, clean surroundings, and calm routines',
    description:
      'Wake up refreshed in your ventilated room. Get ready smoothly and prepare for classes at ISMS Sankalp or your workplace.',
    image: '/assets/images/room_single_auth.jpg',
    tag: 'Morning Ritual',
  },
  {
    time: '11:00 AM',
    title: 'Deep Work & Silent Study Sessions',
    subtitle: 'Quiet environment with Wi-Fi connectivity',
    description:
      'Whether preparing for exams or attending online college lectures, enjoy a calm environment for study. Confirm dedicated study room availability during your visit.',
    image: '/assets/images/amenity_study_lounge_1793879542441.jpg',
    tag: 'Peak Productivity',
    badge: 'Illustrative Concept',
  },
  {
    time: '05:30 PM',
    title: 'Evening Unwind & Community Connection',
    subtitle: 'Relaxation and community time after classes',
    description:
      'Unwind after intensive classes and connect with fellow residents. Please confirm available common areas during your visit.',
    image: '/assets/images/community_terrace_hd_1793946912508.jpg',
    tag: 'Social Balance',
    badge: 'Illustrative Concept',
  },
  {
    time: '10:30 PM',
    title: 'Safe, Restful Night Hours',
    subtitle: 'Evening gate timings and peaceful quiet hours',
    description:
      'Quiet hours take effect. With night security focus and warden support, residents can rest peacefully for the day ahead.',
    image: '/assets/images/room_premium_suite_1793879541092.jpg',
    tag: 'Rest & Security',
    badge: 'Illustrative Concept',
  },
];

export const WHY_CHOOSE_ISHANVI = [
  {
    title: 'Close to ISMS Sankalp',
    desc: 'Conveniently located near ISMS Sankalp Business School, helping reduce daily commute time and travel stress.',
  },
  {
    title: 'Clear Fee Structure',
    desc: 'Transparent pricing shared upfront during enquiry. Confirm included utilities and services during your visit.',
  },
  {
    title: 'Parent-Friendly Support',
    desc: 'Direct warden helpline and clear gate entry guidelines. Please confirm visiting arrangements on visit.',
  },
  {
    title: 'Clean Living Standards',
    desc: 'Regular housekeeping support to maintain clean rooms and corridors. Confirm schedules during your visit.',
  },
  {
    title: 'Supportive Student Community',
    desc: 'Surrounded by serious scholars and young professionals striving towards bright career goals.',
  },
  {
    title: 'Maintenance Support',
    desc: 'Report electrical, plumbing, or Wi-Fi issues directly to on-site management for prompt assistance.',
  },
];

export interface GalleryPhotoItem {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
  objectPosition?: string;
  badge?: string;
}

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: 'single-room-view',
    title: 'Single Room',
    category: 'rooms',
    image: '/assets/images/room_single_auth.jpg',
    caption: 'Single room view with wooden wardrobe, study desk, and daylight window — confirm furnishings on visit',
  },
  {
    id: 'double-room-view',
    title: 'Double / Sharing Room',
    category: 'rooms',
    image: '/assets/images/room_double_auth_clean.jpg',
    caption: 'Twin sharing room view with individual beds and wardrobe storage — confirm exact layout on visit',
  },
  {
    id: 'premium-room-preview',
    title: 'Premium Room Preview',
    category: 'rooms',
    image: '/assets/images/room_premium_suite_1793879541092.jpg',
    caption: 'Illustrative preview of an upgraded room category with study desk, balcony view, and warm lighting — confirm exact unit on visit',
    badge: 'Illustrative Preview',
  },
  {
    id: 'ishanvi-overview-showcase',
    title: 'ISHANVI Overview Showcase',
    category: 'campus',
    image: '/assets/images/hero_slide_flyer_clean.jpg',
    caption: 'ISHANVI promotional visual highlighting room views and student accommodation',
    objectPosition: 'object-[70%_center]',
  },
  {
    id: 'twin-study-room-concept',
    title: 'Twin Room with Study Desks',
    category: 'rooms',
    image: '/assets/images/room_double_sharing_1793879541459.jpg',
    caption: 'Illustrative twin-sharing study layout — please confirm actual desk setup during your campus visit',
    badge: 'Illustrative Concept',
  },
  {
    id: 'study-lounge-concept',
    title: 'Quiet Study Lounge Concept',
    category: 'study',
    image: '/assets/images/amenity_study_lounge_1793879542441.jpg',
    caption: 'Illustrative reading and study environment visual — confirm dedicated study room availability on visit',
    badge: 'Illustrative Concept',
  },
  {
    id: 'study-bedroom-concept',
    title: 'Focused Study Space Concept',
    category: 'study',
    image: '/assets/images/about_room_hd_1793946868308.jpg',
    caption: 'Illustrative warm bedroom and desk concept representing calm academic living',
    badge: 'Illustrative Concept',
  },
  {
    id: 'recreation-lounge-concept',
    title: 'Common Lounge Concept',
    category: 'amenities',
    image: '/assets/images/amenity_recreation_hub_1793879542921.jpg',
    caption: 'Illustrative community lounge visual — please confirm available common areas during your visit',
    badge: 'Illustrative Concept',
  },
  {
    id: 'fitness-wellness-concept',
    title: 'Wellness & Fitness Concept',
    category: 'amenities',
    image: '/assets/images/amenity_fitness_hd_1793946898388.jpg',
    caption: 'Illustrative wellness area visual — confirm available fitness or recreation facilities during your visit',
    badge: 'Illustrative Concept',
  },
  {
    id: 'student-living-concept',
    title: 'Student Living Concept',
    category: 'campus',
    image: '/assets/images/hero_student_clean_hd.jpg',
    caption: 'Illustrative student welcome visual representing accommodation near ISMS Sankalp, Ambegaon Bk',
    objectPosition: 'object-[50%_22%]',
    badge: 'Illustrative Concept',
  },
  {
    id: 'community-terrace-concept',
    title: 'Evening Terrace Concept',
    category: 'campus',
    image: '/assets/images/community_terrace_hd_1793946912508.jpg',
    caption: 'Illustrative evening community gathering concept — confirm outdoor spaces on visit',
    badge: 'Illustrative Concept',
  },
  {
    id: 'exterior-facade-concept',
    title: 'Residence Exterior Concept',
    category: 'campus',
    image: '/assets/images/hero_ishanvi_facade_1793879538556.jpg',
    caption: 'Illustrative architectural concept render only — visit in person to view the actual Ambegaon Bk property',
    badge: 'Illustrative Concept',
  },
];

export const TESTIMONIALS_LIST: TestimonialItem[] = [
  {
    id: 't-1',
    author: 'Riya S.',
    role: 'Student',
    institution: 'ISMS Sankalp Business School',
    quote: 'A very safe and comfortable place with great facilities. Feels like home!',
    rating: 5,
    roomType: 'Student',
  },
  {
    id: 't-2',
    author: 'Aakiv K.',
    role: 'Working Professional',
    institution: 'Working Professional, Pune',
    quote: 'Clean rooms, well-maintained spaces and a friendly environment. Highly recommended!',
    rating: 5,
    roomType: 'Working Professional',
  },
  {
    id: 't-3',
    author: 'Neha P.',
    role: 'Student',
    institution: 'Undergraduate Scholar',
    quote: "The best hostel experience I've had so far. Great community!",
    rating: 5,
    roomType: 'Student',
  },
  {
    id: 't-4',
    author: 'Suresh Patil',
    role: 'Parent',
    institution: 'Parent of MBA Scholar',
    quote: 'As parents living outside Pune, ISHANVI gave us 100% peace of mind. The warden is always reachable, CCTV surveillance is strictly monitored, and security is truly top-notch.',
    rating: 5,
    roomType: 'Single Room',
  },
  {
    id: 't-5',
    author: 'Rohan Deshmukh',
    role: 'Student',
    institution: 'Engineering Aspirant',
    quote: 'The silent study lounge is a game-changer. Late-night study sessions without disturbance helped me focus on my gate exam preparations. Daily housekeeping keeps everything spotless.',
    rating: 5,
    roomType: 'Double / Sharing Room',
  },
  {
    id: 't-6',
    author: 'Sunita Kulkarni',
    role: 'Parent',
    institution: 'Parent of Resident',
    quote: 'We visited 5 different hostels in Ambegaon Bk before choosing ISHANVI. The cleanliness of the rooms and the polite behavior of the staff made our choice completely clear.',
    rating: 5,
    roomType: 'Premium Room',
  },
];

export const FAQS_DATA: FaqItem[] = [
  {
    question: 'Where is ISHANVI Hostel located in Pune?',
    answer: 'We are situated Near ISMS Sankalp Business School, Ambegaon Bk, Pune - 411066. It is a peaceful, student-friendly institutional neighborhood with immediate access to bus stops, supermarkets, Katraj Chowk, and colleges.',
    category: 'location',
  },
  {
    question: 'What room types are available for booking?',
    answer: 'We offer three room categories: Single Rooms (Privacy & Peace), Double / Sharing Rooms (Comfort with Companionship), and Premium Rooms (Extra Comfort & Space). Please confirm exact furnishings, room dimensions, and availability during your visit.',
    category: 'rooms',
  },
  {
    question: 'What security measures are in place for resident safety?',
    answer: 'Safety is a key priority. We maintain 24/7 security focus, gate entry protocols, and warden support. Please confirm current CCTV and visitor register arrangements during your campus visit.',
    category: 'security',
  },
  {
    question: 'What are the gate timings and curfew policy?',
    answer: 'Standard gate closing time is 10:00 PM for resident safety and a calm study environment. Students attending late classes or evening study can coordinate extensions with prior intimation to the warden.',
    category: 'security',
  },
  {
    question: 'What documents are required for admission?',
    answer: 'For smooth admission, please bring: 1. Government Photo ID (Aadhaar Card / Passport), 2. College ID Card or Company Offer Letter / Work ID, 3. Two passport-size photographs, and 4. Emergency contact details of parents/guardians.',
    category: 'admission',
  },
  {
    question: 'Is there power backup and Wi-Fi for studies?',
    answer: 'Wi-Fi connectivity and power backup support are available. Please confirm bandwidth, coverage, and exact backup scope during your campus visit.',
    category: 'amenities',
  },
  {
    question: 'How is laundry and room housekeeping managed?',
    answer: 'Regular housekeeping is maintained for common areas and rooms. Please confirm cleaning schedules and available laundry arrangements during your visit.',
    category: 'amenities',
  },
  {
    question: 'How do I enquire about pricing and reserve a room?',
    answer: 'You can prepare your enquiry details locally in your browser using the "Enquire Now" button and then continue through WhatsApp at +91 74209 41414 or call us directly to reach admissions and schedule a property tour.',
    category: 'admission',
  },
  {
    question: 'Can parents visit residents at the hostel?',
    answer: 'Yes! Parents and authorized guardians are welcome during visiting hours (9:00 AM to 8:00 PM every day). Please contact the warden in advance to arrange your visit.',
    category: 'admission',
  },
];

export const NEARBY_CONNECTIVITY = [
  { name: 'ISMS Sankalp Business School', distance: 'Nearby', time: 'Short distance', type: 'education' },
  { name: 'Ambegaon Main Bus Stop', distance: 'Nearby', time: 'Local transit access', type: 'transit' },
  { name: 'Supermarket & Pharmacy Store', distance: 'Nearby', time: 'Daily essentials nearby', type: 'convenience' },
  { name: 'Katraj Chowk Transit Hub', distance: 'Short distance', time: 'Regional transit hub', type: 'transit' },
  { name: 'Sinhgad Technical Education Campus', distance: 'Nearby', time: 'Accessible via local transit', type: 'education' },
  { name: 'Multi-Specialty Hospital', distance: 'Nearby', time: 'Medical access nearby', type: 'health' },
];

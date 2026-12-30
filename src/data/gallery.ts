export type GalleryCategory = 'all' | 'exterior' | 'interior' | 'night';

export interface GalleryPhoto {
  id: string;
  src: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: { en: string; ta: string };
  caption: { en: string; ta: string };
  alt: string;
  featured?: boolean;
  span?: 'wide' | 'normal';
}

export const BRAND_ASSETS = {
  logoBannerTransparent: '/assets/dk/logo-banner-transparent.png',
  logoBannerDark: '/assets/dk/logo-banner-dark.png',
  logoWordmarkCompact: '/assets/dk/logo-wordmark-compact.png',
  logoBanner: '/assets/dk/logo-banner.png',
  logoArniMark: '/assets/dk/logo-arni-mark.png',
  heroVehicle: '/assets/dk/traveller-front-left.jpg',
  travellerCutout: '/assets/dk/traveller-cutout.png',
  vehicleFrontRight: '/assets/dk/traveller-front-right.jpg',
  vehicleInteriorWide: '/assets/dk/traveller-interior-wide.jpg',
} as const;

export const VEHICLE_SHOWCASE_PHOTOS: GalleryPhoto[] = [
  {
    id: 'front-left',
    src: '/assets/dk/traveller-front-left.jpg',
    category: 'exterior',
    title: { en: 'Front Exterior View', ta: 'முன்புறத் தோற்றம்' },
    caption: {
      en: 'Force Traveller AC (TN.97.D.7725) with DK Travels windshield branding',
      ta: 'DK Travels முகப்புப் பலகையுடன் கூடிய Force Traveller AC (TN.97.D.7725)',
    },
    alt: 'DK Travels Force Traveller AC TN.97.D.7725 front-left exterior view',
    featured: true,
    span: 'wide',
  },
  {
    id: 'interior-wide',
    src: '/assets/dk/traveller-interior-wide.jpg',
    category: 'interior',
    title: { en: 'Interior Seating & AC Cabin', ta: 'உட்புற இருக்கைகள் & ஏசி வசதி' },
    caption: {
      en: 'Quilted brown-and-cream seats with contoured headrests, curtains, overhead racks and ambient ceiling lighting',
      ta: 'மென்மையான இருக்கைகள், தலைத்தாங்கிகள், திரைச்சீலைகள், லக்கேஜ் ரேக் மற்றும் வண்ண விளக்குகள்',
    },
    alt: 'Inside DK Travels Force Traveller showing quilted passenger seats, curtains, AC vents and ambient LED ceiling lighting',
    featured: true,
    span: 'wide',
  },
  {
    id: 'front-right',
    src: '/assets/dk/traveller-front-right.jpg',
    category: 'exterior',
    title: { en: 'Side Exterior Profile', ta: 'பக்கவாட்டுத் தோற்றம்' },
    caption: {
      en: 'High-roof white Force Traveller body with full side windows and privacy curtains',
      ta: 'உயரமான கூரை, பக்கவாட்டு ஜன்னல்கள் மற்றும் திரைச்சீலைகளுடன் கூடிய வெள்ளை Force Traveller',
    },
    alt: 'DK Travels Force Traveller front-right side exterior view',
    featured: true,
  },
  {
    id: 'rear-left',
    src: '/assets/dk/traveller-rear-left.jpg',
    category: 'exterior',
    title: { en: 'Rear-Side Angle', ta: 'பின்-பக்கவாட்டுத் தோற்றம்' },
    caption: {
      en: 'Rear-left perspective highlighting full cabin length and stainless rear bumper',
      ta: 'வாகனத்தின் நீளமான அமைப்பு மற்றும் ஸ்டெயின்லெஸ் ஸ்டீல் பின் பம்பர் தோற்றம்',
    },
    alt: 'DK Travels Force Traveller rear-left three-quarter exterior view',
    featured: true,
  },
  {
    id: 'rear-straight',
    src: '/assets/dk/traveller-rear-straight.jpg',
    category: 'exterior',
    title: { en: 'Rear Exterior View', ta: 'பின்புறத் தோற்றம்' },
    caption: {
      en: 'Rear double doors with stainless steel ladders and DK Travels Arani markings',
      ta: 'DK Travels ஆரணி அடையாளம் மற்றும் ஸ்டெயின்லெஸ் ஏணியுடன் கூடிய பின்புறக் கதவுகள்',
    },
    alt: 'Straight rear exterior view of DK Travels Force Traveller TN.97.D.7725',
    featured: true,
  },
  {
    id: 'cabin-front',
    src: '/assets/dk/traveller-cabin-front.jpg',
    category: 'interior',
    title: { en: 'Driver Cockpit & Overhead Audio', ta: 'ஓட்டுநர் பகுதி & ஆடியோ அமைப்பு' },
    caption: {
      en: 'View from the front dashboard showing speakers, ceiling lighting and passenger seating behind',
      ta: 'ஓட்டுநர் பகுதியிலிருந்து தெரியும் ஒலிப்பெருக்கிகள், கூரை விளக்குகள் மற்றும் இருக்கைகள்',
    },
    alt: 'Dashboard perspective inside DK Travels Force Traveller showing speakers and quilted passenger seats',
    featured: true,
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  ...VEHICLE_SHOWCASE_PHOTOS,
  {
    id: 'rear-right',
    src: '/assets/dk/traveller-rear-right.jpg',
    category: 'exterior',
    title: { en: 'Right-Rear Perspective', ta: 'வலது பின்புறத் தோற்றம்' },
    caption: {
      en: 'Full right-hand view of the Force Traveller Super (12+1 Maxicab)',
      ta: 'Force Traveller Super (12+1 மேக்சிகேப்) வலது பக்க முழுத் தோற்றம்',
    },
    alt: 'DK Travels Force Traveller rear-right exterior photograph',
  },
  {
    id: 'rear-detail',
    src: '/assets/dk/traveller-rear-detail.jpg',
    category: 'exterior',
    title: { en: 'Rear Roof & Window Artwork', ta: 'பின்புற கூரை & ஜன்னல் வடிவமைப்பு' },
    caption: {
      en: 'Close-up of the rear roof spoiler and DK Travels Arani rear decals',
      ta: 'பின்புற கூரை வடிவமைப்பு மற்றும் DK Travels ஆரணி ஸ்டிக்கர் விவரங்கள்',
    },
    alt: 'Close-up of rear roof spoiler and DK Travels window decals',
  },
  {
    id: 'rear-night',
    src: '/assets/dk/traveller-rear-night.jpg',
    category: 'night',
    title: { en: 'Evening Exterior Lighting', ta: 'இரவு நேர வெளிப்புற விளக்குகள்' },
    caption: {
      en: 'Nighttime rear view with cabin blue ambient illumination visible through curtains',
      ta: 'திரைச்சீலை வழியே ஒளிரும் நீல நிற உட்புற விளக்குகளுடன் இரவு நேரப் பின்புறத் தோற்றம்',
    },
    alt: 'Nighttime rear view of DK Travels Force Traveller illuminated inside a garage',
  },
  {
    id: 'roof-night',
    src: '/assets/dk/traveller-roof-night.jpg',
    category: 'night',
    title: { en: 'Illuminated Roof Accent', ta: 'இரவு நேர கூரை அலங்கார விளக்கு' },
    caption: {
      en: 'Evening illumination along the rear roof spoiler for unmistakable visibility',
      ta: 'இரவுப் பயணங்களில் தனித்துவமாகத் தெரியும் பின்புற கூரை விளக்கு அமைப்பு',
    },
    alt: 'Illuminated rear roof spoiler on DK Travels Force Traveller at night',
  },
];

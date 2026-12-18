export interface BrandPartnerLogo {
  src: string;
  alt: string;
}

export interface GlimpseSector {
  title: string;
  description: string;
  iconClass: string;
  iconBgClass: string;
  brands: string[];
}

export const SITE_INFO = {
  companyName: 'Techbizz Integrators Private Limited',
  shortName: 'Techbizz Integrators',
  tagline: 'Techbizz: Illuminating Security and Display Excellence since 2013.',
  phone: '0120 421 3799',
  phoneHref: 'tel:01204213799',
  mobile: '+91 9910895095',
  mobileHref: 'tel:+919910895095',
  hrPhone: '+91 78386 66145',
  hrEmail: 'hr@techbizzintegrators.com',
  infoEmail: 'info@techbizzintegrators.com',
  salesEmail: 'sales@techbizzintegrators.com',
  regdOffice: '2007, SECTOR 16 A, VASUNDHRA, GHAZIABAD, UP – 201012',
  worksAddress: 'PLOT NO-1250, Gali No-11, Rajeev Colony, SAHIBABAD, UP – 201001',
  whatsappDefaultUrl:
    'https://wa.me/919910895095?text=Hello%20Techbizz%20Integrators,%20I%20am%20interested%20in%20an%20LED%20Display%20/%20CCTV%20Solution.',
  whatsappCollageUrl:
    'https://wa.me/919910895095?text=Hello%20Techbizz%20Integrators,%20I%20saw%20your%20clients%20collage%20and%20would%20like%20to%20discuss%20a%20project.',
  social: {
    instagram: 'https://www.instagram.com/thinktechbizz/#',
    linkedin: 'https://www.linkedin.com/company/106279888/admin/dashboard/',
    youtube: 'https://www.youtube.com/@TechbizzIndiaofficial',
  },
} as const;

export const CLIENT_PARTNER_LOGOS: BrandPartnerLogo[] = [
  { src: '/assets/img/cl1.jpeg', alt: 'Client 1' },
  { src: '/assets/img/cl2.jpg', alt: 'Client 2' },
  { src: '/assets/img/cl3.png', alt: 'Client 3' },
  { src: '/assets/img/delhiscrop1.png', alt: 'Client 4' },
  { src: '/assets/img/cl5.png', alt: 'Client 5' },
  { src: '/assets/img/cl7.webp', alt: 'Client 7' },
  { src: '/assets/img/cl8.webp', alt: 'Client 8' },
  { src: '/assets/img/cl9.png', alt: 'Client 9' },
  { src: '/assets/img/cl10.png', alt: 'Client 10' },
  { src: '/assets/img/orralogonew.jpg', alt: 'Client 11' },
  { src: '/assets/img/janam.png', alt: 'Client 12' },
  { src: '/assets/img/bmw logo.webp', alt: 'Client 13' },
  { src: '/assets/img/republicbharatlogo.png', alt: 'Client 14' },
  { src: '/assets/img/citroen-logo-2009.jpg', alt: 'Client 15' },
  { src: '/assets/img/aclogo.jpg', alt: 'Client 16' },
  { src: '/assets/img/unnamed (1).png', alt: 'Client 18' },
  { src: '/assets/img/vlcc-franchise-logo.webp', alt: 'Client 19' },
  { src: '/assets/img/vasundhara logo.jpeg', alt: 'Client 20' },
  { src: '/assets/img/nippon mutual fund.jpg', alt: 'Client 21' },
  { src: '/assets/img/unimoni_ae_logo.jpeg', alt: 'Client 22' },
  { src: '/assets/img/akg college logo.jpeg', alt: 'Client 23' },
  { src: '/assets/img/zomato_logo.png', alt: 'Client 24' },
];

export const GLIMPSE_SECTORS: GlimpseSector[] = [
  {
    title: 'Media & Broadcast',
    description:
      'Zero-flicker 7,680Hz newsroom studio video walls with camera-friendly calibrations.',
    iconClass: 'ri-tv-2-line',
    iconBgClass: 'icon-rose',
    brands: ['Republic Bharat', 'Sakshi TV', 'ABP News', 'Times Now', 'Zee'],
  },
  {
    title: 'Banking & Corporate',
    description:
      'Executive boardrooms, command centers, and digital branch customer touchpoints.',
    iconClass: 'ri-bank-line',
    iconBgClass: 'icon-cyan',
    brands: ['IDFC FIRST Bank', 'ICICI Bank', 'Bank of Baroda', 'Deloitte', 'McKinsey'],
  },
  {
    title: 'Transit & Infra',
    description:
      'Heavy-duty outdoor DOOH screens and 24/7 public transit passenger information displays.',
    iconClass: 'ri-subway-line',
    iconBgClass: 'icon-amber',
    brands: ['Delhi Metro', 'GMR Group', 'Adani', 'Hindalco', 'Kalyani'],
  },
  {
    title: 'Retail & Lifestyle',
    description:
      'High-contrast luxury storefronts and dynamic multi-screen store digital branding.',
    iconClass: 'ri-shopping-bag-3-line',
    iconBgClass: 'icon-emerald',
    brands: ['Tanishq', 'CaratLane', 'Zudio', 'Westside', 'Skechers', 'KFC'],
  },
];

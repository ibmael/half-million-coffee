/**
 * Facts and photos come from halfm.sa (December 2026). Photos are read from
 * their own server (see vite.config.ts), not copied here: get permission and local files before publishing.
 */
const MEDIA = 'https://halfm-cms-media-frankfurt.s3.eu-central-1.amazonaws.com/';
const photo = (path: string, width: 828 | 1200 | 1920 = 1200) =>
  `/photo?url=${encodeURIComponent(MEDIA + path)}&w=${width}&q=75`;

export const LOGO = '/media/pages/dark-logo.svg';
export const APP_PHOTOS = [photo('pages/mobile-1.png'), photo('pages/mobile-2.png')];
export const LINKS = {
  ios: 'https://apps.apple.com/sa/app/half-million-%D9%87%D8%A7%D9%81-%D9%85%D9%84%D9%8A%D9%88%D9%86/id1559864940',
  android: 'https://play.google.com/store/apps/details?id=com.halfmillion.android',
  branches: 'https://www.halfm.sa/ar-SA/branches',
};

export interface Drink {
  id: string;
  name: string;
  line: string;
  photo: string;
  /** Where the drink sits in the photo, for tight crops. */
  focus: string;
  /** Soft tint of the photo; the whole page picks it up while the drink is chosen. */
  accent: string;
}

export const DRINKS: Drink[] = [
  { id: 'coffee', name: 'قهوتك اليوم', line: 'محاصيل جديدة وجودة أعلى، والسعر هو هو.', accent: '#a5dfc3', focus: '50% 50%', photo: '/art/halfm-coffee.png' },
  { id: 'vanilla', name: 'فانيلا كوكيز', line: 'آيسكريم فانيلا، وفوقه كوكيز يقرمش.', accent: '#9fd6c4', focus: '50% 60%', photo: photo('news/265579d1-dbe5-4f92-b440-e3ad5c324afb-HNrj8QZXcAEhn8H.jpg') },
  { id: 'matcha', name: 'ماتشا فراولة', line: 'وردي فوق، وأخضر تحت. حرّكها قبل تشرب.', accent: '#f7c9c4', focus: '27% 50%', photo: photo('news/9a7722ad-12bb-4880-989d-321bc70536e3-Dine-in%20%281%29.png', 1920) },
  { id: 'passion', name: 'باشن فروت', line: 'شاي بارد بطعم الباشن فروت، لعز الحر.', accent: '#f8d27c', focus: '50% 50%', photo: photo('news/e26014fe-5b96-4783-84c5-3ed4f3d3b619-passionfruit_under_10mb.jpg') },
];

export const PLACES = [
  { id: 'majlis', name: 'جلسة أصحاب', line: 'سوالف طويلة، وقهوة على مهلها.', photo: photo('pages/experience-5.webp') },
  { id: 'boat', name: 'هاف مليون بوت', line: 'حتى وسط البحر، كوبك يوصلك.', photo: photo('pages/experience-2.webp') },
  { id: 'camp', name: 'هاف مليون كامب', line: 'فوانيس، وهوا، وليل طويل.', photo: photo('pages/experience-1.webp') },
  { id: 'farm', name: 'هاف مليون فارم', line: 'نخل وظل، وكوبك بين يدينك.', photo: photo('pages/experience-3.webp') },
  { id: 'pickup', name: 'موسم التمور', line: 'بين نخل القصيم، ومعنا القهوة.', photo: photo('news/495b8891-1bb7-4fe5-af9e-70f0e02f1c21-HO4NW6_WkAE1OqS.jpg') },
];

export const BRANCH_PHOTO = photo('pages/experience-4.webp');

export const REGIONS = [
  { id: 'central', name: 'الوسطى', count: 53 },
  { id: 'western', name: 'الغربية', count: 27 },
  { id: 'southern', name: 'الجنوبية', count: 10 },
  { id: 'northern', name: 'الشمالية', count: 6 },
  { id: 'eastern', name: 'الشرقية', count: 6 },
];

export interface AchievementCard {
  num: string;
  icon: 'award' | 'handshake' | 'trophy' | 'users' | 'globe' | 'cpu';
  title: string;
  tag: string;
  desc: string;
}

export interface ShowcaseCard {
  id: string;
  badge: string;
  badgeCrimson?: boolean;
  year: string;
  title: string;
  caption: string;
  place: string;
  src: string;
  pos?: string;
}

export interface JourneyCard {
  kicker: string;
  title: string;
  desc: string;
  cta: string;
  href: string;
  photos: [string, string, string];
}

export interface BomItem {
  id: number;
  name: string;
  category: 'controllers' | 'sensors' | 'actuators' | 'lab';
  categoryLabel: string;
  unitPrice: number;
  qty: number;
  total: number;
}

export const SITE = {
  nameFirst: 'أنس',
  nameLast: 'الأشقر',
  fullName: 'أنس يوسف الأشقر',
  fullNameEn: 'Anas Yousuf Al-Ashqar',
  topBarNote: 'طالب هندسة أنظمة حاسوب بجامعة الأزهر بغزة ومدرب روبوت منذ 2014',
  heroLine1: 'من قلب غزة،',
  heroLine2: 'نعلّم ونبني',
  heroAccent: 'للمستقبل.',
  heroSubPrefix: 'أدرّب 3 طلاب بالصف الثامن من الصفر للمشاركة في',
  heroSubHighlight: 'تحدي علوم المستقبل',
  heroSubSuffix: 'في الذكاء الاصطناعي وإنترنت الأشياء.',
  spotlightKicker: 'نبذة سريعة · غزة، فلسطين',
  spotlightBadgeTop: 'غزة',
  spotlightBadgeBot: '2026',
  spotlightQuote:
    'أنا أنس الأشقر، طالب هندسة أنظمة حاسوب بجامعة الأزهر بغزة ومدرب روبوت منذ 2014. سبق وفزت بالمركز الثاني في مسابقة «حلول ذكية لدعم جهود الإعمار» التي كان د. عماد الرمضاني من رعاتها، وأدرّب اليوم فريقاً طلابياً من غزة للمنافسة عربياً.',
  spotlightMeta: ['معدل 94.07% الأزهر', 'توجيهي 97.9%', 'الأول عربياً — سيداري 2026', 'الثاني عالمياً — كودافور 2021'],
  contact: {
    whatsappDisplay: '+970 592 215 136',
    whatsappUrl: 'https://wa.me/970592215136',
    email: 'anasashqar2006@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/anasalashqar06/',
    linkedinDisplay: 'linkedin.com/in/anasalashqar06',
    facebookUrl: 'https://www.facebook.com/anasashqar06',
    facebookDisplay: 'facebook.com/anasashqar06',
  },
};

export const JOURNEYS: JourneyCard[] = [
  {
    kicker: '3 طلاب · الصف الثامن',
    title: 'بدأنا فعلياً من الصفر',
    desc: 'أنجزنا 3 لقاءات تأسيسية في مدرسة أوائل وقادة بنظام لقاء أسبوعي وجاهي ومتابعة عن بُعد، حتى موعد التسليم بين فبراير ومارس 2027.',
    cta: 'شوف صور اللقاءات',
    href: '#gallery',
    photos: ['/media/school-meeting-1.webp', '/media/school-meeting-2.webp', '/media/smart-car-map.webp'],
  },
  {
    kicker: 'إنترنت الأشياء والذكاء الاصطناعي',
    title: 'مشروع الطرق والتنقل الذكي',
    desc: 'بنينا مع الطلاب قاعدة بيانات لـ 5 فئات من إشارات المرور ودربنا نموذج رؤية حاسوبية ومحاكاة لسيارة ذاتية القيادة.',
    cta: 'شوف التوثيق',
    href: '#gallery',
    photos: ['/media/ai-traffic-model.webp', '/media/smart-car-map.webp', '/media/school-meeting-2.webp'],
  },
  {
    kicker: 'العائق الوحيد حالياً',
    title: 'توفير القطع الإلكترونية والتدريب',
    desc: 'بعد فقدان أدواتي السابقة والغلاء الشديد في سوق غزة، نحتاج توفير القطع الإلكترونية (6,610 ₪) وتغطية التشغيل حتى التسليم.',
    cta: 'افتح كشف القطع',
    href: '#bom',
    photos: ['/media/bom-original.webp', '/media/school-meeting-1.webp', '/media/cedare-cert.webp'],
  },
];

export const SHOWCASE: ShowcaseCard[] = [
  {
    id: 'school-1',
    badge: 'تدريب الفريق',
    badgeCrimson: true,
    year: '2026',
    title: 'مدرسة أوائل وقادة',
    caption: 'مناقشة نماذج السيارات الروبوتية وخطة تدريب طلاب الصف الثامن لتحدي علوم المستقبل.',
    place: 'غزة، فلسطين',
    src: '/media/school-meeting-1.webp',
    pos: 'center center',
  },
  {
    id: 'cedare',
    badge: 'المركز الأول عربياً',
    year: '2026',
    title: 'جائزة سيداري للابتكار',
    caption: 'شهادة المركز الأول على مستوى الوطن العربي عن مشروع «نقاء» من بين 237 مشروعاً.',
    place: 'جامعة الأزهر — غزة',
    src: '/media/cedare-cert.webp',
    pos: 'center center',
  },
  {
    id: 'recon',
    badge: 'رعاية د. عماد الرمضاني',
    badgeCrimson: true,
    year: '2026',
    title: 'مسابقة دعم جهود الإعمار',
    caption: 'خلال العرض النهائي لمشروع WaterSync الذي حصد المركز الثاني في مسابقة الحلول الذكية.',
    place: 'غزة، فلسطين',
    src: '/media/reconstruction-pitch.webp',
    pos: 'center center',
  },
  {
    id: 'ai-model',
    badge: 'ذكاء اصطناعي',
    year: '2026',
    title: 'نموذج إشارات المرور',
    caption: 'تجهيز وتنقيح 5 فئات من إشارات المرور لتدريب نموذج الكاميرا مع طلاب الصف الثامن.',
    place: 'مختبر التدريب — غزة',
    src: '/media/ai-traffic-model.webp',
    pos: 'center top',
  },
  {
    id: 'field',
    badge: 'توثيق ميداني',
    year: '2026',
    title: 'مصلحة مياه الساحل',
    caption: 'زيارة ميدانية خلال بناء أنظمة الطوارئ للمياه وربط التصميم بواقع المؤسسات المحلية.',
    place: 'غزة، فلسطين',
    src: '/media/coastal-water-visit.webp',
    pos: 'center 52%',
  },
  {
    id: 'bom-shot',
    badge: 'شفافية الأسعار',
    year: '2026',
    title: 'أسعار القطع في غزة',
    caption: 'الكشف الفعلي لـ 28 بنداً من القطع الإلكترونية بالأسعار الحالية في السوق المحلي (6,610 ₪).',
    place: 'السوق المحلي — غزة',
    src: '/media/bom-original.webp',
    pos: 'center top',
  },
];

export const ACHIEVEMENTS: AchievementCard[] = [
  {
    num: '01',
    icon: 'trophy',
    title: 'المركز الأول عربياً — جائزة سيداري 2026',
    tag: '237 مشروعاً · 15 دولة',
    desc: 'عن مشروع «نقاء» لإدارة شاحنات المياه والنفايات في غزة بالذكاء الاصطناعي وGIS.',
  },
  {
    num: '02',
    icon: 'handshake',
    title: 'المركز الثاني — حلول ذكية لدعم الإعمار',
    tag: 'رعاية د. عماد الرمضاني',
    desc: 'عن منصة WaterSync لخرائط توزيع المياه الطارئة، إضافة للمركز الأول بهاكاثون إعادة الإعمار (+60 فريقاً).',
  },
  {
    num: '03',
    icon: 'users',
    title: 'المركز الثالث (إشراف) — هاكاثون TFP',
    tag: 'هاكاثون غزة للشباب',
    desc: 'إشراف تقني مباشر على فريق طلابي شاب حتى الفوز بالمركز الثالث في العرض النهائي.',
  },
  {
    num: '04',
    icon: 'globe',
    title: 'المركز الثاني عالمياً — كودافور 2021',
    tag: 'Codeavour International',
    desc: 'المركز الثاني على مستوى العالم مع فريقي في مسابقة البرمجة والذكاء الاصطناعي والروبوت.',
  },
  {
    num: '05',
    icon: 'cpu',
    title: 'تدريب الروبوت منذ 2014',
    tag: '+12 سنة خبرة عملية',
    desc: 'تدريب طلاب المدارس على الأردوينو والإلكترونيات والذكاء الاصطناعي، وحالياً فريق تحدي علوم المستقبل.',
  },
  {
    num: '06',
    icon: 'award',
    title: 'أنظمة إنتاجية ومنصة «نبرة»',
    tag: 'تطوير فعلي وميداني',
    desc: 'تسليم 4 أنظمة لعملاء حقيقيين في غزة، وبناء منصة «نبرة» العربية بالذكاء الاصطناعي لصعوبات القراءة.',
  },
];

export const BOM_ITEMS: BomItem[] = [
  { id: 1, name: 'Raspberry Pi 4 Model B with Case', category: 'controllers', categoryLabel: 'متحكمات ومعالجات', unitPrice: 900, qty: 1, total: 900 },
  { id: 2, name: 'JYETech Digital Oscilloscope', category: 'lab', categoryLabel: 'قياس ومختبر', unitPrice: 1000, qty: 1, total: 1000 },
  { id: 3, name: 'STM32 Blue Pill', category: 'controllers', categoryLabel: 'متحكمات ومعالجات', unitPrice: 250, qty: 1, total: 250 },
  { id: 4, name: 'STM32 BlackBoard', category: 'controllers', categoryLabel: 'متحكمات ومعالجات', unitPrice: 300, qty: 1, total: 300 },
  { id: 5, name: 'Arduino Uno', category: 'controllers', categoryLabel: 'متحكمات ومعالجات', unitPrice: 130, qty: 3, total: 390 },
  { id: 6, name: '5V WiFi Relay Module (ESP)', category: 'controllers', categoryLabel: 'متحكمات ومعالجات', unitPrice: 250, qty: 1, total: 250 },
  { id: 7, name: 'ESP USB to UART Programmer Adapter', category: 'lab', categoryLabel: 'قياس ومختبر', unitPrice: 150, qty: 1, total: 150 },
  { id: 8, name: '12V RGB Addressable LED Strip Light', category: 'actuators', categoryLabel: 'محركات وعرض', unitPrice: 100, qty: 2, total: 200 },
  { id: 9, name: 'PIC16F877A Microcontroller', category: 'controllers', categoryLabel: 'متحكمات ومعالجات', unitPrice: 60, qty: 10, total: 600 },
  { id: 10, name: 'Bluetooth Module', category: 'sensors', categoryLabel: 'حساسات واتصال', unitPrice: 80, qty: 1, total: 80 },
  { id: 11, name: 'Ultrasonic Sensor Module', category: 'sensors', categoryLabel: 'حساسات واتصال', unitPrice: 70, qty: 4, total: 280 },
  { id: 12, name: '16x2 LCD Display Module', category: 'actuators', categoryLabel: 'محركات وعرض', unitPrice: 70, qty: 3, total: 210 },
  { id: 13, name: 'ACS712 Current Sensor Module', category: 'sensors', categoryLabel: 'حساسات واتصال', unitPrice: 80, qty: 1, total: 80 },
  { id: 14, name: 'MAX3232 RS232 to TTL Converter Module', category: 'lab', categoryLabel: 'قياس ومختبر', unitPrice: 120, qty: 1, total: 120 },
  { id: 15, name: 'CP2102 USB to TTL UART 5-pin Converter', category: 'lab', categoryLabel: 'قياس ومختبر', unitPrice: 120, qty: 1, total: 120 },
  { id: 16, name: 'XH-M603 12–24V Battery Charging Module', category: 'lab', categoryLabel: 'قياس ومختبر', unitPrice: 200, qty: 1, total: 200 },
  { id: 17, name: 'Large Tie-Point Breadboard', category: 'lab', categoryLabel: 'قياس ومختبر', unitPrice: 100, qty: 1, total: 100 },
  { id: 18, name: 'Small Breadboard', category: 'lab', categoryLabel: 'قياس ومختبر', unitPrice: 20, qty: 2, total: 40 },
  { id: 19, name: 'Jumper Wire Kit', category: 'lab', categoryLabel: 'قياس ومختبر', unitPrice: 20, qty: 3, total: 60 },
  { id: 20, name: '8x8 LED Dot Matrix Display Module', category: 'actuators', categoryLabel: 'محركات وعرض', unitPrice: 100, qty: 1, total: 100 },
  { id: 21, name: '4x4 Matrix Keypad', category: 'sensors', categoryLabel: 'حساسات واتصال', unitPrice: 70, qty: 1, total: 70 },
  { id: 22, name: 'BD243 Mini Tesla Coil Kit', category: 'lab', categoryLabel: 'قياس ومختبر', unitPrice: 80, qty: 1, total: 80 },
  { id: 23, name: '7-Segment Display', category: 'actuators', categoryLabel: 'محركات وعرض', unitPrice: 20, qty: 3, total: 60 },
  { id: 24, name: 'IR Sensor Module', category: 'sensors', categoryLabel: 'حساسات واتصال', unitPrice: 80, qty: 2, total: 160 },
  { id: 25, name: 'DC Motor with Wheel', category: 'actuators', categoryLabel: 'محركات وعرض', unitPrice: 100, qty: 2, total: 200 },
  { id: 26, name: 'L298N Dual H-Bridge Motor Driver Module', category: 'actuators', categoryLabel: 'محركات وعرض', unitPrice: 150, qty: 1, total: 150 },
  { id: 27, name: 'DHT11 Temperature & Humidity Module', category: 'sensors', categoryLabel: 'حساسات واتصال', unitPrice: 80, qty: 2, total: 160 },
  { id: 28, name: 'RGB LED (4-pin)', category: 'actuators', categoryLabel: 'محركات وعرض', unitPrice: 3, qty: 100, total: 300 },
];

export const BOM_TOTAL_ILS = BOM_ITEMS.reduce((s, x) => s + x.total, 0);

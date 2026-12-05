import type { ProjectIconName } from '../components/Motifs';
import { CAMPAIGN } from './campaign';

export interface PostPhoto {
  src: string;
  alt: string;
  caption: string;
  pos?: string;
}

export type EraFilter = 'featured' | '2026' | '2023-2025' | '2021-2022' | '2014-2019' | 'all';

export interface ArchiveLink {
  label: string;
  url: string;
}

export interface ArchiveEntry {
  id: string;
  date: string;
  era: '2026' | '2023-2025' | '2021-2022' | '2014-2019';
  featured?: boolean;
  title: string;
  /** للإنجازات التي تظهر أيضاً في صفحة الدعم */
  titleEn?: string;
  excerpt: string;
  fullText?: string;
  /** محطات داخل الإنجاز الواحد: [السنة، النص] */
  points?: [string, string][];
  links?: ArchiveLink[];
  photos?: PostPhoto[];
}

export interface LegacyPillar {
  num: string;
  title: string;
  body: string;
}

export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  summary: string;
  details: string;
  year: string;
  tag: string;
  stack: string[];
  icon: ProjectIconName;
  link?: { label: string; url: string };
}

export interface JourneyTrack {
  id: string;
  meta: string;
  title: string;
  desc: string;
  cta: string;
  action: { type: 'era'; era: EraFilter } | { type: 'section'; id: string };
  photos: { src: string; alt: string; pos?: string }[];
}

export interface GalleryStripItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  tag: string;
  year: string;
  pos?: string;
}

export interface AnnouncementConfig {
  enabled: boolean;
  badge?: string;
  text: string;
  ctaLabel?: string;
  ctaHref?: string;
  dateLabel?: string;
}

/** شريط الإعلانات العلوي — تحكّم كامل في التفعيل والنص والرابط */
export const ANNOUNCEMENT: AnnouncementConfig = {
  enabled: true,
  badge: 'ادعم الفريق',
  text: CAMPAIGN.line[0],
  ctaHref: '/support',
  dateLabel: '',
};

export const SITE = {
  firstName: 'أنس',
  lastName: 'الأشقر',
  fullName: 'أنس يوسف الأشقر',
  location: 'غزة، فلسطين',
  locationEn: 'Gaza, Palestine',
  subtitle:
    'طالب هندسة أنظمة الحاسوب في جامعة الأزهر. أبني أنظمة ذكية، وأرافق فرقاً طلابية إلى منصات عربية ودولية.',
  darkStatementKicker: 'من كلماتي',
  darkStatementContext: 'بعد فوز «نقاء» بجائزة سيداري 2026، وتكريمه بمشاركة وزيرة التنمية المحلية والبيئة المصرية د. منال عوض',
  darkStatementSource: 'https://www.facebook.com/share/p/1QM2EhQMT8/',
  darkStatement:
    '«جميل إنك تشوف تعبك وفكرتك اللي طلعت من وسط المعاناة في غزة بتوصل وبتنذكر بهذا التقدير — وما زال في القلب طموح أكبر، وفي الروح عهد لا ينكسر بأن نكون حيث يليق بنا أن نكون.»',
  storyLeadWord: 'أنس',
  storyParagraphs: [
    'يوسف محمود الأشقر، خريج مدرسة عرفات للموهوبين وحافظ لكتاب الله كاملاً في جلسة واحدة ضمن مشروع «صفوة الحفاظ 2». بدأت رحلتي مبكراً مع الرياضيات والبرمجة والإلكترونيات، وتدرّجت بين المسابقات والتدريب العملي وصولاً إلى تصميم نماذج وتطبيقات تقنية في مجالات البيئة والمياه والتعليم.',
    'أركّز على تحويل الأفكار الهندسية إلى نماذج وأنظمة قابلة للتجربة والتطبيق الفعلي.',
  ],
  contact: {
    whatsappDisplay: '+970 592 215 136',
    whatsappUrl: 'https://wa.me/970592215136',
    email: 'anasashqar2006@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/anasalashqar06/',
    linkedinDisplay: 'linkedin.com/in/anasalashqar06',
    githubUrl: 'https://github.com/anasashqar',
    githubDisplay: 'github.com/anasashqar',
    facebookUrl: 'https://www.facebook.com/anasashqar06',
    facebookDisplay: 'facebook.com/anasashqar06',
  },
};

/** 3 Fanned-Polaroid Journey Track Cards inside 01 */
export const JOURNEY_TRACKS: JourneyTrack[] = [
  {
    id: 'track-innovation',
    meta: '2026',
    title: 'الابتكار والأنظمة الجيومكانية',
    desc: 'تطوير أنظمة جيومكانية وبيئية ذكية لإدارة المياه وجودة البيئة في غزة، أبرزها مشروعا «نقاء» و«ماء عادل».',
    cta: 'استعرض إنجازات 2026',
    action: { type: 'era', era: '2026' },
    photos: [
      { src: '/media/pol-cedare-cairo.webp', alt: 'حفل جائزة سيداري بالقاهرة', pos: 'center 25%' },
      { src: '/media/gal-coastal-water.webp', alt: 'مصلحة مياه بلديات الساحل', pos: 'center 58%' },
      { src: '/media/gal-gsg-mukhtabari.webp', alt: 'مشروع مختبري في غزة', pos: 'center 35%' },
    ],
  },
  {
    id: 'track-robotics',
    meta: '2014 – 2026',
    title: 'الروبوتات وتدريب الناشئة',
    desc: 'تعلّم ومشاركات مبكرة تطوّرت إلى إشراف وتدريب فرق مدرسية في غزة للمسابقات العربية والدولية.',
    cta: 'استعرض إنجازات 2021 – 2022',
    action: { type: 'era', era: '2021-2022' },
    photos: [
      { src: '/media/pol-tfp-medal.webp', alt: 'تكريم هاكاثون غزة للتكنولوجيا', pos: 'center 20%' },
      { src: '/media/gal-nayzak-stage-2023.webp', alt: 'منصة التيك تالنت 2023', pos: 'center 18%' },
      { src: '/media/gal-malaysia-2022.webp', alt: 'معرض المركز الماليزي للابتكارات', pos: 'center 20%' },
    ],
  },
  {
    id: 'track-resilience',
    meta: '2018 – 2025',
    title: 'القرآن والتفوق وسط النزوح',
    desc: 'سرد القرآن الكريم كاملاً في جلسة واحدة والتفوق بالثانوية العامة بعد أكثر من 13 نزوحاً.',
    cta: 'استعرض إنجازات 2023 – 2025',
    action: { type: 'era', era: '2023-2025' },
    photos: [
      { src: '/media/pol-sanabel-tawjihi.webp', alt: 'الأول على البنين بسنابل', pos: 'center 18%' },
      { src: '/media/gal-quran-2018.webp', alt: 'تكريم حفظة كتاب الله 2018', pos: 'center 20%' },
      { src: '/media/gal-clementina-2021.webp', alt: 'توقيع كتاب كلمنتينا 2', pos: 'center 22%' },
    ],
  },
];

/** Curated Full-Bleed Staggered Documentary Gallery Strip */
export const GALLERY_STRIP: GalleryStripItem[] = [
  {
    id: 'g-cedare-cairo',
    src: '/media/pol-cedare-cairo.webp',
    title: 'حفل جائزة سيداري — القاهرة',
    caption: 'تتويج مشروع «نقاء» بالمركز الأول عربياً بحضور ممثّل سفارة فلسطين وعمّي أ. هشام الأشقر.',
    tag: 'جوائز عربية',
    year: '2026',
    pos: 'center 22%',
  },
  {
    id: 'g-cedare-remote',
    src: '/media/gal-cedare-remote.webp',
    title: 'العرض عن بُعد من غزة',
    caption: 'تقديم «نقاء» مباشرة من غزة نحو قاعة الحفل بالقاهرة بعد إغلاق المعبر.',
    tag: 'غزة إلى العالم',
    year: '2026',
    pos: 'center 32%',
  },
  {
    id: 'g-gsg-mukhtabari',
    src: '/media/gal-gsg-mukhtabari.webp',
    title: 'الملتقى الشبابي الثاني — مختبري',
    caption: 'نقاشات مشروع «مختبري» الرقمي بتنظيم المجلس الأعلى للتميز ومنصة GazaSkyGeeks.',
    tag: 'مشاريع',
    year: '2026',
    pos: 'center 32%',
  },
  {
    id: 'g-tfp-medal',
    src: '/media/pol-tfp-medal.webp',
    title: 'المركز الثالث — هاكاثون غزة',
    caption: 'مع سجى وسنا الأشقر عقب التتويج عن جهاز الإنذار المبكر للمباني الآيلة للسقوط.',
    tag: 'إشراف وتدريب',
    year: '2026',
    pos: 'center 20%',
  },
  {
    id: 'g-school-robotics',
    src: '/media/gal-school-robotics.webp',
    title: 'فريق أوائل وقادة للموهوبين',
    caption: 'لقاء تأسيسي في غزة لتدريب طلاب الصف الثامن لتحدي علوم المستقبل.',
    tag: 'تدريب',
    year: '2026',
    pos: 'center 25%',
  },
  {
    id: 'g-coastal-water',
    src: '/media/gal-coastal-water.webp',
    title: 'مصلحة مياه بلديات الساحل',
    caption: 'زيارة ميدانية خلال بناء متطلبات منصة WaterSync لتنسيق توزيع المياه في غزة.',
    tag: 'عمل ميداني',
    year: '2026',
    pos: 'center 58%',
  },
  {
    id: 'g-zoom-itmain',
    src: '/media/gal-zoom-itmain.webp',
    title: 'فريق «اطمئن» — Zoom Challenge',
    caption: 'جائزة أفضل عرض وفريق ضمن تحدي برنامج تمكين إنسان خلال 6 ساعات.',
    tag: 'فريق عمل',
    year: '2026',
    pos: 'center 25%',
  },
  {
    id: 'g-sanabel-tawjihi',
    src: '/media/pol-sanabel-tawjihi.webp',
    title: 'تكريم الثانوية العامة (التوجيهي)',
    caption: 'الأول لفرع الذكور بمدارس السنابل بعد أكثر من 13 نزوحاً خلال الحرب.',
    tag: 'تفوق',
    year: '2025',
    pos: 'center 18%',
  },
  {
    id: 'g-nayzak-stage',
    src: '/media/gal-nayzak-stage-2023.webp',
    title: 'منصة التيك تالنت — النيزك',
    caption: 'المركز الثاني بالابتكارات عن جهاز «محفّز عصب جفن العين» الطبي.',
    tag: 'ابتكار',
    year: '2023',
    pos: 'center 18%',
  },
  {
    id: 'g-malaysia',
    src: '/media/gal-malaysia-2022.webp',
    title: 'معرض المركز الماليزي بغزة',
    caption: 'على منصة معرض الابتكارات الإلكترونية والذكاء الاصطناعي بمشروع «أمان».',
    tag: 'روبوت',
    year: '2022',
    pos: 'center 20%',
  },
  {
    id: 'g-clementina',
    src: '/media/gal-clementina-2021.webp',
    title: 'توقيع كتاب «كلمنتينا 2»',
    caption: 'على منصة توقيع المجموعة القصصية المشتركة ضمن مشروع الأديب الصغير بغزة.',
    tag: 'تأليف',
    year: '2021',
    pos: 'center 22%',
  },
  {
    id: 'g-quran',
    src: '/media/gal-quran-2018.webp',
    title: 'تكريم حفظة كتاب الله — غرب غزة',
    caption: 'إحدى محطات المسيرة القرآنية التي تُوّجت بسرد القرآن كاملاً في جلسة واحدة.',
    tag: 'قرآن',
    year: '2018',
    pos: 'center 20%',
  },
];

/**
 * 02 · Cleanly separated chronological milestones — minimal crisp labels, zero platform badges!
 */
export const ARCHIVE_POSTS: ArchiveEntry[] = [
  {
    id: 'mukhtabari-2026',
    date: 'نوفمبر 2026',
    era: '2026',
    featured: true,
    title: 'مشروع «مختبري» في الملتقى الشبابي الثاني',
    excerpt:
      '«شاركت وفريقي في فعالية المجلس الأعلى للإبداع والتميز بالتعاون مع GazaSkyGeeks واتحاد شركات أنظمة المعلومات الفلسطينية (بيتا - PITA) بمشروع "مختبري" المختبر التفاعلي الرقمي، لعلاج الفاقد التعليمي وكسر قاعدة الحفظ دون فهم في مادة العلوم.»',
    fullText:
      'كانت تجربة مميزة وقيّمة مع زميليّ م. محمد أبو عقلين وبلال عبد الرازق؛ تعلّمت منها أن المشروع الناجح ينبع من مشكلة واحتياج حقيقي، وأن مهارات العرض والتسويق لها أهمية تساوي قوة الفكرة.',
    photos: [
      {
        src: '/media/gal-gsg-mukhtabari.webp',
        alt: 'فعالية الملتقى الشبابي الثاني لمشروع مختبري',
        caption: 'خلال نقاشات مشروع «مختبري» في الملتقى الشبابي الثاني بغزة.',
        pos: 'center 35%',
      },
    ],
  },
  {
    id: 'cedare-2026',
    date: 'أكتوبر 2026',
    era: '2026',
    featured: true,
    title: 'المركز الأول عربياً — جائزة سيداري للابتكار البيئي',
    titleEn: 'First in the Arab world, CEDARE environmental innovation award',
    excerpt:
      '«تصدّر مشروعي "نقاء" 237 مشروعاً من أكثر من 15 دولة عربية، في الجائزة التي ينظمها مركز سيداري واتحاد الجامعات العربية. حال إغلاق المعبر دون السفر للقاهرة فشاركت عن بُعد من غزة.»',
    fullText:
      '«نقاء» منظومة تُعين بلديات غزة على إدارة جمع النفايات وتوجيه الشاحنات عبر مسارات أقصر وأكثر أماناً في ظل شحّ الوقود وانسداد الطرق بالركام عبر ثلاث واجهات متكاملة.\nشكراً لعمّي أ. هشام الأشقر الذي حضر بالنيابة عني في القاهرة، وللسفير د. ناجي الناجي ممثلاً عن سفارة دولة فلسطين.',
    links: [
      {
        label: 'جامعة الأزهر — غزة',
        url: 'https://www.alazhar.edu.ps/arabic/newsdetails.asp?id_no=89416',
      },
      {
        label: 'وكالة الأنباء الفلسطينية (وفا)',
        url: 'https://www.wafa.ps/news/2026/10/4/%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9-%D9%81%D9%84%D8%B3%D8%B7%D9%8A%D9%86-%D8%AA%D8%AD%D8%B5%D8%AF-%D8%A7%D9%84%D9%85%D8%B1%D9%83%D8%B2-%D8%A7%D9%84%D8%A3%D9%88%D9%84-%D9%81%D9%8A-%D8%AC%D8%A7%D8%A6%D8%B2%D8%A9',
      },
      {
        label: 'مركز سيداري (CEDARE)',
        url: 'https://www.facebook.com/share/1TBL1KZxs8/',
      },
      {
        label: 'رئاسة مجلس الوزراء المصري',
        url: 'https://www.facebook.com/share/p/1FehPyLhwb/',
      },
      {
        label: 'وزارة التنمية المحلية والبيئة المصرية',
        url: 'https://www.facebook.com/share/p/1QM2EhQMT8/',
      },
      {
        label: 'سفارة دولة فلسطين لدى مصر',
        url: 'https://www.facebook.com/share/p/187azkDYip/',
      },
    ],
    photos: [
      {
        src: '/media/gal-cedare-cert.webp',
        alt: 'شهادة المركز الأول بجائزة سيداري 2026',
        caption: 'الشهادة الرسمية الموقّعة من مركز سيداري واتحاد الجامعات العربية — المركز الأول لدولة فلسطين.',
      },
      {
        src: '/media/gal-cedare-remote.webp',
        alt: 'المشاركة عن بعد من غزة في حفل القاهرة',
        caption: 'أثناء العرض عن بُعد من غزة مع ظهور قاعة الحفل بالقاهرة بعد إغلاق المعبر.',
        pos: 'center 25%',
      },
      {
        src: '/media/gal-cedare-hall.webp',
        alt: 'شاشة حفل القاهرة تمثيل فلسطين',
        caption: 'شاشة الحفل بالقاهرة أثناء كلمة القائم بأعمال سفارة دولة فلسطين د. ناجي الناجي.',
      },
    ],
  },
  {
    id: 'fsc-mentoring-2026',
    date: 'أكتوبر 2026',
    era: '2026',
    title: 'تدريب طلاب «أوائل وقادة» لتحدي علوم المستقبل',
    excerpt:
      'تأسيس وتدريب فريق من ثلاثة طلاب بالصف الثامن في مدرسة أوائل وقادة بغزة على إنترنت الأشياء والذكاء الاصطناعي للتنقل الذكي، وبناء نموذج أولي لتصنيف إشارات المرور.',
    links: [{ label: 'صفحة دعم الفريق', url: '/support' }],
    photos: [
      {
        src: '/media/gal-school-robotics.webp',
        alt: 'لقاء مدرسة أوائل وقادة للموهوبين',
        caption: 'مناقشة خطة تدريب طلاب الصف الثامن في مدرسة أوائل وقادة بغزة.',
        pos: 'center 25%',
      },
      {
        src: '/media/fsc-ai-model.webp',
        alt: 'نموذج تصنيف إشارات المرور بالذكاء الاصطناعي',
        caption: 'تدريب كاميرا السيارة الذكية على 5 فئات من إشارات المرور مع طلاب الفريق.',
        pos: 'top center',
      },
    ],
  },
  {
    id: 'smarter-palestine-2026',
    date: 'أكتوبر 2026',
    era: '2026',
    title: 'معرض «إبداع فلسطين» — المنتدى الوطني الحادي عشر',
    excerpt:
      '«عُرضت مشاريعنا في غزة رقمياً في افتتاح المنتدى الوطني الحادي عشر للمجلس الأعلى للإبداع والتميز في البيرة تحت شعار "فلسطين الذكية" ومن ضمنها WaterSync بين أكثر من 25 جهة مشاركة.»',
    photos: [
      {
        src: '/media/gal-palestine-xi-anas.webp',
        alt: 'كلمة أنس الأشقر ضمن مشاريع غزة في المنتدى الوطني الحادي عشر فلسطين الذكية',
        caption: 'خلال عرض مشاريع غزة رقمياً في المنتدى الوطني الحادي عشر «فلسطين الذكية».',
        pos: 'center 18%',
      },
      {
        src: '/media/gal-palestine-xi-team.webp',
        alt: 'مشاركو غزة في المنتدى الوطني الحادي عشر بغرفة تجارة وصناعة غزة',
        caption: 'مع الزملاء والمشاركين من غزة في فعالية المنتدى الوطني الحادي عشر.',
        pos: 'center 30%',
      },
    ],
  },
  {
    id: 'tfp-2026',
    date: 'سبتمبر 2026',
    era: '2026',
    featured: true,
    title: 'إشراف فريق المركز الثالث بهاكاثون Tech From Palestine',
    titleEn: 'Mentor of the third-place team, Tech From Palestine hackathon',
    excerpt:
      'توجيه وإشراف لفريق أختيّ سجى وسنا الأشقر الفائز بالمركز الثالث في هاكاثون غزة للتكنولوجيا عن جهاز إنذار مبكر يُركّب في المباني الآيلة للسقوط.',
    fullText:
      'انطلقت الفكرة من مأساة المباني المتضررة التي تنهار فجأة دون إنذار (كما حدث في مبنى السعادة)؛ صمّم الفريق نموذجاً أولياً يعتمد على متحكم Arduino لرصد درجات الميلان والاهتزازات المبكرة، وربطه بمنصة ويب لعرض القراءات وإعطاء تنبيه إخلاء قبل الانهيار لحماية أرواح الناس.',
    links: [
      {
        label: 'صفحة هاكاثون Tech From Palestine',
        url: 'https://www.linkedin.com/company/tech-from-palestine/',
      },
    ],
    photos: [
      {
        src: '/media/pol-tfp-medal.webp',
        alt: 'تكريم المركز الثالث في هاكاثون غزة للتكنولوجيا',
        caption: 'مع سجى وسنا الأشقر عقب التتويج بالمركز الثالث في هاكاثون غزة للتكنولوجيا.',
        pos: 'center 20%',
      },
      {
        src: '/media/gal-tfp-device.webp',
        alt: 'نموذج جهاز الإنذار المبكر للمباني',
        caption: 'النموذج الأولي لجهاز الإنذار المبكر مع لوحة القراءات الحية.',
        pos: 'center 30%',
      },
    ],
  },
  {
    id: 'godigital-2026',
    date: 'سبتمبر 2026',
    era: '2026',
    title: 'برنامج Go Digital Palestine (ITC × BTI)',
    excerpt:
      'إتمام التدريب المتخصص في العمل الحر وبناء الثقة مع الشركات الدولية واليابانية بتنظيم مركز التجارة الدولي وحاضنة BTI وبدعم من شعب اليابان.',
    photos: [
      {
        src: '/media/cert-godigital-2026.webp',
        alt: 'شهادة إتمام برنامج Go Digital Palestine',
        caption: 'الشهادة الرسمية الصادرة عن مركز التجارة الدولي (ITC) وحاضنة BTI — سبتمبر 2026.',
      },
    ],
  },
  {
    id: 'zoom-itmain-2026',
    date: 'يوليو 2026',
    era: '2026',
    title: 'أفضل عرض وفريق — مشروع «اطمئن» في 6 ساعات',
    excerpt:
      '«خلال 6 ساعات فقط انتقلنا من مجرد قصة إلى منتج واضح المعالم قادرين على عرضه والدفاع عنه؛ لأننا لم نبنِ حلاً لمشكلة افترضناها، بل لمشكلة فهمناها أولاً.»',
    photos: [
      {
        src: '/media/gal-zoom-itmain.webp',
        alt: 'فريق اطمئن في تحدي Zoom Challenge',
        caption: 'مع فريق «اطمئن» الفائز بأفضل عرض وفريق ضمن تحدي برنامج تمكين إنسان.',
        pos: 'center 25%',
      },
    ],
  },
  {
    id: 'watersync-intl-2026',
    date: 'مايو 2026',
    era: '2026',
    featured: true,
    title: 'المركز الثاني دولياً — التقنيات الجغرافية لإعمار غزة',
    titleEn: 'Second internationally, geospatial technologies for Gaza reconstruction',
    excerpt:
      '«سابقاً كانت WaterSync مجرد فكرة في هاكاثون، واليوم أصبحت نموذجاً أولياً ومقدمة لبحث علمي؛ أذكر أن مقابلة لجنة التحكيم الدولية كانت الساعة 11 ليلاً رغم صعوبة الإنترنت والكهرباء في غزة.»',
    links: [
      {
        label: 'صفحة الفائزين الرسمية (Gaza Speaks)',
        url: 'https://gazaspeaks.net/archive/winners',
      },
    ],
    photos: [
      {
        src: '/media/gal-coastal-water.webp',
        alt: 'زيارة ميدانية لمصلحة مياه بلديات الساحل',
        caption: 'زيارة ميدانية لمصلحة مياه بلديات الساحل في غزة خلال تطوير WaterSync.',
        pos: 'center 62%',
      },
    ],
  },
  {
    id: 'watersync-hcie-2026',
    date: 'يناير 2026',
    era: '2026',
    title: 'المركز الأول — هاكاثون البناء والإعمار 2026',
    titleEn: 'First place, Reconstruction Hackathon 2026',
    excerpt:
      'اختيار مشروع «ماء عادل — WaterSync» كأفضل مشروع بالمركز الأول من بين أكثر من 60 فريقاً بتنظيم المجلس الأعلى للإبداع والتميز.',
    photos: [
      {
        src: '/media/gal-hcie-watersync.webp',
        alt: 'شهادة المركز الأول هاكاثون البناء والإعمار',
        caption: 'الشهادة الرسمية من المجلس الأعلى للإبداع والتميز — يناير 2026.',
      },
      {
        src: '/media/gal-watersync-cover.webp',
        alt: 'ماء عادل — من عشوائية التوزيع إلى عدالة التوجيه',
        caption: 'الغلاف التعريفي لمشروع «ماء عادل — WaterSync».',
      },
    ],
  },
  {
    id: 'tawjihi-2025',
    date: 'أكتوبر 2025',
    era: '2023-2025',
    featured: true,
    title: 'الثانوية العامة (التوجيهي) العلمي 97.9% بعد أكثر من 13 نزوحاً',
    excerpt:
      '«رغم ظروف الحرب والنزوح المتكرر وفقدان البيت والأمان… أكرمني الله بالتفوق في الثانوية العامة بمعدل 97.9% (198 في الرياضيات)، والمرتبة الأولى لفرع الذكور بمدارس السنابل.»',
  },
  {
    id: 'safwa-2023',
    date: 'أغسطس 2023',
    era: '2023-2025',
    title: '«صفوة الحفاظ 2» — سرد القرآن الكريم في جلسة واحدة',
    excerpt:
      'اجتياز السرد القرآني كاملاً في يوم واحد دون أخطاء، إتماماً لتسميع كتاب الله كاملاً على جلسة واحدة.',
    photos: [
      {
        src: '/media/gal-safwa-2023.webp',
        alt: 'شهادة تهنئة صفوة الحفاظ 2',
        caption: 'بطاقة التهنئة الرسمية بإتمام تسميع القرآن الكريم كاملاً في جلسة واحدة.',
      },
    ],
  },
  {
    id: 'nayzak-2023',
    date: 'يونيو 2023',
    era: '2023-2025',
    featured: true,
    title: '«محفّز عصب جفن العين» — الثاني بالابتكارات في التيك تالنت',
    excerpt:
      'المركز الثاني في فئة الابتكارات والرابع على غزة في برنامج Tech Talent 2023 (مؤسسة النيزك)، على مقربة مركز واحد من بعثة ناسا، بمشاركة محمود مرتجى والمعتصم بالله الأشقر.',
    photos: [
      {
        src: '/media/gal-nayzak-stage-2023.webp',
        alt: 'استلام شهادة التيك تالنت 2023 على المنصة',
        caption: 'لحظة التكريم في حفل مؤسسة النيزك لبرنامج Tech Talent 2023.',
        pos: 'center 18%',
      },
      {
        src: '/media/gal-nayzak-2023.webp',
        alt: 'شرح محفز عصب جفن العين للجنة التحكيم',
        caption: 'شرح نموذج «محفّز العين الجامدة» أمام لجنة التحكيم.',
        pos: 'center 22%',
      },
      {
        src: '/media/cert-nayzak-poster-2023.webp',
        alt: 'البوستر العلمي الكامل لمحفز عصب جفن العين',
        caption: 'الملصق العلمي الهندسي الكامل لمشروع Eyelid Nerve Stimulator.',
      },
      {
        src: '/media/gal-nayzak-team-2023.webp',
        alt: 'فريق محفز عصب جفن العين',
        caption: 'مع أعضاء الفريق محمود مرتجى والمعتصم بالله الأشقر أمام بوستر المشروع.',
        pos: 'center 20%',
      },
    ],
  },
  {
    id: 'srilanka-2022',
    date: '2022 – 2023',
    era: '2021-2022',
    featured: true,
    title: 'الميدالية الفضية الدولية — معرض سريلانكا للمخترعين',
    titleEn: 'International silver medal, Sri Lanka inventors’ exhibition',
    excerpt:
      'تتويج مشروع «The Safety Smart Car» بالميدالية الفضية في مسار النقل بالمسابقة الدولية لهيئة المخترعين السريلانكية بمشاركة مجد أبو النور وأحمد إسماعيل.',
    photos: [
      {
        src: '/media/cert-srilanka-2022.webp',
        alt: 'شهادة الميدالية الفضية معرض سريلانكا الدولي للمخترعين',
        caption: 'الشهادة الدولية المختومة بالميدالية الفضية في Sahasak Nimavum.',
      },
    ],
  },
  {
    id: 'malaysia-2022',
    date: 'ديسمبر 2022',
    era: '2021-2022',
    title: '«أمان: السيارة الذكية» — المركز الثالث بالمركز الماليزي',
    excerpt:
      'المركز الثالث في معرض الابتكارات الإلكترونية والذكاء الاصطناعي (60 ساعة تدريبية) أمام ثلاث لجان تحكيم جامعية وتقنية.',
    photos: [
      {
        src: '/media/gal-malaysia-2022.webp',
        alt: 'على منصة معرض المركز الماليزي',
        caption: 'على منصة افتتاح معرض الابتكارات الإلكترونية والذكاء الاصطناعي.',
        pos: 'center 20%',
      },
      {
        src: '/media/cert-malaysia-2023.webp',
        alt: 'شهادة التخرج من المركز الثقافي الماليزي',
        caption: 'شهادة تخرّج 60 ساعة تدريبية في الابتكارات الإلكترونية والذكاء الاصطناعي.',
      },
    ],
  },
  {
    id: 'diglab-2022',
    date: 'أكتوبر 2022',
    era: '2021-2022',
    title: 'الأول بمسابقة المختبر الرقمي والتميز التكنولوجي',
    excerpt:
      'الفوز بالمركز الأول بمسابقة المختبر الرقمي (وزارة التربية والتعليم) وتكريم التميز التكنولوجي بمديرية غرب غزة.',
    photos: [
      {
        src: '/media/gal-diglab-2022.webp',
        alt: 'درع المركز الأول بمسابقة المختبر الرقمي 2022',
        caption: 'شهادة ودرع المركز الأول في مسابقة المختبر الرقمي 2022.',
      },
      {
        src: '/media/cert-tech-ex-2022.webp',
        alt: 'شهادة التميز التكنولوجي',
        caption: 'شهادة التميز التكنولوجي الموقّعة من مديرية التربية بغرب غزة.',
      },
    ],
  },
  {
    id: 'unesco-qattan-2022',
    date: 'سبتمبر – نوفمبر 2022',
    era: '2021-2022',
    title: 'شهادة اليونسكو (STEAM) وتعلم الآلة بـ Python',
    excerpt:
      'إتمام برنامج الروبوت والذكاء الاصطناعي ضمن منهجية STEAM بتنظيم اليونسكو ودعم اليابان، ودورة Machine Learning By Python في مؤسسة القطان.',
    photos: [
      {
        src: '/media/cert-unesco-2022.webp',
        alt: 'شهادة اليونسكو واليابان',
        caption: 'الشهادة الموقّعة من مكتب اليونسكو الوطني ووزارة التربية والتعليم.',
      },
      {
        src: '/media/cert-qattan-ml-2022.webp',
        alt: 'شهادة تعلم الآلة ببايثون مؤسسة القطان',
        caption: 'شهادة اجتياز 30 ساعة في Machine Learning By Python — مركز القطان.',
      },
    ],
  },
  {
    id: 'codeavour-2022',
    date: 'مارس 2022',
    era: '2021-2022',
    title: 'المركز الثاني عالمياً في Codeavour (متابعة وتدريب)',
    titleEn: 'Second worldwide at Codeavour (mentoring and coaching)',
    excerpt:
      'متابعة وتدريب أختي سنا الأشقر عن مشروع «مصنّف النفايات الذكي IGSS» وفوز الفريق بلقب First Runner-Up عالمياً.',
    photos: [
      {
        src: '/media/cert-arafat-codeavour-2022.webp',
        alt: 'شهادة مدرسة عرفات للموهوبين',
        caption: 'شهادة تقدير من مدرسة عرفات للموهوبين لمتابعة الفريق الفائز بالمركز الثاني عالمياً.',
      },
      {
        src: '/media/cert-codeavour-2022.webp',
        alt: 'إعلان المركز الثاني عالمياً في Codeavour',
        caption: 'إعلان النتائج العالمية لمسابقة Codeavour — First Runner-Up لفلسطين.',
      },
    ],
  },
  {
    id: 'rayyes-kangaroo-2021',
    date: '2021',
    era: '2021-2022',
    title: 'ذهبية كنجارو الرياضيات، الأول بتحدي العقول، و«كلمنتينا 2»',
    excerpt:
      'الميدالية الذهبية ضمن العشرة الأوائل وطنياً في كنجارو الرياضيات فلسطين، والمركز الأول على قطاع غزة بجائزة ناهض وسهام الريس، وتوقيع كتاب «كلمنتينا 2».',
    photos: [
      {
        src: '/media/gal-kangaroo-gold.webp',
        alt: 'شهادة الميدالية الذهبية كنجارو الرياضيات',
        caption: 'الشهادة الرسمية للميدالية الذهبية في International Mathematics Kangaroo — فلسطين.',
      },
      {
        src: '/media/cert-rayyes-2021.webp',
        alt: 'شهادة المركز الأول جائزة ناهض وسهام الريس',
        caption: 'شهادة المركز الأول على مستوى قطاع غزة في تحدي العقول للرياضيات.',
      },
      {
        src: '/media/gal-clementina-2021.webp',
        alt: 'حفل توقيع كتاب كلمنتينا 2',
        caption: 'على منصة حفل توقيع المجموعة القصصية «كلمنتينا 2» في غزة.',
        pos: 'center 22%',
      },
    ],
  },
  {
    id: 'early-2014-2019',
    date: '2014 – 2020',
    era: '2014-2019',
    title: 'التأسيس المبكر: الحساب الذهني، الرياضيات، الروبوت، والقرآن',
    excerpt: 'ست سنوات بدأت بالأرقام ووصلت إلى البرمجة والروبوت، وفيها تشكّل المسار الذي أكمله اليوم.',
    points: [
      ['2014', 'أتممت المستوى الأول من برنامج «الخوارزمي الصغير» للحساب الذهني (36 ساعة)، بشهادة مشتركة مع أكاديمية IMA الماليزية.'],
      ['2016', 'المركز الثاني مكرر في مسابقة الرياضيات للصف الرابع على مستوى منطقة جنوب غزة التعليمية في الأونروا، من مدرسة ذكور الزيتون الابتدائية «ب».'],
      ['2018', 'برنامج «مهندسو الروبوت» (26 ساعة تدريبية) في مركز الطفل بغزة التابع لمؤسسة عبد المحسن القطان.'],
      ['2018', 'عرضت في مركز تفاعل تطبيقات برمجتها بنفسي على AppInventor.'],
      ['2019', 'المركز الأول على غرب غزة في مسابقة حفظ 20 جزءاً من القرآن الكريم.'],
      ['2020', 'المركز الأول محلياً في النسخة الأولى من كنجارو الرياضيات فلسطين، والكأس الذهبي في بطولة فيشر للشطرنج.'],
      ['2020', 'أسست قناة شروحات تعليمية لطلبة الصفين الثامن والتاسع.'],
    ],
    photos: [
      {
        src: '/media/cert-qattan-robot-2018.webp',
        alt: 'شهادة مهندسو الروبوت مؤسسة القطان 2018',
        caption: 'شهادة برنامج «مهندسو الروبوت» — مؤسسة عبد المحسن القطان 2018.',
      },
      {
        src: '/media/cert-khwarizmi-2014.webp',
        alt: 'شهادة الخوارزمي الصغير 2014',
        caption: 'شهادة Little Khwarizmi — ديسمبر 2014.',
      },
      {
        src: '/media/cert-unrwa-math-2016.webp',
        alt: 'شهادة رياضيات الأونروا 2016',
        caption: 'تهنئة الأونروا بالمركز الثاني في مسابقة الرياضيات — 2016.',
      },
      {
        src: '/media/gal-tafaul-2018.webp',
        alt: 'مركز تفاعل للبرمجة 2018',
        caption: 'مشاركتي في مركز تفاعل وعرض تطبيقات AppInventor عام 2018.',
        pos: 'center 25%',
      },
    ],
  },
];

/** 03 · Fields of Experience & Technical Practice */
export const LEGACY_PILLARS: LegacyPillar[] = [
  {
    num: '01',
    title: 'تطوير الويب والأنظمة البرمجية',
    body: 'بناء تطبيقات ومواقع تفاعلية باستخدام TypeScript وReact وNext.js وPreact مع قواعد بيانات PostgreSQL وPrisma، والعمل على أنظمة لإدارة المدارس ونقاط البيع.',
  },
  {
    num: '02',
    title: 'الذكاء الاصطناعي والخرائط (AI · GIS)',
    body: 'تصميم منصات تحليل مكاني ومسارات ذكية لإدارة النفايات وتنسيق توزيع المياه الطارئة في غزة، كما في مشروعي «نقاء» و«ماء عادل».',
  },
  {
    num: '03',
    title: 'الأنظمة المدمجة وإنترنت الأشياء',
    body: 'تطوير نماذج أولية بالمتحكمات الدقيقة والحساسات (Arduino / ESP) ورؤية الحاسوب، من مشاريع السيارات الذكية إلى أجهزة الإنذار المبكر للمباني.',
  },
  {
    num: '04',
    title: 'التدريب والإشراف الطلابي',
    body: 'تأسيس وتوجيه فرق مدرسية في غزة على البرمجة والروبوت والذكاء الاصطناعي، ومرافقتهم من التجربة الأولى حتى منصات التحكيم العربية والدولية.',
  },
];

/** Curated Flagship Projects Only (6 high-priority works — ready for live verification links!) */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'naqaa',
    num: '01',
    title: 'نقاء — NaqaaSync',
    subtitle: 'AI · GIS · الأول عربياً بجائزة سيداري 2026',
    summary: 'بوابة جيومكانية بـ 3 واجهات لتوجيه شاحنات النفايات ببلديات غزة بأقل وقود.',
    details:
      'منظومة تُعين البلديات والسائقين على تحديد أولويات الجمع والمسارات الآمنة في ظل شحّ الوقود وانسداد الطرق بالركام.',
    year: '2026',
    tag: 'AI · GIS',
    stack: ['React', 'TypeScript', 'GIS', 'Route Optimization'],
    icon: 'leaf',
    link: { label: 'المستودع على GitHub', url: 'https://github.com/anasashqar/naqaa' },
  },
  {
    id: 'watersync',
    num: '02',
    title: 'ماء عادل — WaterSync',
    subtitle: 'GIS · الأول بالإعمار والثاني دولياً',
    summary: 'منصة تحليلية مركزية لتنسيق توزيع المياه الطارئة وربط المؤسسات الإغاثية.',
    details:
      'تدمج البيانات المكانية والذكاء الاصطناعي لتحسين عدالة توزيع المياه وتقليل الازدواجية والتكاليف التشغيلية في قطاع غزة.',
    year: '2026',
    tag: 'GIS · إغاثة',
    stack: ['React', 'TypeScript', 'GIS', 'Spatial Analytics'],
    icon: 'droplet',
    link: { label: 'المستودع على GitHub', url: 'https://github.com/anasashqar/watersync-gaza' },
  },
  {
    id: 'nabrah',
    num: '03',
    title: 'نبرة — Nabrah',
    subtitle: 'Speech AI · Preact · جائزة الابتكار ADC 2026',
    summary: 'تحليل القراءة العربية الجهرية للأطفال وتوليد تدريبات موجَّهة من كلمات الطفل نفسه.',
    details:
      'يدمج المحاذاة الصوتية القسرية (CTC + Silero VAD + Phoneme ASR) مع تأكيد المعلم بنقرة واحدة وإعادة قياس التحسن.',
    year: '2026',
    tag: 'Speech AI',
    stack: ['Preact', 'FastAPI', 'PyTorch', 'CTC Alignment'],
    icon: 'wave',
    link: { label: 'فتح المنصة الحية', url: 'https://nabrah.pages.dev' },
  },
  {
    id: 'noon-clients',
    num: '04',
    title: '«نون» وأنظمة الإنتاج',
    subtitle: 'Full-Stack · 4 أنظمة مسلّمة لعملاء',
    summary: 'نظام إدارة مدارس، نظام «المنجرة» للورش، نقاط بيع بلا إنترنت، ومتجر إلكتروني.',
    details:
      'أنظمة متكاملة من قواعد البيانات حتى الواجهة، مصممة للعمل الموثوق في بيئات شحيحة الاتصال.',
    year: '2025–2026',
    tag: 'Full-Stack',
    stack: ['TypeScript', 'Next.js', 'Prisma', 'PostgreSQL'],
    icon: 'school',
    link: { label: 'نظام نون على GitHub', url: 'https://github.com/anasashqar/Noon-School' },
  },
  {
    id: 'mukhtabari',
    num: '05',
    title: 'مختبري الرقمي',
    subtitle: 'EdTech · الملتقى الشبابي الثاني',
    summary: 'مختبر علوم تفاعلي رقمي لطلبة السابع والثامن لكسر الحفظ دون فهم.',
    details:
      'بيئة تجارب رقمية تفاعلية تعوّض الفاقد التعليمي وغياب المختبرات المدرسية في مادة العلوم.',
    year: '2026',
    tag: 'EdTech',
    stack: ['Interactive Web', 'STEM UX'],
    icon: 'flask',
  },
  {
    id: 'eyelid',
    num: '06',
    title: 'محفّز عصب جفن العين',
    subtitle: 'Biomedical · الثاني بالابتكارات — النيزك',
    summary: 'جهاز طبي مساند لتحفيز رمش العين لدى المصابين بشلل العصب السابع.',
    details:
      'نموذج طبي هندسي متكامل نافس في Tech Talent 2023 وكان على بُعد مركز واحد من بعثة ناسا.',
    year: '2023',
    tag: 'Biomedical',
    stack: ['Embedded C', 'Microcontrollers'],
    icon: 'eye',
  },
];

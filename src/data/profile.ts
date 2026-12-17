import type { ProjectIconName } from '../components/Motifs';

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
  role?: string;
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
  status?: string;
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
  badge: 'ادعم فريق نبراس',
  text: 'ثلاثة طلاب في غزة يعملون على بناء عربة روبوت لاكتشاف حفر الطرق.',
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
    'طالب هندسة أنظمة الحاسوب في جامعة الأزهر بغزة. أعمل على تطوير البرمجيات والأنظمة الجيومكانية، وأهتم بالذكاء الاصطناعي والأنظمة المدمجة. كما أشارك في مشاريع تقنية وأدرّب فرقاً طلابية على البرمجة والروبوتات.',
  darkStatementKicker: 'من كلماتي',
  darkStatementContext: 'بعد حصول مشروع «نقاء» على المركز الأول عربياً في جائزة سيداري للابتكار البيئي 2026، ومشاركتي عن بُعد في حفل القاهرة من غزة.',
  darkStatementSource: 'https://www.facebook.com/share/p/1QM2EhQMT8/',
  darkStatement:
    '«سعيد أن مشروع "نقاء" الذي عملنا عليه في غزة وصل إلى هذا التقدير. بدأ المشروع من حاجة نراها حولنا، ووصوله إلى هذه المنصة يشجعني على مواصلة العمل وتطوير أفكار أخرى يمكن أن تقدم فائدة حقيقية.»',
  storyLeadWord: 'أنا',
  storyParagraphs: [
    'أنس يوسف محمود الأشقر، طالب هندسة أنظمة الحاسوب في جامعة الأزهر بغزة، وخريج مدرسة عرفات للموهوبين.',
    'بدأ اهتمامي بالرياضيات والبرمجة والإلكترونيات منذ سنوات الدراسة، وشاركت في مسابقات ومشاريع تقنية متنوعة، ثم انتقلت تدريجياً من التعلم والمشاركة إلى تطوير نماذج أولية وبرمجيات والعمل مع فرق طلابية.',
    'عملت على مشاريع في مجالات البيئة والمياه والتعليم، من بينها أنظمة تعتمد على الخرائط الجغرافية وتحليل البيانات، إلى جانب تطبيقات الويب والأنظمة المدمجة.',
    'وأهتم بشكل خاص بالمشاريع التي تبدأ من مشكلة واضحة، ثم تتحول إلى نموذج أو نظام يمكن اختباره وتحسينه.',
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
    title: 'الأنظمة الجيومكانية والابتكار البيئي',
    desc: 'أعمل على تطوير حلول تقنية مرتبطة بالمياه والبيئة في غزة، باستخدام البرمجيات والخرائط الجغرافية وتحليل البيانات. من أبرز المشاريع التي عملت عليها «نقاء» لإدارة جمع النفايات، و«ماء عادل» لتنسيق توزيع المياه الطارئة.',
    cta: 'شاهد مشاريع وإنجازات 2026',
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
    title: 'الروبوتات وتدريب الطلاب',
    desc: 'بدأت تعلم البرمجة والإلكترونيات والروبوتات في سن مبكرة، وشاركت في مشاريع ومسابقات طلابية. ومع الوقت بدأت تدريب فرق مدرسية في غزة، ومساعدتها على تطوير مشاريع في البرمجة والروبوت والذكاء الاصطناعي والمشاركة بها في المسابقات.',
    cta: 'شاهد المشاركات والإنجازات',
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
    title: 'محطات شخصية وتعليمية',
    desc: 'من المحطات التي أعتز بها إتمام سرد القرآن الكريم كاملاً في جلسة واحدة ضمن مشروع «صفوة الحفاظ 2»، والحصول على معدل 97.9% في الثانوية العامة (الفرع العلمي) عام 2025، بعد النزوح المتكرر خلال الحرب.',
    cta: 'شاهد المحطات التعليمية والشخصية',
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
    caption: 'حفل تتويج مشروع «نقاء» بالمركز الأول عربياً في جائزة سيداري للابتكار البيئي 2026.',
    tag: 'جوائز عربية',
    year: '2026',
    pos: 'center 22%',
  },
  {
    id: 'g-cedare-remote',
    src: '/media/gal-cedare-remote.webp',
    title: 'العرض عن بُعد من غزة',
    caption: 'تقديم مشروع «نقاء» مباشرة من غزة عبر الاتصال المرئي خلال حفل الجائزة في القاهرة.',
    tag: 'غزة إلى العالم',
    year: '2026',
    pos: 'center 32%',
  },
  {
    id: 'g-gsg-mukhtabari',
    src: '/media/gal-gsg-mukhtabari.webp',
    title: 'الملتقى الشبابي الثاني — مختبري',
    caption: 'عرض ومناقشة مشروع «مختبري» ضمن الملتقى الشبابي الثاني، بمشاركة المجلس الأعلى للإبداع والتميز وGazaSkyGeeks.',
    tag: 'مشاريع',
    year: '2026',
    pos: 'center 32%',
  },
  {
    id: 'g-tfp-medal',
    src: '/media/pol-tfp-medal.webp',
    title: 'المركز الثالث — هاكاثون غزة',
    caption: 'مع سجى وسنا الأشقر بعد حصول الفريق على المركز الثالث عن مشروع جهاز الإنذار المبكر للمباني الآيلة للسقوط.',
    tag: 'إشراف وتدريب',
    year: '2026',
    pos: 'center 20%',
  },
  {
    id: 'g-school-robotics',
    src: '/media/gal-school-robotics.webp',
    title: 'فريق أوائل وقادة للموهوبين',
    caption: 'لقاء تدريبي تأسيسي مع طلاب الصف الثامن استعداداً للمشاركة في تحدي علوم المستقبل.',
    tag: 'تدريب',
    year: '2026',
    pos: 'center 25%',
  },
  {
    id: 'g-coastal-water',
    src: '/media/gal-coastal-water.webp',
    title: 'مصلحة مياه بلديات الساحل',
    caption: 'زيارة ميدانية خلال العمل على متطلبات منصة WaterSync لتنسيق توزيع المياه في غزة.',
    tag: 'عمل ميداني',
    year: '2026',
    pos: 'center 58%',
  },
  {
    id: 'g-zoom-itmain',
    src: '/media/gal-zoom-itmain.webp',
    title: 'فريق «اطمئن» — Zoom Challenge',
    caption: 'مشاركة فريق «اطمئن» في تحدي Zoom Challenge، وحصوله على جائزتي أفضل عرض وأفضل فريق ضمن برنامج تمكين إنسان.',
    tag: 'فريق عمل',
    year: '2026',
    pos: 'center 25%',
  },
  {
    id: 'g-sanabel-tawjihi',
    src: '/media/pol-sanabel-tawjihi.webp',
    title: 'تكريم الثانوية العامة',
    caption: 'تكريمي بعد الحصول على المرتبة الأولى لفرع الذكور في مدارس السنابل في الثانوية العامة عام 2025.',
    tag: 'تفوق',
    year: '2025',
    pos: 'center 18%',
  },
  {
    id: 'g-nayzak-stage',
    src: '/media/gal-nayzak-stage-2023.webp',
    title: 'منصة Tech Talent — النيزك',
    caption: 'عرض مشروع «محفّز عصب جفن العين» أمام لجنة التحكيم في برنامج Tech Talent 2023.',
    tag: 'ابتكار',
    year: '2023',
    pos: 'center 18%',
  },
  {
    id: 'g-malaysia',
    src: '/media/gal-malaysia-2022.webp',
    title: 'معرض المركز الماليزي بغزة',
    caption: 'عرض مشروع «أمان» ضمن معرض الابتكارات الإلكترونية والذكاء الاصطناعي في غزة.',
    tag: 'روبوت',
    year: '2022',
    pos: 'center 20%',
  },
  {
    id: 'g-clementina',
    src: '/media/gal-clementina-2021.webp',
    title: 'توقيع كتاب «كلمنتينا 2»',
    caption: 'توقيع المجموعة القصصية المشتركة ضمن مشروع الأديب الصغير في غزة.',
    tag: 'تأليف',
    year: '2021',
    pos: 'center 22%',
  },
  {
    id: 'g-quran',
    src: '/media/gal-quran-2018.webp',
    title: 'تكريم حفظة كتاب الله — غرب غزة',
    caption: 'إحدى محطات المسيرة القرآنية التي تُوّجت لاحقاً بسرد القرآن كاملاً في جلسة واحدة ضمن «صفوة الحفاظ 2».',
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
    role: 'عضو في الفريق',
    date: 'نوفمبر 2026',
    era: '2026',
    featured: true,
    title: 'مشروع «مختبري» في الملتقى الشبابي الثاني',
    excerpt:
      'شاركت مع فريقي في الملتقى الشبابي الثاني الذي نظمه المجلس الأعلى للإبداع والتميز بالتعاون مع GazaSkyGeeks واتحاد شركات أنظمة المعلومات الفلسطينية (بيتا)، لعرض مشروع «مختبري»: مختبر علوم تفاعلي رقمي يساعد طلبة الصفين السابع والثامن على فهم التجارب العلمية والتعلم من خلال التفاعل، بدلاً من الاعتماد على الحفظ وحده.',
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
    role: 'صاحب المشروع',
    date: 'أكتوبر 2026',
    era: '2026',
    featured: true,
    title: 'المركز الأول عربياً — جائزة سيداري للابتكار البيئي',
    titleEn: 'First in the Arab world, CEDARE environmental innovation award',
    excerpt:
      'حصل مشروعي «نقاء» على المركز الأول عربياً في جائزة سيداري للابتكار البيئي، بعد منافسة بين 237 مشروعاً من أكثر من 15 دولة عربية. وبسبب إغلاق المعبر، شاركت في حفل التكريم بالقاهرة عن بُعد من غزة.',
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
    role: 'مدرّب الفريق',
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
    role: 'مشارك بمشروع WaterSync',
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
    role: 'مشرف',
    date: 'سبتمبر 2026',
    era: '2026',
    featured: true,
    title: 'الإشراف على فريق حقق المركز الثالث في Tech From Palestine',
    titleEn: 'Mentor of the third-place team, Tech From Palestine hackathon',
    excerpt:
      'قدمت التوجيه والإشراف لفريق سجى وسنا الأشقر، الذي حصل على المركز الثالث في هاكاثون غزة للتكنولوجيا عن مشروع جهاز إنذار مبكر للمباني الآيلة للسقوط.',
    fullText:
      'انطلقت الفكرة من مأساة المباني المتضررة التي تنهار فجأة دون إنذار (كما حدث في مبنى السعادة)؛ صمّم الفريق نموذجاً أولياً يعتمد على متحكم Arduino لرصد درجات الميلان والاهتزازات المبكرة، وربطه بمنصة ويب لعرض القراءات وإعطاء تنبيه إخلاء قبل الانهيار لحماية أرواح الناس.',
    links: [
      {
        label: 'منشور Code Sprouts عن الجهاز',
        url: 'https://www.linkedin.com/posts/%D9%85%D8%B4%D8%B1%D9%88%D8%B9-%D8%AC%D9%87%D8%A7%D8%B2-%D8%A7%D9%84%D8%A7%D9%86%D8%B0%D8%A7%D8%B1-%D8%A7%D9%84%D9%85%D8%A8%D9%83%D8%B1-share-7501771932078559251-3eiG/',
      },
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
    role: 'عضو في الفريق',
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
    role: 'صاحب المشروع',
    date: 'مايو 2026',
    era: '2026',
    featured: true,
    title: 'المركز الثاني دولياً — التقنيات الجغرافية لإعمار غزة',
    titleEn: 'Second internationally, geospatial technologies for Gaza reconstruction',
    excerpt:
      'حصل مشروع WaterSync على المركز الثاني في المسابقة الدولية «حلول ذكية لدعم جهود الإعمار في قطاع غزة باستخدام التقنيات الجغرافية الحديثة» التي نظمتها الجامعة الإسلامية بغزة بالتعاون مع Skipperfly. بدأ المشروع فكرة ضمن هاكاثون، ثم عملنا على تطويرها إلى نموذج أولي ومقدمة لبحث علمي. وأجرينا مقابلة لجنة التحكيم الدولية عبر الإنترنت، رغم صعوبة الاتصال وانقطاع الكهرباء في غزة.',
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
    role: 'مشارك بالمشروع',
    date: 'يناير 2026',
    era: '2026',
    title: 'المركز الأول — هاكاثون البناء والإعمار 2026',
    titleEn: 'First place, Reconstruction Hackathon 2026',
    excerpt:
      'اختيار مشروع «ماء عادل — WaterSync» كأفضل مشروع بالمركز الأول من بين أكثر من 60 فريقاً بتنظيم المجلس الأعلى للإبداع والتميز.',
    photos: [
      {
        src: '/media/gal-hcie-watersync.webp',
        alt: 'شهادة المشاركة في هاكاثون البناء والإعمار',
        caption: 'شهادة المشاركة في الهاكاثون من المجلس الأعلى للإبداع والتميز.',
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
    title: '97.9% في الثانوية العامة — الفرع العلمي',
    excerpt:
      'حصلت على معدل 97.9% في الثانوية العامة (الفرع العلمي)، وحققت درجة 198 في الرياضيات، إلى جانب المرتبة الأولى لفرع الذكور في مدارس السنابل. جاء ذلك بعد النزوح أكثر من 13 مرة خلال الحرب.',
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
    role: 'عضو في الفريق',
    date: 'يونيو 2023',
    era: '2023-2025',
    featured: true,
    title: '«محفّز عصب جفن العين» — الثاني بالابتكارات في التيك تالنت',
    excerpt:
      'حصل مشروع «محفّز عصب جفن العين» على المركز الثاني في فئة الابتكارات، والمركز الرابع على مستوى غزة ضمن برنامج Tech Talent 2023 الذي نظمته مؤسسة النيزك. شاركت في هذا المشروع مع محمود مرتجى والمعتصم بالله الأشقر.',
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
    role: 'عضو في الفريق',
    date: '2022 – 2023',
    era: '2021-2022',
    featured: true,
    title: 'الميدالية الفضية الدولية — معرض سريلانكا للمخترعين',
    titleEn: 'International silver medal, Sri Lanka inventors’ exhibition',
    excerpt:
      'حصل مشروع «The Safety Smart Car» على الميدالية الفضية في مسار النقل ضمن المسابقة الدولية التي تنظمها هيئة المخترعين السريلانكية. شاركت في المشروع مع مجد أبو النور وأحمد إسماعيل.',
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
    role: 'متابع ومدرّب',
    date: 'مارس 2022',
    era: '2021-2022',
    title: 'المركز الثاني عالمياً في Codeavour (متابعة وتدريب)',
    titleEn: 'Second worldwide at Codeavour (mentoring and coaching)',
    excerpt:
      'متابعة وتدريب أختي سنا الأشقر عن مشروع «مصنّف النفايات الذكي IGSS» وفوز الفريق بلقب First Runner-Up عالمياً.',
    links: [
      { label: 'المشاريع الفائزة', url: 'https://www.youtube.com/playlist?list=PLmT77FqvdldynNs9W8GSRngdKF5xzn-dC' },
      { label: 'فيديو المشروع', url: 'https://youtu.be/HpNXr7eLxMs' },
      { label: 'خبر بلدية غزة', url: 'https://www.mogaza.org/news/%D8%B1%D8%A6%D9%8A%D8%B3-%D8%A8%D9%84%D8%AF%D9%8A%D8%A9-%D8%BA%D8%B2%D8%A9-%D9%8A%D9%83%D8%B1%D9%85-%D8%A7%D9%84%D8%B7%D9%81%D9%84%D8%A9-%D8%B3%D9%86%D8%A7-%D8%A7%D9%84%D8%A3%D8%B4%D9%82%D8%B1-%D9%84%D8%A7%D8%A8%D8%AA%D9%83%D8%A7%D8%B1%D9%87%D8%A7-%D9%85%D8%B4%D8%B1%D9%88%D8%B9%D8%A7-%D8%B0%D9%83%D9%8A%D8%A7-%D9%84%D9%81%D8%B1%D8%B2-%D8%A7%D9%84%D9%86%D9%81%D8%A7%D9%8A%D8%A7%D8%AA/14617' },
    ],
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
    body: 'أطوّر مواقع وتطبيقات باستخدام TypeScript وReact وNext.js وPreact، وأعمل مع قواعد بيانات PostgreSQL وPrisma. شملت المشاريع التي عملت عليها أنظمة لإدارة المدارس والورش ونقاط البيع، إلى جانب تطبيقات ومتاجر إلكترونية.',
  },
  {
    num: '02',
    title: 'الذكاء الاصطناعي والخرائط (AI · GIS)',
    body: 'أستخدم الذكاء الاصطناعي ونظم المعلومات الجغرافية (GIS) في بناء أدوات لتحليل البيانات المكانية وتطوير حلول لمشكلات البيئة والمياه. من أمثلة ذلك مشروع «نقاء» لإدارة جمع النفايات، و«ماء عادل» لتنسيق توزيع المياه الطارئة في غزة.',
  },
  {
    num: '03',
    title: 'الأنظمة المدمجة وإنترنت الأشياء',
    body: 'أعمل على بناء نماذج أولية باستخدام المتحكمات الدقيقة مثل Arduino وESP32، وربطها بالحساسات والكاميرات والبرمجيات. شملت تجاربي مشاريع السيارات الذكية وأجهزة الإنذار المبكر للمباني الآيلة للسقوط.',
  },
  {
    num: '04',
    title: 'التدريب والإشراف الطلابي',
    body: 'أدرّب وأوجّه فرقاً مدرسية في غزة في مجالات البرمجة والروبوت والذكاء الاصطناعي، وأساعد الطلاب على الانتقال من الفكرة إلى تنفيذ نموذج أولي وتجهيزه للمشاركة في المسابقات والمعارض.',
  },
];

/** Curated Flagship Projects Only (6 high-priority works — ready for live verification links!) */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'naqaa',
    status: 'قيد التطوير',
    num: '01',
    title: 'نقاء — NaqaaSync',
    subtitle: 'AI · GIS · الأول عربياً بجائزة سيداري 2026',
    summary: 'منصة جيومكانية تساعد البلديات على تخطيط مسارات شاحنات جمع النفايات وتنظيم العمل بينها، بهدف تقليل المسافات والوقود وتحسين كفاءة الجمع.',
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
    status: 'نموذج أولي',
    num: '02',
    title: 'ماء عادل — WaterSync',
    subtitle: 'GIS · الأول بالإعمار والثاني دولياً',
    summary: 'منصة تحليلية لتنسيق توزيع المياه الطارئة في غزة، وربط المؤسسات والجهات المعنية بالاعتماد على البيانات والاحتياجات المكانية.',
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
    summary: 'أداة لتحليل القراءة العربية الجهرية لدى الأطفال، وإعداد تدريبات موجهة بناءً على الكلمات التي يواجه الطفل صعوبة في قراءتها.',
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
    status: 'مكتمل',
    num: '04',
    title: '«نون» وأنظمة الإنتاج',
    subtitle: 'Full-Stack · 4 أنظمة مسلّمة لعملاء',
    summary: 'مجموعة من الأنظمة البرمجية التي تشمل إدارة المدارس والورش ونقاط البيع التي تعمل دون اتصال بالإنترنت، إضافة إلى متجر إلكتروني.',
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
    status: 'قيد التطوير',
    num: '05',
    title: 'مختبري الرقمي',
    subtitle: 'EdTech · الملتقى الشبابي الثاني',
    summary: 'مختبر علوم تفاعلي رقمي لطلاب الصفين السابع والثامن، يساعدهم على فهم المفاهيم العلمية من خلال التجربة والتفاعل بدلاً من الاعتماد على الحفظ فقط.',
    details:
      'بيئة تجارب رقمية تفاعلية تعوّض الفاقد التعليمي وغياب المختبرات المدرسية في مادة العلوم.',
    year: '2026',
    tag: 'EdTech',
    stack: ['Interactive Web', 'STEM UX'],
    icon: 'flask',
  },
  {
    id: 'eyelid',
    status: 'نموذج أولي',
    num: '06',
    title: 'محفّز عصب جفن العين',
    subtitle: 'Biomedical · الثاني بالابتكارات — النيزك',
    summary: 'نموذج أولي لجهاز مساعد على تحفيز رمش العين لدى المصابين بشلل العصب السابع.',
    details:
      'نموذج طبي هندسي نافس في برنامج Tech Talent 2023.',
    year: '2023',
    tag: 'Biomedical',
    stack: ['Embedded C', 'Microcontrollers'],
    icon: 'eye',
  },
];

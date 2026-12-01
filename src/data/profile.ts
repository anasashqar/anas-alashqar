import type { ProjectIconName } from '../components/Motifs';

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

export type MilestoneCategory = 'awards' | 'projects' | 'mentoring' | 'academic';

export interface MilestoneItem {
  year: string;
  category: MilestoneCategory;
  categoryLabel: string;
  title: string;
  detail: string;
}

export interface PolaroidShot {
  src: string;
  title: string;
  caption: string;
  pos?: string;
}

export type GalleryCategory = 'awards' | 'field' | 'certs';

export interface ShowcaseCard {
  id: string;
  category: GalleryCategory;
  badge: string;
  badgeCrimson?: boolean;
  year: string;
  title: string;
  caption: string;
  place: string;
  src: string;
  pos?: string;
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
  firstName: 'أنس',
  lastName: 'الأشقر',
  fullName: 'أنس يوسف الأشقر',
  topBarNote: 'أنس يوسف الأشقر · هندسة أنظمة حاسوب بجامعة الأزهر – غزة · الأول عربياً بجائزة سيداري 2026',
  breadcrumb: ['الملف الشخصي', 'غزة، فلسطين'],
  subtitle:
    'طالب هندسة أنظمة حاسوب بجامعة الأزهر – غزة، مطوّر أنظمة ويب وذكاء اصطناعي وخرائط جغرافية، ومدرّب روبوت للناشئة منذ 2014.',
  meta: {
    placeLabel: 'المدينة',
    placeVal: 'غزة، فلسطين',
    eduLabel: 'التحصيل',
    eduVal: 'الأزهر 94.07% · توجيهي 97.9%',
    pathLabel: 'المسار',
    pathVal: 'هندسة الحاسوب والذكاء الاصطناعي',
  },
  darkStatementKicker: 'من وسط غزة إلى الميدان',
  darkStatement:
    '«جميل إنك تشوف تعبك وفكرتك اللي طلعت من وسط المعاناة في غزة بتوصل وتترك أثر حقيقي على أرض الواقع — وما زال في القلب طموح أكبر.»',
  storyParagraphs: [
    'أنا أنس يوسف محمود الأشقر، طالب هندسة أنظمة حاسوب بجامعة الأزهر – غزة (معدل 94.07%). أنهيت الثانوية العامة بالفرع العلمي بمعدل 97.9% من مدرسة عرفات للموهوبين وحصدت المركز الأول على البنين بمدارس سنابل، رغم أكثر من ثلاثة عشر نزوحاً خلال الحرب. قبل ذلك أتممت حفظ القرآن الكريم وتسميعه كاملاً في جلسة واحدة ضمن «صفوة الحفاظ 2» عام 2023.',
    'في عملي الهندسي أركّز على حلول قريبة من الواقع وتخدم الناس فعلاً؛ أكتب بما يفهمه المطوّر التالي، والعامل في الميدان، ومن يراجع الأرقام. تصدّر مشروعي «نقاء» 237 مشروعاً من 15 دولة عربية ليحصد المركز الأول في جائزة سيداري للابتكار البيئي 2026 (وشاركت فيه عن بُعد من غزة بسبب إغلاق المعبر)، كما حصدت منصة «ماء عادل — WaterSync» المركز الأول في هاكاثون البناء والإعمار والمركز الثاني دولياً، إلى جانب بناء منصة «نبرة» لعُسر القراءة ومشروع «مختبري» وأربعة أنظمة برمجية سُلّمت لعملاء فعليين.',
    'شغفي بالروبوت والبرمجة بدأ باكراً منذ عام 2014، وامتد عبر جوائز محلية وعالمية بينها المركز الثاني عالمياً في Codeavour والميدالية الفضية في سريلانكا والميدالية الذهبية في كنجارو الرياضيات فلسطين ومشروع «محفز عصب جفن العين» مع مؤسسة النيزك. واليوم أنقل هذه التجربة للجيل الأصغر في غزة؛ من الإشراف على فريق فائز بالمركز الثالث في هاكاثون Tech From Palestine إلى تدريب ثلاثة طلاب من الصف الثامن لتمثيل غزة في «تحدي علوم المستقبل 2026–2027».',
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

export const STORY_POLAROIDS: PolaroidShot[] = [
  {
    src: '/media/pol-cedare-cairo.webp',
    title: 'حفل جائزة سيداري 2026 — القاهرة',
    caption: 'تتويج مشروع «نقاء» بالمركز الأول عربياً بحضور عمّي أ. هشام الأشقر وسفارة دولة فلسطين في القاهرة.',
  },
  {
    src: '/media/pol-sanabel-tawjihi.webp',
    title: 'الأول على البنين بالتوجيهي 97.9%',
    caption: 'حفل تكريم أوائل مدارس سنابل في غزة بعد مسار طويل من النزوح والاجتهاد.',
  },
  {
    src: '/media/pol-tfp-medal.webp',
    title: 'إشراف وتكريم بهاكاثون غزة (TFP)',
    caption: 'مع فريقي سجى وسنا الأشقر عقب فوز «جهاز الإنذار المبكر للمباني» بالمركز الثالث.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'naqaa',
    num: '01',
    title: 'نقاء — NaqaaSync',
    subtitle: 'الأول عربياً · جائزة سيداري للابتكار البيئي 2026',
    summary: 'بوابة جيومكانية وذكاء اصطناعي لبلديات غزة لتوجيه شاحنات النفايات بأقصر المسارات الآمنة.',
    details:
      'تصدّر 237 مشروعاً من 15 دولة عربية في جائزة مركز سيداري بالتعاون مع اتحاد الجامعات العربية. يضم ثلاث واجهات متكاملة (مدير النظام، البلديات والشركاء، السائقون) لتنظيم الجمع وتقليل استهلاك الوقود وتفادي الطرق المغلقة بالركام.',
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
    subtitle: 'الأول بهاكاثون الإعمار والثاني دولياً 2026',
    summary: 'منصة جيومكانية لتنسيق توزيع المياه الطارئة في غزة وربط الجهات الإغاثية بالميدان.',
    details:
      'فاز بالمركز الأول في هاكاثون البناء والإعمار (HCIE، أكثر من 60 فريقاً)، وبالمركز الثاني دولياً في مسابقة «حلول ذكية لدعم جهود الإعمار» (الجامعة الإسلامية × Skipperfly)، وعُرض رقمياً من غزة في معرض «إبداع فلسطين» ضمن المنتدى الوطني الحادي عشر في البيرة.',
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
    subtitle: 'منصة عربية لتحليل القراءة وتدريب الأطفال 2026',
    summary: 'نظام ذكاء اصطناعي صوتي يرصد تعثر القراءة العربية ويولّد تدريباً قصيراً من كلمات الطفل نفسه.',
    details:
      'يربط محاذاة صوتية قسرية (CTC Forced Aligner + Silero VAD + Phoneme ASR) بتأكيد المعلم بنقرة واحدة، ثم يولّد تدريباً موجَّهاً ويعيد قياس التحسن على الجملة نفسها. منشور حياً على Cloudflare Pages وHugging Face Spaces لجائزة الابتكار للدسلكسيا (ADC 2026).',
    year: '2026',
    tag: 'Speech AI · EdTech',
    stack: ['Preact', 'FastAPI', 'PyTorch', 'CTC Alignment'],
    icon: 'wave',
    link: { label: 'جرّب المنصة الحية', url: 'https://nabrah.pages.dev' },
  },
  {
    id: 'mukhtabari',
    num: '04',
    title: 'مختبري — المختبر التفاعلي',
    subtitle: 'الملتقى الشبابي الثاني · HCIE × GazaSkyGeeks',
    summary: 'مختبر علوم تفاعلي رقمي لطلبة السابع والثامن لعلاج الفاقد التعليمي وكسر الحفظ دون فهم.',
    details:
      'شاركنا به مع فريقي في فعالية المجلس الأعلى للإبداع والتميز بالتعاون مع GazaSkyGeeks لمعالجة الفاقد التعليمي في مادة العلوم عبر تجارب رقمية تفاعلية بديلة عن المختبرات المفقودة.',
    year: '2026',
    tag: 'EdTech · علوم',
    stack: ['Interactive Web', 'STEM Curriculum', 'UX'],
    icon: 'flask',
  },
  {
    id: 'early-warning',
    num: '05',
    title: 'جهاز الإنذار المبكر للمباني',
    subtitle: 'إشراف تقني · المركز الثالث هاكاثون TFP غزة 2026',
    summary: 'نموذج Arduino ولوحة ويب لرصد الميلان والاهتزازات في المباني المتضررة وإعطاء إنذار إخلاء.',
    details:
      'أشرفت فيه على فريقي سجى وسنا الأشقر ضمن هاكاثون Tech From Palestine (Code Sprouts). يرصد الاهتزازات غير الطبيعية مع ترشيح للإنذارات الكاذبة ويعرض القراءات والإنذارات على منصة ويب فورية.',
    year: '2026',
    tag: 'Arduino · IoT',
    stack: ['Arduino', 'C++', 'Sensors', 'Web Dashboard'],
    icon: 'shield',
  },
  {
    id: 'itmain',
    num: '06',
    title: 'مشروع «اطمئن» — تحدي 6 ساعات',
    subtitle: 'أفضل عرض وفريق · برنامج تمكين إنسان 2026',
    summary: 'حل رقمي متكامل انطلق من تحليل جذور المشكلة وصولاً لنموذج واضح خلال ست ساعات فقط.',
    details:
      'خلال تحدي Zoom Challenge في برنامج تمكين إنسان، قُدت فريقاً من أربعة مشاركين للانتقال من سيناريو واقعي إلى منتج متكامل وعرض مقنع حصد جائزة أفضل عرض وفريق.',
    year: '2026',
    tag: 'Product · Design',
    stack: ['Problem Framing', 'Product Design', 'Pitching'],
    icon: 'compass',
  },
  {
    id: 'noon-clients',
    num: '07',
    title: 'منظومة «نون» وأنظمة العملاء',
    subtitle: 'إنتاج فعلي · 4 أنظمة مسلّمة 2025–2026',
    summary: 'نظام إدارة مدارس متكامل، ومنظومة «المنجرة» للورش، ونقاط بيع دون إنترنت، ومتجر إلكتروني.',
    details:
      'تطوير كامل من قاعدة البيانات حتى الواجهة لمؤسسات وأعمال حقيقية تعمل في بيئات شحيحة الاتصال، مع اعتماد كامل على الاستقرار وسهولة التشغيل اليومي.',
    year: '2025–2026',
    tag: 'Full-Stack',
    stack: ['TypeScript', 'Next.js', 'Prisma', 'PostgreSQL'],
    icon: 'school',
    link: { label: 'نظام نون على GitHub', url: 'https://github.com/anasashqar/Noon-School' },
  },
  {
    id: 'voucher-safi',
    num: '08',
    title: 'VoucherChain ودفتر Safi',
    subtitle: 'توزيع مساعدات موثوق ودفتر حسابات رقمي 2026',
    summary: 'إدارة قسائم إغاثية بموثوقية عالية (Salam Hack) ودفتر حسابات رقمي للمستقلين والتجار.',
    details:
      'أدوات عملية لإدارة القسائم والتدقيق المالي الميداني دون تعقيد، إضافة إلى أدوات مفتوحة المصدر مثل moodle-mcp وPalCareer.',
    year: '2026',
    tag: 'Web · Tools',
    stack: ['React', 'Node.js', 'REST APIs', 'TypeScript'],
    icon: 'ledger',
    link: { label: 'كل المستودعات على GitHub', url: 'https://github.com/anasashqar' },
  },
  {
    id: 'eyelid',
    num: '09',
    title: 'محفّز عصب جفن العين',
    subtitle: 'الثاني بالابتكارات · التيك تالنت — النيزك 2023',
    summary: 'جهاز طبي مساند لإغلاق العين وتحفيز رمشها لدى المصابين بشلل العصب السابع.',
    details:
      'حصد المركز الثاني في الابتكارات والرابع على مستوى قطاع غزة في برنامج Tech Talent (مؤسسة النيزك)، وكان على بُعد مركز واحد من بعثة فلسطين العلمية إلى ناسا.',
    year: '2023',
    tag: 'Biomedical · IoT',
    stack: ['Embedded C', 'Microcontrollers', 'Medical Prototype'],
    icon: 'eye',
  },
  {
    id: 'aman-car',
    num: '10',
    title: 'أمان — السيارة الذكية',
    subtitle: 'المركز الثالث · معرض المركز الماليزي 2022',
    summary: 'نموذج سيارة ذكية بمتحكمات وحساسات لتعزيز السلامة المرورية وتفادي الحوادث.',
    details:
      'قُيّم المشروع أمام ثلاث لجان تحكيم في معرض الابتكارات الإلكترونية والذكاء الاصطناعي بالمركز الماليزي (مؤسسة أحباء ماليزيا) وحصل على المركز الثالث.',
    year: '2022',
    tag: 'Robotics · AI',
    stack: ['Arduino', 'Ultrasonic', 'Smart Mobility'],
    icon: 'car',
  },
  {
    id: 'ifhamni',
    num: '11',
    title: 'تطبيق «افهمني» للصم',
    subtitle: 'معرض فلسطين للتطبيقات والأجهزة الذكية 2022',
    summary: 'تطبيق هاتف محمول يسهّل تواصل فئة الصم عبر ترجمة لغة الإشارة إلى نص وصوت والعكس.',
    details:
      'طُوّر ضمن برامج التميز التكنولوجي بوزارة التربية والتعليم وعُرض في معرض فلسطين للتطبيقات والأجهزة الذكية بهدف كسر حاجز التواصل اليومي لذوي الإعاقة السمعية.',
    year: '2022',
    tag: 'Mobile · Accessibility',
    stack: ['Mobile App', 'Sign Language UI', 'Accessibility'],
    icon: 'hand',
  },
  {
    id: 'clementina',
    num: '12',
    title: 'كتاب «كلمنتينا 2»',
    subtitle: 'مشاركة في التأليف · الأديب الصغير 2021',
    summary: 'مشاركة أدبية في تأليف المجموعة القصصية «كلمنتينا 2 – الانضباط البيئي» وتوقيعها في غزة.',
    details:
      'ثمرة ورشة كتابة قصصية في منطقة غرب غزة التعليمية بالتعاون مع شركة أوركيد للتنمية والفنون، تعكس التكامل بين الكتابة والابتكار العلمي.',
    year: '2021',
    tag: 'تأليف · ثقافة',
    stack: ['كتابة إبداعية', 'وعي بيئي'],
    icon: 'book',
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    year: '2026–2027',
    category: 'mentoring',
    categoryLabel: 'تدريب وإشراف',
    title: 'تدريب فريق الصف الثامن في «تحدي علوم المستقبل» العربي',
    detail:
      'تدريب 3 طلاب من مدرسة أوائل وقادة (الحاضنة الأولى للموهوبين) من الصفر في إنترنت الأشياء والذكاء الاصطناعي للتنقل الذكي؛ إنجاز 3 لقاءات تأسيسية ونموذج إشارات المرور استعداداً للتسليم في فبراير–مارس 2027.',
  },
  {
    year: 'نوفمبر 2026',
    category: 'projects',
    categoryLabel: 'هاكاثونات ومشاريع',
    title: 'الملتقى الشبابي الثاني (GazaSkyGeeks × HCIE) ومنصة «نبرة»',
    detail:
      'المشاركة بمشروع «مختبري» المختبر التفاعلي الرقمي للعلوم لمعالجة الفاقد التعليمي، وبناء وإطلاق منصة «نبرة» للذكاء الاصطناعي الصوتي لعُسر القراءة العربية.',
  },
  {
    year: 'أكتوبر 2026',
    category: 'awards',
    categoryLabel: 'جوائز عربية وعالمية',
    title: 'المركز الأول عربياً — جائزة سيداري للابتكار البيئي 2026',
    detail:
      'تصدّر مشروعي «نقاء» 237 مشروعاً من 15 دولة عربية في الجائزة التي ينظمها مركز سيداري بالتعاون مع اتحاد الجامعات العربية. حالت ظروف المعبر دون السفر للقاهرة فشاركت عن بُعد، وحضر عمّي أ. هشام الأشقر والسفير د. ناجي الناجي.',
  },
  {
    year: 'أكتوبر 2026',
    category: 'projects',
    categoryLabel: 'هاكاثونات ومشاريع',
    title: 'معرض «إبداع فلسطين» — المنتدى الوطني الحادي عشر (البيرة)',
    detail:
      'عرض مشروع WaterSync رقمياً من غزة في افتتاح المنتدى الوطني الحادي عشر للمجلس الأعلى للإبداع والتميز تحت شعار «فلسطين الذكية» ضمن أكثر من 150 جهة مشاركة.',
  },
  {
    year: 'سبتمبر 2026',
    category: 'mentoring',
    categoryLabel: 'تدريب وإشراف',
    title: 'المركز الثالث (إشراف) بهاكاثون Tech From Palestine + برنامج Go Digital',
    detail:
      'الإشراف التقني على فريقي سجى وسنا الأشقر الفائز بالمركز الثالث عن «جهاز الإنذار المبكر للمباني الآيلة للسقوط»، وإتمام برنامج Go Digital Palestine (ITC × BTI بدعم اليابان والاستشاري كين وادا).',
  },
  {
    year: 'يوليو 2026',
    category: 'projects',
    categoryLabel: 'هاكاثونات ومشاريع',
    title: 'أفضل عرض وفريق في تحدي Zoom Challenge — مشروع «اطمئن»',
    detail:
      'قيادة فريق من 4 مشاركين في برنامج تمكين إنسان للانتقال خلال 6 ساعات فقط من فهم جذور التحدي إلى منتج متكامل وعرض نهائي حصد المركز الأفضل.',
  },
  {
    year: 'مايو 2026',
    category: 'awards',
    categoryLabel: 'جوائز عربية وعالمية',
    title: 'المركز الثاني دولياً (400 دولار) — مسابقة التقنيات الجغرافية لإعمار غزة',
    detail:
      'عن منصة WaterSync بتنظيم الجامعة الإسلامية وSkipperfly أمام لجنة تحكيم من تونس والمغرب وفلسطين؛ قدّمت العرض النهائي الساعة 11 ليلاً رغم صعوبة الكهرباء والإنترنت في غزة.',
  },
  {
    year: 'أبريل 2026',
    category: 'academic',
    categoryLabel: 'تميز أكاديمي',
    title: 'الاختيار ضمن 5,000 مطوّر في برنامج «Build with AI: Masr Edition»',
    detail:
      'الانضمام لمسار تطوير تطبيقات الذكاء الاصطناعي العملية وتكامل النماذج مع أنظمة الويب الحديثة.',
  },
  {
    year: 'يناير 2026',
    category: 'awards',
    categoryLabel: 'جوائز عربية وعالمية',
    title: 'المركز الأول — هاكاثون البناء والإعمار 2026 (المجلس الأعلى للإبداع)',
    detail:
      'فوز مشروع «ماء عادل — WaterSync» بالمركز الأول من بين أكثر من 60 فريقاً في هاكاثون البناء والإعمار.',
  },
  {
    year: '2025',
    category: 'academic',
    categoryLabel: 'تميز أكاديمي',
    title: 'توجيهي علمي 97.9% (الأول على البنين بسنابل) والالتحاق بجامعة الأزهر 94.07%',
    detail:
      'اجتياز الثانوية العامة بتفوق من مدرسة عرفات للموهوبين بعد أكثر من 13 نزوحاً خلال الحرب، والبدء في هندسة أنظمة الحاسوب إلى جانب تسليم 4 أنظمة برمجية لعملاء فعليين.',
  },
  {
    year: 'أغسطس 2023',
    category: 'academic',
    categoryLabel: 'تميز أكاديمي',
    title: '«صفوة الحفاظ 2» — إتمام تسميع القرآن الكريم كاملاً في يوم واحد',
    detail:
      'اجتياز تسميع القرآن الكريم كاملاً على جلسة واحدة بلا أخطاء، استكمالاً للمركز الأول غرب غزة في مسابقة 20 جزءاً عام 2019.',
  },
  {
    year: 'يونيو 2023',
    category: 'awards',
    categoryLabel: 'جوائز عربية وعالمية',
    title: 'ميدالية فضية بمعرض سريلانكا الدولي + المركز الثاني بالتيك تالنت (النيزك)',
    detail:
      'تتويج دولي بميدالية فضية في معرض سريلانكا للمخترعين، وحصد المركز الثاني بالابتكارات (الرابع على غزة) عن «محفّز عصب جفن العين» على بُعد خطوة واحدة من بعثة ناسا.',
  },
  {
    year: '2022',
    category: 'awards',
    categoryLabel: 'جوائز عربية وعالمية',
    title: 'الأول بالمختبر الرقمي + الثالث بالمركز الماليزي + شهادة اليونسكو واليابان',
    detail:
      'المركز الأول في مسابقة المختبر الرقمي (وزارة التربية والتعليم)، والمركز الثالث بمعرض الابتكارات بالمركز الماليزي عن السيارة الذكية «أمان»، وشهادة STEM من اليونسكو واليابان، وبرامج Python وتعلم الآلة بالقطان وFlutter بإدراك غزة.',
  },
  {
    year: '2021',
    category: 'awards',
    categoryLabel: 'جوائز عربية وعالمية',
    title: 'المركز الثاني عالمياً في Codeavour + ذهبية كنجارو الرياضيات فلسطين',
    detail:
      'المركز الثاني على مستوى العالم في مسابقة Codeavour للبرمجة والذكاء الاصطناعي، والميدالية الذهبية ضمن العشرة الأوائل وطنياً في كنجارو الرياضيات، والأول بجائزة ناهض وسهام الريس «تحدي العقول»، وتدريب عن بُعد مع مدرب من المملكة المتحدة، وتوقيع كتاب «كلمنتينا 2».',
  },
  {
    year: '2020',
    category: 'academic',
    categoryLabel: 'تميز أكاديمي',
    title: 'الأول بالنسخة الأولى من كنجارو الرياضيات + الكأس الذهبي بالشطرنج',
    detail:
      'المركز الأول محلياً في انطلاقة مسابقة كنجارو الرياضيات فلسطين، والفوز بالكأس الذهبي في بطولة فيشر للشطرنج.',
  },
  {
    year: '2014–2019',
    category: 'mentoring',
    categoryLabel: 'تدريب وإشراف',
    title: 'التأسيس المبكر في الروبوت والبرمجة والرياضيات (الخوارزمي والقطان وتفاعل)',
    detail:
      'بداية المسيرة منذ 2014 في مهارات الحساب (الخوارزمي الصغير)، والمركز الثاني على قطاع غزة بمسابقة الوكالة للرياضيات 2016، وبرنامج مهندسو الروبوت بمؤسسة القطان 2018، وعرض تطبيقات AppInventor بمركز تفاعل 2018.',
  },
];

export const SHOWCASE: ShowcaseCard[] = [
  {
    id: 'cedare-cert',
    category: 'certs',
    badge: 'المركز الأول عربياً',
    badgeCrimson: true,
    year: '2026',
    title: 'شهادة جائزة سيداري 2026',
    caption: 'شهادة المركز الأول موقّعة من مركز سيداري واتحاد الجامعات العربية عن مشروع «نقاء» من فلسطين.',
    place: 'القاهرة / جامعة الأزهر – غزة',
    src: '/media/gal-cedare-cert.webp',
    pos: 'center center',
  },
  {
    id: 'cedare-remote',
    category: 'awards',
    badge: 'مشاركة عن بُعد',
    badgeCrimson: true,
    year: '2026',
    title: 'من غزة إلى منصة القاهرة',
    caption: 'أثناء عرض مشروع «نقاء» عن بُعد في حفل جائزة سيداري بعد أن حال إغلاق المعبر دون السفر.',
    place: 'غزة ← القاهرة',
    src: '/media/gal-cedare-remote.webp',
    pos: 'center 25%',
  },
  {
    id: 'gsg-mukhtabari',
    category: 'field',
    badge: 'الملتقى الشبابي الثاني',
    year: '2026',
    title: 'فريق «مختبري» — GSG × HCIE',
    caption: 'خلال نقاشات مشروع المختبر التفاعلي الرقمي للعلوم في فعالية المجلس الأعلى ومركز GazaSkyGeeks بغزة.',
    place: 'غزة، فلسطين',
    src: '/media/gal-gsg-mukhtabari.webp',
    pos: 'center 42%',
  },
  {
    id: 'school-robotics',
    category: 'field',
    badge: 'تحدي علوم المستقبل',
    year: '2026',
    title: 'مدرسة أوائل وقادة للموهوبين',
    caption: 'مناقشة النماذج الروبوتية للسيارات الذكية وخطة تدريب طلاب الصف الثامن مع إدارة المدرسة.',
    place: 'غزة، فلسطين',
    src: '/media/gal-school-robotics.webp',
    pos: 'center 46%',
  },
  {
    id: 'tfp-device',
    category: 'field',
    badge: 'إشراف · المركز الثالث',
    badgeCrimson: true,
    year: '2026',
    title: 'جهاز الإنذار المبكر للمباني',
    caption: 'نموذج Arduino ومنصة الويب التي نفّذتها سجى وسنا الأشقر تحت إشرافي في هاكاثون TFP غزة.',
    place: 'هاكاثون غزة للشباب',
    src: '/media/gal-tfp-device.webp',
    pos: 'center 35%',
  },
  {
    id: 'zoom-itmain',
    category: 'awards',
    badge: 'أفضل عرض وفريق',
    year: '2026',
    title: 'فريق «اطمئن» في تحدي 6 ساعات',
    caption: 'مع الفريق الفائز بجائزة أفضل عرض في Zoom Challenge ضمن برنامج تمكين إنسان.',
    place: 'غزة، فلسطين',
    src: '/media/gal-zoom-itmain.webp',
    pos: 'center 30%',
  },
  {
    id: 'coastal-water',
    category: 'field',
    badge: 'توثيق ميداني',
    year: '2026',
    title: 'مصلحة مياه بلديات الساحل',
    caption: 'زيارة ميدانية خلال تطوير منظومة WaterSync لربط التصميم الجيومكاني باحتياج الميدان.',
    place: 'غزة، فلسطين',
    src: '/media/gal-coastal-water.webp',
    pos: 'center 35%',
  },
  {
    id: 'hcie-watersync',
    category: 'certs',
    badge: 'المركز الأول · 60+ فريقاً',
    year: '2026',
    title: 'شهادة هاكاثون البناء والإعمار',
    caption: 'المجلس الأعلى للإبداع والتميز عن مشروع «ماء عادل — WaterSync».',
    place: 'المجلس الأعلى للإبداع',
    src: '/media/gal-hcie-watersync.webp',
    pos: 'center center',
  },
  {
    id: 'nayzak-2023',
    category: 'awards',
    badge: 'النيزك · التيك تالنت',
    year: '2023',
    title: 'عرض «محفز عصب جفن العين»',
    caption: 'أثناء شرح النموذج الطبي للجنة التحكيم في معرض Tech Talent 2023 (الثاني بالابتكارات).',
    place: 'مؤسسة النيزك — غزة',
    src: '/media/gal-nayzak-2023.webp',
    pos: 'center 25%',
  },
  {
    id: 'malaysia-2022',
    category: 'awards',
    badge: 'المركز الماليزي',
    year: '2022',
    title: 'منصة معرض الابتكارات والذكاء الاصطناعي',
    caption: 'خلال افتتاح معرض الابتكارات الإلكترونية والذكاء الاصطناعي وفوز «أمان» بالمركز الثالث.',
    place: 'المركز الماليزي — غزة',
    src: '/media/gal-malaysia-2022.webp',
    pos: 'center 22%',
  },
  {
    id: 'kangaroo-gold',
    category: 'certs',
    badge: 'الميدالية الذهبية',
    badgeCrimson: true,
    year: '2021',
    title: 'كنجارو الرياضيات فلسطين 2021',
    caption: 'الميدالية الذهبية ضمن العشرة الأوائل على مستوى فلسطين في المسابقة الدولية للرياضيات.',
    place: 'فلسطين',
    src: '/media/gal-kangaroo-gold.webp',
    pos: 'center center',
  },
  {
    id: 'safwa-2023',
    category: 'certs',
    badge: 'صفوة الحفاظ 2',
    year: '2023',
    title: 'إتمام تسميع القرآن في جلسة واحدة',
    caption: 'شهادة تهنئة بإتمام تسميع القرآن الكريم كاملاً في يوم واحد دون أخطاء ضمن صفوة الحفاظ 2.',
    place: 'غزة، فلسطين',
    src: '/media/gal-safwa-2023.webp',
    pos: 'center center',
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

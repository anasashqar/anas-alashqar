import type { ProjectIconName } from '../components/Motifs';

export interface PostPhoto {
  src: string;
  alt: string;
  caption: string;
  pos?: string;
}

export type EraFilter = 'featured' | '2026' | '2023-2025' | '2021-2022' | '2014-2019' | 'all';

export interface ArchiveEntry {
  id: string;
  date: string;
  era: '2026' | '2023-2025' | '2021-2022' | '2014-2019';
  featured?: boolean;
  source: 'فيسبوك' | 'لينكدإن' | 'فيسبوك ولينكدإن' | 'شهادة رسمية';
  categoryLabel: string;
  title: string;
  excerpt: string;
  fullText?: string;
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
  topBarNote: 'أنس يوسف الأشقر · هندسة أنظمة حاسوب بجامعة الأزهر – غزة · مسار STEM والروبوت منذ 2014',
  breadcrumb: ['الملف الشخصي', 'غزة، فلسطين'],
  subtitle:
    'طالب هندسة أنظمة حاسوب بجامعة الأزهر – غزة، مطوّر أنظمة ويب وذكاء اصطناعي وخرائط جغرافية، ومسار تعلّم ومشاركات وتدريب في STEM والروبوت منذ 2014.',
  meta: {
    placeLabel: 'المدينة',
    placeVal: 'غزة، فلسطين',
    eduLabel: 'التحصيل',
    eduVal: 'الأزهر 94.07% · توجيهي 97.9%',
    pathLabel: 'التخصص',
    pathVal: 'هندسة الحاسوب والذكاء الاصطناعي',
  },
  darkStatementKicker: 'من منشوراتي',
  darkStatement:
    '«جميل إنك تشوف تعبك وفكرتك اللي طلعت من وسط المعاناة في غزة بتوصل وبتنذكر بهذا التقدير — وما زال في القلب طموح أكبر، وفي الروح عهد لا ينكسر بأن نكون حيث يليق بنا أن نكون.»',
  storyLeadWord: 'أنس',
  storyParagraphs: [
    'يوسف محمود الأشقر، طالب هندسة أنظمة حاسوب في جامعة الأزهر – غزة (معدل 94.07%)، وخريج مدرسة عرفات للموهوبين بالفرع العلمي بمعدل 97.9% بعد أكثر من ثلاثة عشر نزوحاً خلال الحرب، وحافظ لكتاب الله كاملاً على جلسة واحدة ضمن «صفوة الحفاظ 2».',
    'أبني أنظمة ويب وذكاء اصطناعي وخرائط جغرافية تنبع من حاجة حقيقية في الميدان؛ أكتب بما يفهمه المطوّر التالي، والعامل في الميدان، ومن يراجع الأرقام. جمعت هنا أهم المحطات والمنشورات والشهادات والمشاريع التي شكّلت مسيرتي منذ عام 2014 حتى اليوم.',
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

/** 3 Fanned-Polaroid Journey Track Cards inside 01 السيرة والمسارات */
export const JOURNEY_TRACKS: JourneyTrack[] = [
  {
    id: 'track-innovation',
    meta: '3 محطات · 2026',
    title: 'الابتكار والذكاء الاصطناعي',
    desc: 'من «نقاء» الأول عربياً و«ماء عادل» الجيومكاني إلى «مختبري» ومنصة «نبرة» الصوتية.',
    cta: 'استعرض محطات 2026',
    action: { type: 'era', era: '2026' },
    photos: [
      { src: '/media/pol-cedare-cairo.webp', alt: 'حفل جائزة سيداري بالقاهرة', pos: 'center 25%' },
      { src: '/media/gal-coastal-water.webp', alt: 'مصلحة مياه بلديات الساحل', pos: 'center 58%' },
      { src: '/media/gal-gsg-mukhtabari.webp', alt: 'مشروع مختبري في غزة', pos: 'center 35%' },
    ],
  },
  {
    id: 'track-stem',
    meta: 'STEM والروبوت · 2014 – 2026',
    title: 'مسار STEM وتدريب الناشئة',
    desc: 'تعلّم ومناهج ومشاركات منذ 2014 تطوّرت إلى إشراف وتدريب فرق الروبوت والابتكار في غزة.',
    cta: 'اطّلع على مبادرة 2027',
    action: { type: 'section', id: 'initiative' },
    photos: [
      { src: '/media/pol-tfp-medal.webp', alt: 'تكريم هاكاثون غزة للتكنولوجيا', pos: 'center 20%' },
      { src: '/media/gal-nayzak-stage-2023.webp', alt: 'منصة التيك تالنت 2023', pos: 'center 18%' },
      { src: '/media/gal-malaysia-2022.webp', alt: 'معرض المركز الماليزي للابتكارات', pos: 'center 20%' },
    ],
  },
  {
    id: 'track-resilience',
    meta: 'تفوق وهوية · 2018 – 2025',
    title: 'القرآن والتفوق تحت الضغط',
    desc: 'إتمام سرد القرآن الكريم في جلسة واحدة والتفوق بالتوجيهي 97.9% بعد أكثر من 13 نزوحاً.',
    cta: 'اقرأ محطات 2023 – 2025',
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
    caption: 'تتويج مشروع «نقاء» بالمركز الأول عربياً بحضور ممثّل سفارة دولة فلسطين وعمّي أ. هشام الأشقر.',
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
    caption: 'لقاء تأسيسي في غزة لتدريب طلاب الصف الثامن لتحدي علوم المستقبل 2027.',
    tag: 'فريق 2027',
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
    title: 'الأول على البنين — 97.9%',
    caption: 'تكريم التوجيهي العلمي بمدارس السنابل بعد أكثر من 13 نزوحاً خلال الحرب.',
    tag: 'تفوق أكاديمي',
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
    tag: 'STEM',
    year: '2022',
    pos: 'center 20%',
  },
  {
    id: 'g-clementina',
    src: '/media/gal-clementina-2021.webp',
    title: 'توقيع كتاب «كلمنتينا 2»',
    caption: 'على منصة توقيع المجموعة القصصية المشتركة ضمن مشروع الأديب الصغير بغزة.',
    tag: 'تأليف وثقافة',
    year: '2021',
    pos: 'center 22%',
  },
  {
    id: 'g-quran',
    src: '/media/gal-quran-2018.webp',
    title: 'تكريم حفظة كتاب الله — غرب غزة',
    caption: 'إحدى محطات المسيرة القرآنية التي تُوّجت بسرد القرآن كاملاً في جلسة واحدة.',
    tag: 'قرآن وهوية',
    year: '2018',
    pos: 'center 20%',
  },
];

/**
 * 02 · 20 cleanly separated chronological milestones directly from Anas's Facebook, LinkedIn, & official certificates.
 * Default view shows the 7 featured highlights cleanly; users can filter by era or expand all 20 + all photos on demand.
 */
export const ARCHIVE_POSTS: ArchiveEntry[] = [
  {
    id: 'mukhtabari-2026',
    date: 'نوفمبر 2026',
    era: '2026',
    featured: true,
    source: 'لينكدإن',
    categoryLabel: 'مشاريع وميدان',
    title: 'مشروع «مختبري» في الملتقى الشبابي الثاني (المجلس الأعلى × GazaSkyGeeks)',
    excerpt:
      '«شاركت وفريقي في فعالية المجلس الأعلى للتميز والإبداع بالتعاون مع GazaSkyGeeks بمشروع "مختبري" المختبر التفاعلي الرقمي، لعلاج الفاقد التعليمي وكسر قاعدة الحفظ بدون فهم في مادة العلوم لمرحلة السابع والثامن.»',
    fullText:
      'هل أصبحت الـ SoftSkills هي المعيار في سوق العمل الجديد؟! كانت تجربة مميزة وقيّمة مع فريقي م. محمد أبو عقلين، وتعلّمت منها أن المشروع الناجح ينبع من مشكلة واحتياج حقيقي، كما أن التركيز على النتيجة والقيمة المضافة ومهارات العرض والتسويق لها أهمية تساوي قوة الفكرة. نتمنى لهذا المشروع أن يبصر النور قريباً.',
    photos: [
      {
        src: '/media/gal-gsg-mukhtabari.webp',
        alt: 'فعالية المجلس الأعلى وGazaSkyGeeks لمشروع مختبري',
        caption: 'خلال نقاشات مشروع «مختبري» في الملتقى الشبابي الثاني بغزة.',
        pos: 'center 35%',
      },
    ],
  },
  {
    id: 'cedare-2026',
    date: '4 أكتوبر 2026',
    era: '2026',
    featured: true,
    source: 'فيسبوك ولينكدإن',
    categoryLabel: 'جوائز عربية وعالمية',
    title: 'المركز الأول عربياً — جائزة سيداري للابتكار البيئي 2026 (مشروع «نقاء»)',
    excerpt:
      '«بفضل الله، تصدّر مشروعي "نقاء" 237 مشروعاً من أكثر من 15 دولة عربية، في الجائزة التي ينظمها مركز سيداري بالتعاون مع اتحاد الجامعات العربية. كان مقرراً أن أعرض المشروع حضورياً في القاهرة، لكن إغلاق المعبر حال دون ذلك، فشاركت عن بُعد. هكذا هي غزة، نصل إلى الفرصة ثم يقف المعبر بيننا وبينها.»',
    fullText:
      '«نقاء» منظومة تُعين بلديات غزة على إدارة جمع النفايات وتوجيه الشاحنات عبر مسارات أقصر وأكثر أماناً في ظل شحّ الوقود وانسداد الطرق بالركام عبر ثلاث واجهات متكاملة.\nشكراً لعمّي الأستاذ هشام الأشقر الذي حضر بالنيابة عني في القاهرة، وللسفير د. ناجي الناجي ممثلاً عن سفارة دولة فلسطين، ولمركز سيداري واتحاد الجامعات العربية. أسأل الله أن يكون «نقاء» بداية لعمل ينفع الناس على أرض الواقع.',
    photos: [
      {
        src: '/media/gal-cedare-cert.webp',
        alt: 'شهادة المركز الأول بجائزة سيداري 2026',
        caption: 'الشهادة الرسمية الموقّعة من مركز سيداري واتحاد الجامعات العربية — المركز الأول لدولة فلسطين.',
      },
      {
        src: '/media/gal-cedare-remote.webp',
        alt: 'المشاركة عن بعد من غزة في حفل القاهرة',
        caption: 'أثناء العرض عن بُعد من غزة مع ظهور قاعة الحفل بالقاهرة في الزاوية بعد إغلاق المعبر.',
        pos: 'center 22%',
      },
      {
        src: '/media/gal-cedare-hall.webp',
        alt: 'شاشة حفل القاهرة تمثيل فلسطين',
        caption: 'شاشة الحفل بالقاهرة أثناء كلمة القائم بأعمال سفارة دولة فلسطين د. ناجي الناجي.',
      },
    ],
  },
  {
    id: 'smarter-palestine-2026',
    date: 'أكتوبر 2026',
    era: '2026',
    source: 'لينكدإن',
    categoryLabel: 'معارض ومؤتمرات',
    title: 'معرض «إبداع فلسطين» — المنتدى الوطني الحادي عشر في البيرة',
    excerpt:
      '«جانب من مشاركتي في معرض "إبداع فلسطين" ضمن المنتدى الوطني الحادي عشر للمجلس الأعلى للإبداع والتميز تحت شعار "فلسطين الذكية" في البيرة؛ حيث عُرضت مشاريعنا في غزة رقمياً في افتتاح المؤتمر ومن ضمنها WaterSync بين أكثر من 150 جهة مشاركة. رغم المسافات.. يظل الإبداع جسراً يجمعنا!»',
  },
  {
    id: 'tfp-2026',
    date: 'سبتمبر 2026',
    era: '2026',
    featured: true,
    source: 'لينكدإن',
    categoryLabel: 'تدريب وإشراف',
    title: 'المركز الثالث (إشراف) في هاكاثون Tech From Palestine — جهاز الإنذار المبكر للمباني',
    excerpt:
      '«إشراف وتوجيه لفريقي سجى وسنا الأشقر الفائز بالمركز الثالث في هاكاثون غزة للتكنولوجيا عن جهاز يتركّب في المباني الآيلة للسقوط لرصد الميلان والاهتزازات المبكرة وإعطاء تنبيه إخلاء عبر Arduino ومنصة ويب فورية.»',
    fullText:
      'الفكرة انطلقت من مأساة المباني المتضررة التي تنهار فجأة دون إنذار مثل حادثة مبنى السعادة؛ صمّم الفريق نموذجاً أولياً ببرمجة C++ على Arduino مع ترشيح للإنذارات الكاذبة وربطه بلوحة ويب لعرض القراءات الحية بتكلفة منخفضة.',
    photos: [
      {
        src: '/media/pol-tfp-medal.webp',
        alt: 'تكريم المركز الثالث في هاكاثون Tech From Palestine',
        caption: 'مع سجى وسنا الأشقر عقب التتويج بالمركز الثالث في هاكاثون غزة للتكنولوجيا (Code Sprouts).',
        pos: 'center 20%',
      },
      {
        src: '/media/gal-tfp-device.webp',
        alt: 'نموذج جهاز الإنذار المبكر للمباني',
        caption: 'النموذج الأولي لجهاز الإنذار المبكر للمباني الآيلة للسقوط مع لوحة القراءات الحية.',
        pos: 'center 30%',
      },
    ],
  },
  {
    id: 'godigital-2026',
    date: '4 سبتمبر 2026',
    era: '2026',
    source: 'لينكدإن',
    categoryLabel: 'تطوير مهني',
    title: 'إتمام برنامج Go Digital Palestine (مركز التجارة الدولي ITC × BTI × اليابان)',
    excerpt:
      '«أنهيت مرحلة التدريب في برنامج Go Digital Palestine بتنظيم مركز التجارة الدولي وحاضنة BTI وبدعم من شعب اليابان؛ تعلّمنا فيه أساليب العمل الحر وبناء الثقة مع الشركات الدولية واليابانية بحضور الاستشاري الياباني كين وادا.»',
    photos: [
      {
        src: '/media/cert-godigital-2026.webp',
        alt: 'شهادة إتمام برنامج Go Digital Palestine',
        caption: 'الشهادة الرسمية الصادرة عن مركز التجارة الدولي (ITC) وحاضنة BTI بدعم من شعب اليابان — 4 سبتمبر 2026.',
      },
    ],
  },
  {
    id: 'zoom-itmain-2026',
    date: 'يوليو 2026',
    era: '2026',
    source: 'لينكدإن',
    categoryLabel: 'مشاريع وميدان',
    title: 'أفضل عرض وفريق في تحدي Zoom Challenge — مشروع «اطمئن» في 6 ساعات',
    excerpt:
      '«المثير في التجربة لم يكن المنتج نفسه، بل الطريقة التي وصلنا بها إليه. وخلال 6 ساعات فقط انتقلنا من مجرد قصة إلى منتج واضح المعالم قادرين على عرضه والدفاع عنه؛ لأننا لم نبنِ حلاً لمشكلة افترضناها، بل لمشكلة فهمناها أولاً.»',
    fullText:
      'ضمن تحدي برنامج تمكين إنسان مع فريقي عماد العمراني وهدى لولو وعبير الترك؛ مررنا بمراحل فهم التحدي وتحليل الأسباب وربط التفاصيل قبل تصميم الحل النهائي.',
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
    date: '4 مايو 2026',
    era: '2026',
    featured: true,
    source: 'فيسبوك ولينكدإن',
    categoryLabel: 'جوائز عربية وعالمية',
    title: 'المركز الثاني دولياً (400 دولار) — مسابقة التقنيات الجغرافية لإعمار غزة (WaterSync)',
    excerpt:
      '«سابقاً كانت مجرد فكرة في هاكاثون، واليوم أصبحت نموذجاً أولياً ومقدمة لبحث علمي. أذكر أن موعد المقابلة مع لجنة التحكيم الدولية (من تونس والمغرب وفلسطين) كان الساعة 11 ليلاً رغم صعوبة توفّر الإنترنت والكهرباء في غزة.»',
    fullText:
      'بتنظيم الجامعة الإسلامية بغزة وبالتعاون مع Skipperfly؛ تدمج منصة WaterSync نظم المعلومات الجغرافية والذكاء الاصطناعي لتنسيق توزيع المياه الطارئة وتقليل الازدواجية بين الجهات الإغاثية.',
    photos: [
      {
        src: '/media/gal-coastal-water.webp',
        alt: 'زيارة ميدانية لمصلحة مياه بلديات الساحل',
        caption: 'زيارة ميدانية لمصلحة مياه بلديات الساحل في غزة خلال تطوير متطلبات WaterSync.',
        pos: 'center 62%',
      },
    ],
  },
  {
    id: 'build-with-ai-2026',
    date: 'أبريل 2026',
    era: '2026',
    source: 'شهادة رسمية',
    categoryLabel: 'ذكاء اصطناعي',
    title: 'الاختيار ضمن 5,000 مطوّر في برنامج «Build with AI: Masr Edition» وبناء «نبرة»',
    excerpt:
      'الاختيار ضمن مسار تطوير تطبيقات الذكاء الاصطناعي العملية، بالتوازي مع تطوير وإطلاق منصة «نبرة» للذكاء الاصطناعي الصوتي لعُسر القراءة العربية وتسليم 4 أنظمة إنتاجية لعملاء فعليين.',
  },
  {
    id: 'watersync-hcie-2026',
    date: '28 يناير 2026',
    era: '2026',
    source: 'فيسبوك',
    categoryLabel: 'جوائز محلية',
    title: 'المركز الأول — هاكاثون البناء والإعمار 2026 (المجلس الأعلى للإبداع والتميز)',
    excerpt:
      '«بفضل الله وتوفيقه، تم اختيار مشروعنا (ماء عادل - WaterSync) كأفضل مشروع في هاكاثون البناء والإعمار لهذا العام وحصوله على المركز الأول من بين أكثر من 60 فريقاً.»',
    photos: [
      {
        src: '/media/gal-hcie-watersync.webp',
        alt: 'شهادة المركز الأول هاكاثون البناء والإعمار',
        caption: 'الشهادة الرسمية من المجلس الأعلى للإبداع والتميز عن هاكاثون البناء والإعمار 2026.',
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
    date: 'أكتوبر – ديسمبر 2025',
    era: '2023-2025',
    featured: true,
    source: 'فيسبوك',
    categoryLabel: 'تميز أكاديمي',
    title: 'التوجيهي العلمي 97.9% والأول على البنين بسنابل رغم أكثر من 13 نزوحاً',
    excerpt:
      '«رغم ما مررنا به من ظروف الحرب والنزوح المتكرر الذي تجاوز 13 مرة، وفقدان البيت والأمان… أكرمني الله بالتفوق في الثانوية العامة بمعدل 97.9% (198 في الرياضيات)، والمرتبة الأولى لفرع الذكور على مستوى مدارس السنابل التعليمية.»',
    fullText:
      'وبين ركام الأيام، يولد الأمل حين نؤمن أن للجدّ ثمرة، وللسعي أثر لا يضيع. التحقت بعدها بكلية هندسة أنظمة الحاسوب في جامعة الأزهر – غزة بمعدل 94.07%.',
  },
  {
    id: 'safwa-2023',
    date: '17 أغسطس 2023',
    era: '2023-2025',
    source: 'فيسبوك',
    categoryLabel: 'قرآن وهوية',
    title: '«صفوة الحفاظ 2» — اجتياز السرد القرآني كاملاً في يوم واحد دون أخطاء',
    excerpt:
      '«"الحمد لله الذي هدانا لهذا وما كنا لنهتدي لولا أن هدانا الله" — الحمد لله الذي أكرمني باجتياز السرد القرآني يوم صفوة الحفاظ 15/8 دون أخطاء، إتماماً لتسميع القرآن الكريم كاملاً على جلسة واحدة.»',
    photos: [
      {
        src: '/media/gal-safwa-2023.webp',
        alt: 'شهادة تهنئة صفوة الحفاظ 2',
        caption: 'بطاقة التهنئة الرسمية بإتمام تسميع القرآن الكريم كاملاً في جلسة واحدة ضمن صفوة الحفاظ 2.',
      },
    ],
  },
  {
    id: 'nayzak-2023',
    date: '8 يونيو 2023',
    era: '2023-2025',
    featured: true,
    source: 'فيسبوك',
    categoryLabel: 'جوائز وابتكار',
    title: '«محفّز عصب جفن العين» — الثاني بالابتكارات في التيك تالنت 2023 (مؤسسة النيزك)',
    excerpt:
      '«الحمد لله كان تقييمنا المركز الثاني في فئة الابتكارات والرابع على غزة في مسابقة Tech Talent 2023، وكنا على مقربة مركز واحد فقط من رحلة الابتعاث الفلسطينية لناسا! الشكر لفريقي محمود مرتجى والمعتصم بالله الأشقر.. وغزة حلوة بوجودنا فيها.»',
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
        caption: 'أثناء شرح نموذج «محفز العين الجامدة» أمام لجنة التحكيم في معرض Tech Talent.',
        pos: 'center 22%',
      },
      {
        src: '/media/cert-nayzak-poster-2023.webp',
        alt: 'البوستر العلمي الكامل لمحفز عصب جفن العين',
        caption: 'الملصق العلمي الهندسي الكامل لمشروع Eyelid Nerve Stimulator.',
      },
      {
        src: '/media/gal-nayzak-team-2023.webp',
        alt: 'فريق محفز عصب جفن العين في معرض النيزك',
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
    source: 'شهادة رسمية',
    categoryLabel: 'جوائز عربية وعالمية',
    title: 'الميدالية الفضية الدولية — معرض سريلانكا للمخترعين (Sahasak Nimavum)',
    excerpt:
      'تتويج مشروع «The Safety Smart Car» بالميدالية الفضية في فئة المدارس (مسار النقل) في المسابقة الدولية للاختراعات والابتكارات التي تنظمها هيئة المخترعين السريلانكية ووزارة التعليم، بمشاركة زملائي مجد أبو النور وأحمد إسماعيل.',
    photos: [
      {
        src: '/media/cert-srilanka-2022.webp',
        alt: 'شهادة الميدالية الفضية معرض سريلانكا الدولي للمخترعين',
        caption: 'الشهادة الدولية المختومة بالميدالية الفضية في Sahasak Nimavum 2022 — Sri Lanka Inventors Commission.',
      },
    ],
  },
  {
    id: 'malaysia-2022',
    date: '5 ديسمبر 2022',
    era: '2021-2022',
    source: 'فيسبوك',
    categoryLabel: 'جوائز وابتكار',
    title: '«أمان: السيارة الذكية» — المركز الثالث بالمركز الماليزي وتخرّج برنامج AI (60 ساعة)',
    excerpt:
      '«رحلة جميلة عشناها في المركز الماليزي وأجواء فخمة في المعرض؛ نخرّج اليوم مشروعنا (أمان: السيارة الذكية) وقد حصل بفضل الله على المركز الثالث. التقييم لم يكن سهلاً؛ كان مقسماً على 3 لجان مختلفة من دكاترة الجامعات ومؤسسة الروبوت الماليزية ومشرفي التكنولوجيا.»',
    photos: [
      {
        src: '/media/gal-malaysia-2022.webp',
        alt: 'أنس على منصة معرض المركز الماليزي',
        caption: 'على منصة افتتاح معرض الابتكارات الإلكترونية والذكاء الاصطناعي في المركز الماليزي.',
        pos: 'center 20%',
      },
      {
        src: '/media/cert-malaysia-2023.webp',
        alt: 'شهادة التخرج من المركز الثقافي الماليزي وأوائل وقادة',
        caption: 'شهادة تخرّج 60 ساعة تدريبية على مدار 3 أشهر في الابتكارات الإلكترونية والذكاء الاصطناعي.',
      },
    ],
  },
  {
    id: 'diglab-2022',
    date: 'أكتوبر 2022',
    era: '2021-2022',
    source: 'فيسبوك',
    categoryLabel: 'جوائز محلية',
    title: 'المركز الأول بمسابقة المختبر الرقمي 2022 + شهادة التميز التكنولوجي',
    excerpt:
      '«الحمد لله، الفوز بالمركز الأول في مسابقة المختبر الرقمي 2022 (وزارة التربية والتعليم)، وتكريم مديرية التربية والتعليم غرب غزة بالتميز التكنولوجي للعام الدراسي 2021–2022.»',
    photos: [
      {
        src: '/media/gal-diglab-2022.webp',
        alt: 'درع المركز الأول بمسابقة المختبر الرقمي 2022',
        caption: 'شهادة ودرع المركز الأول في مسابقة المختبر الرقمي 2022.',
      },
      {
        src: '/media/cert-tech-ex-2022.webp',
        alt: 'شهادة التميز التكنولوجي مديرية غرب غزة',
        caption: 'شهادة التميز التكنولوجي الموقّعة من مدير التربية والتعليم بغرب غزة — مايو 2022.',
      },
    ],
  },
  {
    id: 'unesco-qattan-2022',
    date: 'سبتمبر – نوفمبر 2022',
    era: '2021-2022',
    source: 'شهادة رسمية',
    categoryLabel: 'تدريب تخصصي',
    title: 'شهادة اليونسكو واليابان (STEAM) + تعلم الآلة بـ Python في مؤسسة القطان',
    excerpt:
      'إتمام برنامج «برمجة الروبوت والذكاء الاصطناعي ضمن منهجية STEAM» بتنظيم منظمة اليونسكو ووزارة التربية والكلية الجامعية بدعم من اليابان، ودورة Machine Learning By Python (30 ساعة) في مؤسسة عبد المحسن القطان.',
    photos: [
      {
        src: '/media/cert-unesco-2022.webp',
        alt: 'شهادة اليونسكو واليابان في الروبوت والذكاء الاصطناعي',
        caption: 'الشهادة الموقّعة من مديرة مكتب اليونسكو الوطني وممثل وزارة التربية والتعليم — نوفمبر 2022.',
      },
      {
        src: '/media/cert-qattan-ml-2022.webp',
        alt: 'شهادة تعلم الآلة ببايثون مؤسسة القطان',
        caption: 'شهادة اجتياز 30 ساعة في Machine Learning By Python — مركز القطان الثقافي بغزة.',
      },
    ],
  },
  {
    id: 'ifhamni-2022',
    date: '15 مايو 2022',
    era: '2021-2022',
    source: 'فيسبوك',
    categoryLabel: 'مشاريع وميدان',
    title: 'تطبيق «افهمني» للصم — معرض فلسطين للتطبيقات والأجهزة الذكية',
    excerpt:
      '«تطبيق على الهاتف المحمول يسهل عملية الاتصال والتواصل للصم الذين يتحدثون بلغة الإشارة، يعمل على ترجمتها لنص مكتوب والعكس — وسيط سهل ومجاني لربطهم والناس كافة. افهمني بصيص أمل... أمل يذوي ولا ينطفئ.»',
    photos: [
      {
        src: '/media/gal-ifhamni-2022.webp',
        alt: 'معرض فلسطين للتطبيقات الذكية — تطبيق افهمني',
        caption: 'خلال عرض تطبيق «افهمني» للصم في معرض فلسطين للتطبيقات والأجهزة الذكية.',
        pos: 'center 25%',
      },
    ],
  },
  {
    id: 'codeavour-2022',
    date: 'مارس 2022',
    era: '2021-2022',
    source: 'شهادة رسمية',
    categoryLabel: 'جوائز عربية وعالمية',
    title: 'المركز الثاني عالمياً في Codeavour (متابعة وتدريب فريق SANA CODE — فلسطين)',
    excerpt:
      'متابعة وتدريب أختي سنا الأشقر في المسابقة الدولية للبرمجة والذكاء الاصطناعي Codeavour عن مشروع «مصنّف النفايات الذكي IGSS» وفوز الفريق بلقب First Runner-Up (المركز الثاني عالمياً) وتكريم مدرسة عرفات للموهوبين.',
    photos: [
      {
        src: '/media/cert-arafat-codeavour-2022.webp',
        alt: 'شهادة تهنئة مدرسة عرفات للموهوبين على المركز الثاني عالمياً',
        caption: 'شهادة شكر وتقدير من مدرسة عرفات للموهوبين الثانوية لمتابعة الفريق الفائز بالمركز الثاني عالمياً — 23 آذار 2022.',
      },
      {
        src: '/media/cert-codeavour-2022.webp',
        alt: 'إعلان المركز الثاني عالمياً في Codeavour',
        caption: 'إعلان النتائج العالمية لمسابقة Codeavour — First Runner-Up لفريق SANA CODE من فلسطين.',
      },
    ],
  },
  {
    id: 'rayyes-clementina-2021',
    date: 'أغسطس 2021',
    era: '2021-2022',
    source: 'فيسبوك',
    categoryLabel: 'تميز أكاديمي وثقافي',
    title: 'الأول بجائزة ناهض وسهام الريس «تحدي العقول» + توقيع كتاب «كلمنتينا 2»',
    excerpt:
      '«الحمد لله على فوزي بالمركز الأول في جائزة ناهض وسهام الريس "تحدي العقول" في الرياضيات على مستوى قطاع غزة. وفي الأسبوع ذاته تم توقيع كتاب "كلمنتينا 2" الذي شاركت في تأليفه مع ثلة من زملائي ضمن مشروع الأديب الصغير.»',
    photos: [
      {
        src: '/media/cert-rayyes-2021.webp',
        alt: 'شهادة المركز الأول جائزة ناهض وسهام الريس',
        caption: 'شهادة المركز الأول على مستوى قطاع غزة في مسابقة تحدي العقول للرياضيات — جائزة ناهض وسهام الريس.',
      },
      {
        src: '/media/gal-clementina-2021.webp',
        alt: 'منصة حفل توقيع كتاب كلمنتينا 2',
        caption: 'على منصة حفل توقيع المجموعة القصصية «كلمنتينا 2 – الانضباط البيئي» في غزة.',
        pos: 'center 22%',
      },
    ],
  },
  {
    id: 'kangaroo-2021',
    date: '18 أبريل 2021',
    era: '2021-2022',
    source: 'فيسبوك',
    categoryLabel: 'جوائز وطنية',
    title: 'الميدالية الذهبية في كنجارو الرياضيات فلسطين 2021 (ضمن العشرة الأوائل وطنياً)',
    excerpt:
      '«الميدالية الذهبية ضمن العشرة الأوائل على مستوى الوطن في مسابقة كنجارو الدولية للرياضيات — فلسطين 2021، امتداداً للمركز الأول في النسخة الأولى عام 2020 والكأس الذهبي ببطولة فيشر للشطرنج وتدريب عملي عن بُعد مع مدرب من المملكة المتحدة.»',
    photos: [
      {
        src: '/media/gal-kangaroo-gold.webp',
        alt: 'شهادة الميدالية الذهبية كنجارو الرياضيات فلسطين 2021',
        caption: 'الشهادة الرسمية للميدالية الذهبية في International Mathematics Kangaroo 2021 — فلسطين.',
      },
    ],
  },
  {
    id: 'early-2014-2019',
    date: '2014 – 2019',
    era: '2014-2019',
    source: 'شهادة رسمية',
    categoryLabel: 'التأسيس المبكر',
    title: 'بداية المسار: الخوارزمي 2014، رياضيات الوكالة 2016، مهندسو الروبوت بالقطان وتفاعل 2018',
    excerpt:
      'بداية الشغف المبكر بالحساب الذهني (الخوارزمي الصغير 2014)، ثم المركز الثاني على قطاع غزة بمسابقة الرياضيات للوكالة 2016، وبرنامج «مهندسو الروبوت» بمؤسسة القطان وعرض تطبيقات AppInventor بمركز تفاعل 2018، والمركز الأول غرب غزة في حفظ 20 جزءاً عام 2019.',
    photos: [
      {
        src: '/media/cert-qattan-robot-2018.webp',
        alt: 'شهادة مهندسو الروبوت مؤسسة القطان 2018',
        caption: 'شهادة برنامج «مهندسو الروبوت» (26 ساعة) — مؤسسة عبد المحسن القطان، ديسمبر 2018.',
      },
      {
        src: '/media/cert-khwarizmi-2014.webp',
        alt: 'شهادة الخوارزمي الصغير 2014',
        caption: 'شهادة Little Khwarizmi (IMA Mental Arithmetic Academy) — ديسمبر 2014.',
      },
      {
        src: '/media/cert-unrwa-math-2016.webp',
        alt: 'شهادة المركز الثاني بمسابقة الرياضيات للوكالة 2016',
        caption: 'تهنئة الأونروا بالمركز الثاني في مسابقة الرياضيات على مستوى المنطقة — 2016.',
      },
      {
        src: '/media/gal-tafaul-2018.webp',
        alt: 'عرض مشاريع AppInventor في مركز تفاعل 2018',
        caption: 'مشاركتي في مركز تفاعل للبرمجة وعرض تطبيقات AppInventor عام 2018.',
        pos: 'center 25%',
      },
    ],
  },
];

/** 03 · Legacy Pillars (exact prof_3.png 03 Legacy cream numbered cards) */
export const LEGACY_PILLARS: LegacyPillar[] = [
  {
    num: '01',
    title: 'هندسة قريبة من الميدان',
    body: 'أبني أدوات جيومكانية وذكاء اصطناعي تنطلق من أزمات فعلية في غزة — من توجيه شاحنات المياه والنفايات إلى دعم القراءة العربية — بحيث تخدم العامل في الميدان وصاحب القرار معاً.',
  },
  {
    num: '02',
    title: 'برمجيات نظيفة وقابلة للتشغيل',
    body: '«أكتب بما يفهمه المطوّر التالي، والعامل في الميدان، ومن يراجع الأرقام. إن قصّر أحد هذه الجهات فالعمل غير مكتمل» — من قواعد البيانات حتى أنظمة تعمل بلا إنترنت.',
  },
  {
    num: '03',
    title: 'مسار STEM والروبوت منذ 2014',
    body: 'خبرة بدأت بالتعلّم والمناهج والمشاركات المبكرة منذ 2014 وتواصلت حتى تدريب فرق الناشئة في غزة من أول دائرة وحتى منصات التحكيم، لأن بناء فريق جديد يضاعف الأثر لسنوات.',
  },
  {
    num: '04',
    title: 'ثبات أكاديمي وقرآني تحت الضغط',
    body: 'الجمع بين إتمام سرد القرآن الكريم كاملاً والتفوق الجامعي والمدرسي وسط النزوح؛ الإيمان والانضباط هما القاعدة التي يستند إليها كل عمل تقني.',
  },
];

/** Full-bleed Dark Keffiyeh Band: Technical Index of 12 Projects & Systems */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'naqaa',
    num: '01',
    title: 'نقاء — NaqaaSync',
    subtitle: 'AI · GIS · الأول عربياً بجائزة سيداري 2026',
    summary: 'بوابة جيومكانية بـ 3 واجهات لتوجيه شاحنات النفايات ببلديات غزة بأقل وقود.',
    details:
      'تضم واجهات لمدير النظام والبلديات والسائقين لتحديد أولويات الجمع والمسارات الآمنة في ظل شحّ الوقود وانسداد الطرق بالركام.',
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
    subtitle: 'GIS · React · الأول بالإعمار والثاني دولياً',
    summary: 'منصة تحليلية مركزية لتنسيق توزيع المياه الطارئة وربط المؤسسات الإغاثية.',
    details:
      'تجمع البيانات المكانية الفورية لتحسين عدالة توزيع المياه وتقليل الازدواجية والتكاليف التشغيلية في قطاع غزة.',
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
      'يدمج المحاذاة الصوتية القسرية (CTC + Silero VAD + Phoneme ASR) مع تأكيد المعلم بنقرة واحدة وإعادة قياس التحسن على الجملة نفسها.',
    year: '2026',
    tag: 'Speech AI',
    stack: ['Preact', 'FastAPI', 'PyTorch', 'CTC Alignment'],
    icon: 'wave',
    link: { label: 'فتح المنصة الحية', url: 'https://nabrah.pages.dev' },
  },
  {
    id: 'mukhtabari',
    num: '04',
    title: 'مختبري الرقمي',
    subtitle: 'EdTech · الملتقى الشبابي GSG × HCIE',
    summary: 'مختبر علوم تفاعلي رقمي لطلبة السابع والثامن لكسر الحفظ دون فهم.',
    details:
      'بيئة تجارب رقمية تفاعلية تعوّض الفاقد التعليمي وغياب المختبرات المدرسية في مادة العلوم.',
    year: '2026',
    tag: 'EdTech',
    stack: ['Interactive Web', 'STEM UX'],
    icon: 'flask',
  },
  {
    id: 'early-warning',
    num: '05',
    title: 'الإنذار المبكر للمباني',
    subtitle: 'Arduino · IoT · إشراف · الثالث بهاكاثون TFP',
    summary: 'رصد الميلان والاهتزازات في المباني المتضررة مع لوحة ويب وتصفية للإنذار الكاذب.',
    details:
      'نموذج منخفض التكلفة مبرمج بـ C++ على Arduino ومربوط بلوحة ويب فورية لإعطاء السكان نافذة زمنية للإخلاء الآمن.',
    year: '2026',
    tag: 'Arduino · IoT',
    stack: ['Arduino', 'C++', 'Motion Sensors', 'Web Dashboard'],
    icon: 'shield',
  },
  {
    id: 'itmain',
    num: '06',
    title: 'مشروع «اطمئن»',
    subtitle: 'Product Sprint · أفضل عرض في 6 ساعات',
    summary: 'تحويل سيناريو واقعي إلى منتج متكامل وعرض مقنع خلال ست ساعات فقط.',
    details:
      'منهجية تحليل جذور المشكلة قبل بناء الحل ضمن تحدي Zoom Challenge ببرنامج تمكين إنسان.',
    year: '2026',
    tag: 'Product',
    stack: ['Problem Framing', 'Product Design'],
    icon: 'compass',
  },
  {
    id: 'noon-clients',
    num: '07',
    title: '«نون» وأنظمة الإنتاج',
    subtitle: 'Full-Stack · 4 أنظمة مسلّمة لعملاء',
    summary: 'نظام إدارة مدارس، نظام «المنجرة» للورش، نقاط بيع بلا إنترنت، ومتجر إلكتروني.',
    details:
      'أنظمة كاملة من قواعد البيانات حتى الواجهة، مصممة للاستقرار والعمل في بيئات شحيحة الاتصال.',
    year: '2025–2026',
    tag: 'Full-Stack',
    stack: ['TypeScript', 'Next.js', 'Prisma', 'PostgreSQL'],
    icon: 'school',
    link: { label: 'نظام نون على GitHub', url: 'https://github.com/anasashqar/Noon-School' },
  },
  {
    id: 'voucher-safi',
    num: '08',
    title: 'قسائم VoucherChain ودفتر Safi',
    subtitle: 'Web · أدوات ميدانية ومالية مفتوحة',
    summary: 'إدارة قسائم مساعدات موثوقة (Salam Hack)، دفتر Safi، وأداة moodle-mcp.',
    details:
      'منظومات ويب وأدوات مفتوحة المصدر لرفع موثوقية توزيع المساعدات وتنظيم الحسابات اليومية.',
    year: '2026',
    tag: 'Open Source',
    stack: ['React', 'Node.js', 'REST APIs', 'TypeScript'],
    icon: 'ledger',
    link: { label: 'المستودعات على GitHub', url: 'https://github.com/anasashqar' },
  },
  {
    id: 'eyelid',
    num: '09',
    title: 'محفّز عصب جفن العين',
    subtitle: 'Biomedical · الثاني بالابتكارات — النيزك',
    summary: 'جهاز طبي مساند لإغلاق العين وتحفيز رمشها لدى المصابين بشلل العصب السابع.',
    details:
      'نموذج طبي هندسي متكامل نافس في Tech Talent 2023 وكان على بُعد مركز واحد من بعثة ناسا.',
    year: '2023',
    tag: 'Biomedical',
    stack: ['Embedded C', 'Microcontrollers'],
    icon: 'eye',
  },
  {
    id: 'aman-car',
    num: '10',
    title: 'أمان — السيارة الذكية',
    subtitle: 'Robotics · فضية سريلانكا والثالث بالماليزي',
    summary: 'نموذج سيارة ذكية بحساسات لتعزيز السلامة المرورية وتفادي الاصطدام.',
    details:
      'تُوّج بالميدالية الفضية في معرض سريلانكا الدولي للمخترعين وبالمركز الثالث في معرض المركز الماليزي بغزة.',
    year: '2022',
    tag: 'Robotics',
    stack: ['Arduino', 'Ultrasonic', 'Smart Mobility'],
    icon: 'car',
  },
  {
    id: 'ifhamni',
    num: '11',
    title: 'تطبيق «افهمني» للصم',
    subtitle: 'Mobile · معرض فلسطين للتطبيقات',
    summary: 'ترجمة لغة الإشارة إلى نص مكتوب والعكس لتسهيل تواصل الصم مع المجتمع.',
    details:
      'وسيط مجاني على الهاتف المحمول صُمّم لتمكين ذوي الإعاقة السمعية في حياتهم اليومية.',
    year: '2022',
    tag: 'Mobile',
    stack: ['Mobile App', 'Accessibility'],
    icon: 'hand',
  },
  {
    id: 'clementina',
    num: '12',
    title: 'كتاب «كلمنتينا 2»',
    subtitle: 'تأليف جماعي · الأديب الصغير 2021',
    summary: 'مشاركة في تأليف المجموعة القصصية «كلمنتينا 2 – الانضباط البيئي» بغزة.',
    details:
      'تجربة كتابة إبداعية ونشر مطبوع في غرب غزة التعليمية بالتعاون مع شركة أوركيد للتنمية والفنون.',
    year: '2021',
    tag: 'تأليف',
    stack: ['كتابة إبداعية', 'وعي بيئي'],
    icon: 'book',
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

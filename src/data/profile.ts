import type { ProjectIconName } from '../components/Motifs';

export interface PostPhoto {
  src: string;
  alt: string;
  caption: string;
  pos?: string;
}

export type ArchiveCategory = 'awards' | 'field' | 'mentoring' | 'education';

export interface ArchiveEntry {
  id: string;
  date: string;
  source: 'فيسبوك' | 'لينكدإن' | 'فيسبوك ولينكدإن' | 'أرشيف موثّق';
  category: ArchiveCategory;
  categoryLabel: string;
  title: string;
  /** Authentic text directly from Anas's real Facebook & LinkedIn posts */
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

export interface PolaroidShot {
  src: string;
  title: string;
  caption: string;
}

export interface ReferenceRow {
  domain: string;
  title: string;
  displayUrl: string;
  href?: string;
  copyValue?: string;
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
  topBarNote: 'الموقع الشخصي والأرشيف الرسمي الموثّق · أنس يوسف محمود الأشقر · غزة، فلسطين',
  breadcrumb: ['الأرشيف الشخصي', 'غزة، فلسطين'],
  subtitle:
    'طالب هندسة أنظمة حاسوب بجامعة الأزهر – غزة، مطوّر أنظمة ويب وذكاء اصطناعي وخرائط جغرافية، ومدرّب روبوت للناشئة منذ 2014.',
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
    'أبني أنظمة ويب وذكاء اصطناعي وخرائط جغرافية تنبع من حاجة حقيقية في الميدان؛ أكتب بما يفهمه المطوّر التالي، والعامل في الميدان، ومن يراجع الأرقام. يجمع هذا الموقع — كمصدر أول موثّق — سجلّي الكامل من منشوراتي وصوري وشهاداتي ومشاريعي منذ بداياتي في الروبوت والرياضيات عام 2014 حتى اليوم.',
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

/** 3 distinct personal Polaroids in 01 السيرة (not duplicated in 02!) */
export const STORY_POLAROIDS: PolaroidShot[] = [
  {
    src: '/media/pol-cedare-cairo.webp',
    title: 'حفل جائزة سيداري 2026 — القاهرة',
    caption: 'تتويج مشروع «نقاء» بالمركز الأول عربياً بحضور عمّي أ. هشام الأشقر وممثّل سفارة فلسطين في القاهرة.',
  },
  {
    src: '/media/pol-sanabel-tawjihi.webp',
    title: 'الأول على البنين بالتوجيهي 97.9%',
    caption: 'أثناء تكريمي لحصولي على المرتبة الأولى لفرع الذكور على مستوى مدارس السنابل التعليمية في غزة.',
  },
  {
    src: '/media/gal-quran-2018.webp',
    title: 'تكريم حفظة كتاب الله — غرب غزة 2018',
    caption: 'أثناء تكريمي في المسابقة القرآنية الثالثة في حفظ كتاب الله على مستوى منطقة غرب غزة.',
  },
];

/**
 * 02 · Single unified chronological archive directly from Anas's Facebook & LinkedIn posts (ZERO duplication!)
 */
export const ARCHIVE_POSTS: ArchiveEntry[] = [
  {
    id: 'mukhtabari-2026',
    date: 'نوفمبر 2026',
    source: 'لينكدإن',
    category: 'field',
    categoryLabel: 'مشاريع وميدان',
    title: 'مشروع «مختبري» في الملتقى الشبابي الثاني (المجلس الأعلى × GazaSkyGeeks)',
    excerpt:
      '«هل أصبحت الـ SoftSkills هي المعيار في سوق العمل الجديد؟! شاركت وفريقي في فعالية المجلس الأعلى للتميز والإبداع بالتعاون مع GazaSkyGeeks بمشروع "مختبري" المختبر التفاعلي الرقمي، لعلاج الفاقد التعليمي وكسر قاعدة الحفظ بدون فهم في مادة العلوم للسابع والثامن. تعلّمت أن المشروع الناجح ينبع من مشكلة واحتياج حقيقي، وأن مهارات العرض والتسويق تساوي قوة الفكرة.»',
    photos: [
      {
        src: '/media/gal-gsg-mukhtabari.webp',
        alt: 'فعالية المجلس الأعلى وGazaSkyGeeks لمشروع مختبري',
        caption: 'خلال نقاشات فريق «مختبري» مع م. محمد أبو عقلين في الملتقى الشبابي الثاني بغزة.',
        pos: 'center 35%',
      },
    ],
  },
  {
    id: 'cedare-2026',
    date: '4 أكتوبر 2026',
    source: 'فيسبوك ولينكدإن',
    category: 'awards',
    categoryLabel: 'جوائز عربية وعالمية',
    title: 'المركز الأول عربياً — جائزة سيداري للابتكار البيئي 2026 (مشروع «نقاء»)',
    excerpt:
      '«بفضل الله، تصدّر مشروعي "نقاء" 237 مشروعاً من أكثر من 15 دولة عربية، في الجائزة التي ينظمها مركز سيداري بالتعاون مع اتحاد الجامعات العربية. كان مقرراً أن أعرض المشروع حضورياً في القاهرة، لكن إغلاق المعبر حال دون ذلك، فشاركت عن بُعد. هكذا هي غزة، نصل إلى الفرصة ثم يقف المعبر بيننا وبينها.»',
    fullText:
      'الحمد لله الذي بنعمته تتم الصالحات — المركز الأول في جائزة سيداري للابتكار البيئي 2026.\n«نقاء» منظومة تُعين بلديات غزة على إدارة جمع النفايات، وتوجيه الشاحنات عبر مسارات أقصر وأكثر أماناً، في ظل شحّ الوقود وانسداد كثير من الطرقات بالركام عبر ثلاث واجهات متكاملة.\nشكراً لعمّي الأستاذ هشام الأشقر الذي حضر بالنيابة عني في القاهرة، وللسفير د. ناجي الناجي ممثلاً عن سفارة دولة فلسطين، ولمركز سيداري واتحاد الجامعات العربية. أسأل الله أن يكون «نقاء» بداية لعمل ينفع الناس على أرض الواقع.',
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
    source: 'لينكدإن',
    category: 'field',
    categoryLabel: 'مشاريع وميدان',
    title: 'معرض «إبداع فلسطين» — المنتدى الوطني الحادي عشر في البيرة',
    excerpt:
      '«جانب من مشاركتي في معرض "إبداع فلسطين" ضمن المنتدى الوطني الحادي عشر للمجلس الأعلى للإبداع والتميز تحت شعار "فلسطين الذكية" في مدينة البيرة؛ حيث عُرضت مشاريعنا في غزة رقمياً في افتتاح المؤتمر، ومن ضمنها مشروعي WaterSync بين أكثر من 150 جهة مشاركة. رغم المسافات.. يظل الإبداع جسراً يجمعنا!»',
  },
  {
    id: 'tfp-godigital-2026',
    date: 'سبتمبر 2026',
    source: 'لينكدإن',
    category: 'mentoring',
    categoryLabel: 'تدريب وإشراف',
    title: 'المركز الثالث (إشراف) بهاكاثون Tech From Palestine + برنامج Go Digital Palestine',
    excerpt:
      '«إشراف وتوجيه لفريقي سجى وسنا الأشقر الفائز بالمركز الثالث في هاكاثون غزة للتكنولوجيا عن "جهاز الإنذار المبكر للمباني الآيلة للسقوط" المستوحى من واقعنا بعد حادثة مبنى السعادة؛ يرصد الميلان والاهتزازات بمتحكم Arduino ويرتبط بمنصة ويب فورية. وفي الشهر ذاته أنهيت برنامج Go Digital Palestine (ITC × BTI بدعم اليابان) بحضور الاستشاري الياباني كين وادا.»',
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
    id: 'zoom-itmain-2026',
    date: 'يوليو 2026',
    source: 'لينكدإن',
    category: 'field',
    categoryLabel: 'مشاريع وميدان',
    title: 'أفضل عرض وفريق في تحدي Zoom Challenge — مشروع «اطمئن»',
    excerpt:
      '«المثير في التجربة لم يكن المنتج نفسه، بل الطريقة التي وصلنا بها إليه. لم نقفز مباشرة إلى الحل، بل مررنا بفهم التحدي وتحليل الأسباب. وخلال 6 ساعات فقط انتقلنا من مجرد قصة إلى منتج واضح المعالم قادرين على عرضه والدفاع عنه؛ لأننا لم نبنِ حلاً لمشكلة افترضناها، بل لمشكلة فهمناها أولاً.»',
    photos: [
      {
        src: '/media/gal-zoom-itmain.webp',
        alt: 'فريق اطمئن في تحدي Zoom Challenge',
        caption: 'مع فريق «اطمئن» (عماد العمراني، هدى لولو، عبير الترك) ضمن تحدي برنامج تمكين إنسان.',
        pos: 'center 25%',
      },
    ],
  },
  {
    id: 'watersync-2026',
    date: 'يناير – مايو 2026',
    source: 'فيسبوك ولينكدإن',
    category: 'awards',
    categoryLabel: 'جوائز عربية وعالمية',
    title: '«ماء عادل — WaterSync»: الأول بهاكاثون البناء والإعمار والثاني دولياً (400 دولار)',
    excerpt:
      '«سابقاً كانت مجرد فكرة في هاكاثون، واليوم أصبحت نموذجاً أولياً ومقدمة لبحث علمي. فاز المشروع بالمركز الأول في هاكاثون البناء والإعمار 2026 (المجلس الأعلى، 60+ فريقاً)، ثم بالمركز الثاني دولياً في مسابقة التقنيات الجغرافية لإعمار غزة (الجامعة الإسلامية × Skipperfly). أذكر أن موعد المقابلة مع اللجنة الدولية كان الساعة 11 ليلاً رغم صعوبة توفّر الإنترنت والكهرباء في غزة.»',
    photos: [
      {
        src: '/media/gal-hcie-watersync.webp',
        alt: 'شهادة المركز الأول هاكاثون البناء والإعمار',
        caption: 'شهادة المجلس الأعلى للإبداع والتميز عن مشروع WaterSync في هاكاثون البناء والإعمار 2026.',
      },
      {
        src: '/media/gal-watersync-cover.webp',
        alt: 'ماء عادل — من عشوائية التوزيع إلى عدالة التوجيه',
        caption: 'الشريحة التعريفية لمنظومة «ماء عادل — WaterSync» للاستجابة المائية الطارئة في غزة.',
      },
      {
        src: '/media/gal-coastal-water.webp',
        alt: 'زيارة ميدانية لمصلحة مياه بلديات الساحل',
        caption: 'زيارة ميدانية لمصلحة مياه بلديات الساحل في غزة خلال تطوير متطلبات النظام.',
        pos: 'center 62%',
      },
    ],
  },
  {
    id: 'build-with-ai-2026',
    date: 'أبريل 2026',
    source: 'أرشيف موثّق',
    category: 'education',
    categoryLabel: 'تعليم وقرآن',
    title: 'الاختيار ضمن 5,000 مطوّر في برنامج «Build with AI: Masr Edition»',
    excerpt:
      'الانضمام لمسار تطوير تطبيقات الذكاء الاصطناعي العملية وتكامل النماذج اللغوية والصوتية مع أنظمة الويب الحديثة، إلى جانب تطوير منصة «نبرة» لعُسر القراءة العربية وتسليم 4 أنظمة برمجية لعملاء فعليين.',
  },
  {
    id: 'tawjihi-2025',
    date: 'أكتوبر – ديسمبر 2025',
    source: 'فيسبوك',
    category: 'education',
    categoryLabel: 'تعليم وقرآن',
    title: 'التوجيهي العلمي 97.9% والأول على البنين بسنابل رغم أكثر من 13 نزوحاً',
    excerpt:
      '«رغم ما مررنا به من ظروف الحرب والنزوح المتكرر الذي تجاوز 13 مرة، وفقدان البيت والأمان… أكرمني الله بالتفوق في الثانوية العامة بمعدل 97.9% (198 في الرياضيات)، والمرتبة الأولى لفرع الذكور على مستوى مدارس السنابل التعليمية. وبين ركام الأيام، يولد الأمل حين نؤمن أن للجدّ ثمرة، وللسعي أثر لا يضيع.»',
  },
  {
    id: 'safwa-2023',
    date: '17 أغسطس 2023',
    source: 'فيسبوك',
    category: 'education',
    categoryLabel: 'تعليم وقرآن',
    title: '«صفوة الحفاظ 2» — اجتياز السرد القرآني كاملاً في يوم واحد بلا أخطاء',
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
    id: 'nayzak-srilanka-2023',
    date: '8 يونيو 2023',
    source: 'فيسبوك',
    category: 'awards',
    categoryLabel: 'جوائز عربية وعالمية',
    title: '«محفّز عصب جفن العين» في التيك تالنت (النيزك) + فضية معرض سريلانكا الدولي',
    excerpt:
      '«الحمد لله كان تقييمنا المركز الثاني في فئة الابتكارات والرابع على غزة في مسابقة Tech Talent 2023، وكنا على مقربة مركز واحد فقط من رحلة الابتعاث الفلسطينية لناسا! الشكر لفريقي محمود مرتجى والمعتصم بالله الأشقر.. وغزة حلوة بوجودنا فيها. كما تُوّج المسار بميدالية فضية في معرض سريلانكا الدولي للمخترعين 2023.»',
    photos: [
      {
        src: '/media/gal-nayzak-2023.webp',
        alt: 'عرض محفز عصب جفن العين أمام لجنة النيزك',
        caption: 'أثناء شرح نموذج «محفز العين الجامدة» للجنة التحكيم في معرض Tech Talent 2023 بغزة.',
        pos: 'center 20%',
      },
    ],
  },
  {
    id: 'malaysia-2022',
    date: '5 ديسمبر 2022',
    source: 'فيسبوك',
    category: 'awards',
    categoryLabel: 'جوائز عربية وعالمية',
    title: '«أمان: السيارة الذكية» — المركز الثالث في معرض المركز الماليزي للابتكارات',
    excerpt:
      '«رحلة جميلة عشناها في المركز الماليزي وأجواء فخمة في المعرض؛ نخرّج اليوم مشروعنا (أمان: السيارة الذكية) وقد حصل بفضل الله على المركز الثالث. التقييم لم يكن سهلاً؛ كان مقسماً على 3 لجان مختلفة من دكاترة الجامعات ومؤسسة الروبوت الماليزية ومشرفي التكنولوجيا، مع فريقي مجد أبو النور وأحمد إسماعيل.»',
    photos: [
      {
        src: '/media/gal-malaysia-2022.webp',
        alt: 'أنس على منصة معرض الابتكارات بالمركز الماليزي',
        caption: 'على منصة افتتاح معرض الابتكارات الإلكترونية والذكاء الاصطناعي في المركز الماليزي بغزة.',
        pos: 'center 20%',
      },
    ],
  },
  {
    id: 'diglab-ifhamni-2022',
    date: 'مايو – أكتوبر 2022',
    source: 'فيسبوك',
    category: 'awards',
    categoryLabel: 'جوائز عربية وعالمية',
    title: 'الأول بالمختبر الرقمي 2022 + تطبيق «افهمني» للصم + شهادة اليونسكو واليابان',
    excerpt:
      '«الحمد لله، الفوز بالمركز الأول في مسابقة المختبر الرقمي 2022 (وزارة التربية والتعليم). كما عرضت تطبيق "افهمني" للهاتف المحمول لترجمة لغة الإشارة للصم — وسيط سهل ومجاني لربطهم والناس كافة، بصيص أمل يذوي ولا ينطفئ — مع شهادة STEM من اليونسكو واليابان ودورات Python وتعلم الآلة بالقطان وFlutter بإدراك غزة.»',
    photos: [
      {
        src: '/media/gal-diglab-2022.webp',
        alt: 'درع المركز الأول بمسابقة المختبر الرقمي 2022',
        caption: 'شهادة ودرع المركز الأول في مسابقة المختبر الرقمي 2022 — وزارة التربية والتعليم.',
      },
      {
        src: '/media/gal-ifhamni-2022.webp',
        alt: 'تكريم تطبيق افهمني للصم في المعرض',
        caption: 'خلال عرض تطبيق «افهمني» في معرض فلسطين للتطبيقات والأجهزة الذكية.',
        pos: 'center 25%',
      },
    ],
  },
  {
    id: 'codeavour-kangaroo-2021',
    date: 'يناير – أغسطس 2021',
    source: 'فيسبوك',
    category: 'awards',
    categoryLabel: 'جوائز عربية وعالمية',
    title: 'الثاني عالمياً في Codeavour + ذهبية كنجارو فلسطين + تحدي العقول + كتاب «كلمنتينا 2»',
    excerpt:
      '«عام حافل بالإنجازات: المركز الثاني على مستوى العالم في مسابقة Codeavour للذكاء الاصطناعي، الميدالية الذهبية ضمن العشرة الأوائل على مستوى الوطن في كنجارو الرياضيات فلسطين 2021، المركز الأول في جائزة ناهض وسهام الريس "تحدي العقول"، تدريب عن بُعد مع مدرب من المملكة المتحدة، وتوقيع كتاب "كلمنتينا 2" الذي شاركت في تأليفه مع ثلة من زملائي.»',
    photos: [
      {
        src: '/media/gal-kangaroo-gold.webp',
        alt: 'شهادة الميدالية الذهبية كنجارو الرياضيات فلسطين 2021',
        caption: 'الميدالية الذهبية ضمن العشرة الأوائل على مستوى فلسطين — International Mathematics Kangaroo 2021.',
      },
      {
        src: '/media/gal-clementina-2021.webp',
        alt: 'توقيع كتاب كلمنتينا 2 على المنصة',
        caption: 'على منصة حفل توقيع المجموعة القصصية «كلمنتينا 2 – الانضباط البيئي» ضمن مشروع الأديب الصغير.',
        pos: 'center 22%',
      },
    ],
  },
  {
    id: 'early-journey-2014-2020',
    date: '2014 – 2020',
    source: 'فيسبوك',
    category: 'mentoring',
    categoryLabel: 'تدريب وإشراف',
    title: 'البدايات المبكرة: الخوارزمي، القطان، تفاعل، كنجارو الأولى، والشطرنج',
    excerpt:
      '«بداية الطريق منذ 2014 في مهارات الحساب (الخوارزمي الصغير) والمركز الثاني على قطاع غزة برياضيات الوكالة 2016، ثم مهندسو الروبوت بمؤسسة القطان وعرض تطبيقات AppInventor بمركز تفاعل 2018، والمركز الأول غرب غزة في حفظ 20 جزءاً 2019، ثم المركز الأول بالنسخة الأولى لكنجارو فلسطين 2020 والكأس الذهبي ببطولة فيشر للشطرنج، وتأسيس قناة شروحات تعليمية لطلبة الثامن والتاسع.»',
    photos: [
      {
        src: '/media/gal-tafaul-2018.webp',
        alt: 'عرض مشاريع AppInventor في مركز تفاعل 2018',
        caption: 'مشاركتي في مركز تفاعل للبرمجة وعرض تطبيقات برمجتها على AppInventor عام 2018.',
        pos: 'center 25%',
      },
    ],
  },
];

/** 03 · Legacy Pillars (exact facesofpalestine.org/profiles/* 03 Legacy cream numbered cards) */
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
    title: 'مرافقة الجيل الأصغر منذ 2014',
    body: 'نقل الخبرة العملية في الروبوت والإلكترونيات لطلبة المدارس في غزة من أول دائرة وحتى منصات التحكيم، لأن بناء فريق جديد يضاعف الأثر لسنوات.',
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
    subtitle: 'Robotics · الثالث بالمركز الماليزي',
    summary: 'نموذج سيارة ذكية بحساسات لتعزيز السلامة المرورية وتفادي الاصطدام.',
    details:
      'قُيّم أمام 3 لجان تحكيم أكاديمية وماليزية في معرض الابتكارات الإلكترونية والذكاء الاصطناعي.',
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

/** 05 · Hairline Editorial Reference & Verification Rows (exact prof_5.png Further reading) */
export const REFERENCE_ROWS: ReferenceRow[] = [
  {
    domain: 'WHATSAPP',
    title: 'تواصل مباشر عبر واتساب',
    displayUrl: SITE.contact.whatsappDisplay,
    href: SITE.contact.whatsappUrl,
  },
  {
    domain: 'EMAIL',
    title: 'البريد الإلكتروني الرسمي (اضغط للنسخ)',
    displayUrl: SITE.contact.email,
    copyValue: SITE.contact.email,
  },
  {
    domain: 'LINKEDIN.COM',
    title: 'ملف لينكدإن — المنشورات والشهادات والتوصيات',
    displayUrl: SITE.contact.linkedinDisplay,
    href: SITE.contact.linkedinUrl,
  },
  {
    domain: 'FACEBOOK.COM',
    title: 'صفحة فيسبوك — الأرشيف الشخصي منذ 2018',
    displayUrl: SITE.contact.facebookDisplay,
    href: SITE.contact.facebookUrl,
  },
  {
    domain: 'GITHUB.COM',
    title: 'المستودعات البرمجية والمشاريع مفتوحة المصدر',
    displayUrl: SITE.contact.githubDisplay,
    href: SITE.contact.githubUrl,
  },
  {
    domain: 'NABRAH.PAGES.DEV',
    title: 'منصة «نبرة» الحية لتحليل القراءة العربية (ADC 2026)',
    displayUrl: 'nabrah.pages.dev',
    href: 'https://nabrah.pages.dev',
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

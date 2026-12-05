/**
 * نص حملة فريق نبراس: مقال واحد، كل معلومة تظهر مرة واحدة.
 * مختصر من نص أنس الأصلي وملف الدعم.
 */
export type L = [ar: string, en: string];

export type Block =
  | { k: 'p'; t: L }
  | { k: 'mark'; t: L }
  | { k: 'ul'; items: { b?: L; t: L }[] }
  | { k: 'table'; head: [L, L]; rows: [L, L][]; total?: [L, L] }
  | { k: 'concept' }
  | { k: 'road' }
  | { k: 'wins' };

const p = (ar: string, en: string): Block => ({ k: 'p', t: [ar, en] });
const mark = (ar: string, en: string): Block => ({ k: 'mark', t: [ar, en] });
const li = (ar: string, en: string) => ({ t: [ar, en] as L });
const who = (name: L, ar: string, en: string) => ({ b: name, t: [ar, en] as L });

export const TITLE: L = ['ساعدوا ثلاثة طلاب من غزة على بناء روبوتهم الأول', 'Help three students in Gaza build their first robot'];

export const INTRO: Block[] = [
  p('في غزة، قد يبدو تعليم ثلاثة طلاب بناء روبوت أمرًا صغيرًا أمام حجم التحديات. لكنه بالنسبة إلينا بداية لشيء أكبر: أن يكتشفوا قدرتهم على صناعة التكنولوجيا، لا الاكتفاء باستخدامها.', 'In Gaza, teaching three students to build a robot may look small against everything else. For us it is the start of something bigger: that they discover they can make technology, not only use it.'),
  p('مع فريق «نبراس» ندرّب ثلاثة طلاب من الصف الثامن في مدرسة أوائل وقادة على الإلكترونيات والبرمجة والروبوتات بالتطبيق العملي.', 'With Team Nibras we train three eighth graders at Awael wa Qada School in electronics, programming and robotics, hands on.'),
  mark('لا نجمع المال لشراء روبوت جاهز، بل ليصمم الطلاب روبوتهم ويبرمجوه ويختبروه بأيديهم.', 'We are not buying a ready-made robot. The students will design, program and test their own.'),
];

export const SECTIONS: { h: L; blocks: Block[] }[] = [
  {
    h: ['الفريق', 'The team'],
    blocks: [
      { k: 'ul', items: [
        who(['مجد، البرمجة والتحكم', 'Majd, programming and control'], 'يحوّل التعليمات البرمجية إلى قرارات تحرّك الروبوت.', 'Turns code into decisions that move the robot.'),
        who(['البراء، الحساسات والتجارب', 'Al-Baraa, sensors and testing'], 'يسجّل القراءات ويقارنها ليفهم ما يستشعره الروبوت.', 'Records and compares readings to understand what the robot senses.'),
        who(['علي، التركيب والتصميم', 'Ali, assembly and design'], 'يركّب الهيكل والمحركات حتى تستقر الحركة.', 'Builds the chassis and motors until it moves steadily.'),
      ] },
      p('ندوّر الأدوار بينهم، ليفهم كل واحد المشروع كاملًا ويستطيع شرحه.', 'Roles rotate, so each of them understands the whole project and can explain it.'),
    ],
  },
  {
    h: ['ماذا نصنع؟', 'What are we building?'],
    blocks: [
      p('بدأنا بسؤال: هل يمكننا صنع آلة تكتشف حفر الطريق، ثم تبلّغ بنفسها عن مكانها؟', 'We started with a question: can we make a machine that finds potholes, then reports where they are?'),
      p('عربة صغيرة تمرّ على مسار فيه مطب وحفر، فيصنّف الذكاء الاصطناعي كل صدمة: طريق عادي أو مطب أو حفرة، وتصوّر كاميرا الحفرة، فتظهر فورًا على خريطة.', 'A small rover drives a track with a speed bump and potholes. AI labels each jolt as road, bump or pothole, a camera photographs the pothole, and it appears at once on a map.'),
      { k: 'concept' },
      { k: 'ul', items: [
        li('متحكم ESP32', 'ESP32 controller'),
        li('حساس اهتزاز MPU6050', 'MPU6050 motion sensor'),
        li('كاميرا ESP32-CAM', 'ESP32-CAM camera'),
        li('حساس IR أو عدّاد دورات لتحديد الموضع', 'IR sensor or wheel counter for position'),
        li('هيكل بعجلات ومحركين، وبطارية وتوصيلات', 'Chassis with two motors, battery and wiring'),
      ] },
    ],
  },
  {
    h: ['أين وصلنا', 'Where we are'],
    blocks: [
      p('بدأنا من الصفر: ثلاثة لقاءات تأسيسية وجاهية ومتابعة عن بُعد، ونموذج ذكاء اصطناعي يصنّف خمس فئات من إشارات المرور، ومحاكاة لسيارة ذاتية القيادة. وبين 5 نوفمبر و2 ديسمبر أرسل الطلاب 34 مشاركة مصورة وصوتية.', 'We began from zero: three in-person foundation sessions with remote follow-up, an AI model that sorts five kinds of traffic signs, and a self-driving car simulation. Between 5 November and 2 December the students sent 34 video and audio submissions.'),
      { k: 'road' },
    ],
  },
  {
    h: ['ما تبقّى', 'What is left'],
    blocks: [
      { k: 'table', head: [['الموعد', 'When'], ['العمل', 'Work']], rows: [
        [['ديسمبر', 'December'], ['شراء المتحكم والحساس والكاميرا', 'Buy controller, sensor and camera']],
        [['يناير', 'January'], ['تركيب العربة وتسجيل الصدمات', 'Assemble the rover, record jolts']],
        [['فبراير', 'February'], ['تدريب النموذج، وربط الكاميرا بالخريطة، والاختبار', 'Train the model, link camera to map, test']],
        [['فبراير ومارس 2027', 'Feb–Mar 2027'], ['التوثيق والفيديو والتسليم', 'Documentation, video, submission']],
      ] },
      p('قد يتغير التوقيت تبعًا لتوافر المعدات وظروف غزة.', 'Timing may shift with parts and conditions in Gaza.'),
      p('نطمح بعدها إلى الموسم السادس من «تحدي علوم المستقبل»، الذي تنظمه مؤسسة حمدان بن راشد آل مكتوم للعلوم الطبية والتربوية، ضمن محور «الطريق الأذكى». الفوز ليس شرط النجاح؛ يكفينا أن يعرض الطلاب تصميمهم ويجيبوا عن الأسئلة الفنية.', 'Our aim is season six of the Future Science Challenge, run by the Hamdan bin Rashid Al Maktoum Foundation for Medical and Educational Sciences, in the “Smarter Road” track. Winning is not the measure; students who can present and defend their design are.'),
    ],
  },
  {
    h: ['الميزانية', 'Budget'],
    blocks: [
      p('فقدتُ أدواتي السابقة، وأسعار القطع الإلكترونية في غزة ارتفعت بشدة.', 'I lost my earlier tools, and electronics prices in Gaza have risen sharply.'),
      { k: 'table', head: [['الاحتياج', 'Need'], ['التكلفة', 'Cost']], rows: [
        [['قطع إلكترونية ومختبر: 28 بنداً من سوق غزة بقيمة ₪6,610', 'Electronics and lab: 28 items quoted in the Gaza market, ₪6,610'], ['$2,060', '$2,060']],
        [['قطع العربة والمسار (تقدير)', 'Rover and track parts (estimate)'], ['$400', '$400']],
        [['اللقاءات والتشغيل: مواصلات وإنترنت وشحن وتوثيق (تقدير)', 'Sessions: transport, internet, charging, documentation (estimate)'], ['$390', '$390']],
        [['رسوم الدفع والتحويل وفرق الصرف (تقدير)', 'Payment, transfer and exchange fees (estimate)'], ['$150', '$150']],
      ], total: [['الإجمالي', 'Total'], ['$3,000', '$3,000']] },
      p('لا تشمل السفر أو الإقامة أو رسوم أي مسابقة.', 'It does not cover travel, lodging or competition fees.'),
    ],
  },
  {
    h: ['المدرب أنس الأشقر', 'Coach Anas Al-Ashqar'],
    blocks: [
      p('أنا طالب هندسة أنظمة حاسوب بجامعة الأزهر بغزة، خريج مدرسة عرفات للموهوبين، وبدأت رحلتي مع الروبوت والإلكترونيات عام 2014.', 'A computer systems engineering student at Al-Azhar University in Gaza and a graduate of Arafat School for the Gifted, working with robotics and electronics since 2014.'),
      { k: 'wins' },
    ],
  },
  {
    h: ['ثقتكم', 'Your trust'],
    blocks: [
      { k: 'ul', items: [
        li('نتفق على طريقة آمنة للإيصال قبل أي تحويل.', 'We agree on a safe way to send before any transfer.'),
        li('ننشر ما نشتريه وتكلفته، ونحتفظ بالفواتير.', 'We publish what we buy and its cost, and keep receipts.'),
        li('نشارك صور التدريب ومقاطعه بموافقة أولياء الأمور.', 'We share training photos and clips with parents’ consent.'),
        li('نختم بعرض تجريبي وتقرير بالمساهمات والمصروفات والنتائج.', 'We close with a demo and a report of gifts, spending and results.'),
        li('إن تغيرت الظروف نوضح ذلك، ولا ننقل المال إلى غرض آخر دون شفافية.', 'If circumstances change we say so; money does not move to another purpose without openness.'),
      ] },
    ],
  },
];

export const WAFA =
  'https://www.wafa.ps/news/2026/10/4/%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9-%D9%81%D9%84%D8%B3%D8%B7%D9%8A%D9%86-%D8%AA%D8%AD%D8%B5%D8%AF-%D8%A7%D9%84%D9%85%D8%B1%D9%83%D8%B2-%D8%A7%D9%84%D8%A3%D9%88%D9%84-%D9%81%D9%8A-%D8%AC%D8%A7%D8%A6%D8%B2%D8%A9';

export const WINS: { y: string; t: L; link?: { t: L; url: string }; img?: string }[] = [
  { y: '2026', t: ['الأول عربياً بجائزة سيداري للابتكار البيئي عن «نقاء»، من بين 237 مشروعاً.', 'First in the Arab world, CEDARE environmental innovation award, “Naqaa”, among 237 projects.'], link: { t: ['خبر وفا', 'WAFA'], url: WAFA }, img: '/media/gal-cedare-cert.webp' },
  { y: '2026', t: ['الأول بهاكاثون البناء والإعمار بين أكثر من 60 فريقاً، ثم الثاني دولياً في التقنيات الجغرافية لإعمار غزة.', 'First at the reconstruction hackathon among 60+ teams, then second internationally in geospatial tech for Gaza reconstruction.'], link: { t: ['صفحة الفائزين', 'Winners'], url: 'https://gazaspeaks.net/archive/winners' } },
  { y: '2025–26', t: ['مشرف الفريق الثالث في هاكاثون غزة للشباب (Tech From Palestine).', 'Mentored the third-place team, Gaza youth hackathon (Tech From Palestine).'], img: '/media/pol-tfp-medal.webp' },
  { y: '2022–23', t: ['فضية دولية في مسار النقل بمعرض سريلانكا للمخترعين عن «السيارة الآمنة».', 'International silver, transport track, Sri Lanka inventors’ exhibition, “The Safety Smart Car”.'], img: '/media/cert-srilanka-2022.webp' },
  { y: '2021', t: ['الثاني عالمياً في مسابقة Codeavour للبرمجة والذكاء الاصطناعي والروبوت.', 'Second worldwide, Codeavour coding, AI and robotics competition.'], img: '/media/cert-codeavour-2022.webp' },
];

const M = '/media/support';
export const ROAD: { date: L; t: L; img: string }[] = [
  { date: ['8 نوفمبر', '8 Nov'], t: ['ضوء يشتعل بدائرة من صنعهم', 'A light from a circuit of their own'], img: `${M}/d-1108.webp` },
  { date: ['12 نوفمبر', '12 Nov'], t: ['تدريب نموذج ذكاء اصطناعي يميّز الصور', 'Training an AI model to tell images apart'], img: `${M}/ai-classifier.webp` },
  { date: ['14 نوفمبر', '14 Nov'], t: ['مجد يشغّل الأضواء بالأزرار', 'Majd switches lights with buttons'], img: `${M}/c-buttons.webp` },
  { date: ['19 نوفمبر', '19 Nov'], t: ['ضوء ملوّن يتغيّر بالكود', 'A colour light driven by code'], img: `${M}/d-1119.webp` },
  { date: ['22 نوفمبر', '22 Nov'], t: ['سيارة تقف للمشاة على الشاشة', 'An on-screen car that stops for people'], img: `${M}/sim.webp` },
  { date: ['29 نوفمبر', '29 Nov'], t: ['محرك يدور بضغطة زر', 'A motor turns at the press of a button'], img: `${M}/c-motor.webp` },
  { date: ['2 ديسمبر', '2 Dec'], t: ['قراءة الحساسات لحظة بلحظة', 'Reading sensors live'], img: `${M}/c-analog.webp` },
];

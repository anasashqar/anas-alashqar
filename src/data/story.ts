/**
 * نص حملة فريق نبراس: مقال واحد، كل معلومة تظهر مرة واحدة.
 * مختصر من نص أنس الأصلي وملف الدعم.
 */
import type { L } from './campaign';
import { ARCHIVE_POSTS, SITE } from './profile';

export type { L };

export type Block =
  | { k: 'p'; t: L }
  | { k: 'mark'; t: L }
  | { k: 'ul'; items: { b?: L; t: L }[] }
  | { k: 'table'; head: [L, L]; rows: [L, L][]; total?: [L, L] }
  | { k: 'concept' }
  | { k: 'road' }
  | { k: 'organizer' }
  | { k: 'needs'; items: { h: L; t: L }[] }
  | { k: 'wins' };

const p = (ar: string, en: string): Block => ({ k: 'p', t: [ar, en] });
const mark = (ar: string, en: string): Block => ({ k: 'mark', t: [ar, en] });
const li = (ar: string, en: string) => ({ t: [ar, en] as L });
const who = (name: L, ar: string, en: string) => ({ b: name, t: [ar, en] as L });

export const TITLE: L = ['ثلاثة طلاب من غزة برمجوا سيارة ذكية على الشاشة. ساعدوهم يبنوا عربة تكتشف الحفر على الأرض', 'Three students in Gaza coded a smart car on screen. Help them build a pothole-finding rover for real'];
/** الكلمات المميّزة بالأحمر في آخر العنوان */
export const TITLE_EM: L = ['ساعدوهم يبنوا عربة تكتشف الحفر على الأرض', 'Help them build a pothole-finding rover for real'];

export const INTRO: Block[] = [
  p('في غزة، قد يبدو تعليم ثلاثة طلاب بناء روبوت أمرًا صغيرًا أمام حجم التحديات. لكنه بالنسبة إلينا بداية لشيء أكبر: أن يكتشفوا قدرتهم على صناعة التكنولوجيا، لا الاكتفاء باستخدامها.', 'In Gaza, teaching three students to build a robot may look small against everything else. For us it is the start of something bigger: that they discover they can make technology, not only use it.'),
  p('مع فريق «نبراس» ندرّب ثلاثة طلاب من الصف الثامن في مدرسة أوائل وقادة على الإلكترونيات والبرمجة والروبوتات بالتطبيق العملي.', 'With Team Nibras we train three eighth graders at Awael wa Qada School in electronics, programming and robotics, hands on.'),
  mark('لا نجمع المال لشراء روبوت جاهز، بل ليصمم الطلاب روبوتهم ويبرمجوه ويختبروه بأيديهم.', 'We are not buying a ready-made robot. The students will design, program and test their own.'),
];

export const SECTIONS: { id: string; h: L; nav: L; blocks: Block[] }[] = [
  {
    id: 'goal',
    h: ['هدفنا: المسابقة', 'Our goal: the competition'],
    nav: ['الهدف', 'Goal'],
    blocks: [
      p('نريد أن يقف مجد والبراء وعلي في الموسم السادس من «تحدي علوم المستقبل»، الذي تنظمه مؤسسة حمدان بن راشد آل مكتوم للعلوم الطبية والتربوية، ضمن محور «الطريق الأذكى»، بعربة بنوها بأيديهم. الفوز ليس شرط النجاح؛ يكفينا أن يعرضوا تصميمهم ويجيبوا عن الأسئلة الفنية.', 'We want Majd, Al-Baraa and Ali to stand in season six of the Future Science Challenge, run by the Hamdan bin Rashid Al Maktoum Foundation for Medical and Educational Sciences, in the “Smarter Road” track, with a rover they built themselves. Winning is not the measure; presenting their design and answering technical questions is.'),
      { k: 'needs', items: [
        { h: ['أدوات غير متوفرة', 'Tools we cannot get'], t: ['القطع الإلكترونية شحيحة في غزة، وسعر المتوفر منها يفوق طاقتنا.', 'Electronic parts are scarce in Gaza, and what can be found is beyond our means.'] },
        { h: ['تدريب مكلف', 'Costly training'], t: ['كل لقاء يحتاج كهرباء وشحناً وإنترنت ومواصلات، ولا شيء منها رخيص هنا.', 'Every session needs electricity, charging, internet and transport, and none of it is cheap here.'] },
      ] },
      mark('الطلاب مستعدون والخطة جاهزة. ينقصنا ما نبني به.', 'The students are ready and so is the plan. What we lack is what to build with.'),
    ],
  },
  {
    id: 'team',
    h: ['الفريق', 'The team'],
    nav: ['الفريق', 'Team'],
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
    id: 'build',
    h: ['ماذا نصنع؟', 'What are we building?'],
    nav: ['العربة', 'Rover'],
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
    id: 'progress',
    h: ['أين وصلنا', 'Where we are'],
    nav: ['أين وصلنا', 'Progress'],
    blocks: [
      p('بدأنا من الصفر: ثلاثة لقاءات تأسيسية وجاهية ومتابعة عن بُعد، ونموذج ذكاء اصطناعي يصنّف خمس فئات من إشارات المرور، ومحاكاة لسيارة ذاتية القيادة. وبين 5 نوفمبر و2 ديسمبر أرسل الطلاب 34 مشاركة مصورة وصوتية.', 'We began from zero: three in-person foundation sessions with remote follow-up, an AI model that sorts five kinds of traffic signs, and a self-driving car simulation. Between 5 November and 2 December the students sent 34 video and audio submissions.'),
      { k: 'road' },
    ],
  },
  {
    id: 'left',
    h: ['ما تبقّى', 'What is left'],
    nav: ['ما تبقّى', 'Next'],
    blocks: [
      { k: 'table', head: [['الموعد', 'When'], ['العمل', 'Work']], rows: [
        [['ديسمبر', 'December'], ['شراء المتحكم والحساس والكاميرا', 'Buy controller, sensor and camera']],
        [['يناير', 'January'], ['تركيب العربة وتسجيل الصدمات', 'Assemble the rover, record jolts']],
        [['فبراير', 'February'], ['تدريب النموذج، وربط الكاميرا بالخريطة، والاختبار', 'Train the model, link camera to map, test']],
        [['فبراير ومارس 2027', 'Feb–Mar 2027'], ['التوثيق والفيديو والتسليم', 'Documentation, video, submission']],
      ] },
      p('قد يتغير التوقيت تبعًا لتوافر المعدات وظروف غزة.', 'Timing may shift with parts and conditions in Gaza.'),
    ],
  },
  {
    id: 'budget',
    h: ['الميزانية', 'Budget'],
    nav: ['الميزانية', 'Budget'],
    blocks: [
      { k: 'table', head: [['الاحتياج', 'Need'], ['التكلفة', 'Cost']], rows: [
        [['قطع العربة والمسار: متحكم، كاميرا، حساسات، هيكل، محركات، بطاريات', 'Rover and track parts: controller, camera, sensors, chassis, motors, batteries'], ['$400', '$400']],
        [['عدة التدريب العملي وقطع إلكترونية احتياطية للطلاب الثلاثة، بأسعار سوق غزة المرتفعة وتعويضاً عن أدوات سابقة فُقدت', 'Hands-on training kits and spare electronics for the three students, at high Gaza market prices, replacing earlier tools that were lost'], ['$900', '$900']],
        [['اللقاءات والتشغيل حتى مارس: مواصلات، إنترنت، شحن كهرباء، توثيق', 'Sessions and running costs to March: transport, internet, electricity charging, documentation'], ['$390', '$390']],
        [['رسوم الدفع والتحويل وفرق الصرف (تقدير)', 'Payment, transfer and exchange fees (estimate)'], ['$100', '$100']],
      ], total: [['الإجمالي', 'Total'], ['$1,790', '$1,790']] },
      mark('أول $800 تكفي لبدء بناء العربة على الأرض فوراً.', 'The first $800 lets us start building the rover on the ground right away.'),
      p('لا تشمل السفر أو الإقامة أو رسوم أي مسابقة.', 'It does not cover travel, lodging or competition fees.'),
    ],
  },
  {
    id: 'coach',
    h: ['المدرب أنس الأشقر', 'Coach Anas Al-Ashqar'],
    nav: ['المدرب', 'Coach'],
    blocks: [
      p(`${SITE.subtitle} بدأت رحلتي مع الروبوت والإلكترونيات عام 2014.`, `${SITE.subtitleEn} Working with robotics and electronics since 2014.`),
      { k: 'wins' },
    ],
  },
  {
    id: 'trust',
    h: ['ثقتكم', 'Your trust'],
    nav: ['ثقتكم', 'Trust'],
    blocks: [
      { k: 'ul', items: [
        li('ننشر ما نشتريه وتكلفته، ونحتفظ بالفواتير.', 'We publish what we buy and its cost, and keep receipts.'),
        li('نشارك صور التدريب ومقاطعه بموافقة أولياء الأمور.', 'We share training photos and clips with parents’ consent.'),
        li('نختم بعرض تجريبي وتقرير بالمساهمات والمصروفات والنتائج.', 'We close with a demo and a report of gifts, spending and results.'),
        li('إن تغيرت الظروف نوضح ذلك، ولا ننقل المال إلى غرض آخر دون شفافية.', 'If circumstances change we say so; money does not move to another purpose without openness.'),
      ] },
      { k: 'organizer' },
    ],
  },
];

/** من سجل الإنجازات في الموقع نفسه: عدّلها في profile.ts فتتغير في الصفحتين */
export const WINS = ['cedare-2026', 'watersync-intl-2026', 'watersync-hcie-2026', 'tfp-2026', 'srilanka-2022', 'codeavour-2022'].map((id) => {
  const post = ARCHIVE_POSTS.find((x) => x.id === id)!;
  return {
    y: post.date.replace(/[^0-9– ]/g, '').trim(),
    t: [post.title, post.titleEn ?? post.title] as L,
    link: post.links?.[0]?.url,
    img: post.photos?.[0]?.src,
  };
});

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

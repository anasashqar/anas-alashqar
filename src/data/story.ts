/**
 * نص حملة فريق نبراس: مقال واحد، كل معلومة تظهر مرة واحدة.
 * مختصر من نص أنس الأصلي وملف الدعم.
 */
import type { L } from './campaign';
import { ARCHIVE_POSTS } from './profile';

export type { L };

export type Block =
  | { k: 'p'; t: L }
  | { k: 'mark'; t: L }
  | { k: 'ul'; items: { b?: L; t: L; money?: boolean }[] }
  | { k: 'figure'; src: string; t: L }
  | { k: 'table'; head: [L, L]; rows: [L, L][]; total?: [L, L] }
  | { k: 'concept' }
  | { k: 'road' }
  | { k: 'needs'; items: { h: L; t: L }[] }
  | { k: 'wins' };

const p = (ar: string, en: string): Block => ({ k: 'p', t: [ar, en] });
const mark = (ar: string, en: string): Block => ({ k: 'mark', t: [ar, en] });
const li = (ar: string, en: string) => ({ t: [ar, en] as L });
const who = (name: L, ar: string, en: string) => ({ b: name, t: [ar, en] as L });

export const TITLE: L = ['ساعدوا ثلاثة طلاب من غزة على بناء عربتهم الذكية', 'Help three students in Gaza build their smart rover'];
/** الكلمات المميّزة بالأحمر في آخر العنوان */
export const TITLE_EM: L = ['عربتهم الذكية', 'their smart rover'];

/** من يستلم المال، ما دامت بيانات الإطلاق تجريبية */
const MONEY_NOW: L = ['يرد عليكم المدرب أنس بنفسه على واتساب، ويحدد معكم مستلم المبلغ وطريقة وصوله إلى غزة.', 'Coach Anas answers you himself on WhatsApp, and sets out who receives the money and how it reaches Gaza.'];

export const INTRO: Block[] = [
  p('في غزة، قد يبدو تعليم ثلاثة طلاب بناء روبوت أمرًا صغيرًا أمام حجم التحديات. لكنه بالنسبة إلينا بداية لشيء أكبر: أن يكتشفوا قدرتهم على صناعة التكنولوجيا، لا الاكتفاء باستخدامها.', 'In Gaza, teaching three students to build a robot may look small against everything else. For us it is the start of something bigger: that they discover they can make technology, not only use it.'),
  p('نحن فريق «نبراس»: مدرب وثلاثة طلاب من الصف الثامن في مدرسة أوائل وقادة، نتعلم الإلكترونيات والبرمجة والروبوتات بالتطبيق العملي.', 'We are Team Nibras: a coach and three eighth graders at Awael wa Qada School, learning electronics, programming and robotics by doing.'),
  mark('لا نجمع المال لشراء روبوت جاهز، بل ليصمم الطلاب روبوتهم ويبرمجوه ويختبروه بأيديهم.', 'We are not buying a ready-made robot. The students will design, program and test their own.'),
];

export const SECTIONS: { id: string; h: L; nav: L; blocks: Block[] }[] = [
  {
    id: 'goal',
    h: ['هدفنا: خط البداية', 'Our goal: the starting line'],
    nav: ['الهدف', 'Goal'],
    blocks: [
      p('ثلاثة طلاب من غزة يريدون أن ينافسوا أقرانهم العرب بندّية رغم ظروفهم، في الموسم السادس من «تحدي علوم المستقبل» الذي تنظمه مؤسسة حمدان بن راشد آل مكتوم للعلوم الطبية والتربوية، ضمن محور «الطريق الأذكى». والموعد محدد: التسليم بين فبراير ومارس 2027، بعربة من صنع أيديهم. الفوز ليس شرط النجاح؛ يكفي أن يعرضوا تصميمهم ويدافعوا عنه.', 'Three students from Gaza want to compete with their Arab peers as equals, whatever their circumstances, in season six of the Future Science Challenge, run by the Hamdan bin Rashid Al Maktoum Foundation for Medical and Educational Sciences, in the “Smarter Road” track. The date is set: submission between February and March 2027, with a rover built by their own hands. Winning is not the measure; presenting and defending their design is.'),
      { k: 'needs', items: [
        { h: ['قطع شحيحة ومكلفة', 'Scarce, costly parts'], t: ['المتوفر منها في سوق غزة قليل، وأسعاره تفوق طاقتنا.', 'Little is available in the Gaza market, and its price is beyond our means.'] },
        { h: ['تدريب مكلف', 'Costly training'], t: ['كل لقاء يحتاج كهرباء وشحناً وإنترنت ومواصلات، ولا شيء منها رخيص هنا.', 'Every session needs electricity, charging, internet and transport, and none of it is cheap here.'] },
      ] },
      mark('لا نطلب امتيازاً، بل فرصة عادلة: الطلاب مستعدون والخطة جاهزة، وينقصنا ما نبني به.', 'We ask for no privilege, only a fair chance: the students are ready, so is the plan, and what we lack is what to build with.'),
    ],
  },
  {
    id: 'team',
    h: ['فريق واحد', 'One team'],
    nav: ['الفريق', 'Team'],
    blocks: [
      { k: 'figure', src: '/media/support/students/coach-sim.webp', t: ['المدرب يشرح محاكاة السيارة', 'The coach walking through the car simulation'] },
      { k: 'ul', items: [
        who(['أنس، المدرب', 'Anas, coach'], 'يقود التدريب، ويعمل معهم على كل خطوة حتى التسليم.', 'Leads the training and works beside them at every step up to submission.'),
        who(['مجد، البرمجة والتحكم', 'Majd, programming and control'], 'يحوّل التعليمات البرمجية إلى قرارات تحرّك الروبوت.', 'Turns code into decisions that move the robot.'),
        who(['البراء، الحساسات والتجارب', 'Al-Baraa, sensors and testing'], 'يسجّل القراءات ويقارنها ليفهم ما يستشعره الروبوت.', 'Records and compares readings to understand what the robot senses.'),
        who(['علي، التركيب والتصميم', 'Ali, assembly and design'], 'يركّب الهيكل والمحركات حتى تستقر الحركة.', 'Builds the chassis and motors until it moves steadily.'),
      ] },
      p('تدور الأدوار بين الطلاب ليفهم كل واحد المشروع كاملًا. ودعمكم يشغّل المبادرة ويجهّز الفريق كله، مدرباً وطلاباً.', 'Roles rotate so each student understands the whole project. Your support keeps the initiative running and equips the whole team, coach and students.'),
    ],
  },
  {
    id: 'coach',
    h: ['المدرب أنس الأشقر', 'Coach Anas Al-Ashqar'],
    nav: ['المدرب', 'Coach'],
    blocks: [
      p('أنا أنس الأشقر، أدرس هندسة أنظمة الحاسوب في جامعة الأزهر بغزة، وأعمل على أنظمة الويب والذكاء الاصطناعي والخرائط الجغرافية. بدأت مع الروبوت والإلكترونيات عام 2014، وأنقل اليوم ما تعلمته إلى مجد والبراء وعلي.', 'I am Anas Al-Ashqar. I study computer systems engineering at Al-Azhar University in Gaza and work on web, AI and mapping systems. I started with robotics and electronics in 2014, and today I pass what I learned on to Majd, Al-Baraa and Ali.'),
      { k: 'wins' },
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
      p('بدأنا من الصفر بثلاثة لقاءات تأسيسية وجاهية ومتابعة عن بُعد. وكتدريب تمهيدي قبل العربة، بنينا نموذج ذكاء اصطناعي يصنّف خمس فئات من إشارات المرور، ومحاكاة لسيارة ذاتية القيادة. وبين 5 نوفمبر و2 ديسمبر أرسل الطلاب 34 مشاركة مصورة وصوتية.', 'We began from zero with three in-person foundation sessions and remote follow-up. As warm-up training before the rover, we built an AI model that sorts five kinds of traffic signs, and a self-driving car simulation. Between 5 November and 2 December the students sent 34 video and audio submissions.'),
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
        [['عدة وتجهيزات التدريب العملي للطلاب الثلاثة، مع قطع إلكترونية احتياطية، بأسعار سوق غزة المرتفعة', 'Hands-on training kits and equipment for the three students, with spare electronics, at high Gaza market prices'], ['$900', '$900']],
        [['اللقاءات والتشغيل حتى مارس: مواصلات، إنترنت، شحن كهرباء، توثيق', 'Sessions and running costs to March: transport, internet, electricity charging, documentation'], ['$390', '$390']],
        [['رسوم الدفع والتحويل وفرق الصرف (تقدير)', 'Payment, transfer and exchange fees (estimate)'], ['$100', '$100']],
      ], total: [['الإجمالي', 'Total'], ['$1,790', '$1,790']] },
      mark('أول $800 تكفي لبدء بناء العربة على الأرض فوراً.', 'The first $800 lets us start building the rover on the ground right away.'),
      p('لا تشمل السفر أو الإقامة أو رسوم أي مسابقة.', 'It does not cover travel, lodging or competition fees.'),
    ],
  },
  {
    id: 'trust',
    h: ['ثقتكم', 'Your trust'],
    nav: ['ثقتكم', 'Trust'],
    blocks: [
      { k: 'ul', items: [
        { b: ['من يستلم المال وكيف يصل إلى غزة', 'Who receives the money and how it reaches Gaza'], t: MONEY_NOW, money: true },
        li('ننشر ما نشتريه وتكلفته، ونحتفظ بالفواتير.', 'We publish what we buy and its cost, and keep receipts.'),
        li('نشارك صور التدريب ومقاطعه بموافقة أولياء الأمور.', 'We share training photos and clips with parents’ consent.'),
        li('نختم بعرض تجريبي وتقرير بالمساهمات والمصروفات والنتائج.', 'We close with a demo and a report of gifts, spending and results.'),
        li('إن تغيرت الظروف نوضح ذلك، ولا ننقل المال إلى غرض آخر دون شفافية.', 'If circumstances change we say so; money does not move to another purpose without openness.'),
      ] },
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

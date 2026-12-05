/**
 * نص حملة فريق نبراس بالعربي والإنجليزي بالبنية نفسها. منه تقرأ صفحة الدعم ومولّد ملف الحملة.
 */
import type { L } from './campaign';
import { ARCHIVE_POSTS } from './profile';

export type { L };

export type Block =
  | { k: 'p'; t: L; lead?: L }
  | { k: 'h4'; t: L }
  | { k: 'strong'; t: L }
  | { k: 'figure'; src: string; t: L }
  | { k: 'concept'; t: L }
  | { k: 'road' }
  | { k: 'sessions' }
  | { k: 'table'; head: [L, L]; rows: [L, L][]; total?: [L, L] }
  | { k: 'prices'; h: L; items: { n: L; world: string; ils: number; usd: number }[]; note: L }
  | { k: 'wins' }
  | { k: 'money' };

const p = (ar: string, en: string, lead?: L): Block => ({ k: 'p', t: [ar, en], lead });

export const KICKER: L = ['حملة جارية · غزة · تحدي علوم المستقبل (الموسم السادس)', 'Ongoing campaign · Gaza · Future Science Challenge (Season 6)'];
export const TITLE: L = ['ثلاثة طلاب في غزة يجهّزون عربة ذكية لمسابقة عربية، ولم يلمسوا سلكاً واحداً بعد', 'Three students in Gaza are preparing a smart rover for an Arab competition, and have not touched a single wire yet'];
/** الكلمات المميّزة بالأحمر في آخر العنوان */
export const TITLE_EM: L = ['ولم يلمسوا سلكاً واحداً بعد', 'and have not touched a single wire yet'];
export const LEAD: L = [
  'أدرّب مجد والبراء وعلي، ثلاثة طلاب في الصف الثامن، لخوض الموسم السادس من «تحدي علوم المستقبل» بعربة تكتشف حفر الطريق. تدريبنا قطع شوطاً على شاشة اللابتوب، لكن المسابقة لا تقبل مشروعاً بلا عتاد حقيقي، وآخر موعد للتسليم 17 مارس 2027. أحتاج 1,790 دولاراً لشراء القطع وتشغيل التدريب حتى نضع عربتهم على الأرض.',
  'I am coaching Majd, Al-Baraa and Ali, three eighth graders, for Season 6 of the Future Science Challenge with a rover that detects potholes. Our training has come a long way on a laptop screen, but the competition accepts no project without real hardware, and the final deadline is 17 March 2027. I need $1,790 to buy parts and keep the training running until their rover is on the ground.',
];
/** سطرا الشاشة الأولى، وتحتهما المبلغ والموعد */
export const HERO_LINE: L = ['أدرّب مجد والبراء وعلي على بناء عربة تكتشف حفر الطريق، والمسابقة لا تقبل مشروعاً بلا عتاد حقيقي.', 'I am coaching Majd, Al-Baraa and Ali to build a pothole-finding rover, and the competition accepts no project without real hardware.'];
export const HERO_GOAL: L = ['للقطع والتدريب، وآخر موعد للتسليم 17 مارس 2027', 'for parts and training. Final submission: 17 March 2027'];
export const COVER: L = ['أنس الأشقر مع مجد والبراء وعلي أثناء جلسة التدريب، غزة، نوفمبر 2026', 'Anas Al-Ashqar with Majd, Al-Baraa and Ali during a training session, Gaza, November 2026'];

export const SECTIONS: { id: string; h: L; nav: L; blocks: Block[] }[] = [
  {
    id: 'desk',
    h: ['القصة تبدأ من طاولة فارغة', 'The story starts at an empty table'],
    nav: ['الطاولة', 'The table'],
    blocks: [
      p('في كل لقاء مع فريق «نبراس»، نجلس حول طاولة مدرسية واحدة؛ ثلاث شاشات مفتوحة، ودفاتر صغيرة، ولا شيء آخر فوق الخشب. يجرّ مجد سلكاً افتراضياً بالفأرة داخل متصفح الإنترنت، فيضيء مصباح أخضر صغير على الشاشة. يكتب البراء بضعة أسطر، فيدور محرك مرسوم داخل المحاكي. يبتسم علي وهو يرى العجلات تتحرك، ثم يرفع رأسه إلى طاولة لا تحمل مقاومةً واحدة ولا بطاريةً واحدة.', 'At every session of Team Nibras we sit around one school table: three open screens, small notebooks, and nothing else on the wood. Majd drags a virtual wire with the mouse inside a browser, and a small green lamp lights up on screen. Al-Baraa writes a few lines and a drawn motor spins inside the simulator. Ali smiles as the wheels move, then looks up at a table that holds not one resistor and not one battery.'),
      p('أنا أنس الأشقر، طالب هندسة أنظمة الحاسوب في جامعة الأزهر بغزة، وبدأت علاقتي بالروبوتات والإلكترونيات عام 2014. أعرف جيداً الفرق بين أن ترى محركاً يدور على شاشة، وبين أن تشعر به يرتجّ للمرة الأولى بين أصابعك. تلك اللحظة تحديداً هي التي حوّلتني من مستخدم للتقنية إلى صانع لها، وهي اللحظة التي أريد أن يعيشها هؤلاء الفتيان اليوم، رغم أنني فقدت في الحرب أدوات التدريب التي كنت أعمل بها.', 'I am Anas Al-Ashqar, a computer systems engineering student at Al-Azhar University in Gaza, and I started with robotics and electronics in 2014. I know the difference between watching a motor turn on a screen and feeling it shudder between your fingers for the first time. That moment turned me from someone who uses technology into someone who makes it, and it is the moment I want these boys to have now, even though I lost my training tools in the war.'),
      { k: 'figure', src: '/media/support/students/coach-sim.webp', t: ['أنس يشرح محاكاة السيارة', 'Anas walking through the car simulation'] },
      p('دعمك لهذه الحملة يضع في يدي كمدرب ما يلزم لتشغيل هذا الفريق الصغير وحدةً واحدة؛ أشتري القطع من سوق غزة، وأؤمّن للقاءاتنا الكهرباء والشحن والإنترنت والمواصلات، ونبني معاً أول عربة حقيقية يختبرونها بأيديهم.', 'Your support puts in my hands, as their coach, what it takes to run this small team as one: I buy the parts in Gaza’s market, cover power, charging, internet and transport for our sessions, and together we build the first real rover they can test themselves.'),
    ],
  },
  {
    id: 'start',
    h: ['شرطٌ واحد يفصلنا عن خط البداية', 'One condition stands between us and the starting line'],
    nav: ['خط البداية', 'Starting line'],
    blocks: [
      p('تنظم مؤسسة حمدان بن راشد آل مكتوم للعلوم الطبية والتربوية الموسم السادس من «تحدي علوم المستقبل» للطلبة العرب تحت عنوان «مستقبل الطرق والتنقل» وشعار «الطريق الأذكى». فريقنا مسجّل ومقبول، وتنص قواعد المسابقة بوضوح على أن يجمع كل مشروع بين البرمجة وعتاد حقيقي، وأن يُسلّم كاملاً بين 18 فبراير و17 مارس 2027، قبل إعلان النتائج في 29 أبريل.', 'The Hamdan bin Rashid Al Maktoum Foundation for Medical and Educational Sciences runs Season 6 of the Future Science Challenge for Arab students under the theme of the future of roads and mobility, “The Smarter Road”. Our team is registered and accepted. The rules are clear: every project must combine software with real hardware, and be submitted complete between 18 February and 17 March 2027, with results announced on 29 April.'),
      p('نحن في سباق مع الوقت ومع السوق المحلي؛ ندرّب في غزة وسط انقطاع الكهرباء وندرة القطع وارتفاع أسعارها أضعافاً. ومع ذلك لا نريد أن يدخل مجد والبراء وعلي المسابقة بصفة «حالة إنسانية» يُغضّ الطرف عن نقص مشروعها. نريد أن يقفوا أمام المحكّمين بعربة تعمل فعلاً، يشرحون دوائرها بثقة، ويدافعون عن قراراتهم الهندسية كأي فريق منافس.', 'We are racing both time and the local market, training in Gaza through power cuts, scarce parts and prices several times higher. Even so, we do not want Majd, Al-Baraa and Ali to enter as a “humanitarian case” whose incomplete project gets waved through. We want them to stand before the judges with a rover that actually works, explain its circuits with confidence, and defend their engineering choices like any competing team.'),
      p('وحتى لو لم نعد بكأس، فإن يوماً يقف فيه ثلاثة طلاب من الصف الثامن في غزة ليشرحوا للناس كيف صمّموا آلة تفكر وتستشعر من الصفر، هو الفوز الذي نعمل له.', 'And even if we bring home no trophy, the day three eighth graders in Gaza stand and explain how they designed, from nothing, a machine that senses and decides is the win we are working for.'),
    ],
  },
  {
    id: 'build',
    h: ['من شوارعنا المكسّرة إلى مسار الاختبار', 'From our broken streets to the test track'],
    nav: ['العربة', 'The rover'],
    blocks: [
      p('طلب الموسم السادس من الطلاب أن ينظروا إلى الطرق من حولهم، ويلتقطوا مشكلة حقيقية يحلّونها بالتقنية. في غزة، لا يحتاج الطالب إلى خيال واسع ليجد مشكلة في الطريق؛ يكفي أن يمشي دقائق قليلة وسط الشوارع المتضررة والحفر الغارقة بمياه الشتاء وهو في طريقه إلى الجلسة التدريبية.', 'This season asks students to look at the roads around them and pick a real problem to solve with technology. In Gaza that takes little imagination: a few minutes’ walk to a training session, through damaged streets and potholes full of winter water, is enough.'),
      p('من هنا خرج سؤالنا البسيط: هل نستطيع بناء عربة صغيرة تمشي على مسار، فتشعر بالحفرة، وتلتقط لها صورة، وتثبّت مكانها تلقائياً على خريطة؟', 'From there came our simple question: can we build a small rover that drives a track, feels a pothole, photographs it and pins its place on a map by itself?'),
      p('الفكرة تجمع الذكاء الاصطناعي والأنظمة المدمجة في نموذج عملي: عربة تمرّ على مسار اختباري فيه مطب وحفر، فيقرأ حساس الاهتزاز (MPU6050) ارتجاج الهيكل لحظة بلحظة، ويميّز نموذج ذكاء اصطناعي على متحكم (ESP32) بين الطريق السليم والمطب والحفرة. وحين تثبت الحفرة، تلتقط كاميرا (ESP32-CAM) صورتها ويحدد حساس الموضع مكانها لتظهر فوراً على خريطة المشروع.', 'The idea brings AI and embedded systems into a working model. The rover drives a test track with a speed bump and potholes; a motion sensor (MPU6050) reads every shudder through the frame, and an AI model on an ESP32 tells flat road from bump from pothole. When a pothole is confirmed, an ESP32-CAM photographs it and a position sensor places it on the project map.'),
      { k: 'concept', t: ['تصوّر أولي، العربة لم تُبنَ على الأرض بعد', 'Concept only; the physical rover has not been built yet'] },
    ],
  },
  {
    id: 'proof',
    h: ['شهرٌ من العمل قبل أن نطلب دولاراً واحداً', 'A month of work before asking for a single dollar'],
    nav: ['ما أنجزناه', 'Progress'],
    blocks: [
      p('لم أفتح هذه الحملة على وعود ورقية. بدأت مع طلاب مدرسة أوائل وقادة من الصفر: أربعة لقاءات ميدانية، كل منها ثلاث ساعات، ولقاءان مع منظمي المسابقة، ومتابعة أسبوعية عن بُعد. وكتدريب تمهيدي قبل عربة الحفر، أتمّ الفريق تجارب على محاكي Tinkercad، وبنوا محاكاة لسيارة ذاتية القيادة تتوقف للمشاة، ودرّبوا نموذج ذكاء اصطناعي يميّز خمس حالات لإشارات المرور.', 'This campaign does not rest on promises. I began from zero with students of Awael wa Qada School: four in-person sessions of three hours each, two meetings with the competition organizers, and weekly remote follow-up. As warm-up training before the pothole rover, the team ran experiments in the Tinkercad simulator, built a self-driving car simulation that stops for pedestrians, and trained an AI model to recognize five traffic-sign states.'),
      { k: 'sessions' },
      p('وبين 5 نوفمبر و2 ديسمبر أرسل الطلاب 34 مقطعاً مصوراً وصوتياً يوثّقون فيها ما صنعوه بأنفسهم:', 'Between 5 November and 2 December the students sent 34 video and audio clips documenting what they made themselves:'),
      { k: 'road' },
      p('داخل الفريق نعمل معاً بلا أدوار جامدة؛ أميل مع مجد نحو البرمجة ومنطق التحكم، وأتابع مع البراء تسجيل قراءات الحساسات ومقارنة التجارب، وأشتغل مع علي على الهيكل وتثبيت المحركات وتوازن الحركة. وندوّر المهام بينهم حتى لا يبقى أحدهم متفرجاً على جزء لا يفهمه.', 'Inside the team there are no fixed roles. I lean in with Majd on code and control logic, follow Al-Baraa’s sensor readings and comparisons, and work with Ali on the chassis, motor mounting and balance. Tasks rotate, so nobody is left watching a part they do not understand.'),
      p('اليوم وصلنا إلى آخر ما يمكن للشاشة أن تعلّمه. ومع اقتراب اللقاء التدريبي الثالث للمسابقة في 19 ديسمبر، نحتاج أن تتحول تلك الرسوم الافتراضية إلى أسلاك وحساسات حقيقية فوق الطاولة.', 'We have now reached the limit of what a screen can teach. With the competition’s third training meeting due on 19 December, those virtual drawings need to become real wires and sensors on the table.'),
      { k: 'table', head: [['الفترة', 'When'], ['ما ننجزه فيها', 'What we do']], rows: [
        [['ديسمبر 2026', 'December 2026'], ['شراء القطع الأساسية والانتقال من المحاكي إلى أولى الدوائر الحقيقية', 'Buy the core parts and move from the simulator to the first real circuits']],
        [['يناير 2027', 'January 2027'], ['تجميع هيكل العربة، وتشغيل المحركات، وتسجيل قراءات الصدمات', 'Assemble the chassis, run the motors, record jolt readings']],
        [['فبراير 2027', 'February 2027'], ['تدريب نموذج تصنيف الحفر، وربط الكاميرا بالخريطة، واختبار المسار', 'Train the pothole model, link the camera to the map, test the track']],
        [['18 فبراير – 17 مارس 2027', '18 Feb – 17 Mar 2027'], ['تصوير العرض التجريبي، وإعداد الملف التقني، وتسليم المشروع للمسابقة', 'Film the demo, prepare the technical file, submit the project']],
      ] },
      p('قد تتقدم بعض الخطوات أو تتأخر أياماً وفق توفر القطع وظروف العمل في غزة.', 'Some steps may move by a few days with parts availability and conditions in Gaza.'),
    ],
  },
  {
    id: 'budget',
    h: ['التكلفة الحقيقية: 1,790 دولاراً حتى يوم التسليم', 'The real cost: $1,790 to submission day'],
    nav: ['الميزانية', 'Budget'],
    blocks: [
      p('هذه الميزانية مخصصة بالكامل لبناء العربة وتشغيل التدريب العملي في غزة، ولا تشمل أي سفر أو إقامة أو رسوم مسابقات. كل رقم فيها محسوب على الأسعار الفعلية المرتفعة في السوق المحلي:', 'This budget goes entirely to building the rover and running hands-on training in Gaza. It covers no travel, lodging or competition fees. Every figure reflects the high prices actually charged in the local market:'),
      { k: 'table', head: [['البند', 'Item'], ['التكلفة', 'Cost']], rows: [
        [['قطع العربة ومسار الاختبار (ESP32، كاميرا، حساسات، هيكل، محركان، بطاريات)', 'Rover and test track parts (ESP32, camera, sensors, chassis, two motors, batteries)'], ['$400', '$400']],
        [['عدة التدريب العملي للطلاب الثلاثة (لوحات تجارب، متحكمات، حساسات، أدوات قياس وفحص، وقطع احتياطية للتجربة والخطأ بأسعار سوق غزة)', 'Hands-on training kit and spares for the three students (breadboards, controllers, sensors, testing tools and replacement parts at Gaza market prices)'], ['$900', '$900']],
        [['تشغيل اللقاءات حتى مارس (مواصلات، كهرباء وشحن، إنترنت، وتوثيق)', 'Running costs through March (transport, power and charging, internet, documentation)'], ['$390', '$390']],
        [['رسوم الدفع والتحويل وفرق الصرف (تقدير)', 'Payment, transfer and exchange fees (estimate)'], ['$100', '$100']],
      ], total: [['الإجمالي', 'Total'], ['$1,790', '$1,790']] },
      { k: 'strong', t: ['بمجرد جمع أول 800 دولار، أبدأ فوراً بشراء قطع العربة ووضع أول دائرة حقيقية بين أيدي الطلاب.', 'As soon as the first $800 is in, I start buying the rover parts and putting the first real circuit in the students’ hands.'] },
      p('ولا يشترط أن تغطي المبلغ وحدك؛ مساهمة بقيمة 25 دولاراً تشتري أول حساس يلمسه طالب، و75 دولاراً تضع لوحة Arduino وحساس مسافة بين يدي طالب، و150 دولاراً تؤمّن تشغيل لقاءاتنا شهراً ونصف الشهر، و400 دولار تغطي قطع العربة كاملة.', 'You need not cover it alone: $25 buys the first sensor a student touches, $75 puts an Arduino board and a distance sensor in a student’s hands, $150 keeps our sessions running for about six weeks, and $400 covers all the rover parts.'),
      { k: 'prices', h: ['القطعة في العالم مقابل غزة', 'Global price vs. Gaza market price'], items: [
        { n: ['لوحة Arduino Uno', 'Arduino Uno'], world: '$6', ils: 130, usd: 40 },
        { n: ['حساس المسافة Ultrasonic', 'Ultrasonic sensor'], world: '$2', ils: 70, usd: 22 },
        { n: ['محرك بعجلة', 'DC motor with wheel'], world: '$3', ils: 100, usd: 31 },
      ], note: ['السعر العالمي تقريبي لقطع متوافقة، وسعر غزة من رصدنا للسوق المحلي', 'Global prices are approximate, for compatible parts; Gaza prices are from our local market survey'] },
    ],
  },
  {
    id: 'who',
    h: ['من يقود الفريق، وكيف تحفظون حقكم في المتابعة؟', 'Who leads the team, and how you keep track'],
    nav: ['المدرب', 'The coach'],
    blocks: [
      p('أتولى الإشراف التقني والمالي الميداني على المبادرة بنفسي. تخرجتُ في مدرسة عرفات للموهوبين، وأدرس هندسة أنظمة الحاسوب في جامعة الأزهر بغزة، وأعمل في تطوير أنظمة الويب والذكاء الاصطناعي والخرائط الجغرافية. وخلال السنوات الماضية حملتُ مشاريع من غزة، بنيتُها أو أشرفتُ عليها، إلى منصات عربية ودولية:', 'I handle the technical and financial supervision on the ground myself. I graduated from Arafat School for the Gifted, study computer systems engineering at Al-Azhar University in Gaza, and develop web, AI and mapping systems. Over the past years I have carried projects from Gaza, ones I built or mentored, to Arab and international stages:'),
      { k: 'wins' },
      { k: 'money' },
      p('ونلتزم أمام كل من يضع ثقته فينا بأن ننشر تحديثاً مصوراً كل أسبوعين بموافقة أولياء الأمور، ونحتفظ بفواتير كل قطعة نشتريها ونعرض أسعارها بشفافية، ونختم الرحلة بعرض تجريبي يشرح فيه مجد والبراء وعلي عربتهم أمام الكاميرا، مع تقرير مالي ختامي يوضح كل دولار دُفع وأين صُرف. وإن تعذّرت قطعة أو تغيّر سعر، نُعلم الداعمين قبل أي تعديل.', 'To everyone who trusts us we commit to a photo update every two weeks with parents’ consent, receipts and open prices for every part we buy, and a closing demo in which Majd, Al-Baraa and Ali explain their rover on camera, with a final financial report showing every dollar and where it went. If a part cannot be found or a price changes, we tell supporters before changing anything.'),
    ],
  },
];

export const CLOSING = {
  title: ['مجد والبراء وعلي أنجزوا نصيبهم على الشاشة؛', 'Majd, Al-Baraa and Ali have done their part on screen.'] as L,
  em: ['بقي أن تصل القطع إلى الطاولة', 'Now the parts need to reach the table'] as L,
  text: ['إن استطعت المساهمة اليوم فأنت شريك مباشر في بناء أول روبوت لهم، وإن لم تستطع فمشاركتك لهذه الصفحة مع صديق أو مهندس قد توصلنا إلى خط البداية.', 'If you can give today, you are a direct partner in building their first robot. If you cannot, sharing this page with a friend or an engineer may be what gets us to the starting line.'] as L,
};

/** سطر المستلم ما دامت بيانات الإطلاق تجريبية؛ السطر الكامل في money.ts */
export const MONEY_NOW: L = ['يرد عليكم المدرب أنس بنفسه على واتساب، ويحدد معكم مستلم المبلغ وطريقة وصوله إلى غزة.', 'Coach Anas answers you himself on WhatsApp, and sets out who receives the money and how it reaches Gaza.'];

export const SHARE_TEXT: L = [
  'ثلاثة طلاب صف ثامن في غزة يجهّزون عربة ذكية لمسابقة عربية، ولم يلمسوا سلكاً واحداً بعد. ساعدونا نضع القطع على طاولتهم',
  'Three eighth graders in Gaza are preparing a smart rover for an Arab competition and have not touched a single wire yet. Help put the parts on their table',
];

/** من سجل الإنجازات في الموقع نفسه (السنة والدور والصورة والمصدر)، والسطر الإضافي خاص بالحملة */
const NOTES: Record<string, L> = {
  'cedare-2026': ['في النسخة الأولى من الجائزة، عن منظومة «نقاء» (NaqaaSync) لإدارة النفايات في غزة، من بين 237 مشروعاً', 'In the award’s first edition, for “Naqaa” (NaqaaSync), a waste management system for Gaza, among 237 projects'],
  'watersync-hcie-2026': ['من بين أكثر من 60 فريقاً', 'Among more than 60 teams'],
  'tfp-2026': ['هاكاثون غزة للشباب', 'Gaza youth hackathon'],
  'srilanka-2022': ['عن مشروع «السيارة الآمنة»، مسار النقل', 'For “The Safety Smart Car”, transport track'],
};

export const WINS = ['cedare-2026', 'watersync-hcie-2026', 'watersync-intl-2026', 'tfp-2026', 'srilanka-2022', 'codeavour-2022'].map((id) => {
  const post = ARCHIVE_POSTS.find((x) => x.id === id)!;
  return {
    y: post.date.replace(/[^0-9– ]/g, '').trim(),
    t: [post.title, post.titleEn ?? post.title] as L,
    note: NOTES[id],
    link: post.links?.[0]?.url,
    img: post.photos?.[0]?.src,
  };
});

const M = '/media/support';

/** صور من اللقاءات في مدرسة أوائل وقادة */
export const SESSIONS: { t: L; img: string; pos?: string }[] = [
  { t: ['مع إدارة مدرسة أوائل وقادة', 'With the school administration'], img: '/media/gal-school-robotics.webp', pos: 'center 55%' },
  { t: ['شرح على اللوح', 'At the whiteboard'], img: `${M}/sessions/board.webp`, pos: 'center 22%' },
  { t: ['إنصات أثناء الشرح', 'Listening in'], img: `${M}/sessions/listen.webp`, pos: 'center 30%' },
];
export const ROAD: { date: L; t: L; img: string; wide?: boolean }[] = [
  { date: ['8 نوفمبر', '8 Nov'], t: ['أول مصباح يضيء بدائرة من تصميمهم', 'First LED lit by a circuit they designed'], img: `${M}/d-1108.webp` },
  { date: ['12 نوفمبر', '12 Nov'], t: ['تدريب أول نموذج ذكاء اصطناعي لتمييز الصور', 'Their first image-classification AI model'], img: `${M}/ai-classifier.webp`, wide: true },
  { date: ['14 نوفمبر', '14 Nov'], t: ['مجد يربط الأضواء بالأزرار', 'Majd wires lights to buttons'], img: `${M}/c-buttons.webp` },
  { date: ['19 نوفمبر', '19 Nov'], t: ['إضاءة ملوّنة تتغير بالكود', 'Colour lighting driven by code'], img: `${M}/d-1119.webp` },
  { date: ['22 نوفمبر', '22 Nov'], t: ['محاكاة سيارة تتوقف تلقائياً أمام المشاة', 'An on-screen car that stops for pedestrians'], img: `${M}/sim.webp` },
  { date: ['29 نوفمبر', '29 Nov'], t: ['محرك يدور بضغطة زر', 'A motor spins at the press of a button'], img: `${M}/c-motor.webp` },
  { date: ['2 ديسمبر', '2 Dec'], t: ['قراءة حية لبيانات الحساسات', 'Live sensor readings'], img: `${M}/c-analog.webp` },
];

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
  | { k: 'table'; head: [L, L]; rows: [L, L][]; total?: [L, L] }
  | { k: 'prices'; h: L; items: { n: L; world: string; ils: number; usd: number }[]; note: L }
  | { k: 'wins' }
  | { k: 'money' };

const p = (ar: string, en: string, lead?: L): Block => ({ k: 'p', t: [ar, en], lead });

export const KICKER: L = ['حملة جارية · غزة · تحدي علوم المستقبل (الموسم السادس)', 'Ongoing campaign · Gaza · Future Science Challenge (Season 6)'];
export const TITLE: L = ['ثلاثة طلاب في غزة برمجوا سيارةً ذكية على الشاشة… بقي أن يلمسوها', 'Three students in Gaza coded a smart car on screen. Now they need to hold one.'];
/** الكلمات المميّزة بالأحمر في آخر العنوان */
export const TITLE_EM: L = ['بقي أن يلمسوها', 'Now they need to hold one.'];
export const LEAD: L = [
  'أدرّب مجد والبراء وعلي، ثلاثة طلاب في الصف الثامن، لخوض الموسم السادس من «تحدي علوم المستقبل» قبل مارس 2027. الكود يعمل على الشاشة والمحاكي يدور، غير أن الطاولة أمامنا فارغة. نحتاج 1,790 دولاراً لشراء القطع وتشغيل التدريب في غزة حتى تخرج عربتهم إلى الأرض.',
  'I am coaching Majd, Al-Baraa and Ali, three eighth graders, for Season 6 of the Future Science Challenge before March 2027. The code works on screen and the simulator runs, but our table is empty. We need $1,790 to buy parts in Gaza and keep our sessions going until their rover hits the ground.',
];
export const COVER: L = ['أنس الأشقر مع مجد والبراء وعلي أثناء جلسة التدريب، غزة، نوفمبر 2026', 'Anas Al-Ashqar with Majd, Al-Baraa and Ali during a training session, Gaza, November 2026'];

export const SECTIONS: { id: string; h: L; nav: L; blocks: Block[] }[] = [
  {
    id: 'desk',
    h: ['طاولةٌ بلا أسلاك', 'A table with no wires'],
    nav: ['الطاولة', 'The table'],
    blocks: [
      p('في كل لقاء يجمعني بمجد والبراء وعلي، نلتفّ حول طاولة مدرسية واحدة؛ ثلاث شاشات، ودفاتر صغيرة، ولا قطعةَ إلكترونية واحدة فوق الخشب. يجرّ مجد سلكاً أزرق بالفأرة داخل المتصفح فيضيء مصباح صغير على الشاشة. يكتب البراء بضعة أسطر فيدور محرك مرسوم أمامه. يتابع علي حركة العجلات بعينين لامعتين، ثم يغلق الحاسوب ويعود إلى بيته دون أن تمسّ يده مقاومةً ولا بطارية.', 'At every session with Team Nibras we gather around a single school desk: three laptops, small notebooks and bare wood. Majd drags a virtual wire across a browser window and a tiny LED lights up on screen. Al-Baraa writes a few lines of code and a drawn motor spins. Ali watches the wheels turn, then shuts his laptop and walks home without having touched a single resistor or battery.'),
      p('أنا أنس الأشقر، طالب هندسة أنظمة الحاسوب في جامعة الأزهر بغزة. أمسكتُ أول لوحة إلكترونية عام 2014 وأنا قريب من عمرهم. أعرف جيداً تلك اللحظة الفارقة حين يرتجّ محرك صغير بين أصابعك للمرة الأولى، فتكتشف فجأة أن الآلات ليست سحراً يُصنع في بلاد بعيدة، وإنما أشياء تُفهم وتُبنى وتُطوّع. فقدتُ في الحرب أدوات التدريب التي جمعتُها لسنوات، وحين التقيتُ هؤلاء الفتيان الثلاثة في مدرسة أوائل وقادة، لم أشأ أن يمرّ عليهم عام آخر وهم يظنون أن الهندسة مجرد مقاطع على الإنترنت.', 'I am Anas Al-Ashqar, a computer systems engineering student at Al-Azhar University in Gaza. I picked up my first circuit board in 2014, not far from their age. I still remember the moment a real motor first buzzed between my fingers, the moment machines stopped feeling like something built far away by other people and became something I could open, break and build myself. I lost the training tools I had collected over the years, and when I met these three boys at Awael wa Qada School, I did not want another year to pass with engineering trapped behind glass.'),
      { k: 'figure', src: '/media/support/students/coach-sim.webp', t: ['أنس يشرح محاكاة السيارة', 'Anas walking through the car simulation'] },
      p('ما أطلبه هنا مباشر: أن أُمكّن هذا الفريق الواحد، مدرباً وطلاباً، من العبور من الرسم إلى الصنع. أشتري القطع من سوق غزة، وأؤمّن للقاءاتنا الكهرباء والإنترنت والمواصلات، ونبني معاً عربتهم الأولى يداً بيد.', 'What I am asking for is simple: back us as one working team, coach and students together. Your support lets me buy real components in Gaza’s local market, cover power, internet and transport for our sessions, and build their first rover side by side.'),
    ],
  },
  {
    id: 'peer',
    h: ['مقعدٌ بالندّية لا بالشفقة', 'A seat earned, not granted out of pity'],
    nav: ['الندّية', 'As equals'],
    blocks: [
      p('في فبراير ومارس 2027، يُسلّم الطلبة العرب الموهوبون مشاريعهم في الموسم السادس من «تحدي علوم المستقبل» الذي تنظمه مؤسسة حمدان بن راشد آل مكتوم للعلوم الطبية والتربوية، ضمن موضوع «مستقبل الطرق والتنقل» وشعار «الطريق الأذكى».', 'In February and March 2027, student teams across the Arab world will submit projects to Season 6 of the Future Science Challenge, organized by the Hamdan bin Rashid Al Maktoum Foundation for Medical and Educational Sciences, on the theme of the future of roads and mobility, “The Smarter Road”.'),
      p('الفرق التي سنقف إلى جوارها تعمل في مختبرات مدرسية مجهزة، وتطلب أي حساس إلكتروني فيصلها في طرد خلال أيام. أما هنا، فكل جلسة تبدأ بحساب شحن البطاريات والإنترنت وطريق المواصلات، وحين تنزل إلى السوق المحلي تجد لوحة «أردوينو» الواحدة بـ 130 شيكلاً، وحساس المسافة بـ 70 شيكلاً، والمحرك الصغير بعجلته بـ 100 شيكل، أضعاف سعرها الطبيعي في أي مدينة أخرى.', 'The teams we will be judged alongside work in equipped school labs and order parts that arrive in a few days. Here every session begins with figuring out battery charging, internet access and how to get across town. In the local market a single Arduino Uno costs 130 shekels, an ultrasonic sensor 70, and one small motor with a wheel 100, several times their normal price anywhere else.'),
      p('مع ذلك، لم أدخل مع فريق «نبراس» هذا التحدي لنقف أمام المحكّمين بصفة حالة إنسانية يُلتمس لها العذر. أريد لمجد والبراء وعلي أن يضعوا عربتهم على الطاولة بندّية كاملة، ويشرحوا دوائرها، ويُخطئوا ويُصلحوا، ويدافعوا عن اختياراتهم الهندسية أمام أقرانهم في العالم العربي. يكفينا من هذه الرحلة كلها أن يقف فتى في الثالثة عشرة من غزة، واثقاً، يشرح كيف صنع آلة تفكر وتستشعر من الصفر.', 'Even so, I did not take Team Nibras into this challenge to ask the judges for leniency. I want Majd, Al-Baraa and Ali to place a working rover on the table as equals, walk through their wiring, make mistakes and fix them, and defend their engineering choices before their peers across the Arab world. What counts is a thirteen-year-old from Gaza standing up with confidence to explain how he built, from nothing, a machine that senses and decides.'),
    ],
  },
  {
    id: 'build',
    h: ['عربةٌ وُلدت من طرقاتنا', 'Born on the roads outside'],
    nav: ['العربة', 'The rover'],
    blocks: [
      p('لم نفتّش بعيداً عن فكرة لمحور «الطريق الأذكى». يكفي أن تمشي عشر دقائق في شوارع غزة المكسّرة وحفرها الغارقة بمياه الشتاء وأنت في طريقك إلى الجلسة، لتقفز الفكرة أمامك وحدها: عربة صغيرة تمشي على مسار اختباري فيه مطبّ وحفر، فتلتقط ارتجاج الهيكل عبر حساس الحركة (MPU6050)، ويفرز نموذج ذكاء اصطناعي يعمل على متحكم (ESP32) كل صدمة بين طريق سليم ومطبّ وحفرة. وحين تتحقق الحفرة، تصوّرها كاميرا (ESP32-CAM) ويحدد حساس الموضع مكانها لتظهر فوراً على خريطة المشروع.', 'We did not have to look far for a “Smarter Road” problem. A ten-minute walk to class through Gaza’s broken, rain-flooded streets hands you the question: can a small rover detect potholes on its own and map where they are? Our design drives a test track with speed bumps and potholes. An MPU6050 motion sensor reads every jolt through the frame, and an AI model running on an ESP32 sorts each hit into flat road, speed bump or pothole. When it confirms a pothole, an ESP32-CAM photographs it and a position sensor pins its location onto the project map.'),
      { k: 'concept', t: ['تصوّر أولي، العربة لم تُبنَ على الأرض بعد', 'Concept only; the physical rover has not been built yet'] },
      p('نشتغل عليها معاً بلا حواجز؛ أميل مع مجد إلى كتابة الكود ومنطق القرار، وأراجع مع البراء قراءات الحساسات وتوثيق التجارب، وأبني مع علي الهيكل وتوازن المحركات، ثم نبدّل الأدوار باستمرار حتى يحفظ كل واحد منهم العربة من أول سلك إلى آخر سطر برمجي.', 'We work without walls between roles: I sit with Majd on code and decision logic, with Al-Baraa on sensor readings and experiment logs, and with Ali on the chassis and motor balance. Then we rotate, so every student knows the whole rover from the first wire to the last line of code.'),
    ],
  },
  {
    id: 'proof',
    h: ['أربعةٌ وثلاثون دليلاً قبل أول دولار', 'Thirty-four pieces of proof before the first dollar'],
    nav: ['الأدلة', 'Proof'],
    blocks: [
      p('لم ننتظر التمويل لنبدأ. خلال أربعة أسابيع فقط، بين 5 نوفمبر و2 ديسمبر، عقدنا ثلاثة لقاءات وجاهية وتابعنا عن بُعد كل أسبوع، فأرسل الفتيان 34 مقطعاً مصوراً وصوتياً يوثقون فيها ما بنوه خطوة بخطوة. وكتمهيد عملي قبل عربة الحفر، أتمّوا دوائرهم الأولى على Tinkercad، وبرمجوا سيارة افتراضية تتوقف للمشاة، ودرّبوا نموذج ذكاء اصطناعي يميّز خمس حالات لإشارات المرور:', 'We did not wait for a fundraiser to begin. In four weeks, between 5 November and 2 December, we held three in-person sessions with weekly remote follow-up, and the boys sent 34 video and audio clips documenting their work. As a warm-up before the pothole rover they wired circuits in Tinkercad, programmed a virtual car that stops for pedestrians, and trained an AI model to recognize five traffic-sign states:'),
      { k: 'road' },
      p('الآن انتهى ما تقدر الشاشة على تعليمه. أمامنا ديسمبر لشراء القطع وبناء أول دائرة حقيقية، ويناير لتركيب العربة وتسجيل الصدمات، وفبراير لتدريب النموذج وربط الكاميرا بالخريطة واختبار المسار، ثم التوثيق والتسليم للمسابقة بين فبراير ومارس 2027 (وقد تتبدل بعض الأيام وفق توفر القطع وظروف العمل في غزة).', 'Now we have reached the edge of what a screen can teach. December is for buying components and wiring the first real circuit; January for assembling the rover and recording road jolts; February for training the model, linking the camera to the map and running track tests; and February to March 2027 for documentation, filming and submission (dates may shift with parts availability and conditions in Gaza).'),
    ],
  },
  {
    id: 'budget',
    h: ['1,790 دولاراً… كيف تتوزع؟', 'Where every dollar goes'],
    nav: ['الميزانية', 'Budget'],
    blocks: [
      p('كل رقم هنا محسوب على الحد الفعلي لشراء القطع من سوق غزة وتشغيل التدريب حتى يوم التسليم، ولا يشمل أي سفر أو إقامة أو رسوم مسابقات:', 'Every figure reflects the real cost of sourcing electronics in Gaza and running sessions through submission. Nothing goes to travel, lodging or competition fees.'),
      { k: 'table', head: [['البند', 'Item'], ['التكلفة', 'Cost']], rows: [
        [['قطع العربة ومسار الاختبار (ESP32، كاميرا، حساسات، هيكل، محركان، بطاريات)', 'Rover and test track parts (ESP32, camera, sensors, chassis, two motors, batteries)'], ['$400', '$400']],
        [['عدة التدريب العملي للطلاب الثلاثة (لوحات تجارب، متحكمات، حساسات، أدوات قياس وفحص، وقطع احتياطية للتجربة والخطأ بأسعار سوق غزة)', 'Hands-on training kit and spares for the three students (breadboards, controllers, sensors, testing tools and replacement parts at Gaza market prices)'], ['$900', '$900']],
        [['تشغيل اللقاءات حتى مارس (مواصلات، كهرباء وشحن، إنترنت، وتوثيق)', 'Running costs through March (transport, power and charging, internet, documentation)'], ['$390', '$390']],
        [['رسوم الدفع والتحويل وفرق الصرف (تقدير)', 'Payment, transfer and exchange fees (estimate)'], ['$100', '$100']],
      ], total: [['الإجمالي', 'Total'], ['$1,790', '$1,790']] },
      { k: 'strong', t: ['أول 800 دولار تفتح لنا باب شراء قطع العربة والبدء بالتركيب فوراً.', 'The first $800 lets us buy the rover parts and put real hardware on the table right away.'] },
      p('ويمكنك أن تتبنى جزءاً محدداً من الطاولة: 25 دولاراً تشتري أول حساس حقيقي يمسكه طالب، و75 دولاراً تضع لوحة Arduino وحساس مسافة بين يدي طالب، و150 دولاراً تشغّل لقاءاتنا شهراً ونصف الشهر، و400 دولار تضع العربة كلها فوق الطاولة.', 'You can also back one piece of the build: $25 puts the first real sensor in a student’s hand, $75 puts an Arduino board and a distance sensor in front of one student, $150 keeps our sessions powered and connected for about six weeks, and $400 funds the whole rover and track.'),
      { k: 'prices', h: ['القطعة في العالم مقابل غزة', 'Global price vs. Gaza market price'], items: [
        { n: ['لوحة Arduino Uno', 'Arduino Uno'], world: '$6', ils: 130, usd: 40 },
        { n: ['حساس المسافة Ultrasonic', 'Ultrasonic sensor'], world: '$2', ils: 70, usd: 22 },
        { n: ['محرك بعجلة', 'DC motor with wheel'], world: '$3', ils: 100, usd: 31 },
      ], note: ['السعر العالمي تقريبي لقطع متوافقة، وسعر غزة من رصدنا للسوق المحلي', 'Global prices are approximate, for compatible parts; Gaza prices are from our local market survey'] },
    ],
  },
  {
    id: 'who',
    h: ['من يقف وراء هذا الوعد؟', 'Who stands behind this promise'],
    nav: ['المدرب', 'The coach'],
    blocks: [
      p('أتولى التدريب والمتابعة الميدانية والمالية بنفسي. تخرجتُ في مدرسة عرفات للموهوبين، وأدرس هندسة أنظمة الحاسوب في جامعة الأزهر بغزة، وأعمل في تطوير الويب والذكاء الاصطناعي والخرائط الجغرافية. وعلى مدى السنوات الماضية، خرجت من غزة مشاريع بنيتُها أو أشرفتُ عليها إلى إنجازات عربية ودولية:', 'I lead the training, purchasing and field reporting myself. I graduated from Arafat School for the Gifted, study computer systems engineering at Al-Azhar University in Gaza, and work across web systems, AI and geospatial tools. Over the past few years, projects I built or mentored from Gaza have earned regional and international recognition:'),
      { k: 'wins' },
      { k: 'h4', t: ['كيف تسير الأموال وتتابعون الأثر؟', 'How funds move and how you track the build'] },
      { k: 'money' },
      p('ننشر كل قطعة نشتريها بفاتورتها وسعرها، ونشارككم تحديثاً مصوراً كل أسبوعين بموافقة الأهالي، ونُعلمكم فوراً إن تغيّر سعر أو تعذرت قطعة دون أن نغيّر وجهة المال، ونختم الرحلة بعرض تجريبي حيّ يشرح فيه مجد والبراء وعلي عربتهم أمام الكاميرا، يرافقه تقرير مالي ختامي بكل دولار.', 'We publish every purchase with its receipt and price, post photo updates every two weeks with parents’ consent, tell supporters before any change if a part becomes unavailable, never redirect the money, and close with a live demo by Majd, Al-Baraa and Ali alongside a full financial report.', ['نلتزم أمام كل داعم:', 'Our promise to every supporter:']),
      p('كل من يساهم، بأي مبلغ، أو باسم مستعار إن أحب، نُدرج اسمه في الصفحة الأخيرة من الملف التقني للعربة، وتصله دعوة مباشرة لمشاهدة أول تجربة تشغيلية لها في فبراير.', 'Every supporter, by name or an alias if you prefer, is credited on the last page of the rover’s technical file and invited to watch its first live test run in February.', ['سجل «شركاء الصنع»:', 'Co-builders roll:']),
    ],
  },
];

export const CLOSING = {
  title: ['مجد والبراء وعلي أنجزوا نصيبهم على الشاشة؛', 'Majd, Al-Baraa and Ali did their part on screen.'] as L,
  em: ['تبقى يدٌ تضع القطع أمامهم على الطاولة', 'Now help put the parts on their desk'] as L,
  text: ['ساهم اليوم في بناء أول روبوت لهم، أو مرّر هذه الصفحة لمهندس أو صديق يعرف جيداً معنى أن يدور أول محرك بين يدي فتى في الثالثة عشرة.', 'Back their first rover today, or pass this page to an engineer or friend who remembers what it is to make a first motor spin at thirteen.'] as L,
};

/** سطر المستلم ما دامت بيانات الإطلاق تجريبية؛ السطر الكامل في money.ts */
export const MONEY_NOW: L = ['يرد عليكم المدرب أنس بنفسه على واتساب، ويحدد معكم مستلم المبلغ وطريقة وصوله إلى غزة.', 'Coach Anas answers you himself on WhatsApp, and sets out who receives the money and how it reaches Gaza.'];

export const SHARE_TEXT: L = [
  'ثلاثة طلاب صف ثامن في غزة برمجوا سيارة ذكية على الشاشة، دون أن يلمسوا سلكاً واحداً. ساعدونا نضع القطع على طاولتهم',
  'Three eighth graders in Gaza coded a smart car on screen, without touching a single wire. Help put the parts on their desk',
];

/** من سجل الإنجازات في الموقع نفسه (السنة والدور والصورة والمصدر)، والسطر الإضافي خاص بالحملة */
const NOTES: Record<string, L> = {
  'cedare-2026': ['عن منظومة «نقاء» (NaqaaSync) لإدارة أزمة النفايات في غزة، من بين 237 مشروعاً', 'For “Naqaa” (NaqaaSync), a waste-crisis system for Gaza, among 237 projects'],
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
export const ROAD: { date: L; t: L; img: string; wide?: boolean }[] = [
  { date: ['8 نوفمبر', '8 Nov'], t: ['أول مصباح يضيء بدائرة من تصميمهم', 'First LED lit by a circuit they designed'], img: `${M}/d-1108.webp` },
  { date: ['12 نوفمبر', '12 Nov'], t: ['تدريب أول نموذج ذكاء اصطناعي لتمييز الصور', 'Their first image-classification AI model'], img: `${M}/ai-classifier.webp`, wide: true },
  { date: ['14 نوفمبر', '14 Nov'], t: ['مجد يربط الأضواء بالأزرار', 'Majd wires lights to buttons'], img: `${M}/c-buttons.webp` },
  { date: ['19 نوفمبر', '19 Nov'], t: ['إضاءة ملوّنة تتغير بالكود', 'Colour lighting driven by code'], img: `${M}/d-1119.webp` },
  { date: ['22 نوفمبر', '22 Nov'], t: ['محاكاة سيارة تتوقف تلقائياً أمام المشاة', 'An on-screen car that stops for pedestrians'], img: `${M}/sim.webp` },
  { date: ['29 نوفمبر', '29 Nov'], t: ['محرك يدور بضغطة زر', 'A motor spins at the press of a button'], img: `${M}/c-motor.webp` },
  { date: ['2 ديسمبر', '2 Dec'], t: ['قراءة حية لبيانات الحساسات', 'Live sensor readings'], img: `${M}/c-analog.webp` },
];

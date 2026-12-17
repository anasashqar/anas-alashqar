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
  | { k: 'prices'; h: L; head: [L, L, L]; items: { n: L; world: string; ils: number }[]; note: L }
  | { k: 'packs'; h: L }
  | { k: 'parts'; h: L; total: number; rows: { n: L; q: number; ils: number; est?: boolean }[] }
  | { k: 'note'; t: L }
  | { k: 'sheet'; src: string; t: L }
  | { k: 'dots'; items: L[] }
  | { k: 'wins' }
  | { k: 'money' };
const p = (ar: string, en: string, lead?: L): Block => ({ k: 'p', t: [ar, en], lead });
export const KICKER: L = ['تحدي علوم المستقبل · الموسم السادس', 'Future Science Challenge · Season 6'];
export const TITLE: L = ['فريق نبراس من المحاكاة إلى الطريق', 'Team Nibras From Simulation to the Road'];
/** الكلمات المميّزة بالأحمر في آخر العنوان */
export const TITLE_EM: L = ['من المحاكاة إلى الطريق', 'From Simulation to the Road'];
export const HERO_LINE: L = ['برمج ثلاثة طلاب من غزة سيارةً تتوقّف عند ممرّ المشاة على الشاشة. ساعدهم على بناء عربة روبوت ترصد حفر الطرق للمشاركة في تحدّي علوم المستقبل.', 'Three students in Gaza programmed a simulated car to stop at a crossing. Help them build a rover that detects potholes for the Future Science Challenge.'];
export const HERO_RULE: L = ['تتطلّب المشاركة نموذجًا عمليًا يجمع بين البرمجة والمكوّنات المادية.', 'Teams must build a working prototype that combines software and hardware.'];
export const HERO_FACTS: { v: L; t: L }[] = [
  { v: ['$1,790', '$1,790'], t: ['المبلغ المطلوب', 'Funding needed'] },
  { v: ['17 مارس 2027', '17 March 2027'], t: ['موعد التسليم', 'Submission deadline'] },
];
export const LEAD: L = [`${HERO_LINE[0]} ${HERO_RULE[0]}`, `${HERO_LINE[1]} ${HERO_RULE[1]}`];
export const COVER: L = ['مجد والبراء وعلي مع مدربهم أنس · نوفمبر 2026', 'Majd, Al-Baraa and Ali with their coach, Anas · November 2026'];
export const SECTIONS: { id: string; h: L; nav: L; blocks: Block[] }[] = [
  {
    id: 'desk',
    h: ['من شاشة واحدة بدأت التجربة', 'One laptop, three students'],
    nav: ['القصة', 'Story'],
    blocks: [
      p('ماذا يحدث إذا ظهر أحد المشاة فجأة أمام السيارة؟ في أحد لقاءاتنا، جرّب مجد والبراء وعلي الإجابة بالبرمجة. وضعوا ممرًّا للمشاة على طريق افتراضي، ثم اختبروا متى ينبغي أن تتوقّف السيارة ومتى يمكنها متابعة السير.', 'What happens when a pedestrian steps onto the road? Majd, Al-Baraa and Ali tested their answer in code, programming a simulated car to stop and move again at a crossing.'),
      p('الخطوة التالية هي تركيب العجلات وتوصيل المحرّكات وقراءة بيانات الحسّاسات على مسار تجريبي.', 'Next, the team will fit the wheels, wire the motors and read sensor data on a test track.'),
      p('أنا أنس الأشقر، مدرّب الفريق. فقدت أدواتي الإلكترونية حين تدمّر منزلنا خلال الحرب. نعمل اليوم على حاسوب مستعار، ونريد تجهيز عدّة يتناوب الطلاب على استخدامها في البناء والاختبار.', 'I’m Anas Al-Ashqar, the team coach. I lost my electronics tools when our home was destroyed during the war. We now share a borrowed laptop and need a kit the students can use to build and test their designs.'),
      { k: 'figure', src: '/media/support/students/coach-sim.webp', t: ['أنس يشرح محاكاة السيارة للطلاب', 'Anas explains the car simulation to the students'] },
      p('نبدأ بالمتحكّم والمحركات والحسّاسات. ونخصّص الجزء التالي من الميزانية لأدوات التدريب وتكاليف اللقاءات في غزة.', 'We are starting with the controller, motors and sensors. The remaining budget covers training tools and the costs of running sessions in Gaza.'),
    ],
  },
  {
    id: 'start',
    h: ['المشاركة في تحدّي علوم المستقبل', 'The Future Science Challenge'],
    nav: ['المسابقة', 'Competition'],
    blocks: [
      p('تنظم مؤسسة حمدان بن راشد آل مكتوم للعلوم الطبية والتربوية الموسم السادس من «تحدي علوم المستقبل» للطلبة العرب، تحت عنوان «مستقبل الطرق والتنقل» وشعار «الطريق الأذكى».', 'The sixth season of the Future Science Challenge is organised by the Hamdan Bin Rashid Al Maktoum Foundation for Medical and Educational Sciences. Open to students across the Arab world, this season focuses on the future of roads and mobility under the motto “The Smarter Road”.'),
      p('تأهّل فريق نبراس للمشاركة في المسابقة العربية. تبدأ فترة تقديم المشاريع في 18 فبراير وتنتهي في 17 مارس 2027. سيعرض الطلاب نموذجهم ويشرحون كيف بنوه واختبروه.', 'Team Nibras qualified for the regional competition. Submissions run from 18 February to 17 March 2027. The students will demonstrate their prototype and explain how they built and tested it.'),
    ],
  },
  {
    id: 'build',
    h: ['كيف تميّز العربة بين حفرة ومطبّ؟', 'Can a rover tell a pothole from a speed bump?'],
    nav: ['المشروع', 'Project'],
    blocks: [
      p('قد تهتزّ العربة عند عبور حفرة أو مطبّ. وقد يشبه ظلّ على الطريق حفرةً في صورة الكاميرا. لذلك سنقارن ما يظهر في الصورة بما يسجّله حسّاس الحركة عند عبور الموضع نفسه.', 'Both a pothole and a bump can shake a rover. A shadow may also look like a hole. We will compare the image with the motion reading as the wheels pass the same spot.'),
      p('سنبني مسارًا مصغّرًا يضم حفرًا ومطبّات ومقاطع مستوية. في كل جولة سنقارن البلاغات على الخريطة بالمواقع الحقيقية، ونعدّ الحفر التي فاتت العربة والإنذارات الخاطئة.', 'We will build a track with potholes, speed bumps and flat sections. On each run we will compare the map with the known locations and count missed potholes and false alerts.'),
      { k: 'h4', t: ['كيف ستعمل العربة؟', 'How Will the Rover Work?'] },
      { k: 'dots', items: [
        ['يقيس حساس MPU6050 التسارع ومعدل الدوران والاهتزازات التي تتعرض لها العربة أثناء الحركة.', 'Motion sensing: The MPU6050 measures acceleration and angular velocity. Its readings will help detect impacts and vibrations as the rover moves.'],
        ['يستقبل متحكم ESP32 البيانات ويعالجها، ويستخدم نموذج تصنيف للتمييز بين الطريق السليم والمطب والحفرة.', 'Data processing: The ESP32 will process sensor readings and run a classification model to distinguish between a smooth road surface, a speed bump and a pothole.'],
        ['عند رصد حفرة، تلتقط كاميرا ESP32-CAM صورة لها.', 'Image capture: When a pothole is detected, the ESP32-CAM will capture an image.'],
        ['يعدّ حساس IR دورات العجلة للمساعدة في تقدير المسافة التي قطعتها العربة على مسار الاختبار.', 'Distance measurement: An IR sensor will count wheel rotations to help estimate the distance travelled along the test track.'],
        ['تسجّل وحدة GPS (NEO-6M) إحداثيات الحفرة في التجارب الخارجية، وتُعرض على خريطة المشروع.', 'Location tracking: A GPS module (NEO-6M) will record the coordinates of detected potholes during outdoor tests, allowing them to be displayed on the project map.'],
      ] },
      p('هذه المكونات خطتنا الأولى، وقد نعدّلها مع تقدم البحث والتجربة.', 'These are our initial component choices and may be adjusted as research and testing progress.'),
      { k: 'concept', t: ['تصور أولي لعربة الروبوت قبل التجميع', 'Concept illustration of the robot rover prior to assembly'] },
    ],
  },
  {
    id: 'proof',
    h: ['ما أنجزه الطلاب وما تبقّى', 'Progress and next steps'],
    nav: ['ما أنجزناه', 'Progress'],
    blocks: [
      p('أتمّ طلاب الصف الثامن في مدرسة أوائل وقادة 18 ساعة تدريب. وفي الفترة من 5 نوفمبر إلى 2 ديسمبر شاركوا 34 تسجيلًا صوتيًا ومصوّرًا لشرح تجاربهم.', 'The eighth graders at Awael wa Qada School have completed 18 hours of training. From 5 November to 2 December they shared 34 audio and video recordings explaining their work.'),
      p('خلال هذه المرحلة استخدم الطلاب محاكي Tinkercad لتجربة الدوائر الإلكترونية وتشغيل المكونات افتراضياً. كما بنوا محاكاة لسيارة تتوقف عند مرور المشاة، وجرّبوا تدريب نموذج ذكاء اصطناعي على التمييز بين خمس فئات: طريق خالٍ، قف، بطيء، ضوء أحمر، وضوء أخضر.', 'During this stage, the students used Tinkercad to simulate circuits and test electronic components virtually. They also built a simulation of a car that stops for pedestrians, and experimented with training an AI model to recognise five categories: clear road, stop, slow, red light and green light.'),
      { k: 'sessions' },
      { k: 'road' },
      p('أوزع العمل بين الطلاب بحسب المهارات التي نعمل على تطويرها لديهم. أتابع مع مجد البرمجة ومنطق التحكم، ومع البراء قراءة بيانات الحساسات ومقارنة نتائج التجارب، ومع علي الهيكل والمحركات وطريقة تثبيت المكونات.', 'I divide the work among the students according to the skills we are developing. I work with Majd on programming and control logic, with Al-Baraa on recording sensor readings and comparing results, and with Ali on the chassis, motor installation and component assembly.'),
      p('جمعنا أيضًا 370 صورة من شوارع غزة وصنّفناها مبدئيًا إلى طرق سليمة وحفر وتشققات وطرق ترابية. سنستخدمها في تجارب التعرّف على سطح الطريق.', 'We also sorted 370 local road images into four groups for early tests: intact roads, potholes, cracks and dirt roads.'),
      { k: 'table', head: [['الفترة', 'Period'], ['ما نعمل على إنجازه', 'Planned work']], rows: [
        [['ديسمبر 2026', 'December 2026'], ['شراء القطع الأساسية وتجهيز أدوات التدريب والدوائر الأولى', 'Buy the core components, prepare the training equipment and build the first circuits']],
        [['يناير 2027', 'January 2027'], ['تجميع هيكل العربة وتشغيل المحركات واختبار الحساسات', 'Assemble the chassis, run the motors and test the sensors']],
        [['فبراير 2027', 'February 2027'], ['تدريب نموذج تصنيف الحفر وربط الكاميرا بالخريطة واختبار العربة', 'Train the pothole classification model, link the camera to the map and test the rover']],
        [['18 فبراير – 17 مارس 2027', '18 Feb – 17 Mar 2027'], ['استكمال الاختبارات وتصوير العرض التجريبي وإعداد الملف التقني وتسليم المشروع', 'Complete testing, film the demonstration, prepare the technical file and submit the project']],
      ] },
      p('الجدول مرن بفارق أيام بحسب توفر القطع في غزة.', 'The schedule is flexible by a few days depending on component availability in Gaza.'),
    ],
  },
  {
    id: 'budget',
    h: ['أين تذهب مساهمتك؟', 'How your contribution is used'],
    nav: ['الميزانية', 'Budget'],
    blocks: [
      p('نحتاج إلى 1,790 دولاراً لتوفير مكونات العربة وأدوات التدريب العملي للطلاب، إضافة إلى تغطية تكاليف اللقاءات حتى موعد تسليم المشروع.', 'We need $1,790 to purchase the rover components and hands-on training equipment for the three students, and to cover the costs of running our sessions up to the project submission deadline.'),
      p('وُزعت الميزانية على احتياجات البناء والتدريب والتشغيل، وفق الأسعار التي رصدناها في السوق المحلي.', 'The budget is divided between the rover components, training equipment and operating costs, based on prices we were able to obtain from the local market.'),
      { k: 'table', head: [['البند', 'Item'], ['التكلفة', 'Cost']], rows: [
        [['قطع عربة الروبوت ومسار الاختبار', 'Robot rover and test track components'], ['$725', '$725']],
        [['أدوات التدريب العملي للطلاب الثلاثة', 'Hands-on training equipment for the three students'], ['$575', '$575']],
        [['تشغيل اللقاءات ودعم المدرب حتى مارس', 'Session costs and coaching support through March'], ['$390', '$390']],
        [['رسوم الدفع والتحويل وفرق الصرف (تقديري)', 'Payment, transfer and exchange fees (estimated)'], ['$100', '$100']],
      ], total: [['الإجمالي', 'Total'], ['$1,790', '$1,790']] },
      { k: 'parts', h: ['قطع عربة الروبوت ومسار الاختبار · 725$', 'Robot Rover & Track Components · $725'], total: 2320, rows: [
        { n: ['متحكم ESP32 (يفضّل ESP32-S3)', 'ESP32 microcontroller (ESP32-S3 preferred)'], q: 2, ils: 180, est: true },
        { n: ['كاميرا ESP32-CAM مع قاعدة البرمجة', 'ESP32-CAM camera with programmer base'], q: 1, ils: 220, est: true },
        { n: ['حساس MPU6050 أو Accelerometer', 'MPU6050 or accelerometer sensor'], q: 2, ils: 80, est: true },
        { n: ['وحدة GPS', 'GPS module'], q: 1, ils: 220, est: true },
        { n: ['محرك مع عجلة', 'DC motor with wheel'], q: 4, ils: 100 },
        { n: ['وحدة قيادة المحركات L298N', 'L298N motor driver'], q: 2, ils: 150 },
        { n: ['هيكل عربة روبوت وعجلة خلفية', 'Robot rover chassis and caster wheel'], q: 2, ils: 80, est: true },
        { n: ['بطاريات 18650', '18650 rechargeable batteries'], q: 4, ils: 30, est: true },
        { n: ['حامل بطاريات 18650 ثنائي مع شاحن', 'Dual 18650 battery holder and charger'], q: 1, ils: 120, est: true },
        { n: ['منظّم جهد 5V ومفتاح تشغيل', '5V voltage regulator and power switch'], q: 2, ils: 40, est: true },
        { n: ['مواد نموذج المدينة والمسار (كرتون وفوم وسيليكون ولاصق)', 'City model & track materials (cardboard, foam, hot glue, tape)'], q: 1, ils: 180, est: true },
      ] },
      { k: 'parts', h: ['أدوات التدريب · 575$', 'Training Equipment · $575'], total: 1840, rows: [
        { n: ['لوحة Arduino Uno مع كابل USB', 'Arduino Uno board with USB cable'], q: 3, ils: 130 },
        { n: ['لوحة تجارب كبيرة', 'Large breadboard'], q: 3, ils: 100 },
        { n: ['لوحة تجارب صغيرة', 'Small breadboard'], q: 3, ils: 20 },
        { n: ['طقم أسلاك توصيل', 'Jumper wire kits'], q: 6, ils: 20 },
        { n: ['حساس Ultrasonic', 'Ultrasonic distance sensor'], q: 4, ils: 70 },
        { n: ['حساس IR', 'IR sensor'], q: 4, ils: 80 },
        { n: ['وحدة بلوتوث', 'Bluetooth module'], q: 1, ils: 80 },
        { n: ['شاشة LCD 16×2', '16×2 LCD display'], q: 1, ils: 70 },
        { n: ['مصابيح RGB LED', 'RGB LEDs'], q: 30, ils: 3 },
        { n: ['طقم مقاومات وأزرار ضغط', 'Resistor and push-button kit'], q: 1, ils: 50, est: true },
        { n: ['أدوات تقطيع وتخطيط للمسار (مشرط ومقص وأقلام)', 'Cutting and marking tools for the track'], q: 1, ils: 80, est: true },
      ] },
      { k: 'table', head: [['التشغيل ودعم المدرب · 390$', 'Operating Costs and Coaching Support · $390'], ['التكلفة', 'Cost']], rows: [
        [['مساهمة رمزية مقابل وقت الإشراف والتدريب', 'Modest stipend for coaching and supervision'], ['$150', '$150']],
        [['الكهرباء وشحن الأجهزة', 'Electricity and device charging'], ['$90', '$90']],
        [['الإنترنت', 'Internet access'], ['$60', '$60']],
        [['مواصلات اللقاءات', 'Transport to sessions'], ['$60', '$60']],
        [['التوثيق', 'Project documentation'], ['$30', '$30']],
      ] },
      { k: 'note', t: ['وُضعت أولوية الميزانية لتغطية القطع الأساسية اللازمة لتنفيذ عربة الروبوت والتدريب العملي؛ أما بعض الأدوات التكميلية والاحتياطية الإضافية (مثل الملتيمتر وكاوية اللحام والقطع الإضافية) فنسعى لتوفيرها بوسائل أخرى، علماً أن المبلغ المعروض هنا يغطي الاحتياج الأساسي المباشر لا التكلفة الكاملة لكل ما قد يلزم. الأسعار المعلّمة بعلامة (*) تقديرية لعدم توفر عرض سعر محلي مؤكد لها وقت إعداد الميزانية، وحُسبت القيم على أساس 3.2 شيكل للدولار وقد تتغير مع توفر القطع.', 'This budget prioritises the core components needed to build the robot rover and run hands-on training. Complementary workshop tools and extra spares (such as a multimeter, soldering kit and additional backup parts) will be sought through other means, as the figure shown here covers core essentials rather than the full cost of everything the team may use. Prices marked (*) are estimates where no confirmed local quote was available, calculated at ILS 3.2 to the US dollar and subject to local availability.'] },
      { k: 'strong', t: ['نبدأ بقطع عربة الروبوت فور توفر 725 دولاراً، وننشر فواتير المشتريات وتحديثات التجهيز.', 'We will begin purchasing the robot rover components once we have raised the $725 allocated for them. Receipts and progress updates will be shared with supporters.'] },
      { k: 'packs', h: ['يمكنك المساهمة بأي مبلغ', 'Every Contribution Makes a Difference'] },
      { k: 'prices', h: ['لماذا تكلفنا القطع أكثر في غزة؟', 'Why Do Components Cost More in Gaza?'], head: [['القطعة', 'Part'], ['السعر التقريبي خارج غزة', 'Approximate price outside Gaza'], ['السعر المرصود في غزة', 'Price recorded in Gaza']], items: [
        { n: ['لوحة Arduino Uno', 'Arduino Uno board'], world: '$6', ils: 130 },
        { n: ['حساس المسافة Ultrasonic', 'Ultrasonic distance sensor'], world: '$2', ils: 70 },
        { n: ['محرك مع عجلة', 'DC motor with wheel'], world: '$3', ils: 100 },
      ], note: ['الأسعار العالمية تقديرية لقطع متوافقة، أما أسعار غزة فتعتمد على رصد السوق المحلي وقد تختلف بحسب توفر القطع وسعر الصرف.', 'International prices are estimates for compatible parts. Gaza prices are based on our survey of the local market and may vary with availability and exchange rates.'] },
      { k: 'sheet', src: '/media/support/price-list.webp', t: ['كشف أسعار سوق غزة، نوفمبر 2026: 28 بنداً بإجمالي 6,610 شيكل، اخترنا منه الضروري', 'November 2026 Gaza market price survey: 28 items with a combined quoted value of ILS 6,610. We selected only the components needed for this project.'] },
    ],
  },
  {
    id: 'who',
    h: ['من يشرف على الفريق والمشروع؟', 'Who Is Leading the Team and Overseeing the Project?'],
    nav: ['المدرب', 'Coach'],
    blocks: [
      p('يشرف أنس الأشقر، طالب هندسة أنظمة الحاسوب في جامعة الأزهر بغزة، على تدريب الطلاب وشراء المعدات وتوثيق المصروفات.', 'Anas Al-Ashqar, a computer systems engineering student at Al-Azhar University in Gaza, coaches the team and manages purchasing and expense records.'),
      p('أدرّب فرقاً طلابية في غزة على البرمجة والروبوتات، وشاركت في مشاريع تقنية محلية ودولية من بينها المركز الثاني دولياً في مسابقة التقنيات الجغرافية لإعمار غزة. ومن أبرز محطات التدريب والمشاريع:', 'I train student teams in Gaza in programming and robotics, and have worked on local and international technology projects, including placing second internationally in Geospatial Technologies for Gaza’s Reconstruction. Selected coaching and project milestones:'),
      { k: 'wins' },
      { k: 'money' },
      { k: 'h4', t: ['كيف سنطلعكم على تقدم المشروع؟', 'How We Will Keep Supporters Updated'] },
      { k: 'dots', items: [
        ['نشر تحديث مصوّر كل أسبوعين، بموافقة أولياء الأمور.', 'A photo update every two weeks, with parental consent.'],
        ['مشاركة فواتير شراء القطع والأدوات.', 'Receipts for components and equipment.'],
        ['توثيق مراحل بناء العربة وتشغيل مكوناتها.', 'A record of each stage of the build and of testing its components.'],
        ['نشر عرض تجريبي يشرح فيه مجد والبراء وعلي طريقة عمل العربة.', 'A demonstration in which Majd, Al-Baraa and Ali explain how the rover works.'],
        ['تقديم تقرير مالي ختامي يوضح المبالغ التي جُمعت وأوجه صرفها.', 'A final financial report showing how much was raised and how it was spent.'],
        ['إبلاغ الداعمين بأي تغيير في القطع أو الأسعار وأسباب ذلك.', 'Notice of any change to components or prices, with the reasons.'],
      ] },
    ],
  },
];
export const CLOSING = {
  title: ['ساهم في بناء', 'Help build'] as L,
  em: ['عربة نبراس', 'the Nibras rover'] as L,
  text: ['يمكنك المساهمة في تكلفة المعدات أو توفير قطعة يحتاجها الفريق أو مشاركة الحملة مع من يستطيع المساعدة.', 'Contribute towards equipment, offer a component or introduce the team to someone who can help.'] as L,
};
/** سطر المستلم ما دامت بيانات الإطلاق تجريبية؛ السطر الكامل في money.ts */
export const MONEY_NOW: L = ['للتبرع أو الاستفسار، تواصلوا معي عبر واتساب. سأوضح لكم وسيلة التحويل واسم المستلم وآلية توثيق وصول المبلغ إلى غزة قبل إتمام المساهمة.', 'To donate or ask a question, contact me on WhatsApp. Before you make a contribution, I will explain how to transfer it, who will receive it and how its arrival in Gaza will be documented.'];
export const SHARE_TEXT: L = [
  'ثلاثة طلاب صف ثامن في غزة يستعدون لبناء عربة روبوت ترصد حفر الطرق. ساعدونا في توفير القطع والأدوات التي يحتاجونها',
  'Three eighth-grade students in Gaza are preparing to build a pothole-detecting robot rover. Help provide the components and tools they need',
];
const photo = (src: string, ar: string, en: string, pos?: string) => ({ src, t: [ar, en] as L, pos });
const link = (url: string, ar: string, en: string) => ({ url, t: [ar, en] as L });
/** الرابط المسجّل في سجل الإنجازات بالموقع */
const source = (id: string, i: number) => ARCHIVE_POSTS.find((x) => x.id === id)!.links![i]!.url;
/** كل إنجاز مع الدور فيه ودليله */
export const WINS: { y: string; t: L; note: L; role: L; photos: { src: string; t: L; pos?: string }[]; links: { url: string; t: L }[] }[] = [
  {
    y: '2026',
    t: ['الإشراف على الفريق الحاصل على المركز الثالث | Tech From Palestine', 'Mentor of the Third-Place Team – Tech From Palestine'],
    note: ['ضمن هاكاثون غزة للشباب عن مشروع جهاز إنذار مبكر للمباني الآيلة للسقوط.', 'At the Gaza youth hackathon, for an early-warning device for buildings at risk of collapse.'],
    role: ['الإشراف على الفريق', 'Team mentor'],
    photos: [photo('/media/pol-tfp-medal.webp', 'تكريم الفريق بالمركز الثالث', 'The team’s third-place award', 'center 20%')],
    links: [link(source('tfp-2026', 0), 'منشور Code Sprouts عن الجهاز', 'Code Sprouts post about the device'), link(source('tfp-2026', 1), 'صفحة Tech From Palestine', 'Tech From Palestine page')],
  },
  {
    y: '2022',
    t: ['المركز الثاني عالمياً | Codeavour', 'Second Place Worldwide – Codeavour'],
    note: ['في إطار متابعة وتدريب الفريق المشارك بمشروع مصنّف النفايات الذكي.', 'Mentoring and coaching the competing entry for a smart waste-sorting system.'],
    role: ['متابعة وتدريب', 'Mentor and coach'],
    photos: [photo('/media/cert-codeavour-2022.webp', 'إعلان النتائج العالمية', 'Announcement of the worldwide results'), photo('/media/cert-arafat-codeavour-2022.webp', 'شهادة تقدير على المتابعة', 'Certificate of appreciation for mentoring')],
    links: [link(source('codeavour-2022', 0), 'المشاريع الفائزة', 'Winning projects'), link(source('codeavour-2022', 1), 'فيديو المشروع', 'Project video'), link(source('codeavour-2022', 2), 'خبر بلدية غزة', 'Gaza Municipality news story')],
  },
  {
    y: '2023',
    t: ['مشروع «محفّز عصب جفن العين» | الثاني في الابتكارات في Tech Talent', '“Eyelid Nerve Stimulator” – Second in Innovation, Tech Talent'],
    note: ['حصل المشروع على المركز الثاني في فئة الابتكارات والرابع على مستوى غزة ضمن برنامج Tech Talent الذي نظمته مؤسسة النيزك.', 'Second place in the innovation track and fourth across Gaza in the Tech Talent programme organised by Al Nayzak.'],
    role: ['عضو في الفريق', 'Team member'],
    photos: [
      photo('/media/gal-nayzak-stage-2023.webp', 'التكريم واستلام الشهادة من رئيس بلدية غزة', 'Receiving the certificate from the Mayor of Gaza', 'center 18%'),
      photo('/media/gal-nayzak-2023.webp', 'أثناء شرح النموذج أمام لجنة التحكيم والحضور', 'Presenting the prototype to the judging panel and audience', 'center 22%'),
    ],
    links: [],
  },
  {
    y: '2026',
    t: ['المركز الأول عربياً | جائزة سيداري للابتكار البيئي', 'First Place in the Arab World – CEDARE Environmental Innovation Award'],
    note: ['عن منظومة «نقاء» (NaqaaSync) لإدارة النفايات في غزة، ضمن النسخة الأولى من الجائزة التي شارك فيها 237 مشروعاً.', 'For Naqaa (NaqaaSync), a waste management system for Gaza, in the first edition of the award, which attracted 237 projects.'],
    role: ['صاحب المشروع', 'Project owner'],
    photos: [photo('/media/gal-cedare-cert.webp', 'شهادة المركز الأول', 'First place certificate')],
    links: [link(source('cedare-2026', 1), 'وكالة وفا', 'WAFA News Agency'), link(source('cedare-2026', 4), 'وزارة التنمية المحلية والبيئة المصرية', 'Egyptian Ministry of Local Development and Environment')],
  },
];
const M = '/media/support';
/** صور من اللقاءات في مدرسة أوائل وقادة */
export const SESSIONS: { t: L; img: string; pos?: string }[] = [
  { t: ['مع إدارة مدرسة أوائل وقادة', 'With the school administration'], img: '/media/gal-school-robotics.webp', pos: 'center 55%' },
  { t: ['شرح على اللوح', 'Explaining at the whiteboard'], img: `${M}/sessions/board.webp`, pos: 'center 22%' },
  { t: ['إنصات أثناء الشرح', 'Listening closely'], img: `${M}/sessions/listen.webp`, pos: 'center 30%' },
];
export const ROAD: { date: L; t: L; img: string; wide?: boolean }[] = [
  { date: ['8 نوفمبر', '8 Nov'], t: ['تنفيذ أول دائرة إلكترونية وإضاءة المصباح', 'First electronic circuit built and an LED lit'], img: `${M}/d-1108.webp` },
  { date: ['12 نوفمبر', '12 Nov'], t: ['تجربة تدريب نموذج ذكاء اصطناعي لتصنيف الصور', 'Experimenting with training an image-classification AI model'], img: `${M}/ai-classifier.webp`, wide: true },
  { date: ['14 نوفمبر', '14 Nov'], t: ['مجد يبرمج الأزرار للتحكم بالأضواء', 'Majd programs buttons to control the lights'], img: `${M}/c-buttons.webp` },
  { date: ['19 نوفمبر', '19 Nov'], t: ['التحكم في ألوان الإضاءة باستخدام البرمجة', 'Using code to control light colours'], img: `${M}/d-1119.webp` },
  { date: ['22 نوفمبر', '22 Nov'], t: ['محاكاة سيارة تتوقف عند مرور المشاة', 'A simulated car that stops for pedestrians'], img: `${M}/sim.webp` },
  { date: ['29 نوفمبر', '29 Nov'], t: ['تشغيل المحرك باستخدام زر', 'Running the motor with a push button'], img: `${M}/c-motor.webp` },
  { date: ['2 ديسمبر', '2 Dec'], t: ['قراءة بيانات الحساسات وعرضها مباشرة', 'Reading and displaying live sensor data'], img: `${M}/c-analog.webp` },
];

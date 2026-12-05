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
export const TITLE: L = ['ثلاثة طلاب في غزة يستعدون لبناء عربة ترصد حفر الطرق', 'Three students in Gaza are getting ready to build a rover that spots road potholes'];
/** الكلمات المميّزة بالأحمر في آخر العنوان */
export const TITLE_EM: L = ['عربة ترصد حفر الطرق', 'a rover that spots road potholes'];
export const HERO_LINE: L = ['بدأ مجد والبراء وعلي تجاربهم في البرمجة والإلكترونيات، ويحتاجون الآن إلى القطع والأدوات لبناء عربة حقيقية واختبارها والمشاركة بها في المسابقة.', 'Majd, Al-Baraa and Ali have started experimenting with code and electronics. Now they need parts and tools to build a real rover, test it and enter it in the competition.'];
export const HERO_RULE: L = ['المسابقة تشترط نموذجاً عملياً يعمل، وليس مجرد محاكاة على الشاشة.', 'The competition requires a working model, not only a simulation on a screen.'];
export const HERO_FACTS: { v: L; t: L }[] = [
  { v: ['$1,790', '$1,790'], t: ['المبلغ المطلوب للقطع والتدريب', 'Needed for parts and training'] },
  { v: ['17 مارس 2027', '17 March 2027'], t: ['آخر موعد للتسليم', 'Submission deadline'] },
];
export const LEAD: L = [`${HERO_LINE[0]} ${HERO_RULE[0]}`, `${HERO_LINE[1]} ${HERO_RULE[1]}`];
export const COVER: L = ['مجد والبراء وعلي مع مدربهم أنس، نوفمبر 2026', 'Majd, Al-Baraa and Ali with their coach Anas, November 2026'];

export const SECTIONS: { id: string; h: L; nav: L; blocks: Block[] }[] = [
  {
    id: 'desk',
    h: ['كيف بدأت الحكاية مع الطلاب؟', 'How did it start with the students?'],
    nav: ['القصة', 'Story'],
    blocks: [
      p('في لقاءات فريق «نبراس»، نجلس حول طاولة مدرسية وأمامنا شاشة واحدة مفتوحة على محاكي الدوائر الإلكترونية. يجرّب مجد توصيل الأسلاك افتراضياً، ويكتب البراء الأوامر البرمجية لتشغيل المحرك، ويتابع علي ما يحدث على الشاشة. نعيد التجارب ونناقش نتائجها حتى يفهم كل واحد منهم كيف تعمل الدائرة وما الذي يحتاج إلى تعديل.', 'At Team Nibras sessions we sit around a school table with one screen open on a circuit simulator. Majd tries wiring virtually, Al-Baraa writes the code that runs the motor, and Ali follows what happens on screen. We repeat experiments and discuss the results until each of them understands how the circuit works and what needs changing.'),
      p('بدأنا بالمحاكاة، ثم انتقل الطلاب إلى تجارب عملية بسيطة شغّلوا فيها مصابيح ومحركاً، وتعلموا قراءة بيانات بعض الحساسات. لكن هذه التجارب لا تكفي لبناء العربة التي نعمل عليها؛ فما زلنا نحتاج إلى مكونات إضافية وأدوات تدريب تساعدهم على تجميعها واختبارها بأنفسهم.', 'We started with simulation, then the students moved on to simple hands-on experiments in which they ran lamps and a motor and learned to read data from some sensors. These experiments are not enough to build our rover: we still need more components and training tools so they can assemble and test it themselves.'),
      p('أنا أنس الأشقر، طالب هندسة أنظمة الحاسوب في جامعة الأزهر بغزة. بدأت علاقتي بالروبوتات والإلكترونيات عام 2014، ومنذ ذلك الوقت أعمل على تعلم هذه التقنيات وتطبيقها في مشاريع مختلفة.', 'I am Anas Al-Ashqar, a computer systems engineering student at Al-Azhar University in Gaza. I started with robotics and electronics in 2014, and have been learning these technologies and applying them in different projects ever since.'),
      p('أعرف من تجربتي أن فهم الدائرة على الشاشة يختلف عن بنائها وتشغيلها بنفسك. لذلك يهمني أن يحصل الطلاب على فرصة للتعامل مع المكونات الإلكترونية وتجربة أفكارهم عملياً، وليس الاكتفاء بمشاهدة الشروحات أو استخدام المحاكاة.', 'I know from experience that understanding a circuit on screen is different from building and running it yourself. So it matters to me that the students get to handle real components and try their ideas in practice, not only watch explanations or use a simulator.'),
      p('خلال الحرب فقدت الأدوات التي كنت أستخدمها في التدريب، لكنني واصلت العمل مع الطلاب بما توفر لدينا من إمكانات.', 'During the war I lost the tools I used for training, but I kept working with the students with what we had.'),
      { k: 'figure', src: '/media/support/students/coach-sim.webp', t: ['أنس يشرح محاكاة السيارة للطلاب', 'Anas walking the students through the car simulation'] },
      p('ستساعدنا مساهمتكم على شراء القطع اللازمة للعربة من السوق المحلي في غزة، وتوفير أدوات التدريب، وتغطية تكاليف اللقاءات من كهرباء وشحن وإنترنت ومواصلات. وسأتولى متابعة الشراء والتجهيز والإشراف على العمل مع الطلاب حتى نتمكن من بناء النموذج واختباره.', 'Your contribution will help us buy the rover parts in Gaza’s local market, provide training tools, and cover power, charging, internet and transport for our sessions. I will handle purchasing and preparation and supervise the work with the students until we can build and test the model.'),
    ],
  },
  {
    id: 'start',
    h: ['ما الذي تتطلبه المسابقة؟', 'What does the competition require?'],
    nav: ['المسابقة', 'Competition'],
    blocks: [
      p('تنظم مؤسسة حمدان بن راشد آل مكتوم للعلوم الطبية والتربوية الموسم السادس من «تحدي علوم المستقبل» للطلبة العرب، تحت عنوان «مستقبل الطرق والتنقل» وشعار «الطريق الأذكى».', 'The Hamdan bin Rashid Al Maktoum Foundation for Medical and Educational Sciences runs Season 6 of the Future Science Challenge for Arab students, themed on the future of roads and mobility under the motto “The Smarter Road”.'),
      p('فريق «نبراس» مسجّل ومقبول في المسابقة. وتشترط قواعد المشاركة أن يجمع المشروع بين البرمجة والعتاد الإلكتروني الحقيقي، وأن يُسلَّم مكتملاً خلال الفترة من 18 فبراير إلى 17 مارس 2027، على أن تُعلن النتائج في 29 أبريل.', 'Team Nibras is registered and accepted. The rules require every project to combine software with real electronic hardware and to be submitted complete between 18 February and 17 March 2027, with results announced on 29 April.'),
      p('نعمل على تجهيز المشروع في غزة وسط صعوبات تتعلق بانقطاع الكهرباء، وندرة بعض القطع الإلكترونية، وارتفاع أسعار المتوفر منها. وهذا يجعل الحصول على الأدوات اللازمة للتدريب والبناء تحدياً إضافياً أمامنا.', 'We are preparing the project in Gaza amid power cuts, scarce electronic parts and high prices for what is available. That makes getting the tools for training and building an extra challenge.'),
      p('نريد أن يشارك مجد والبراء وعلي بمشروع مكتمل يعمل فعلياً، وأن يتمكنوا من شرح طريقة بنائه والقرارات التي اتخذوها أثناء العمل عليه، وأن يحصلوا على فرصة المنافسة مثل بقية الفرق المشاركة.', 'We want Majd, Al-Baraa and Ali to enter with a finished project that really works, to explain how they built it and the decisions they made, and to compete like every other team.'),
      p('قد لا تكون الجائزة مضمونة، لكننا نريد أن يصل الطلاب إلى يوم التحكيم وقد أنجزوا مشروعاً بأيديهم، واكتسبوا خبرة حقيقية في البرمجة والإلكترونيات والعمل ضمن فريق. هذه تجربة مهمة لهم، بغض النظر عن النتيجة النهائية للمسابقة.', 'A prize is not guaranteed, but we want the students to reach judging day having built a project with their own hands and gained real experience in code, electronics and teamwork. That matters to them whatever the final result.'),
    ],
  },
  {
    id: 'build',
    h: ['ما المشكلة التي نريد حلّها؟', 'What problem are we solving?'],
    nav: ['المشروع', 'Project'],
    blocks: [
      p('اخترنا مشكلة نراها في شوارع غزة بشكل يومي: الحفر والتلف الذي أصاب كثيراً من الطرق، وما يسببه ذلك من صعوبة في التنقل وأضرار للمركبات.', 'We chose a problem we see in Gaza’s streets every day: potholes and damage across many roads, which make getting around hard and harm vehicles.'),
      p('بالنسبة للطلاب، لم تكن هذه مشكلة بعيدة أو مجرد موضوع اختاروه للمسابقة؛ فهم يرون هذه الطرق أثناء تنقلهم إلى المدرسة واللقاءات التدريبية.', 'For the students this is not a distant problem or just a competition topic: they see these roads on the way to school and to our sessions.'),
      p('من هنا جاءت فكرة المشروع: بناء عربة صغيرة تتحرك على مسار تجريبي، وتتعرف على الحفر والمطبات باستخدام الحساسات، ثم تلتقط صوراً لها وتحدد موقعها لتظهر النتائج على خريطة.', 'Hence the idea: a small rover that drives a test track, recognises potholes and bumps with sensors, then photographs them and locates them so the results appear on a map.'),
      p('سيعتمد المشروع على مجموعة من المكونات الإلكترونية والبرمجية تعمل معاً:', 'The project relies on electronic and software parts working together:'),
      { k: 'dots', items: [
        ['يقيس حساس MPU6050 التسارع ومعدل الدوران والاهتزازات التي تتعرض لها العربة أثناء الحركة.', 'An MPU6050 sensor measures the acceleration, rotation rate and vibration the rover undergoes while moving.'],
        ['يستقبل متحكم ESP32 البيانات ويعالجها، ويستخدم نموذج تصنيف للتمييز بين الطريق السليم والمطب والحفرة.', 'An ESP32 controller processes the data and uses a classification model to tell flat road from bump from pothole.'],
        ['عند رصد حفرة، تلتقط كاميرا ESP32-CAM صورة لها.', 'When a pothole is detected, an ESP32-CAM photographs it.'],
        ['يعدّ حساس IR دورات العجلة للمساعدة في تقدير المسافة التي قطعتها العربة على مسار الاختبار.', 'An IR sensor counts wheel turns to help estimate the distance the rover has covered on the test track.'],
        ['تسجّل وحدة GPS (NEO-6M) إحداثيات الحفرة في التجارب الخارجية، وتُعرض على خريطة المشروع.', 'A GPS module (NEO-6M) records pothole coordinates in outdoor trials, shown on the project map.'],
      ] },
      p('بهذه الطريقة نريد بناء نموذج يجمع بين البرمجة والذكاء الاصطناعي والإلكترونيات، ويعرض كيف يمكن استخدام التقنية في التعامل مع مشكلة واقعية.', 'This way we aim to build a model that brings together code, AI and electronics, and shows how technology can address a real problem.'),
      p('هذه المكونات خطتنا الأولى، وقد نعدّلها مع تقدم البحث والتجربة.', 'These components are our starting plan and may change as research and testing progress.'),
      { k: 'concept', t: ['تصور أولي للمشروع؛ العربة لم تُبنَ بعد', 'Early concept; the rover has not been built yet'] },
    ],
  },
  {
    id: 'proof',
    h: ['ماذا أنجز الطلاب خلال الشهر الأول؟', 'What did the students do in the first month?'],
    nav: ['ما أنجزناه', 'Progress'],
    blocks: [
      p('قبل إطلاق هذه الحملة، بدأت العمل مع طلاب مدرسة أوائل وقادة على تأسيس الفريق وتجهيز الطلاب للمشاركة. عقدنا أربعة لقاءات تدريبية ميدانية، مدة كل لقاء ثلاث ساعات، إضافة إلى لقاءين مع منظمي المسابقة ومتابعة أسبوعية عن بُعد.', 'Before launching this campaign I began working with students of Awael wa Qada School to form the team and prepare them. We held four in-person sessions of three hours each, plus two meetings with the competition organisers and weekly remote follow-up.'),
      p('خلال هذه المرحلة استخدم الطلاب محاكي Tinkercad لتجربة الدوائر الإلكترونية وتشغيل المكونات افتراضياً. كما بنوا محاكاة لسيارة تتوقف عند مرور المشاة، وجرّبوا تدريب نموذج ذكاء اصطناعي للتعرف على خمس حالات لإشارات المرور.', 'In this phase the students used Tinkercad to try circuits and run components virtually. They also built a simulation of a car that stops for pedestrians, and tried training an AI model to recognise five traffic-sign states.'),
      p('كانت هذه التجارب تمهيداً لفهم المكونات وطريقة عملها قبل الانتقال إلى بناء العربة الحقيقية.', 'These were warm-up exercises to understand the components before moving on to building the real rover.'),
      { k: 'sessions' },
      p('وبين 5 نوفمبر و2 ديسمبر، أرسل الطلاب 34 مقطعاً مصوراً وتسجيلات صوتية توثّق تجاربهم وما أنجزوه بأنفسهم. وهذه بعض المحطات من عملهم:', 'Between 5 November and 2 December the students sent 34 video and audio recordings documenting their experiments and what they made themselves. Some of the milestones:'),
      { k: 'road' },
      p('أوزع العمل بين الطلاب بحسب المهارات التي نعمل على تطويرها لديهم. أتابع مع مجد البرمجة ومنطق التحكم، ومع البراء قراءة بيانات الحساسات ومقارنة نتائج التجارب، ومع علي الهيكل والمحركات وطريقة تثبيت المكونات.', 'I share out the work according to the skills we are developing. With Majd I follow code and control logic, with Al-Baraa sensor readings and comparing results, and with Ali the chassis, motors and mounting.'),
      p('ولا تقتصر مهمة كل طالب على جزء واحد؛ بل نحرص على تبادل المهام حتى يتعرف الجميع على أجزاء المشروع ويفهموا طريقة عمله.', 'No student is limited to one part: we swap tasks so everyone gets to know the whole project and how it works.'),
      p('أنجز الطلاب عدداً من التجارب التمهيدية، وأصبح الانتقال إلى بناء الدوائر الحقيقية هو خطوتنا التالية. ومع اقتراب اللقاء التدريبي الثالث للمسابقة في 19 ديسمبر، نحتاج إلى توفير القطع التي سنستخدمها في تجميع العربة واختبارها.', 'The students have completed a number of warm-up experiments, and building real circuits is the next step. With the competition’s third training meeting due on 19 December, we need the parts we will use to assemble and test the rover.'),
      { k: 'table', head: [['الفترة', 'When'], ['ما نعمل على إنجازه', 'What we work on']], rows: [
        [['ديسمبر 2026', 'December 2026'], ['شراء القطع الأساسية وتجهيز أدوات التدريب والدوائر الأولى', 'Buy core parts, prepare training tools and the first circuits']],
        [['يناير 2027', 'January 2027'], ['تجميع هيكل العربة وتشغيل المحركات واختبار الحساسات', 'Assemble the chassis, run the motors, test the sensors']],
        [['فبراير 2027', 'February 2027'], ['تدريب نموذج تصنيف الحفر وربط الكاميرا بالخريطة واختبار العربة', 'Train the pothole model, link the camera to the map, test the rover']],
        [['18 فبراير – 17 مارس 2027', '18 Feb – 17 Mar 2027'], ['استكمال الاختبارات وتصوير العرض التجريبي وإعداد الملف التقني وتسليم المشروع', 'Finish testing, film the demo, prepare the technical file and submit']],
      ] },
      p('قد تتقدم بعض الخطوات أو تتأخر أياماً بحسب توفر القطع وظروف العمل في غزة.', 'Some steps may move by a few days with parts availability and conditions in Gaza.'),
    ],
  },
  {
    id: 'budget',
    h: ['كم نحتاج لإكمال المشروع؟', 'How much do we need to finish?'],
    nav: ['الميزانية', 'Budget'],
    blocks: [
      p('نحتاج إلى 1,790 دولاراً لتوفير مكونات العربة وأدوات التدريب العملي للطلاب، إضافة إلى تغطية تكاليف اللقاءات حتى موعد تسليم المشروع.', 'We need $1,790 for the rover components and hands-on training tools, plus session costs up to the submission date.'),
      p('وُزعت الميزانية على احتياجات البناء والتدريب والتشغيل، وفق الأسعار التي رصدناها في السوق المحلي. ولا تشمل هذه الميزانية أي تكاليف للسفر أو الإقامة أو رسوم المسابقات.', 'The budget is split between building, training and running costs, based on prices we found in the local market. It includes no travel, lodging or competition fees.'),
      { k: 'table', head: [['البند', 'Item'], ['التكلفة', 'Cost']], rows: [
        [['قطع العربة ومسار الاختبار', 'Rover and test track parts'], ['$575', '$575']],
        [['أدوات التدريب العملي للطلاب الثلاثة', 'Hands-on training tools for the three students'], ['$725', '$725']],
        [['تشغيل اللقاءات ودعم المدرب حتى مارس', 'Running sessions and coach support through March'], ['$390', '$390']],
        [['رسوم الدفع والتحويل وفرق الصرف (تقديري)', 'Payment, transfer and exchange fees (estimate)'], ['$100', '$100']],
      ], total: [['الإجمالي', 'Total'], ['$1,790', '$1,790']] },
      { k: 'parts', h: ['قطع العربة · 575$', 'Rover parts · $575'], total: 1840, rows: [
        { n: ['متحكم ESP32 (واحد احتياطي)', 'ESP32 controller (one spare)'], q: 2, ils: 180, est: true },
        { n: ['كاميرا ESP32-CAM', 'ESP32-CAM camera'], q: 1, ils: 220, est: true },
        { n: ['محوّل برمجة CP2102', 'CP2102 programming adapter'], q: 1, ils: 120 },
        { n: ['حساس الحركة MPU6050', 'MPU6050 motion sensor'], q: 2, ils: 80, est: true },
        { n: ['حساس IR لعدّ دورات العجلة', 'IR sensor for wheel counting'], q: 2, ils: 80 },
        { n: ['وحدة GPS NEO-6M', 'GPS NEO-6M module'], q: 1, ils: 220, est: true },
        { n: ['محرك مع عجلة', 'DC motor with wheel'], q: 2, ils: 100 },
        { n: ['وحدة قيادة المحركات L298N', 'L298N motor driver'], q: 1, ils: 150 },
        { n: ['هيكل العربة ومواد المسار', 'Chassis and track materials'], q: 1, ils: 100, est: true },
        { n: ['بطاريات مع حامل', 'Batteries with holder'], q: 1, ils: 150, est: true },
      ] },
      { k: 'parts', h: ['أدوات التدريب · 725$', 'Training tools · $725'], total: 2320, rows: [
        { n: ['لوحة Arduino Uno، لكل طالب', 'Arduino Uno, one per student'], q: 3, ils: 130 },
        { n: ['لوحة تجارب كبيرة', 'Large breadboard'], q: 3, ils: 100 },
        { n: ['لوحة تجارب صغيرة', 'Small breadboard'], q: 3, ils: 20 },
        { n: ['طقم أسلاك توصيل', 'Jumper wire kit'], q: 7, ils: 20 },
        { n: ['حساس المسافة Ultrasonic', 'Ultrasonic distance sensor'], q: 3, ils: 70 },
        { n: ['حساس IR', 'IR sensor'], q: 2, ils: 80 },
        { n: ['محرك مع عجلة', 'DC motor with wheel'], q: 4, ils: 100 },
        { n: ['وحدة قيادة المحركات L298N', 'L298N motor driver'], q: 1, ils: 150 },
        { n: ['شاشة LCD 16×2', '16×2 LCD screen'], q: 1, ils: 70 },
        { n: ['مصابيح RGB LED', 'RGB LEDs'], q: 30, ils: 3 },
        { n: ['وحدة شحن البطاريات XH-M603', 'XH-M603 battery charging module'], q: 1, ils: 200 },
        { n: ['جهاز قياس رقمي (ملتيمتر)', 'Digital multimeter'], q: 1, ils: 150, est: true },
      ] },
      { k: 'table', head: [['التشغيل ودعم المدرب · 390$', 'Running and coach support · $390'], ['التكلفة', 'Cost']], rows: [
        [['مساهمة رمزية مقابل وقت الإشراف والتدريب', 'Token payment for supervision and training time'], ['$150', '$150']],
        [['الكهرباء وشحن الأجهزة', 'Power and device charging'], ['$90', '$90']],
        [['الإنترنت', 'Internet'], ['$60', '$60']],
        [['مواصلات اللقاءات', 'Transport to sessions'], ['$60', '$60']],
        [['التوثيق', 'Documentation'], ['$30', '$30']],
      ] },
      { k: 'note', t: ['الأسعار المعلّمة بعلامة (*) تقديرية لعدم توفر عرض سعر محلي مؤكد لها وقت إعداد الميزانية. حُسبت القيم بالدولار على أساس 3.2 شيكل للدولار، وقد تتغير مع توفر القطع وتحديث الأسعار.', 'Prices marked (*) are estimates, as no confirmed local quote was available when the budget was prepared. Dollar values assume 3.2 ILS per dollar and may change with parts availability and price updates.'] },
      { k: 'strong', t: ['نبدأ بقطع العربة فور توفر 575 دولاراً، وننشر فواتير المشتريات وتحديثات التجهيز.', 'We start with the rover parts as soon as $575 is in, and publish receipts and preparation updates.'] },
      { k: 'packs', h: ['يمكنك المساهمة بأي مبلغ', 'You can give any amount'] },
      { k: 'prices', h: ['لماذا تكلفنا القطع أكثر في غزة؟', 'Why do parts cost us more in Gaza?'], head: [['القطعة', 'Part'], ['السعر التقريبي خارج غزة', 'Approx. price outside Gaza'], ['السعر المرصود في غزة', 'Price found in Gaza']], items: [
        { n: ['لوحة Arduino Uno', 'Arduino Uno board'], world: '$6', ils: 130 },
        { n: ['حساس المسافة Ultrasonic', 'Ultrasonic distance sensor'], world: '$2', ils: 70 },
        { n: ['محرك مع عجلة', 'DC motor with wheel'], world: '$3', ils: 100 },
      ], note: ['الأسعار العالمية تقديرية لقطع متوافقة، أما أسعار غزة فتعتمد على رصد السوق المحلي وقد تختلف بحسب توفر القطع وسعر الصرف.', 'Global prices are estimates for compatible parts; Gaza prices come from our local market survey and may vary with availability and exchange rate.'] },
      { k: 'sheet', src: '/media/support/price-list.webp', t: ['كشف أسعار سوق غزة، نوفمبر 2026: 28 بنداً بإجمالي 6,610 شيكل، اخترنا منه الضروري', 'Gaza market price sheet, November 2026: 28 items totalling 6,610 ILS; we picked only what is needed'] },
    ],
  },
  {
    id: 'who',
    h: ['من يشرف على الفريق والمشروع؟', 'Who supervises the team and project?'],
    nav: ['المدرب', 'Coach'],
    blocks: [
      p('أنا أنس الأشقر، طالب هندسة أنظمة الحاسوب في جامعة الأزهر بغزة، وأتولى تدريب فريق «نبراس» والإشراف التقني على المشروع ومتابعة احتياجاته ومصروفاته.', 'I am Anas Al-Ashqar, a computer systems engineering student at Al-Azhar University in Gaza. I coach Team Nibras, supervise the project technically and follow its needs and expenses.'),
      p('تخرجت في مدرسة عرفات للموهوبين، وأعمل في تطوير أنظمة الويب والذكاء الاصطناعي والخرائط الجغرافية. وخلال السنوات الماضية شاركت في مشاريع ومسابقات تقنية، كما أشرفت على فرق طلابية حققت نتائج في مسابقات محلية ودولية.', 'I graduated from Arafat School for the Gifted and develop web, AI and mapping systems. Over the past years I have taken part in technical projects and competitions, and supervised student teams that placed in local and international ones.'),
      p('من أبرز الإنجازات والمشاركات التي شاركت فيها أو أشرفت على فرقها:', 'Highlights I took part in, or whose teams I supervised:'),
      { k: 'wins' },
      { k: 'money' },
      { k: 'h4', t: ['كيف سنطلعكم على تقدم المشروع؟', 'How will we keep you posted?'] },
      p('أعرف أن من يساهم في هذه الحملة يريد أن يعرف أين ذهب تبرعه وما الذي تحقق بفضله. لذلك سأحرص على مشاركة التحديثات والمستندات المتعلقة بالمشروع طوال فترة العمل.', 'I know anyone who gives wants to know where the money went and what it achieved, so I will share project updates and documents throughout the work.'),
      { k: 'dots', items: [
        ['نشر تحديث مصوّر كل أسبوعين، بموافقة أولياء الأمور.', 'A photo update every two weeks, with parents’ consent.'],
        ['مشاركة فواتير شراء القطع والأدوات.', 'Receipts for parts and tools.'],
        ['توثيق مراحل بناء العربة وتشغيل مكوناتها.', 'Documentation of each build stage and component test.'],
        ['نشر عرض تجريبي يشرح فيه مجد والبراء وعلي طريقة عمل العربة.', 'A demo in which Majd, Al-Baraa and Ali explain how the rover works.'],
        ['تقديم تقرير مالي ختامي يوضح المبالغ التي جُمعت وأوجه صرفها.', 'A final financial report showing what was raised and how it was spent.'],
        ['إبلاغ الداعمين بأي تغيير في القطع أو الأسعار وأسباب ذلك.', 'Notice to supporters of any change in parts or prices, and why.'],
      ] },
    ],
  },
];

export const CLOSING = {
  title: ['الطلاب بدأوا العمل،', 'The students have started.'] as L,
  em: ['ونحتاج الآن إلى مساعدتكم لإكمال المشروع', 'Now we need your help to finish the project'] as L,
  text: ['أنجز مجد والبراء وعلي خطواتهم الأولى في البرمجة والإلكترونيات، وتعلموا كيف ينفذون التجارب ويعملون معاً. والآن نريد أن نساعدهم على الانتقال إلى مرحلة بناء العربة واختبارها فعلياً.\n\nنحتاج إلى 1,790 دولاراً لتوفير القطع وأدوات التدريب وتغطية تكاليف العمل حتى موعد تسليم المشروع في مارس 2027.\n\nإذا استطعت المساهمة، فستساعدنا على توفير ما يحتاجه الطلاب لإكمال عملهم. وإن لم تتمكن من التبرع، فإن مشاركة هذه الصفحة مع أصدقائك أو المهتمين بالتقنية قد تساعدنا في الوصول إلى من يستطيع دعم المشروع.', 'Majd, Al-Baraa and Ali have taken their first steps in code and electronics, and learned to run experiments and work together. Now we want to help them move on to building and testing the rover for real.\n\nWe need $1,790 for parts, training tools and running costs until the project is submitted in March 2027.\n\nIf you can give, you help provide what the students need to finish. If you cannot, sharing this page with friends or people who care about technology may help us reach someone who can.'] as L,
};

/** سطر المستلم ما دامت بيانات الإطلاق تجريبية؛ السطر الكامل في money.ts */
export const MONEY_NOW: L = ['للتبرع أو الاستفسار، تواصلوا معي عبر واتساب. سأوضح لكم وسيلة التحويل واسم المستلم وآلية توثيق وصول المبلغ إلى غزة قبل إتمام المساهمة.', 'To donate or ask a question, contact me on WhatsApp. Before you complete a contribution I will explain the transfer method, the recipient’s name and how arrival of the money in Gaza is documented.'];

export const SHARE_TEXT: L = [
  'ثلاثة طلاب صف ثامن في غزة يستعدون لبناء عربة ترصد حفر الطرق. ساعدونا في توفير القطع والأدوات التي يحتاجونها',
  'Three eighth graders in Gaza are getting ready to build a rover that spots road potholes. Help provide the parts and tools they need',
];

const photo = (src: string, ar: string, en: string) => ({ src, t: [ar, en] as L });
const link = (url: string, ar: string, en: string) => ({ url, t: [ar, en] as L });
/** الرابط المسجّل في سجل الإنجازات بالموقع */
const source = (id: string, i: number) => ARCHIVE_POSTS.find((x) => x.id === id)!.links![i]!.url;

/** كل إنجاز مع الدور فيه ودليله */
export const WINS: { y: string; t: L; note: L; role: L; photos: { src: string; t: L }[]; links: { url: string; t: L }[] }[] = [
  {
    y: '2026',
    t: ['المركز الأول عربياً | جائزة سيداري للابتكار البيئي', 'First in the Arab world | CEDARE environmental innovation award'],
    note: ['عن منظومة «نقاء» (NaqaaSync) لإدارة النفايات في غزة، ضمن النسخة الأولى من الجائزة التي شارك فيها 237 مشروعاً.', 'For “Naqaa” (NaqaaSync), a waste management system for Gaza, in the award’s first edition with 237 projects.'],
    role: ['صاحب المشروع', 'Project owner'],
    photos: [photo('/media/gal-cedare-cert.webp', 'شهادة المركز الأول', 'First place certificate')],
    links: [link(source('cedare-2026', 1), 'وكالة وفا', 'WAFA news agency'), link(source('cedare-2026', 4), 'وزارة التنمية المحلية والبيئة المصرية', 'Egypt’s Ministry of Local Development and Environment')],
  },
  {
    y: '2026',
    t: ['المركز الأول | هاكاثون البناء والإعمار', 'First place | Reconstruction Hackathon'],
    note: ['من بين أكثر من 60 فريقاً مشاركاً.', 'Among more than 60 teams.'],
    role: ['مشارك بمشروع «ماء عادل»', 'Entrant with the WaterSync project'],
    photos: [photo('/media/gal-hcie-watersync.webp', 'شهادة المشاركة في الهاكاثون', 'Hackathon participation certificate')],
    links: [],
  },
  {
    y: '2026',
    t: ['المركز الثاني دولياً | التقنيات الجغرافية لإعمار غزة', 'Second internationally | Geospatial technologies for rebuilding Gaza'],
    note: ['عن منصة WaterSync، في المسابقة الدولية «حلول ذكية لدعم جهود الإعمار في قطاع غزة» التي نظمتها الجامعة الإسلامية بغزة بالتعاون مع Skipperfly.', 'For WaterSync, in the international competition “Smart Solutions to Support Reconstruction in the Gaza Strip”, run by the Islamic University of Gaza with Skipperfly.'],
    role: ['صاحب المشروع', 'Project owner'],
    photos: [photo('/media/gal-coastal-water.webp', 'زيارة لمصلحة مياه الساحل أثناء تطوير المنصة', 'Visit to the coastal water utility during development')],
    links: [link(source('watersync-intl-2026', 0), 'صفحة الفائزين الرسمية', 'Official winners page')],
  },
  {
    y: '2026',
    t: ['الإشراف على الفريق الحاصل على المركز الثالث | Tech From Palestine', 'Supervising the third-place team | Tech From Palestine'],
    note: ['ضمن هاكاثون غزة للشباب.', 'At the Gaza youth hackathon.'],
    role: ['الإشراف على الفريق', 'Team supervision'],
    photos: [photo('/media/pol-tfp-medal.webp', 'تكريم الفريق بالمركز الثالث', 'The team’s third-place ceremony')],
    links: [link(source('tfp-2026', 0), 'منشور Code Sprouts عن الجهاز', 'Code Sprouts post on the device'), link(source('tfp-2026', 1), 'صفحة Tech From Palestine', 'Tech From Palestine page')],
  },
  {
    y: '2022–2023',
    t: ['الميدالية الفضية الدولية | معرض سريلانكا للمخترعين', 'International silver medal | Sri Lanka inventors’ exhibition'],
    note: ['عن مشروع «السيارة الآمنة» ضمن مسار النقل.', 'For “The Safety Smart Car”, transport track.'],
    role: ['عضو في فريق من ثلاثة', 'Member of a team of three'],
    photos: [photo('/media/cert-srilanka-2022.webp', 'شهادة الميدالية الفضية', 'Silver medal certificate')],
    links: [],
  },
  {
    y: '2022',
    t: ['المركز الثاني عالمياً | Codeavour', 'Second worldwide | Codeavour'],
    note: ['في إطار متابعة وتدريب الفريق المشارك.', 'As follow-up and coaching of the competing entry.'],
    role: ['متابعة وتدريب', 'Coaching'],
    photos: [photo('/media/cert-codeavour-2022.webp', 'إعلان النتائج العالمية', 'World results announcement'), photo('/media/cert-arafat-codeavour-2022.webp', 'شهادة تقدير على المتابعة', 'Appreciation for coaching')],
    links: [link(source('codeavour-2022', 0), 'المشاريع الفائزة', 'Winning projects'), link(source('codeavour-2022', 1), 'فيديو المشروع', 'Project video'), link(source('codeavour-2022', 2), 'خبر بلدية غزة', 'Gaza Municipality news')],
  },
];

const M = '/media/support';

/** صور من اللقاءات في مدرسة أوائل وقادة */
export const SESSIONS: { t: L; img: string; pos?: string }[] = [
  { t: ['مع إدارة مدرسة أوائل وقادة', 'With the school administration'], img: '/media/gal-school-robotics.webp', pos: 'center 55%' },
  { t: ['شرح على اللوح', 'At the whiteboard'], img: `${M}/sessions/board.webp`, pos: 'center 22%' },
  { t: ['إنصات أثناء الشرح', 'Listening in'], img: `${M}/sessions/listen.webp`, pos: 'center 30%' },
];
export const ROAD: { date: L; t: L; img: string; wide?: boolean }[] = [
  { date: ['8 نوفمبر', '8 Nov'], t: ['تنفيذ أول دائرة إلكترونية وإضاءة المصباح', 'First circuit built and lamp lit'], img: `${M}/d-1108.webp` },
  { date: ['12 نوفمبر', '12 Nov'], t: ['تجربة تدريب نموذج ذكاء اصطناعي لتصنيف الصور', 'Trying to train an image-classification AI model'], img: `${M}/ai-classifier.webp`, wide: true },
  { date: ['14 نوفمبر', '14 Nov'], t: ['مجد يبرمج الأزرار للتحكم بالأضواء', 'Majd programs buttons to control the lights'], img: `${M}/c-buttons.webp` },
  { date: ['19 نوفمبر', '19 Nov'], t: ['التحكم في ألوان الإضاءة باستخدام البرمجة', 'Controlling light colours with code'], img: `${M}/d-1119.webp` },
  { date: ['22 نوفمبر', '22 Nov'], t: ['محاكاة سيارة تتوقف عند مرور المشاة', 'Simulation of a car stopping for pedestrians'], img: `${M}/sim.webp` },
  { date: ['29 نوفمبر', '29 Nov'], t: ['تشغيل المحرك باستخدام زر', 'Running the motor with a button'], img: `${M}/c-motor.webp` },
  { date: ['2 ديسمبر', '2 Dec'], t: ['قراءة بيانات الحساسات وعرضها مباشرة', 'Reading and showing sensor data live'], img: `${M}/c-analog.webp` },
];

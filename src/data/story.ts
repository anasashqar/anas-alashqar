/**
 * نص حملة فريق نبراس بالعربي والإنجليزي بالبنية نفسها. منه تقرأ صفحة الدعم ومولّد ملف الحملة.
 */
import type { L } from './campaign';
import { ARCHIVE_POSTS } from './profile';

export type { L };

export type Block =
  | { k: 'p'; t: L; lead?: L }
  | { k: 'h4'; t: L }
  | { k: 'subnote'; t: L }
  | { k: 'strong'; t: L }
  | { k: 'figure'; src: string; t: L }
  | { k: 'gallery'; layout: 'field' | 'city' | 'folder' | 'lcd' | 'eval'; t: L; photos: { file: string; alt: L; note?: L }[] }
  | { k: 'sep' }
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
export const TITLE: L = ['ثلاثة طلاب في غزة يستعدون لبناء عربة روبوت ترصد حفر الطرق', 'Three Students in Gaza Are Preparing to Build a Pothole-⁠Detecting Robot Rover'];
/** الكلمات المميّزة بالأحمر في آخر العنوان */
export const TITLE_EM: L = ['عربة روبوت ترصد حفر الطرق', 'a Pothole-⁠Detecting Robot Rover'];
export const HERO_LINE: L = ['بدأ مجد والبراء وعلي تجاربهم في البرمجة والإلكترونيات، ويحتاجون الآن إلى القطع والأدوات لبناء عربة روبوت واختبارها والمشاركة بها في المسابقة.', 'Majd, Al-Baraa and Ali have begun experimenting with programming and electronics. They now need components and tools to build a robot rover, test it and enter it in the competition.'];
export const HERO_RULE: L = ['المسابقة تشترط مكونات مادية فعلية إلى جانب البرمجة، ولا تكفي محاكاة على الحاسوب وحدها.', 'The competition requires physical hardware as part of the project, alongside its software. A computer-based simulation alone is not sufficient.'];
export const HERO_FACTS: { v: L; t: L }[] = [
  { v: ['$1,790', '$1,790'], t: ['المبلغ المطلوب', 'Funding needed'] },
  { v: ['17 مارس 2027', '17 March 2027'], t: ['موعد التسليم', 'Submission deadline'] },
];
export const LEAD: L = [`${HERO_LINE[0]} ${HERO_RULE[0]}`, `${HERO_LINE[1]} ${HERO_RULE[1]}`];
export const COVER: L = ['مجد والبراء وعلي مع مدربهم أنس · نوفمبر 2026', 'Majd, Al-Baraa and Ali with their coach, Anas · November 2026'];

export const SECTIONS: { id: string; h: L; nav: L; blocks: Block[] }[] = [
  {
    id: 'desk',
    h: ['كيف بدأت الحكاية مع الطلاب؟', 'How We Got Started'],
    nav: ['القصة', 'Story'],
    blocks: [
      p('في لقاءات فريق «نبراس»، نجلس حول طاولة مدرسية وأمامنا شاشة واحدة مفتوحة على محاكي الدوائر الإلكترونية. يجرّب مجد توصيل الأسلاك افتراضياً، ويكتب البراء الأوامر البرمجية لتشغيل المحرك، ويتابع علي ما يحدث على الشاشة. نعيد التجارب ونناقش نتائجها حتى يفهم كل واحد منهم كيف تعمل الدائرة وما الذي يحتاج إلى تعديل.', 'During Team Nibras sessions, we gather around a school table and work from a single screen displaying a circuit simulator. Majd experiments with virtual wiring, Al-Baraa writes code to run a motor, and Ali follows the results on screen. We repeat the exercises and discuss what happens so each student understands how the circuit works and what needs adjusting.'),
      p('بدأنا بالمحاكاة، ثم انتقل الطلاب إلى تجارب عملية بسيطة شغّلوا فيها مصابيح ومحركاً، وتعلموا قراءة بيانات بعض الحساسات. لكن هذه التجارب لا تكفي لبناء العربة التي نعمل عليها؛ فما زلنا نحتاج إلى مكونات إضافية وأدوات تدريب تساعدهم على تجميعها واختبارها بأنفسهم.', 'We began with simulations, then moved on to simple hands-on exercises: lighting LEDs, running a motor and reading data from sensors. These exercises are only a starting point. To build the rover, we still need additional components and tools so the students can assemble and test it themselves.'),
      p('أنا أنس الأشقر، طالب هندسة أنظمة الحاسوب في جامعة الأزهر بغزة. بدأت علاقتي بالروبوتات والإلكترونيات عام 2014، ومنذ ذلك الوقت أعمل على تعلم هذه التقنيات وتطبيقها في مشاريع مختلفة.', 'I am Anas Al-Ashqar, a Computer Systems Engineering student at Al-Azhar University in Gaza. My interest in robotics and electronics began in 2014. Since then, I have continued learning and applying these technologies in different projects.'),
      p('أعرف من تجربتي أن فهم الدائرة على الشاشة يختلف عن بنائها وتشغيلها بنفسك. لذلك يهمني أن يحصل الطلاب على فرصة للتعامل مع المكونات الإلكترونية وتجربة أفكارهم عملياً، وليس الاكتفاء بمشاهدة الشروحات أو استخدام المحاكاة.', 'From experience, I know that understanding a circuit on a screen is different from building and operating it yourself. I want the students to work with real components and test their own ideas, rather than relying only on explanations and simulations.'),
      p('خلال الحرب فقدت الأدوات التي كنت أستخدمها في التدريب، لكنني واصلت العمل مع الطلاب بما توفر لدينا من إمكانات.', 'During the war, I lost the equipment I used for training. I have continued working with the students using the resources available to us.'),
      { k: 'figure', src: '/media/support/students/coach-sim.webp', t: ['أنس يشرح محاكاة السيارة للطلاب', 'Anas explains the car simulation to the students'] },
      p('ستساعدنا مساهمتكم على شراء القطع اللازمة للعربة من السوق المحلي في غزة، وتوفير أدوات التدريب، وتغطية تكاليف اللقاءات من كهرباء وشحن وإنترنت ومواصلات. وسأتولى متابعة الشراء والتجهيز والإشراف على العمل مع الطلاب حتى نتمكن من بناء النموذج واختباره.', 'Your contribution will help us purchase the rover components from local suppliers in Gaza, provide training equipment, and cover electricity, device charging, internet access and transport for our sessions. I will oversee purchasing and preparation, and supervise the students as we build and test the prototype.'),
    ],
  },
  {
    id: 'start',
    h: ['ما الذي تتطلبه المسابقة؟', 'What Does the Competition Require?'],
    nav: ['المسابقة', 'Competition'],
    blocks: [
      p('تنظم مؤسسة حمدان بن راشد آل مكتوم للعلوم الطبية والتربوية الموسم السادس من «تحدي علوم المستقبل» للطلبة العرب، تحت عنوان «مستقبل الطرق والتنقل» وشعار «الطريق الأذكى».', 'The sixth season of the Future Science Challenge is organised by the Hamdan Bin Rashid Al Maktoum Foundation for Medical and Educational Sciences. Open to students across the Arab world, this season focuses on the future of roads and mobility under the motto “The Smarter Road”.'),
      p('فريق «نبراس» مسجّل ومقبول في المسابقة. وتشترط قواعد المشاركة أن يجمع المشروع بين البرمجة ومكونات مادية فعلية، إلكترونية أو ميكانيكية. ويُستقبل تسليم المشاريع من 18 فبراير إلى 17 مارس 2027، على أن تُعلن النتائج في 29 أبريل.', 'Team Nibras is registered and has been accepted. The rules require physical hardware, electronic or mechanical, as part of every project alongside its software. The project submission period runs from 18 February to 17 March 2027, with the results due to be announced on 29 April 2027.'),
      p('نعمل على تجهيز المشروع في غزة وسط صعوبات تتعلق بانقطاع الكهرباء، وندرة بعض القطع الإلكترونية، وارتفاع أسعار المتوفر منها. وهذا يجعل الحصول على الأدوات اللازمة للتدريب والبناء تحدياً إضافياً أمامنا.', 'Preparing a project in Gaza means working with power cuts, a shortage of some electronic components and high prices for those that are available. Getting the equipment we need for training and building is a challenge in itself.'),
      p('نريد أن يشارك مجد والبراء وعلي بمشروع مكتمل يعمل فعلياً، وأن يتمكنوا من شرح طريقة بنائه والقرارات التي اتخذوها أثناء العمل عليه، وأن يحصلوا على فرصة المنافسة مثل بقية الفرق المشاركة.', 'We want Majd, Al-Baraa and Ali to enter with a complete project that works, to be able to explain how they built it and why they made each decision, and to compete on the same footing as every other team.'),
      p('هدفنا أن يصل مجد والبراء وعلي إلى يوم التحكيم بعربة روبوت مكتملة تعمل فعلياً، وبمشروع ينافس بقوة على الجائزة بعد أن بنوه واختبروه بأيديهم.', 'Our goal is for Majd, Al-Baraa and Ali to reach judging day with a complete, working rover they built and tested themselves, and a project ready to compete strongly for the prize.'),
    ],
  },
  {
    id: 'build',
    h: ['ما المشكلة التي نريد حلّها؟', 'The Problem We Want to Solve'],
    nav: ['المشروع', 'Project'],
    blocks: [
      p('اخترنا مشكلة نراها في شوارع غزة بشكل يومي: الحفر والتلف الذي أصاب كثيراً من الطرق، وما يسببه ذلك من صعوبة في التنقل وأضرار للمركبات.', 'We chose a problem we see on Gaza’s streets every day: potholes and damaged road surfaces that make travel difficult and harm vehicles.'),
      p('بالنسبة للطلاب، لم تكن هذه مشكلة بعيدة أو مجرد موضوع اختاروه للمسابقة؛ فهم يمرّون بهذه الطرق كل يوم أثناء تنقلهم إلى اللقاءات التدريبية، في واقع دُمّرت فيه معظم مدارس غزة أو تضررت، وباتت تفتقر إلى المختبرات وأبسط الأدوات العملية.', 'For the students, this is not a distant issue or simply a competition topic. They pass these roads every day on their way to our sessions, in a city where most schools have been damaged or destroyed and lack laboratories and basic practical equipment.'),
      { k: 'h4', t: ['ماذا لو كان للطريق ذاكرة؟', 'What if a road could remember?'] },
      p('في مشروع «بصمة الطريق» نريد أن تعود العربة إلى الشارع نفسه وتخبرنا بما تغيّر فيه منذ مرورها الأخير.', 'With Road Signature, the students want their rover to tell them what has changed each time it returns to the same street.'),
      p('لذلك نخطّط لبناء عربة صغيرة تتحرك على مسار تجريبي، وتتعرف على الحفر والمطبات باستخدام الحساسات، ثم تلتقط صوراً لها وتحدد موقعها لتظهر النتائج على خريطة.', 'We plan to build a small rover that drives along a test track, uses sensors to detect potholes and speed bumps, photographs them, records their location and shows the results on a map.'),
      { k: 'h4', t: ['كيف ستعمل العربة؟', 'How Will the Rover Work?'] },
      p('سيعتمد المشروع على مجموعة من المكونات الإلكترونية والبرمجية تعمل معاً:', 'The rover will combine several electronic and software components:'),
      { k: 'dots', items: [
        ['يقيس حساس MPU6050 التسارع ومعدل الدوران والاهتزازات التي تتعرض لها العربة أثناء الحركة.', 'Motion sensing: The MPU6050 measures acceleration and angular velocity. Its readings will help detect impacts and vibrations as the rover moves.'],
        ['يستقبل متحكم ESP32 البيانات ويعالجها، ويستخدم نموذج تصنيف للتمييز بين الطريق السليم والمطب والحفرة.', 'Data processing: The ESP32 will process sensor readings and run a classification model to distinguish between a smooth road surface, a speed bump and a pothole.'],
        ['عند رصد حفرة، تلتقط كاميرا ESP32-CAM صورة لها.', 'Image capture: When a pothole is detected, the ESP32-CAM will capture an image.'],
        ['يعدّ حساس IR دورات العجلة للمساعدة في تقدير المسافة التي قطعتها العربة على مسار الاختبار.', 'Distance measurement: An IR sensor will count wheel rotations to help estimate the distance travelled along the test track.'],
        ['تسجّل وحدة GPS (NEO-6M) إحداثيات الحفرة في التجارب الخارجية، وتُعرض على خريطة المشروع.', 'Location tracking: A GPS module (NEO-6M) will record the coordinates of detected potholes during outdoor tests, allowing them to be displayed on the project map.'],
      ] },
      p('بهذه الطريقة نريد بناء نموذج يجمع بين البرمجة والذكاء الاصطناعي والإلكترونيات، ويعرض كيف يمكن استخدام التقنية في التعامل مع مشكلة واقعية.', 'Our aim is to build a prototype that brings together programming, artificial intelligence and electronics to address a real-world problem.'),
      p('هذه المكونات خطتنا الأولى، وقد نعدّلها مع تقدم البحث والتجربة.', 'These are our initial component choices and may be adjusted as research and testing progress.'),
      { k: 'concept', t: ['تصور أولي لعربة الروبوت قبل التجميع', 'Concept illustration of the robot rover prior to assembly'] },
    ],
  },
  {
    id: 'proof',
    h: ['كيف يتقدّم عمل الطلاب؟', 'The Students’ Progress'],
    nav: ['ما أنجزناه', 'Progress'],
    blocks: [
      p('قبل إطلاق هذه الحملة، بدأت العمل مع طلاب مدرسة أوائل وقادة على تأسيس الفريق وتجهيز الطلاب للمشاركة. عقدنا أربعة لقاءات تدريبية ميدانية، مدة كل لقاء ثلاث ساعات، إضافة إلى لقاءين مع منظمي المسابقة ومتابعة أسبوعية عن بُعد.', 'Before launching this campaign, I began working with students from Awael wa Qada School to form the team and prepare for the competition. We held four in-person training sessions of three hours each and two meetings with the competition organisers, with weekly follow-up online.'),
      p('خلال هذه المرحلة استخدم الطلاب محاكي Tinkercad لتجربة الدوائر الإلكترونية وتشغيل المكونات افتراضياً. كما بنوا محاكاة لسيارة تتوقف عند مرور المشاة، وجرّبوا تدريب نموذج ذكاء اصطناعي على التمييز بين خمس فئات: طريق خالٍ، قف، بطيء، ضوء أحمر، وضوء أخضر.', 'During this stage, the students used Tinkercad to simulate circuits and test electronic components virtually. They also built a simulation of a car that stops for pedestrians, and experimented with training an AI model to recognise five categories: clear road, stop, slow, red light and green light.'),
      p('كانت هذه التجارب تمهيداً لفهم المكونات وطريقة عملها قبل الانتقال إلى بناء عربة الروبوت.', 'These introductory exercises helped the students understand how the components work before moving on to building the robot rover.'),
      { k: 'sessions' },
      p('وبين 5 نوفمبر و2 ديسمبر، أرسل الطلاب 34 مقطعاً مصوراً وتسجيلات صوتية توثّق تجاربهم وما أنجزوه بأنفسهم. وهذه بعض المحطات من عملهم:', 'Between 5 November and 2 December, the students sent 34 video clips and audio recordings documenting their experiments and progress. Here are some of the milestones:'),
      { k: 'road' },
      { k: 'h4', t: ['17 ديسمبر · من شوارع غزة', '17 December · On the streets of Gaza'] },
      p('بعد تجارب المحاكاة، خرج الطلاب لتصوير الطرق في غزة. في اللقطة الأولى نرى الشارع بعد المطر، وفي الثانية تظهر حوافّ حفرة ملأتها المياه بجوار غطاء منهل.', 'After working on simulations, the students went out to document roads in Gaza. One frame shows a street after the rain. Another shows a water-filled pothole beside a manhole cover.'),
      { k: 'gallery', layout: 'field', t: ['لقطتان من تصوير الفريق الميداني', 'Two frames from the team’s field recordings'], photos: [
        { file: 'street.jpg', alt: ['مياه متجمّعة في شارع بغزة', 'Standing water on a street in Gaza'] },
        { file: 'pothole.jpg', alt: ['حفرة مملوءة بالمياه بجانب غطاء منهل', 'A water-filled pothole beside a manhole cover'] },
      ] },
      p('جمعنا من التصوير الميداني 1,084 صورة ولقطة فيديو، بينها لقطات متتابعة للمكان نفسه. وحتى 26 ديسمبر، صنّفنا 390 منها استعداداً لتدريب النموذج.', 'Our field collection contains 1,084 photos and video frames, including consecutive views of the same location. By 26 December, we had labelled 390 of them in preparation for training the model.'),
      { k: 'gallery', layout: 'folder', t: ['لقطة شاشة لمجلّد يضمّ 24 صورة مختارة من المجموعة الميدانية', 'A folder of 24 images selected from our field collection'], photos: [
        { file: 'field-folder.png', alt: ['مصغّرات صور الطرق وأسماء ملفاتها في مستكشف الملفات', 'Road image thumbnails and filenames in Windows File Explorer'] },
      ] },
      { k: 'h4', t: ['25 ديسمبر · تصميم المدينة المصغّرة', '25 December · Designing the model city'] },
      { k: 'gallery', layout: 'city', t: ['ثلاث محاولات لتصميم المدينة، من النموذج الأول إلى تخطيط الشوارع في Tinkercad.', 'Three versions of the model city, from the first sketch to the street layout in Tinkercad.'], photos: [
        { file: 'first.png', alt: ['محاولة مبكرة في Tinkercad تضم بيوتاً وسيارات', 'An early Tinkercad model with houses and cars'] },
        { file: 'track.png', alt: ['مخطّط رقمي لشوارع مدينة الاختبار', 'Digital street layout for the model city'] },
        { file: 'tinkercad-streets.png', alt: ['تصميم شوارع المدينة في Tinkercad مع دوّار وممر للمشاة', 'Street layout in Tinkercad with a roundabout and a pedestrian crossing'] },
      ] },
      { k: 'h4', t: ['26 ديسمبر · أين وصلنا؟', '26 December · Work in progress'] },
      { k: 'table', head: [['المرحلة', 'Stage'], ['تقدّم الفريق', 'Team progress']], rows: [
        [['الإلكترونيات', 'Electronics'], ['انتقل الطلاب من المحاكاة إلى تشغيل مصابيح ومحرك في تجارب أولية.', 'After practising in a simulator, the students have lit LEDs and run a motor in their first hands-on exercises.']],
        [['صور الطرق', 'Road imagery'], ['يواصل طالبان تصوير الطرق في غزة، ويبحث زميلهما عن مجموعات صور إضافية لتدريب النموذج.', 'Two students are documenting roads in Gaza while their teammate looks for additional image collections for training the model.']],
        [['المدينة المصغّرة', 'Model city'], ['بدأ أحد الطلاب ببناء بيوت المجسّم وهياكله بالتوازي مع تصميم الشوارع على الحاسوب.', 'One student has started building miniature houses and other structures while the team works on the digital street layout.']],
        [['العربة', 'Rover'], ['ما زلنا بحاجة إلى القطع لتجميع العربة واختبارها على المسار.', 'We still need the components to assemble the rover and test it on the track.']],
      ] },
      p('أوزع العمل بين الطلاب بحسب المهارات التي نعمل على تطويرها لديهم. أتابع مع مجد البرمجة ومنطق التحكم، ومع البراء قراءة بيانات الحساسات ومقارنة نتائج التجارب، ومع علي الهيكل والمحركات وطريقة تثبيت المكونات.', 'I divide the work among the students according to the skills we are developing. I work with Majd on programming and control logic, with Al-Baraa on recording sensor readings and comparing results, and with Ali on the chassis, motor installation and component assembly.'),
      p('ولا تقتصر مهمة كل طالب على جزء واحد؛ بل نحرص على تبادل المهام حتى يتعرف الجميع على أجزاء المشروع ويفهموا طريقة عمله.', 'We also rotate tasks so that each student gets the opportunity to work on different parts of the project and understand how the system works as a whole.'),
      { k: 'h4', t: ['30 ديسمبر 2026 · مراجعة وتحديث', '30 December 2026 · Review update'] },
      { k: 'subnote', t: ['توثّق هذه المراجعة تحديثين منفصلين جرت مراجعتهما في 30 ديسمبر 2026؛ وهو تاريخ المراجعة لا تاريخ تنفيذ التمرين أو التقاط الصور الميدانية.', 'This update records two separate items reviewed on 30 December 2026. That date is the review date, not when the wiring exercise was built or when the street photos were captured.'] },
      p('نفّذ الطلاب تمريناً افتراضياً لتوصيل شاشة LCD مع لوحة Arduino Uno ولوحات التجارب ومقاومة متغيرة داخل محاكي Tinkercad. توثّق اللقطة توصيل الدائرة والأطراف في المحاكي فقط، من دون تشغيل الشاشة أو عرض مخرجات عليها.', 'The students worked through a virtual wiring exercise connecting an LCD screen to an Arduino Uno, breadboards and a potentiometer in the Tinkercad simulator. The capture documents the circuit wiring in the simulator only, without claiming the display was powered on or showing output.', ['تمرين الطلاب في محاكي Tinkercad (توصيل شاشة LCD):', 'Students’ Tinkercad exercise (LCD wiring):']),
      { k: 'gallery', layout: 'lcd', t: ['تمرين الطلاب لتوصيل شاشة LCD مع Arduino Uno في محاكي Tinkercad (توصيل الدائرة فقط، من دون تشغيل الشاشة).', 'Students’ virtual wiring exercise connecting an LCD screen to an Arduino Uno in Tinkercad (circuit wiring only; the screen is not shown running).'], photos: [
        { file: 'tinkercad-lcd.jpg', alt: ['تمرين الطلاب لتوصيل شاشة LCD مع لوحة Arduino Uno داخل محاكي Tinkercad', 'Students’ virtual wiring of an LCD screen with an Arduino Uno in the Tinkercad simulator'] },
      ] },
      { k: 'sep' },
      p('بشكل منفصل عن تمرين الطلاب، أجريتُ تجربة أولية لنموذج رصد الحفر على الحاسوب المحمول تحضيراً للعمل معهم، وليس على عربة الروبوت. استُخدمت في التجربة صورٌ التقطها الفريق من شوارع غزة يوم 17 ديسمبر. النسب الظاهرة على اللقطتين تمثّل ثقة النموذج في كل لقطة على حدة، ولا تعبّر عن دقته الإجمالية.', 'Separately from the students’ exercise, I ran an initial pothole-detection test on a laptop to prepare for working with them — not on the robot rover. The test ran on road photos the team captured in Gaza on 17 December. The percentages shown on the frames represent the model’s confidence on each individual frame, not its overall accuracy.', ['تجربة منفصلة للمدرب على الحاسوب المحمول (تحضيراً للطلاب):', 'Separate coach test on a laptop (preparing for the students):']),
      { k: 'gallery', layout: 'eval', t: ['تجربة المدرب على الحاسوب المحمول باستخدام صور الفريق بغزة (17 ديسمبر)، وليس على العربة. النسب المئوية هي درجة ثقة النموذج في كل لقطة، وليست دقة النموذج الكلية.', 'Coach’s laptop test on the team’s 17 December Gaza street photos, not on the rover. Percentages show the model’s per-frame confidence, not overall model accuracy.'], photos: [
        {
          file: 'laptop-test-01.jpg',
          alt: ['لقطة 01 من صور غزة يوم 17 ديسمبر: حدّد النموذج حفرة بجانب غطاء المنهل بثقة 61%', 'Frame 01 from 17 December Gaza photos: model detected a pothole beside the manhole cover at 61% confidence'],
          note: ['لقطة 01: حدّد حفرة بجانب غطاء المنهل — ثقة النموذج لهذه اللقطة 61%', 'Frame 01: Detected a pothole beside the manhole cover — 61% model confidence on this frame'],
        },
        {
          file: 'laptop-test-06.jpg',
          alt: ['لقطة 06 من صور غزة يوم 17 ديسمبر: أخطأ النموذج واعتبر غطاء المنهل حفرة بثقة 70%', 'Frame 06 from 17 December Gaza photos: model misclassified a manhole cover as a pothole at 70% confidence'],
          note: ['لقطة 06: أخطأ واعتبر غطاء المنهل حفرة — ثقة النموذج لهذه اللقطة 70%', 'Frame 06: Misclassified a manhole cover as a pothole — 70% model confidence on this frame'],
        },
      ] },
      { k: 'h4', t: ['خطة العمل حتى التسليم', 'Our plan for the months ahead'] },
      { k: 'table', head: [['الفترة', 'Period'], ['ما نعمل على إنجازه', 'Planned work']], rows: [
        [['ديسمبر 2026', 'December 2026'], ['جمع صور الطرق وتصنيفها وتصميم المدينة وتجربة المكوّنات المتاحة', 'Collect and label road images, design the model city and work with the available components']],
        [['يناير 2027', 'January 2027'], ['تجميع هيكل العربة وتشغيل المحركات واختبار الحساسات', 'Assemble the chassis, run the motors and test the sensors']],
        [['فبراير 2027', 'February 2027'], ['تدريب نموذج تصنيف الحفر وربط الكاميرا بالخريطة واختبار العربة', 'Train the pothole classification model, link the camera to the map and test the rover']],
        [['18 فبراير – 17 مارس 2027', '18 Feb – 17 Mar 2027'], ['استكمال الاختبارات وتصوير العرض التجريبي وإعداد الملف التقني وتسليم المشروع', 'Complete testing, film the demonstration, prepare the technical file and submit the project']],
      ] },
      p('الجدول مرن بفارق أيام بحسب توفر القطع في غزة.', 'The schedule is flexible by a few days depending on component availability in Gaza.'),
    ],
  },
  {
    id: 'budget',
    h: ['كم نحتاج لإكمال المشروع؟', 'How Much Do We Need to Complete the Project?'],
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
      p('أنا أنس الأشقر، طالب هندسة أنظمة الحاسوب في جامعة الأزهر بغزة، وخريج مدرسة عرفات للموهوبين. أعمل على تطوير البرمجيات والأنظمة الجيومكانية، وأهتم بالذكاء الاصطناعي والأنظمة المدمجة، وأتولى تدريب فريق «نبراس» والإشراف التقني على المشروع ومتابعة مصروفاته.', 'I am Anas Al-Ashqar, a Computer Systems Engineering student at Al-Azhar University in Gaza and a graduate of Arafat School for the Gifted. I work on software and geospatial systems, with a focus on artificial intelligence and embedded systems, and I coach Team Nibras, provide technical supervision and oversee the project’s expenses.'),
      p('أدرّب فرقاً طلابية في غزة على البرمجة والروبوتات، وشاركت في مشاريع تقنية محلية ودولية من بينها المركز الثاني دولياً في مسابقة التقنيات الجغرافية لإعمار غزة. ومن أبرز محطات التدريب والمشاريع:', 'I train student teams in Gaza in programming and robotics, and have worked on local and international technology projects, including placing second internationally in Geospatial Technologies for Gaza’s Reconstruction. Selected coaching and project milestones:'),
      { k: 'wins' },
      { k: 'money' },
      { k: 'h4', t: ['كيف سنطلعكم على تقدم المشروع؟', 'How We Will Keep Supporters Updated'] },
      p('أعرف أن من يساهم في هذه الحملة يريد أن يعرف أين ذهب تبرعه وما الذي تحقق بفضله. لذلك سأحرص على مشاركة التحديثات والمستندات المتعلقة بالمشروع طوال فترة العمل.', 'Anyone who contributes deserves to know where their money went and what it made possible. I will share updates and documents throughout the project.'),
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
  title: ['الطلاب بدأوا العمل،', 'The Students Have Taken Their First Steps.'] as L,
  em: ['ونحتاج الآن إلى مساعدتكم لإكمال المشروع', 'Now They Need the Tools to Build the Rover.'] as L,
  text: ['أنجز مجد والبراء وعلي خطواتهم الأولى في البرمجة والإلكترونيات، وتعلموا كيف ينفذون التجارب ويعملون معاً. والآن نريد أن نساعدهم على الانتقال إلى مرحلة بناء العربة واختبارها فعلياً.\n\nنحتاج إلى 1,790 دولاراً لتوفير القطع وأدوات التدريب وتغطية تكاليف العمل حتى موعد تسليم المشروع في مارس 2027.\n\nإذا استطعت المساهمة، فستساعدنا على توفير ما يحتاجه الطلاب لإكمال عملهم. وإن لم تتمكن من التبرع، فإن مشاركة هذه الصفحة مع أصدقائك أو المهتمين بالتقنية قد تساعدنا في الوصول إلى من يستطيع دعم المشروع.', 'Majd, Al-Baraa and Ali have taken their first steps in programming and electronics. They have learned to conduct experiments and work as a team. The next step is to build and test the rover itself.\n\nWe are raising $1,790 to purchase the components and training equipment and to cover running costs up to the project submission deadline in March 2027.\n\nIf you can contribute, you will help provide the tools the students need to complete their project. If you cannot donate, sharing this page with friends, engineers or people working in technology may help us reach someone who can support the team.'] as L,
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

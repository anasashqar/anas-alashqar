/**
 * قصة فريق نبراس كاملة. النص العربي هو نص أنس الأصلي، مع تحديث الميزانية ومكوّنات العربة
 * وإضافة «أين وصلنا» و«من يقود المبادرة» من ملف الدعم.
 */
export type L = [ar: string, en: string];

export type Block =
  | { k: 'h'; id: string; t: L }
  | { k: 'p'; t: L }
  | { k: 'strong'; t: L }
  | { k: 'mark'; t: L }
  | { k: 'ul'; items: L[] }
  | { k: 'table'; head: [L, L]; rows: [L, L][]; total?: [L, L] }
  | { k: 'member'; icon: 'code' | 'radar' | 'tool'; name: L; role: L; t: L }
  | { k: 'road' }
  | { k: 'concept' }
  | { k: 'wins' };

const h = (id: string, ar: string, en: string): Block => ({ k: 'h', id, t: [ar, en] });
const p = (ar: string, en: string): Block => ({ k: 'p', t: [ar, en] });
const strong = (ar: string, en: string): Block => ({ k: 'strong', t: [ar, en] });
const mark = (ar: string, en: string): Block => ({ k: 'mark', t: [ar, en] });

export const TITLE: L = ['ساعدوا ثلاثة طلاب من غزة على بناء روبوتهم الأول', 'Help three students in Gaza build their first robot'];

export const STORY: Block[] = [
  mark('لا نجمع المال لشراء روبوت جاهز، بل لنمنح ثلاثة طلاب فرصة تصميم روبوتهم وبرمجته واختباره بأيديهم.', 'We are not raising money to buy a ready-made robot. We are raising it so three students can design, program and test their own.'),
  p('في غزة، قد تبدو فكرة تعليم ثلاثة طلاب في المرحلة الإعدادية كيفية بناء روبوت أمرًا صغيرًا أمام حجم التحديات. لكنها بالنسبة إلينا قد تكون بداية لشيء أكبر: أن يكتشف هؤلاء الطلاب قدرتهم على فهم التكنولوجيا وصناعتها، لا الاكتفاء باستخدامها.', 'In Gaza, teaching three middle-school students to build a robot may look small against everything else. For us it can be the start of something bigger: that these students discover they can understand and make technology, not only use it.'),
  p('لا ينبغي أن ينتظر اكتشاف الشغف بالهندسة حتى يصل الطالب إلى الجامعة، ولا أن تكون فرصة التعلم العملي حكرًا على من تتوفر لديهم المختبرات والمعدات.', 'A passion for engineering should not have to wait for university, and hands-on learning should not belong only to those who have labs and equipment.'),
  p('نريد أن نمنح ثلاثة طلاب فرصة حقيقية للتجربة، والخطأ، وإعادة المحاولة، وأن يصلوا إلى مرحلة يستطيعون فيها الوقوف أمام الآخرين وشرح شيء صنعوه وفهموا طريقة عمله.', 'We want to give three students a real chance to try, fail and try again, until they can stand in front of others and explain something they made and understand.'),

  h('idea', 'من أين بدأت الفكرة؟', 'Where did the idea start?'),
  p('أنا أنس يوسف الأشقر، طالب جامعي من غزة، وأعمل على تأسيس مبادرة تعليمية صغيرة مع فريق «نبراس»، هدفها تدريب ثلاثة طلاب من الصف الثامن في مدرسة أوائل وقادة على أساسيات الإلكترونيات والبرمجة والروبوتات من خلال التعلم التطبيقي.', 'I am Anas Yousef Al-Ashqar, a university student from Gaza. With Team Nibras I am building a small educational initiative that trains three eighth graders at Awael wa Qada School in electronics, programming and robotics through hands-on learning.'),
  p('لم أبدأ المبادرة بامتلاك مختبر متكامل أو معدات احترافية. بدأت بسؤال بسيط:', 'I did not start with a full lab or professional equipment. I started with a simple question:'),
  strong('هل يمكننا أن نصنع آلة تكتشف الحفر والعوائق في الطريق، ثم تبلّغ بنفسها عن مكانها؟', 'Can we make a machine that finds potholes and obstacles on the road, then reports their location by itself?'),
  p('من هذا السؤال جاءت فكرة مشروعنا الأول: بناء روبوت صغير قادر على مراقبة حالة الطريق، واكتشاف الحفر والعوائق، والإبلاغ عنها تلقائيًا.', 'That question became our first project: a small robot that watches the state of the road, detects potholes and obstacles, and reports them automatically.'),
  p('لكن هدفنا يتجاوز تشغيل الروبوت. نريد أن يفهم الطلاب كيف تعمل مكوناته، وكيف تتفاعل معًا، ولماذا يتخذ الروبوت قرارًا معينًا، وكيف يمكنهم تعديل تصميمه وبرمجته عندما لا تعمل الأشياء كما توقعوا.', 'Our goal goes beyond making the robot run. We want the students to understand how its parts work together, why it takes a given decision, and how to change its design and code when things do not behave as expected.'),

  h('team', 'تعرّفوا إلى فريق نبراس', 'Meet Team Nibras'),
  p('يتكون الفريق من ثلاثة طلاب، لكل منهم اهتمام مختلف، ونريد أن يكون لكل واحد منهم دور حقيقي في بناء المشروع.', 'The team is three students with different interests, and we want each of them to have a real role in building the project.'),
  { k: 'member', icon: 'code', name: ['مجد', 'Majd'], role: ['البرمجة والتحكم', 'Programming and control'], t: ['يميل مجد إلى التفكير المنطقي، ويهتم بكيفية تحويل التعليمات البرمجية إلى قرارات تتحكم في حركة الروبوت. يعمل على تعلم برمجة لوحة Arduino وفهم الشروط والتعليمات التي توجه المحركات.', 'Majd leans toward logical thinking and likes seeing code turn into decisions that move the robot. He is learning to program the Arduino board and the conditions that drive the motors.'] },
  { k: 'member', icon: 'radar', name: ['البراء', 'Al-Baraa'], role: ['الحساسات والتجارب', 'Sensors and testing'], t: ['يهتم البراء بفهم ما يحدث داخل الدائرة الإلكترونية. يحب تسجيل نتائج التجارب ومقارنة القراءات، ويسعى إلى فهم العلاقة بين ما يستشعره الروبوت وما يفعله استجابة لذلك.', 'Al-Baraa wants to understand what happens inside a circuit. He likes recording results and comparing readings, and linking what the robot senses to what it does in response.'] },
  { k: 'member', icon: 'tool', name: ['علي', 'Ali'], role: ['التركيب والتصميم', 'Assembly and design'], t: ['يجد علي متعته في العمل العملي. يهتم بتركيب الهيكل والمحركات والعجلات، وتجربة طرق مختلفة لتثبيت المكونات حتى يصبح النموذج قادرًا على الحركة بصورة مستقرة.', 'Ali enjoys practical work: assembling the chassis, motors and wheels, and trying different ways to fix the parts until the model moves steadily.'] },
  p('لن نحصر أي طالب في مهمة واحدة. سنعمل على تدوير الأدوار بينهم، حتى يستطيع كل واحد منهم فهم المشروع كاملًا، والمشاركة في شرحه والدفاع عن اختياراته الفنية.', 'No student will be locked into one task. Roles will rotate so each can understand the whole project, help explain it and defend its technical choices.'),

  h('build', 'ماذا نريد أن نصنع؟', 'What do we want to build?'),
  p('نعمل على تطوير روبوت تعليمي صغير قادر على اكتشاف الحفر والعوائق في الطريق والإبلاغ عنها بصورة تلقائية.', 'We are developing a small educational robot that detects potholes and obstacles on the road and reports them automatically.'),
  p('تمرّ العربة على مسار فيه مطب وحفر، فيصنّف حساس الاهتزاز كل صدمة إلى طريق عادي أو مطب أو حفرة بالذكاء الاصطناعي، وتلتقط كاميرا مائلة صورة الحفرة، ثم تظهر على خريطة في لوحة بيانات فورًا.', 'The rover drives a track with a speed bump and potholes. An AI model uses the motion sensor to label every jolt as road, bump or pothole, a tilted camera photographs the pothole, and it appears at once on a dashboard map.'),
  { k: 'concept' },
  p('سيعتمد النموذج على المكونات التالية:', 'The model relies on these parts:'),
  { k: 'ul', items: [
    ['متحكم ESP32 للتحكم والبرمجة.', 'An ESP32 controller.'],
    ['حساس اهتزاز MPU6050 لقراءة الصدمات.', 'An MPU6050 motion sensor to read jolts.'],
    ['كاميرا ESP32-CAM لتصوير الحفرة.', 'An ESP32-CAM to photograph the pothole.'],
    ['حساس IR أو عدّاد دورات لتحديد الموضع.', 'An IR sensor or wheel counter for position.'],
    ['هيكل بعجلات ومحركين، قابل للتعديل.', 'An adjustable chassis with two motors.'],
    ['بطارية ومكونات توصيل وحماية.', 'A battery, wiring and protection parts.'],
    ['لوحة بيانات تعرض الحفر على خريطة.', 'A dashboard that shows potholes on a map.'],
  ] },
  p('سنبدأ بفهم الدوائر الكهربائية واختبار المكونات بصورة منفصلة، ثم ننتقل إلى دمج الحساسات والمحركات والبرنامج في نموذج واحد.', 'We start by understanding circuits and testing each part on its own, then bring sensors, motors and code together in one model.'),
  p('بعد ذلك، سنعمل على إنشاء مسار اختباري يحتوي على حفر وعوائق متعددة، ونختبر قدرة الروبوت على اكتشافها وتحديد مكانها، ونوثق الأخطاء والتحسينات التي نجريها.', 'After that we build a test track with several potholes and obstacles, test how well the robot finds and locates them, and document every mistake and improvement.'),
  p('ما نريده ليس مجرد مقطع يظهر الروبوت وهو يتحرك، بل مشروع يستطيع الطلاب شرحه والإجابة عن سؤال مهم:', 'What we want is not a clip of a robot moving, but a project the students can explain, answering one important question:'),
  mark('كيف عرف الروبوت أن هناك خللًا في الطريق؟', 'How did the robot know something was wrong with the road?'),

  h('progress', 'أين وصلنا', 'Where we are'),
  strong('التدريب قائم منذ أسابيع، وسنكمله مهما كانت الظروف. دعمكم هو ما يحوّله إلى عربة حقيقية.', 'Training has been running for weeks and we will see it through. Your support is what turns it into a real rover.'),
  p('بدأنا من الصفر، وأنجزنا ثلاثة لقاءات تأسيسية بنظام لقاء أسبوعي وجاهي ومتابعة عن بُعد، وبنينا مع الطلاب نموذج ذكاء اصطناعي لتصنيف خمس فئات من إشارات المرور ومحاكاة للسيارة ذاتية القيادة.', 'We began from zero and held three foundation sessions, one in person each week with follow-up at a distance. With the students we built an AI model that sorts five kinds of traffic signs, and a self-driving car simulation.'),
  p('وبين 5 نوفمبر و2 ديسمبر أرسل الطلاب 34 مشاركة مصورة وصوتية. من محطاتها:', 'Between 5 November and 2 December the students sent 34 video and audio submissions. Some milestones:'),
  { k: 'road' },

  h('plan', 'كيف سنعمل؟ خطة تدريبية من ستة أسابيع', 'How we will work: a six-week training plan'),
  p('وضعنا خطة أولية تقود الطلاب تدريجيًا من المبادئ الأساسية إلى بناء النموذج واختباره:', 'We drew up a first plan that takes the students step by step from basics to building and testing the model:'),
  { k: 'table', head: [['الأسبوع', 'Week'], ['العمل المستهدف', 'Target work']], rows: [
    [['الأول', 'One'], ['الدوائر الكهربائية ومبادئ الإلكترونيات', 'Electric circuits and electronics basics']],
    [['الثاني', 'Two'], ['المحركات والتحكم في الحركة', 'Motors and motion control']],
    [['الثالث', 'Three'], ['الحساسات وقراءة المسافات', 'Sensors and reading distances']],
    [['الرابع', 'Four'], ['برمجة Arduino وربط المكونات', 'Arduino programming and wiring parts together']],
    [['الخامس', 'Five'], ['تجميع الروبوت واختباره ومعالجة الأخطاء', 'Assembling, testing and fixing the robot']],
    [['السادس', 'Six'], ['تحسين النموذج والعرض التجريبي والتوثيق', 'Refining, demonstrating and documenting']],
  ] },
  p('سيكون لكل طالب دفتر هندسي خاص يسجل فيه الرسومات والتوصيلات ونتائج التجارب والمشكلات التي واجهها.', 'Each student keeps an engineering notebook for sketches, wiring, results and problems met.'),
  p('كما سنعد ملفًا تقنيًا مشتركًا يضم مخططات الدوائر، وقائمة المكونات، وأكواد البرمجة، وصور مراحل التصنيع.', 'We also keep a shared technical file with circuit diagrams, parts list, code and build photos.'),
  p('ونطمح إلى الاستعانة بمهندس إلكترونيات متطوع لمراجعة التصميم وتقديم ملاحظات فنية للفريق، إلى جانب تنظيم عرض تجريبي يشرح فيه الطلاب ما تعلموه وما استطاعوا بناءه.', 'We hope a volunteer electronics engineer will review the design, and we plan a demo where the students explain what they learned and built.'),
  p('هذه خطة تدريبية مستهدفة، وقد يتغير توقيت بعض مراحلها تبعًا لتوافر المعدات وظروف التدريب في غزة. وموعد التسليم النهائي للمسابقة بين فبراير ومارس 2027.', 'This is a target plan; timing may shift with equipment and conditions in Gaza. Final competition submission is between February and March 2027.'),

  h('contest', 'لماذا نطمح إلى المشاركة في مسابقة تحدي علوم المستقبل؟', 'Why the Future Science Challenge?'),
  p('بالنسبة إلينا، المسابقة ليست مجرد رحلة أو ميدالية.', 'To us the competition is not just a trip or a medal.'),
  p('إنها فرصة لاختبار ما تعلمه الطلاب أمام تحدٍ مختلف، والتعرف إلى تجارب فرق أخرى، واكتشاف ما يحتاجون إلى تطويره.', 'It is a chance to test what the students learned against a new challenge, meet other teams and find what they need to improve.'),
  p('نطمح إلى تجهيز الفريق للمشاركة في الموسم السادس من مسابقة «تحدي علوم المستقبل»، التي تنظمها مؤسسة حمدان بن راشد آل مكتوم للعلوم الطبية والتربوية، ضمن محور التنقل والسير «الطريق الأذكى».', 'We aim to prepare the team for season six of the Future Science Challenge, run by the Hamdan bin Rashid Al Maktoum Foundation for Medical and Educational Sciences, in the mobility track “The Smarter Road”.'),
  p('ندرك أن المشاركة تتطلب ترتيبات إضافية، تشمل استيفاء شروط المسابقة وتجهيز التوثيق والفيديو، وهي أمور ما زلنا نعمل عليها.', 'We know entering takes more arrangements, such as meeting the rules and preparing documentation and video, which we are still working on.'),
  p('لذلك، فإن هدف التمويل الحالي ليس تغطية رحلة أو رسوم مشاركة، بل توفير التدريب والمكونات وبناء النموذج الأولي الذي يمكن أن يشكل أساسًا لهذه الخطوة المستقبلية.', 'So the current goal is not a trip or entry fees. It is training, parts and a first prototype that can carry that next step.'),
  p('لن نجعل الفوز شرطًا لنجاح التجربة. بالنسبة إلينا، أن يصل الطلاب إلى مستوى يستطيعون فيه عرض تصميمهم وشرح آلية الاستشعار والتحكم والإجابة عن الأسئلة الفنية، هو إنجاز نعمل من أجله.', 'Winning is not our condition for success. Students who can present their design, explain sensing and control, and answer technical questions are the achievement we work for.'),

  h('budget', 'ما الذي نحتاج إلى تمويله؟', 'What needs funding?'),
  p('حتى الآن، تعتمد المبادرة على إمكانات تدريبية محدودة. ونحتاج إلى توفير أدوات ومكونات تسمح للطلاب بالتوصيل والتجريب والبرمجة بأنفسهم، بدل الاكتفاء بمشاهدة المدرب وهو ينفذ التجارب أمامهم.', 'So far the initiative runs on very limited means. We need tools and parts that let the students wire, experiment and program themselves instead of watching the coach do it.'),
  p('وقد فقدتُ أدواتي السابقة، وأسعار القطع الإلكترونية في غزة ارتفعت بشدة، وهذا ما يقف أمام الاستمرار في العمل على نموذج حقيقي.', 'I have lost my earlier tools, and electronics prices in Gaza have risen sharply. That is what stands between us and a real prototype.'),
  p('لهذا نطلق مرحلة التمويل الأولى بهدف جمع 3,000 دولار لتجهيز التدريب وبناء النموذج الأولي.', 'So we are opening a first funding round of $3,000 to equip the training and build the first prototype.'),
  { k: 'table', head: [['الاحتياج', 'Need'], ['التكلفة', 'Cost']], rows: [
    [['قطع إلكترونية ومختبر، رصدنا 28 بنداً من سوق غزة بقيمة ₪6,610', 'Electronics and lab: 28 items quoted in the Gaza market, ₪6,610'], ['$2,060', '$2,060']],
    [['قطع عربة الحفر: ESP32 وMPU6050 وESP32-CAM والهيكل والمسار (تقدير)', 'Rover parts: ESP32, MPU6050, ESP32-CAM, chassis and track (estimate)'], ['$400', '$400']],
    [['اللقاءات والتشغيل حتى التسليم: مواصلات وإنترنت وشحن كهرباء وتوثيق (تقدير)', 'Sessions and running costs to submission: transport, internet, charging, documentation (estimate)'], ['$390', '$390']],
    [['رسوم الدفع والتحويل وفرق الصرف (تقدير)', 'Payment, transfer and exchange fees (estimate)'], ['$150', '$150']],
  ], total: [['الإجمالي', 'Total'], ['$3,000', '$3,000']] },
  p('هذه ميزانية تقديرية أولية وليست عروض أسعار نهائية. سنعمل على التحقق من توافر المكونات وأسعارها الفعلية وتكاليف توريدها قبل الشراء، وننشر أي تعديل ضروري على الميزانية بشفافية.', 'This is a first estimate, not final quotes. Before buying we check availability, real prices and delivery costs, and publish any necessary change openly.'),
  p('هذا التمويل مخصص للتدريب وبناء النموذج الأولي، ولا يشمل السفر أو الإقامة أو رسوم المشاركة في أي مسابقة.', 'The money is for training and the first prototype. It does not cover travel, lodging or any competition fee.'),
  p('نرحب بالمساهمات التي تغطي الميزانية كاملة أو تساعد في توفير جانب محدد منها، سواء كانت للمكونات الإلكترونية أو البناء والحركة أو أدوات القياس والاختبار.', 'We welcome gifts that cover the whole budget or one part of it: electronics, build and motion, or measuring and testing tools.'),

  h('coach', 'من يقود المبادرة', 'Who leads the initiative'),
  p('أنا أنس يوسف الأشقر، طالب هندسة أنظمة حاسوب بجامعة الأزهر بغزة، خريج مدرسة عرفات للموهوبين، وبدأت رحلتي مع الروبوت والإلكترونيات عام 2014. واليوم أنقل هذه الخبرة إلى مجد والبراء وعلي.', 'I am Anas Yousef Al-Ashqar, a computer systems engineering student at Al-Azhar University in Gaza and a graduate of Arafat School for the Gifted. I began with robotics and electronics in 2014, and now I am passing that on to Majd, Al-Baraa and Ali.'),
  { k: 'wins' },

  h('trust', 'كيف سنحافظ على ثقة الداعمين؟', 'How we keep your trust'),
  p('نعرف أن المتبرع لا ينبغي أن يكتفي بالوعود. لذلك نريد أن تكون هذه الحملة قابلة للمتابعة والمراجعة.', 'A donor should not have to rely on promises. We want this campaign to be followed and checked.'),
  p('سنلتزم بما يلي:', 'We commit to:'),
  { k: 'ul', items: [
    ['نشر تحديثات عند توفير المكونات، مع توضيح ما تم شراؤه وتكلفته.', 'Updates whenever parts arrive, showing what was bought and its cost.'],
    ['مشاركة صور ومقاطع من مراحل التدريب، بعد الحصول على موافقة أولياء أمور الطلاب.', 'Photos and clips from training, with the consent of the students’ parents.'],
    ['عرض تطور النموذج الأولي ومقارنته بمراحله السابقة.', 'Showing how the prototype develops from stage to stage.'],
    ['الاحتفاظ بالفواتير وقائمة المشتريات والملف التقني.', 'Keeping receipts, the purchase list and the technical file.'],
    ['تنظيم عرض تجريبي يشرح فيه الطلاب ما صنعوه وما تعلموه.', 'A demo where the students explain what they made and learned.'],
    ['نشر تقرير ختامي يوضح المساهمات والمصروفات والنتائج التي تحققت.', 'A final report of gifts, spending and results.'],
  ] },
  p('وإذا تعذر توفير بعض المكونات أو تغيرت ظروف تنفيذ المشروع، سنوضح ذلك للداعمين، ولن ننقل الأموال إلى غرض مختلف دون شفافية واتباع متطلبات المنصة المعمول بها.', 'If some parts cannot be sourced or circumstances change, we will say so, and no money moves to another purpose without openness and the platform’s rules.'),
  p('بخصوص استلام التبرعات: تواصلوا معنا عبر واتساب أو البريد، ونتفق على طريقة آمنة للإيصال قبل أي تحويل. وسنوضح للداعمين المبالغ المستلمة والمصروفات المرتبطة بالمشروع.', 'About receiving gifts: reach us on WhatsApp or email and we agree on a safe way to send them before any transfer. We will show backers what was received and spent.'),

  h('join', 'لماذا نطلب منكم الانضمام إلينا؟', 'Why join us?'),
  p('نحن لا نعد بأن يصبح هؤلاء الطلاب مهندسين مشهورين، ولا نعد بالفوز في أول مسابقة نشارك فيها.', 'We do not promise these students will become famous engineers, or win the first competition they enter.'),
  p('لكننا نؤمن أن لكل طالب الحق في فرصة يكتشف من خلالها قدراته، وأن تعلم الهندسة لا يبدأ بحفظ أسماء المكونات، بل بالسؤال والتجربة ومواجهة المشكلات ومحاولة حلها.', 'We do believe every student deserves a chance to find what they can do, and that engineering starts not with memorising part names but with asking, trying, meeting problems and solving them.'),
  p('قد تبدأ الرحلة بدائرة كهربائية صغيرة، أو محرك لا يعمل، أو حساس يعطي قراءة غير دقيقة. لكن وراء كل تجربة فرصة لتعلم التفكير والتحليل والتصميم والعمل الجماعي.', 'The journey may start with a small circuit, a motor that will not turn or a sensor that reads wrong. Behind each is a chance to learn thinking, analysis, design and teamwork.'),
  p('نريد أن نصل إلى يوم يقف فيه هؤلاء الطلاب أمام روبوت صنعوه بأيديهم، ويشرحون كيف صمموه، وما الأخطاء التي واجهوها، وكيف حاولوا تجاوزها.', 'We want the day these students stand beside a robot they made, and explain how they designed it, what went wrong and how they tried to get past it.'),
  p('لا نبحث عن تمويل لشراء صورة جميلة أو روبوت جاهز؛ نبحث عن فرصة تجعل الطلاب أصحاب المشروع، لا مجرد متفرجين عليه.', 'We are not after money for a nice picture or a ready-made robot. We want the students to own the project, not watch it.'),
  p('إذا كنت تؤمن بأن التعليم التقني استثمار في الإنسان، وأن اكتشاف الشغف بالهندسة لا ينبغي أن ينتظر حتى الجامعة، فنحن ندعوك لتكون شريكًا في بداية هذه التجربة.', 'If you believe technical education is an investment in people, and that a love of engineering should not wait for university, we invite you to be a partner at the start.'),
  p('قد تكون مساهمتك هي التي توفر أول حساس، أو تشغل أحد المحركات، أو تمنح الطلاب فرصة إعادة تجربة لم تنجح من المرة الأولى.', 'Your gift may buy the first sensor, run a motor, or let the students retry an experiment that failed the first time.'),
  mark('ثلاثة طلاب من غزة. مشروع يبدأ من الصفر. وفرصة نريد أن نبنيها بالتعلم والعمل.', 'Three students from Gaza. A project starting from zero. A chance we want to build through learning and work.'),
  strong('ساعدونا في إطلاق فريق نبراس، ولنمنح هؤلاء الطلاب فرصة صناعة التكنولوجيا بأيديهم.', 'Help us launch Team Nibras, and let these students make technology with their own hands.'),
];

export const WAFA =
  'https://www.wafa.ps/news/2026/10/4/%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9-%D9%81%D9%84%D8%B3%D8%B7%D9%8A%D9%86-%D8%AA%D8%AD%D8%B5%D8%AF-%D8%A7%D9%84%D9%85%D8%B1%D9%83%D8%B2-%D8%A7%D9%84%D8%A3%D9%88%D9%84-%D9%81%D9%8A-%D8%AC%D8%A7%D8%A6%D8%B2%D8%A9';

export const WINS: { y: string; t: L; link?: { t: L; url: string }; img?: string }[] = [
  { y: '2026', t: ['المركز الأول عربياً بجائزة سيداري للابتكار البيئي عن مشروع «نقاء»، من بين 237 مشروعاً من أكثر من 15 دولة عربية.', 'First in the Arab world at the CEDARE environmental innovation award for “Naqaa”, out of 237 projects from over 15 countries.'], link: { t: ['خبر وفا', 'WAFA'], url: WAFA }, img: '/media/gal-cedare-cert.webp' },
  { y: '2026', t: ['المركز الأول بهاكاثون البناء والإعمار من بين أكثر من 60 فريقاً، ثم المركز الثاني دولياً في التقنيات الجغرافية لإعمار غزة.', 'First at the reconstruction hackathon among more than 60 teams, then second internationally in geospatial tech for Gaza reconstruction.'], link: { t: ['صفحة الفائزين', 'Winners'], url: 'https://gazaspeaks.net/archive/winners' } },
  { y: '2025–26', t: ['الإشراف على فريق فاز بالمركز الثالث في هاكاثون غزة للشباب (Tech From Palestine).', 'Mentored the team that took third at the Gaza youth hackathon (Tech From Palestine).'], img: '/media/pol-tfp-medal.webp' },
  { y: '2022–23', t: ['الميدالية الفضية الدولية في مسار النقل بمعرض سريلانكا للمخترعين عن مشروع «السيارة الآمنة».', 'International silver medal, transport track, Sri Lanka inventors’ exhibition, for “The Safety Smart Car”.'], img: '/media/cert-srilanka-2022.webp' },
  { y: '2021', t: ['المركز الثاني عالمياً في مسابقة Codeavour للبرمجة والذكاء الاصطناعي والروبوت.', 'Second worldwide at Codeavour, a coding, AI and robotics competition.'], img: '/media/cert-codeavour-2022.webp' },
];

const M = '/media/support';
export const ROAD: { date: L; t: L; img: string }[] = [
  { date: ['8 نوفمبر', '8 Nov'], t: ['ضوء يشتعل بدائرة من صنعهم', 'A light from a circuit of their own'], img: `${M}/d-1108.webp` },
  { date: ['12 نوفمبر', '12 Nov'], t: ['تدريب نموذج ذكاء اصطناعي يميّز الصور', 'Training an AI model to tell images apart'], img: `${M}/ai-classifier.webp` },
  { date: ['14 نوفمبر', '14 Nov'], t: ['مجد يشغّل الأضواء بالأزرار', 'Majd switches lights with buttons'], img: `${M}/c-buttons.webp` },
  { date: ['19 نوفمبر', '19 Nov'], t: ['ضوء ملوّن يتغيّر بالكود', 'A colour light driven by code'], img: `${M}/d-1119.webp` },
  { date: ['22 نوفمبر', '22 Nov'], t: ['في المدرسة: سيارة تقف للمشاة على الشاشة', 'At school: an on-screen car that stops for people'], img: `${M}/sim.webp` },
  { date: ['29 نوفمبر', '29 Nov'], t: ['محرك يدور بضغطة زر', 'A motor turns at the press of a button'], img: `${M}/c-motor.webp` },
  { date: ['2 ديسمبر', '2 Dec'], t: ['قراءة الحساسات لحظة بلحظة', 'Reading sensors live'], img: `${M}/c-analog.webp` },
];

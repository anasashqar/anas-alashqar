import type { Block } from './story';

export const budget: Extract<Block, { k: 'table' | 'parts' }>[] = [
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
];

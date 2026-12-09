/** حقائق الحملة الثابتة. القيم التي تُستبدل عند الإطلاق في settings.ts */
export type L = [ar: string, en: string];

export const CAMPAIGN = {
  goal: 1790,
  /** أقل مبلغ يظهر عنده شريط التقدم */
  progressFrom: 300,
  team: ['فريق نبراس', 'Team Nibras'] as L,
  line: ['ثلاثة طلاب في غزة يستعدون لبناء عربة روبوت ترصد حفر الطرق', 'Three students in Gaza are preparing to build a pothole-detecting robot rover'] as L,
  sub: ['بدأوا التجارب، ويحتاجون الآن إلى القطع والأدوات.', 'They have started experimenting. Now they need components and tools.'] as L,
  /** باقات الأثر، محسوبة من بنود الميزانية */
  packages: [
    { v: 25, t: ['حساس', 'A sensor'] as L, long: ['مساهمة في توفير أحد الحساسات', 'Helps cover the cost of a sensor'] as L },
    { v: 75, t: ['أدوات وقطع', 'Tools and components'] as L, long: ['مساهمة في أدوات التدريب والقطع الإلكترونية', 'Helps provide training tools and electronic components'] as L },
    { v: 150, t: ['تشغيل اللقاءات', 'Training and running costs'] as L, long: ['مساهمة في تكاليف اللقاءات والتشغيل', 'Helps cover training and operating costs'] as L },
    { v: 400, t: ['قطع العربة', 'Rover components'] as L, long: ['مساهمة في توفير القطع الأساسية للعربة', 'Helps fund the core rover components'] as L },
  ],
};

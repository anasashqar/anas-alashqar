/** حقائق الحملة الثابتة. القيم التي تُستبدل عند الإطلاق في settings.ts */
export type L = [ar: string, en: string];

export const CAMPAIGN = {
  goal: 1790,
  /** أقل مبلغ يظهر عنده شريط التقدم */
  progressFrom: 300,
  team: ['فريق نبراس', 'Team Nibras'] as L,
  line: ['ثلاثة طلاب في غزة يستعدون لبناء عربة ترصد حفر الطرق', 'Three students in Gaza are getting ready to build a pothole rover'] as L,
  sub: ['بدأوا التجارب، ويحتاجون الآن إلى القطع والأدوات.', 'They have started experimenting. Now they need parts and tools.'] as L,
  /** باقات الأثر، محسوبة من بنود الميزانية */
  packages: [
    { v: 25, t: ['حساس', 'A sensor'] as L, long: ['مساهمة في توفير أحد الحساسات', 'Towards one of the sensors'] as L },
    { v: 75, t: ['أدوات وقطع', 'Tools and parts'] as L, long: ['مساهمة في أدوات التدريب والقطع الإلكترونية', 'Towards training tools and electronic parts'] as L },
    { v: 150, t: ['تشغيل اللقاءات', 'Running sessions'] as L, long: ['مساهمة في تكاليف اللقاءات والتشغيل', 'Towards session and running costs'] as L },
    { v: 400, t: ['قطع العربة', 'Rover parts'] as L, long: ['مساهمة في توفير القطع الأساسية للعربة', 'Towards the core rover parts'] as L },
  ],
};

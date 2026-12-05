/** حقائق الحملة الثابتة. القيم التي تُستبدل عند الإطلاق في settings.ts */
export type L = [ar: string, en: string];

export const CAMPAIGN = {
  goal: 1790,
  /** أقل مبلغ يظهر عنده شريط التقدم */
  progressFrom: 300,
  team: ['فريق نبراس', 'Team Nibras'] as L,
  line: ['ثلاثة طلاب في غزة يجهّزون عربة ذكية لمسابقة عربية', 'Three students in Gaza are preparing a smart rover for an Arab competition'] as L,
  sub: ['التدريب قطع شوطاً على الشاشة، والطاولة أمامنا فارغة.', 'Training has come far on screen. Our table is still empty.'] as L,
  /** باقات الأثر، محسوبة من بنود الميزانية */
  packages: [
    { v: 25, t: ['أول حساس حقيقي', 'A first real sensor'] as L },
    { v: 75, t: ['لوحة وحساس لطالب', 'A board and sensor'] as L },
    { v: 150, t: ['لقاءات شهر ونصف', 'Six weeks of sessions'] as L },
    { v: 400, t: ['العربة كلها', 'The whole rover'] as L },
  ],
};

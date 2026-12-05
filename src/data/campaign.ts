/** حقائق الحملة الثابتة. القيم التي تُستبدل عند الإطلاق في settings.ts */
export type L = [ar: string, en: string];

export const CAMPAIGN = {
  goal: 1790,
  /** أقل مبلغ يظهر عنده شريط التقدم */
  progressFrom: 300,
  team: ['فريق نبراس', 'Team Nibras'] as L,
  line: ['ثلاثة طلاب من غزة يطمحون إلى تحدي علوم المستقبل، وتنقصهم الأدوات', 'Three students in Gaza are aiming for the Future Science Challenge, and need tools'] as L,
  sub: ['هدف مجد والبراء وعلي تحدي علوم المستقبل، وما يمنعهم أدوات غير متوفرة وتدريب مكلف في غزة.', 'Majd, Al-Baraa and Ali are aiming for the Future Science Challenge. Missing tools and costly training in Gaza stand in the way.'] as L,
  /** باقات الأثر، محسوبة من بنود الميزانية */
  packages: [
    { v: 25, t: ['أسبوع لقاءات تقريباً', 'About a week of sessions'] as L },
    { v: 75, t: ['ثلاثة أسابيع لقاءات', 'About three weeks of sessions'] as L },
    { v: 150, t: ['نصف عدة طالب', 'Half of one student’s kit'] as L },
    { v: 400, t: ['قطع العربة والمسار', 'All rover and track parts'] as L },
  ],
};

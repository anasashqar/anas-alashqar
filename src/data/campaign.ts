/** حقائق الحملة الثابتة. القيم التي تُستبدل عند الإطلاق في settings.ts */
export type L = [ar: string, en: string];

export const CAMPAIGN = {
  goal: 1790,
  /** أقل مبلغ يظهر عنده شريط التقدم */
  progressFrom: 300,
  team: ['فريق نبراس', 'Team Nibras'] as L,
  line: ['ثلاثة طلاب من غزة ومدربهم في طريقهم إلى تحدي علوم المستقبل', 'Three students from Gaza and their coach, heading for the Future Science Challenge'] as L,
  sub: ['مجد والبراء وعلي ومدربهم أنس: طموحهم تحدي علوم المستقبل، وعائقهم قطع شحيحة ومكلفة.', 'Majd, Al-Baraa, Ali and their coach Anas aim for the Future Science Challenge. Scarce, costly parts stand in the way.'] as L,
  /** باقات الأثر، محسوبة من بنود الميزانية */
  packages: [
    { v: 25, t: ['أسبوع لقاءات تقريباً', 'About a week of sessions'] as L },
    { v: 75, t: ['ثلاثة أسابيع لقاءات', 'About three weeks of sessions'] as L },
    { v: 150, t: ['نصف عدة طالب', 'Half of one student’s kit'] as L },
    { v: 400, t: ['قطع العربة والمسار', 'All rover and track parts'] as L },
  ],
};

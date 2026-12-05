import type { L } from './campaign';
import { SETTINGS } from './settings';

/** سطر مستلم المال من بيانات الإعدادات. يستعمله الموقع بعد الإطلاق، ومولّد ملف الحملة */
export function moneyAtLaunch(): L {
  const { organizer: o, toGaza } = SETTINGS;
  return [
    `يستلم التبرعات ${o.name[0]} المقيم في ${o.country[0]} بصفته ${o.relation[0]}، ويحوّلها مباشرة لمشتريات الفريق في غزة عبر ${toGaza[0]}.`,
    `Donations are received by ${o.name[1]} in ${o.country[1]}, ${o.relation[1]}, and sent directly for the team’s purchases in Gaza by ${toGaza[1]}.`,
  ];
}

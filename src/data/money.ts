import type { L } from './campaign';
import { SETTINGS } from './settings';

/** سطر مستلم المال من بيانات الإعدادات. يستعمله الموقع بعد الإطلاق، ومولّد ملف الحملة */
export function moneyAtLaunch(): L {
  const { organizer: o, toGaza } = SETTINGS;
  return [`${o.name[0]} (${o.relation[0]}) من ${o.country[0]} يستلم التبرعات ويرسلها إلى غزة عبر ${toGaza[0]}.`, `${o.name[1]} (${o.relation[1]}) in ${o.country[1]} receives the gifts and sends them to Gaza by ${toGaza[1]}.`];
}

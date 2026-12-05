/**
 * ===== بيانات الإطلاق: هذا هو الملف الوحيد الذي تستبدل قيمه =====
 *
 * كل ما تحت علامة (تجريبي) قيم وهمية. استبدلها ببياناتك، ثم اجعل demo: false.
 * ما دامت demo: true لا يظهر المنظّم ولا رابط البطاقة ولا رقم الحساب في الموقع المنشور
 * (تظهر على جهازك فقط للمعاينة)، ويذهب التبرع إلى واتساب.
 */
import type { L } from './campaign';

export const SETTINGS = {
  demo: true,

  /** المبلغ المجموع فعلاً بالدولار. شريط التقدم يظهر وحده حين يبلغ 300 */
  raised: 0,

  /* (تجريبي) منظّم الحملة ومستلم المال */
  organizer: {
    name: ['سامر المثال', 'Sam Example'] as L,
    country: ['بلد تجريبي', 'Sample Country'] as L,
    relation: ['قريب المدرب', 'a relative of the coach'] as L,
  },

  /* (تجريبي) كيف يحوّل المنظّم المبلغ إلى غزة */
  toGaza: ['حوالة مصرفية', 'a bank transfer'] as L,

  /* (تجريبي) رابط الدفع بالبطاقة على منصة خارجية */
  cardUrl: 'https://example.com/team-nibras',

  /* (تجريبي) التحويل المباشر */
  transfer: {
    bank: ['مصرف تجريبي', 'Sample Bank'] as L,
    holder: 'SAM EXAMPLE',
    account: 'XX00 DEMO 0000 0000 0000',
  },

  /* حقيقي: رقم واتساب الذي تصله الإيصالات */
  receiptWhatsapp: '970592215136',

  /* حقيقي: رابط صفحة الحملة، يُستعمل في المشاركة */
  pageUrl: 'https://anas-alashqar.pages.dev/support',
};

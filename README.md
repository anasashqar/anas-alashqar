# أنس يوسف الأشقر — الأرشيف التوثيقي ومبادرة فريق تحدي علوم المستقبل

موقع شخصي وتوثيقي سريع مبني بـ **Vite + Preact + TypeScript** مستلهم بصرياً من التصميم الأرشيفي التحريري لـ `facesofpalestine.org`، مع تركيز خاص على ملف دعم فريق طلاب الصف الثامن من غزة المشاركين في **تحدي علوم المستقبل 2026–2027**.

## التشغيل المحلي
```bash
npm install
npm run dev
```

## البناء والنشر على Cloudflare Pages (عبر GitHub)
1. ارفع المجلد إلى مستودع GitHub جديد.
2. من لوحة **Cloudflare Pages** ← **Connect to Git** ← اختر المستودع:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. ملف الـ PDF التوثيقي مرفق في `public/dossier.pdf` للتحميل المباشر من الموقع، كما يمكن طباعة الصفحة كـ PDF من المتصفح (`@media print` مخصّص).

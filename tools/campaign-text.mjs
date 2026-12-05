// Builds the copy-ready campaign file from the same data as the site.
// Usage: npm run campaign-text -- "path/to/output.html"   (default: campaign-text.html)
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('..', import.meta.url));
const fonts = join(root, 'public/fonts');
const out = resolve(process.argv[2] ?? join(root, 'campaign-text.html'));

/* bundle a data module in memory and import it */
const load = async (name) => {
  const result = await build({ entryPoints: [join(root, `src/data/${name}.ts`)], bundle: true, format: 'esm', write: false, logLevel: 'error' });
  return import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`);
};
const { TITLE, INTRO, SECTIONS, ROAD, WINS } = await load('story');
const { CAMPAIGN } = await load('campaign');
const { SETTINGS } = await load('settings');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const money = (n) => `$${n.toLocaleString('en-US')}`;
const face = (family, file, weight, range) =>
  `@font-face{font-family:'${family}';font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync(join(fonts, file)).toString('base64')}) format('woff2')${range ? `;unicode-range:${range}` : ''}}`;
const AR = 'U+0600-06FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFC';
const LAT = 'U+0000-00FF,U+2000-206F';
const css = [
  face('Almarai', 'almarai-ar-400.woff2', 400, AR), face('Almarai', 'almarai-lat-400.woff2', 400, LAT),
  face('Almarai', 'almarai-ar-700.woff2', 700, AR), face('Almarai', 'almarai-lat-700.woff2', 700, LAT),
  face('Thmanyah Display', 'thmanyah-display-700.woff2', 700),
].join('\n');

const o = SETTINGS.organizer;
const ORGANIZER = [
  ['من يستلم المال', `ينظّم الحملة ${o.name[0]} (${o.relation[0]}) من ${o.country[0]}، ويحوّل المبلغ إلى غزة.`],
  ['Who receives the money', `This campaign is organized by ${o.name[1]} (${o.relation[1]}) in ${o.country[1]}, who sends the funds to Gaza.`],
];
const PACKS = ['ماذا تفعل مساهمتك', 'What your gift does'];
const CLOSE = ['ساعدوهم يصلوا إلى المسابقة. وإن لم تستطع التبرع، فمشاركتك للرابط تصنع الفرق.', 'Help them reach the competition. If you cannot give, please share the link.'];

function body(i) {
  const t = (x) => esc(x[i]);
  const block = (b) => {
    switch (b.k) {
      case 'p': return `<p>${t(b.t)}</p>`;
      case 'mark': return `<p><b>${t(b.t)}</b></p>`;
      case 'ul': return `<ul>${b.items.map((x) => `<li>${x.b ? `<b>${t(x.b)}:</b> ` : ''}${t(x.t)}</li>`).join('')}</ul>`;
      case 'table': {
        const row = (r, tag) => `<tr>${r.map((c) => `<${tag}>${t(c)}</${tag}>`).join('')}</tr>`;
        return `<table>${row(b.head, 'th')}${b.rows.map((r) => row(r, 'td')).join('')}${b.total ? `<tr>${b.total.map((c) => `<td><b>${t(c)}</b></td>`).join('')}</tr>` : ''}</table>`;
      }
      case 'needs': return `<ul>${b.items.map((x) => `<li><b>${t(x.h)}:</b> ${t(x.t)}</li>`).join('')}</ul>`;
      case 'road': return `<ul>${ROAD.map((r) => `<li>${t(r.date)}: ${t(r.t)}</li>`).join('')}</ul>`;
      case 'wins': return `<ul>${WINS.map((w) => `<li><bdi>${esc(w.y)}</bdi>: ${t(w.t)}${w.link ? ` <a href="${w.link}">${i ? 'Source' : 'المصدر'}</a>` : ''}</li>`).join('')}</ul>`;
      default: return ''; // images and the organizer block are handled separately
    }
  };
  return [
    ...INTRO.map(block),
    ...SECTIONS.map((s) => `<h3>${t(s.h)}</h3>${s.blocks.map(block).join('')}`),
    `<h3>${PACKS[i]}</h3><ul>${CAMPAIGN.packages.map((k) => `<li><bdi>${money(k.v)}</bdi>: ${t(k.t)}</li>`).join('')}</ul>`,
    `<h3>${ORGANIZER[i][0]}</h3><p>${esc(ORGANIZER[i][1])}</p>`,
    `<p><b>${esc(CLOSE[i])}</b></p>`,
  ].join('\n');
}

const card = (head, label, inner, attrs = '') =>
  `<section><header><h2>${head}</h2><button type="button">${label}</button></header>\n<div class="c"${attrs}>\n${inner}\n</div></section>`;
const EN = ' dir="ltr" lang="en"';
const SHORT = [
  `هدف مجد والبراء وعلي تحدي علوم المستقبل، وما يمنعهم الأدوات وكلفة التدريب في غزة. المطلوب ${money(CAMPAIGN.goal)}.`,
  `Majd, Al-Baraa and Ali are aiming for the Future Science Challenge. Tools and the cost of training in Gaza stand in the way. The goal is ${money(CAMPAIGN.goal)}.`,
];
const SHARE = [`${TITLE[0]}: ${SETTINGS.pageUrl}`, `${TITLE[1]}: ${SETTINGS.pageUrl}?lang=en`];
const WARN = SETTINGS.demo ? '<section class="warn">بيانات المنظّم تجريبية. استبدلها في src/data/settings.ts ثم أعد توليد الملف قبل النشر.</section>' : '';

const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>حملة فريق نبراس</title>
<style>
${css}
body{margin:0;background:#f6f0e4;color:#1b1813;font:16px/1.9 'Almarai',Tahoma,sans-serif}
main{max-width:760px;margin:auto;padding:20px 16px 60px}
section{background:#fffaf1;border:1px solid #1b18131c;border-radius:14px;padding:18px 20px;margin:16px 0}
header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px}
h2,h3{font-family:'Thmanyah Display','Almarai',serif;font-weight:700;line-height:1.6;color:#1b1813}
h2{font-size:1.35rem;margin:0}h3{font-size:1.2rem;margin:20px 0 4px}
p{margin:0 0 11px}
table{border-collapse:collapse;width:100%;font-size:.93rem;margin-bottom:11px}td,th{border:1px solid #d9d2c2;padding:6px 10px;text-align:start;vertical-align:top}
a{color:#b3202c}
button{flex:none;font:700 13px 'Almarai',sans-serif;border:0;border-radius:8px;background:#b3202c;color:#fff;padding:7px 20px;cursor:pointer}
.warn{border:1.5px dashed #b3202c;color:#8c1620;font-weight:700;text-align:center}
[dir=ltr]{text-align:left}
</style>
</head>
<body><main>
${WARN}
${card('العنوان', 'نسخ', `<p><b>${esc(TITLE[0])}</b></p>`)}

${card('الوصف القصير', 'نسخ', `<p>${esc(SHORT[0])}</p>`)}

${card('نص الحملة', 'نسخ', body(0))}

${card('رسالة المشاركة', 'نسخ', `<p>${esc(SHARE[0])}</p>`)}

${card('Title', 'Copy', `<p><b>${esc(TITLE[1])}</b></p>`, EN)}

${card('Short description', 'Copy', `<p>${esc(SHORT[1])}</p>`, EN)}

${card('Campaign text', 'Copy', body(1), EN)}

${card('Share message', 'Copy', `<p>${esc(SHARE[1])}</p>`, EN)}

<section><h2>الصور بالترتيب (لا تُنشر هنا قبل موافقة الأهالي)</h2>
<ol>
<li>الغلاف: الطلاب الثلاثة معاً وبيدهم قطعة أو دفتر، صورة أفقية جديدة. المؤقت: لقطة من فيديو اللقاء.</li>
<li>أنس أثناء الشرح على اللوح.</li>
<li>لقطة دائرة Tinkercad من مشاركات الطلاب.</li>
<li>تصور العربة، مع كتابة أنه تصور وأنها لم تُبنَ بعد.</li>
<li>شهادة سيداري.</li>
<li>فيديو 60–90 ثانية: كل طالب يقول اسمه الأول، ماذا تعلم، وماذا يريد أن يبني.</li>
</ol></section>

</main>
<script>
document.querySelectorAll('button').forEach(b=>b.onclick=()=>{const r=document.createRange();r.selectNodeContents(b.closest('section').querySelector('.c'));const s=getSelection();s.removeAllRanges();s.addRange(r);const ok=document.execCommand('copy');const t=b.textContent;b.textContent=ok?'✓':'Ctrl+C';setTimeout(()=>b.textContent=t,1500)})
</script>
</body></html>
`;
writeFileSync(out, html);
console.log('written', out);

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
const { TITLE, LEAD, SECTIONS, ROAD, WINS, CLOSING, SHARE_TEXT } = await load('story');
const { moneyAtLaunch } = await load('money');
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

function body(i) {
  const t = (x) => esc(x[i]);
  const row = (r, tag) => `<tr>${r.map((c) => `<${tag}>${t(c)}</${tag}>`).join('')}</tr>`;
  const block = (b) => {
    switch (b.k) {
      case 'p': return `<p>${b.lead ? `<b>${t(b.lead)}</b> ` : ''}${t(b.t)}</p>`;
      case 'h4': return `<h3>${t(b.t)}</h3>`;
      case 'subnote': return `<p><i>${t(b.t)}</i></p>`;
      case 'sep': return '<hr />';
      case 'strong': return `<p><b>${t(b.t)}</b></p>`;
      case 'concept': return `<p><i>${t(b.t)}</i></p>`;
      case 'money': return `<p>${t(moneyAtLaunch())}</p>`;
      case 'table': return `<table>${row(b.head, 'th')}${b.rows.map((r) => row(r, 'td')).join('')}${b.total ? `<tr>${b.total.map((c) => `<td><b>${t(c)}</b></td>`).join('')}</tr>` : ''}</table>`;
      case 'prices': return `<h3>${t(b.h)}</h3><table><tr>${b.head.map((h) => `<th>${t(h)}</th>`).join('')}</tr>${b.items.map((x) => `<tr><td>${t(x.n)}</td><td><bdi dir="ltr">${x.world}</bdi></td><td>${i ? `ILS ${x.ils}` : `${x.ils} شيكل`}</td></tr>`).join('')}</table><p><i>${t(b.note)}</i></p>`;
      case 'parts': return `<h3>${t(b.h)}</h3><ul>${b.rows.map((r) => `<li>${t(r.n)}${r.est ? ' *' : ''}: ${r.q} × ${r.ils} ₪ = ${r.q * r.ils} ₪</li>`).join('')}</ul>`;
      case 'note': return `<p><i>${t(b.t)}</i></p>`;
      case 'packs': return `<h3>${t(b.h)}</h3><ul>${CAMPAIGN.packages.map((k) => `<li><b>${money(k.v)}</b>: ${t(k.long)}</li>`).join('')}</ul>`;
      case 'dots': return `<ul>${b.items.map((x) => `<li>${t(x)}</li>`).join('')}</ul>`;
      case 'road': return `<ul>${ROAD.map((r) => `<li><b>${t(r.date)}:</b> ${t(r.t)}</li>`).join('')}</ul>`;
      case 'wins': return `<ul>${WINS.map((w) => `<li><b><bdi>${esc(w.y)}</bdi>:</b> ${t(w.t)}. ${t(w.note)} (${t(w.role)}) ${w.links.map((l) => `<a href="${l.url}">${t(l.t)}</a>`).join(' ')}</li>`).join('')}</ul>`;
      default: return ''; // photos are listed separately
    }
  };
  return [
    `<p>${t(LEAD)}</p>`,
    ...SECTIONS.map((s) => `<h3>${t(s.h)}</h3>${s.blocks.map(block).join('')}`),
    `<p><b>${t(CLOSING.title)} ${t(CLOSING.em)}.</b></p><p>${t(CLOSING.text)}</p>`,
  ].join('');
}

const card = (head, label, inner, attrs = '') =>
  `<section><header><h2>${head}</h2><button type="button">${label}</button></header>\n<div class="c"${attrs}>\n${inner}\n</div></section>`;
const EN = ' dir="ltr" lang="en"';
const SHORT = [`${CAMPAIGN.sub[0]} نحتاج ${money(CAMPAIGN.goal)} لشراء القطع وتشغيل التدريب في غزة.`, `${CAMPAIGN.sub[1]} We need ${money(CAMPAIGN.goal)} for parts and training in Gaza.`];
const SHARE = [`${SHARE_TEXT[0]}: ${SETTINGS.pageUrl}?lang=ar`, `${SHARE_TEXT[1]}: ${SETTINGS.pageUrl}`];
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
<li>الغلاف: المدرب مع الطلاب الثلاثة (public/media/support/students/coach-team.webp)، وتحته: أنس الأشقر مع مجد والبراء وعلي أثناء جلسة التدريب، غزة، نوفمبر 2026.</li>
<li>بجانب «أربعة وثلاثون دليلاً»: نموذج تمييز الصور (public/media/support/ai-classifier.webp).</li>
<li>المدرب يشرح محاكاة السيارة: coach-sim.webp</li>
<li>صور اللقاءات: public/media/support/sessions (اللوح، الإنصات)، ولقاء إدارة المدرسة gal-school-robotics.webp.</li>
<li>تصور العربة، مع كتابة أنه تصور وأنها لم تُبنَ بعد.</li>
<li>شهادة سيداري.</li>
<li>فيديو 60–90 ثانية: المدرب يعمل مع الطلاب، وكل طالب يقول اسمه الأول وماذا يريد أن يبني.</li>
</ol></section>

</main>
<script>
document.querySelectorAll('button').forEach(b=>b.onclick=()=>{const r=document.createRange();r.selectNodeContents(b.closest('section').querySelector('.c'));const s=getSelection();s.removeAllRanges();s.addRange(r);const ok=document.execCommand('copy');const t=b.textContent;b.textContent=ok?'✓':'Ctrl+C';setTimeout(()=>b.textContent=t,1500)})
</script>
</body></html>
`;
writeFileSync(out, html);
console.log('written', out);

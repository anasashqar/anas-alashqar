import { render } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import './styles/support.css';

/* الإعدادات: حين تفتح حملة على منصة تبرع ضع رابطها في campaignUrl */
const CONFIG = {
  goal: 3000,
  campaignUrl: '',
  whatsapp: '970592215136',
  email: 'anasashqar2006@gmail.com',
  pageUrl: 'https://anas-alashqar.pages.dev/support',
};

type Lang = 'ar' | 'en';
type L = [ar: string, en: string];
const M = '/media/support';
const WAFA =
  'https://www.wafa.ps/news/2026/10/4/%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9-%D9%81%D9%84%D8%B3%D8%B7%D9%8A%D9%86-%D8%AA%D8%AD%D8%B5%D8%AF-%D8%A7%D9%84%D9%85%D8%B1%D9%83%D8%B2-%D8%A7%D9%84%D8%A3%D9%88%D9%84-%D9%81%D9%8A-%D8%AC%D8%A7%D8%A6%D8%B2%D8%A9';

/* أيام وصلت فيها مشاركات من الطلاب، حسب تواريخ الملفات */
const FIRST_DAY = '2026-11-05';
const LAST_DAY = '2026-12-04';
const ACTIVE = new Set([
  '2026-11-05', '2026-11-06', '2026-11-07', '2026-11-08', '2026-11-10', '2026-11-12', '2026-11-13', '2026-11-14',
  '2026-11-15', '2026-11-16', '2026-11-18', '2026-11-19', '2026-11-22', '2026-11-24', '2026-11-29', '2026-12-01', '2026-12-02',
]);
const DAYS: string[] = [];
for (let t = Date.parse(FIRST_DAY); t <= Date.parse(LAST_DAY); t += 86400000) DAYS.push(new Date(t).toISOString().slice(0, 10));

const ROAD: { date: L; title: L; imgs?: string[] }[] = [
  { date: ['أكتوبر', 'October'], title: ['تشكّل الفريق في مدرسة أوائل وقادة', 'The team forms at Awael wa Qada School'] },
  { date: ['8 نوفمبر', '8 Nov'], title: ['ضوء يشتعل بدائرة من صنعهم', 'A light from a circuit of their own'], imgs: ['d-1108'] },
  { date: ['12 نوفمبر', '12 Nov'], title: ['تدريب نموذج ذكاء اصطناعي يميّز الصور', 'Training an AI model to tell images apart'], imgs: ['ai-classifier'] },
  { date: ['14 نوفمبر', '14 Nov'], title: ['مجد يشغّل الأضواء بالأزرار', 'Majd switches lights with buttons'], imgs: ['c-buttons'] },
  { date: ['19 نوفمبر', '19 Nov'], title: ['ضوء ملوّن يتغيّر بالكود', 'A colour light driven by code'], imgs: ['d-1119'] },
  { date: ['22 نوفمبر', '22 Nov'], title: ['في المدرسة: سيارة تقف للمشاة على الشاشة', 'At school: an on-screen car that stops for people'], imgs: ['sim', 'school'] },
  { date: ['29 نوفمبر', '29 Nov'], title: ['محرك يدور بضغطة زر', 'A motor turns at the press of a button'], imgs: ['c-motor'] },
  { date: ['2 ديسمبر', '2 Dec'], title: ['قراءة الحساسات لحظة بلحظة', 'Reading sensors live'], imgs: ['c-analog'] },
];
const src = (n: string) => (n === 'school' ? '/media/gal-school-robotics.webp' : `${M}/${n}.webp`);

const COSTS: { t: L; v: number }[] = [
  { t: ['قطع من سوق غزة، 28 بنداً', 'Parts from the Gaza market, 28 items'], v: 2060 },
  { t: ['قطع العربة (تقدير)', 'Rover parts (estimate)'], v: 400 },
  { t: ['لقاءات وتشغيل حتى مارس (تقدير)', 'Sessions and running costs to March (estimate)'], v: 390 },
  { t: ['رسوم وتحويل (تقدير)', 'Fees and transfer (estimate)'], v: 150 },
];

const money = (n: number) => `$${n.toLocaleString('en-US')}`;

function Page() {
  const [lang, setLang] = useState<Lang>(() => (new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar'));
  const [amount, setAmount] = useState('50');
  const [other, setOther] = useState(false);
  const [zoom, setZoom] = useState<{ video?: string; img?: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const box = useRef<HTMLDialogElement>(null);
  const t = (x: L) => x[lang === 'ar' ? 0 : 1];
  const T = (ar: string, en: string) => t([ar, en]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = T('فريق نبراس — مشينا وما زلنا نمشي', 'Team Nibras — still walking');
  }, [lang]);

  useEffect(() => {
    if (zoom) box.current?.showModal();
    else box.current?.close();
  }, [zoom]);

  const message = T(
    `السلام عليكم أنس، أريد دعم فريق نبراس${amount ? ` بمبلغ $${amount}` : ''}. ما الطريقة المناسبة؟`,
    `Hi Anas, I would like to support Team Nibras${amount ? ` with $${amount}` : ''}. What is the best way?`,
  );
  const give = CONFIG.campaignUrl || `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
  const mail = `mailto:${CONFIG.email}?subject=${encodeURIComponent(T('دعم فريق نبراس', 'Supporting Team Nibras'))}&body=${encodeURIComponent(message)}`;

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: document.title, url: CONFIG.pageUrl });
      else {
        await navigator.clipboard.writeText(CONFIG.pageUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* the visitor closed the share sheet */
    }
  };

  return (
    <>
      <header class="top">
        <a href="/" class="brand">{T('فريق نبراس', 'Team Nibras')}</a>
        <button type="button" class="lang" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{T('English', 'عربي')}</button>
        <a href="#give" class="btn small">{T('ادعمنا', 'Support us')}</a>
      </header>

      <main>
        <section class="hero">
          <h1>{T('مشينا، وما زلنا نمشي، وسنكمل.', 'We started. We are walking. We will not stop.')}</h1>
          <p>
            {T(
              'ثلاثة طلاب من غزة يبنون عربة تكتشف حفر الطريق. نحن مستمرون بدعمكم أو بدونه، ومعكم نصل أسرع.',
              'Three students in Gaza are building a rover that finds potholes. We keep going with or without support. With you, we get there sooner.',
            )}
          </p>
          <button type="button" class="cover" onClick={() => setZoom({ video: `${M}/students/talk.mp4` })}>
            <img src={`${M}/students/team-wide.webp`} alt={T('طلاب فريق نبراس: مجد والبراء وعلي', 'Team Nibras students: Majd, Al-Baraa and Ali')} />
            <span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10-6.5z" /></svg></span>
          </button>
          <p class="names">{T('مجد، البراء، علي. الصف الثامن', 'Majd, Al-Baraa and Ali, eighth grade')}</p>
        </section>

        <section class="days">
          <p><b>{ACTIVE.size}</b>{T(` يوم عمل وصلتنا فيه مشاركات من الطلاب، خلال ${DAYS.length} يوماً`, ` days with new work from the students, out of ${DAYS.length}`)}</p>
          <ol aria-hidden="true">
            {DAYS.map((d) => <li key={d} class={ACTIVE.has(d) ? 'on' : ''} title={d} />)}
          </ol>
          <div><span>{T('5 نوفمبر', '5 Nov')}</span><span>{T('4 ديسمبر', '4 Dec')}</span></div>
        </section>

        <section class="road">
          <h2>{T('الطريق حتى الآن', 'The road so far')}</h2>
          <ol>
            {ROAD.map((s) => (
              <li key={s.title[1]}>
                <time>{t(s.date)}</time>
                <h3>{t(s.title)}</h3>
                {s.imgs && (
                  <div class={`shots n${s.imgs.length}`}>
                    {s.imgs.map((i) => (
                      <button type="button" key={i} onClick={() => setZoom({ img: src(i) })}>
                        <img src={src(i)} alt={t(s.title)} loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
              </li>
            ))}
            <li class="next">
              <time>{T('القادم', 'Next')}</time>
              <h3>{T('عربة حقيقية تكتشف الحفرة وتصوّرها وتضعها على الخريطة', 'A real rover that finds a pothole, photographs it and maps it')}</h3>
              <figure>
                <img src={`${M}/concept-dashboard.webp`} alt={T('تصور للعربة', 'Concept of the rover')} loading="lazy" />
                <figcaption>{T('صورة تصورية. ديسمبر القطع، يناير البناء، مارس التسليم.', 'Concept image. Parts in December, build in January, submit in March.')}</figcaption>
              </figure>
            </li>
          </ol>
        </section>

        <section class="give" id="give">
          <h2>{T('نحتاج', 'We need')} <bdi dir="ltr">{money(CONFIG.goal)}</bdi></h2>
          <ul>
            {COSTS.map((c) => <li key={c.v}><span>{t(c.t)}</span><bdi dir="ltr">{money(c.v)}</bdi></li>)}
          </ul>
          <div class="amounts" role="group" aria-label={T('المبلغ', 'Amount')}>
            {['25', '50', '100'].map((v) => (
              <button type="button" key={v} aria-pressed={!other && amount === v} onClick={() => { setOther(false); setAmount(v); }}>
                <bdi dir="ltr">${v}</bdi>
              </button>
            ))}
            {other ? (
              <input
                inputMode="numeric" dir="ltr" autoFocus value={amount} aria-label={T('مبلغ آخر', 'Other amount')} placeholder="$"
                onInput={(e) => setAmount((e.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 6))}
              />
            ) : (
              <button type="button" onClick={() => { setOther(true); setAmount(''); }}>{T('آخر', 'Other')}</button>
            )}
          </div>
          <a class="btn wide" href={give} target="_blank" rel="noreferrer">
            {CONFIG.campaignUrl ? T('تبرّع', 'Donate') : T('ادعم عبر واتساب', 'Support on WhatsApp')}
            {amount && <bdi dir="ltr"> ${amount}</bdi>}
          </a>
          <p class="alt">
            <a href={mail}>{T('أو بالبريد', 'or by email')}</a>
            <button type="button" onClick={share}>{copied ? T('نُسخ الرابط', 'Link copied') : T('شارك الصفحة', 'Share this page')}</button>
          </p>
          <p class="fine">{T('نتفق معك على طريقة آمنة قبل أي تحويل، وننشر ما اشتريناه.', 'We agree on a safe method before any transfer, and we publish what we buy.')}</p>
        </section>
      </main>

      <footer>
        <img src="/media/anas-portrait.webp" alt="" />
        <p>
          {T('بإشراف أنس الأشقر، الأول عربياً بجائزة سيداري للابتكار البيئي 2026.', 'Coached by Anas Al-Ashqar, first in the Arab world, CEDARE environmental innovation award 2026.')}{' '}
          <a href={WAFA} target="_blank" rel="noreferrer">{T('الخبر', 'News')}</a>{' '}
          <a href="/">{T('موقعه', 'Website')}</a>
        </p>
      </footer>

      <dialog ref={box} onClose={() => setZoom(null)} onClick={() => setZoom(null)}>
        <button type="button" aria-label={T('إغلاق', 'Close')}>×</button>
        {zoom?.video && <video src={zoom.video} controls autoPlay playsInline onClick={(e) => e.stopPropagation()} />}
        {zoom?.img && <img src={zoom.img} alt="" />}
      </dialog>
    </>
  );
}

render(<Page />, document.getElementById('app')!);

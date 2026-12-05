import { render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import './styles/support.css';
import { INTRO, ROAD, SECTIONS, TITLE, WINS, type Block, type L } from './data/story';

/* ===== الإعدادات: عدّلها من هنا فقط =====
   campaignUrl: رابط حملتك على منصة التبرع حين تفتحها، فيذهب إليه زر التبرع.
   raised: ما وصلك فعلاً، فيتحدث الشريط والمبلغ المتبقي تلقائياً. */
const CONFIG = {
  goal: 3000,
  raised: 0,
  campaignUrl: '',
  whatsapp: '970592215136',
  email: 'anasashqar2006@gmail.com',
  pageUrl: 'https://anas-alashqar.pages.dev/support',
};

type Lang = 'ar' | 'en';
const M = '/media/support';
const money = (n: number) => `$${n.toLocaleString('en-US')}`;

const ICONS = {
  heart: 'M12 20s-8-4.8-8-11a4.4 4.4 0 0 1 8-2.5 4.4 4.4 0 0 1 8 2.5c0 6.2-8 11-8 11z',
  play: 'M8 5.5v13l10.5-6.5z',
  flag: 'M5 21V4h13l-3 4 3 4H5',
  users: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.5 20a6.500 6.500 0 0 1 13 0M16 4.5a3.500 3.500 0 0 1 0 6.500M18 14a6 6 0 0 1 3.500 6',
  calendar: 'M4 6h16v15H4zM4 10.5h16M8 3v5M16 3v5',
  pin: 'M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  share: 'M12 15V4M8 7.500 12 3.500l4 4M5 12v8h14v-8',
  link: 'M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.7-5.7l-1.6 1.6M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.7 5.7l1.6-1.6',
  whatsapp: 'M4 20l1.4-4.2A8 8 0 1 1 8.3 18.7zM9.2 8.8c0 3.4 2.6 6 6 6l.9-1.6-2.2-1-1 1c-1.2-.5-2-1.4-2.6-2.6l1-1-1-2.200z',
  x: 'M5 4l14 16M19 4L5 20',
  facebook: 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l.6-4H14V8z',
};
const Icon = ({ n }: { n: keyof typeof ICONS }) => (
  <svg viewBox="0 0 24 24" class={n === 'play' || n === 'facebook' ? 'solid' : ''} aria-hidden="true"><path d={ICONS[n]} /></svg>
);

const FACTS: { n: keyof typeof ICONS; t: L }[] = [
  { n: 'flag', t: ['تعليم تقني', 'Tech education'] },
  { n: 'users', t: ['3 طلاب', '3 students'] },
  { n: 'pin', t: ['غزة', 'Gaza'] },
  { n: 'calendar', t: ['التسليم: فبراير ومارس 2027', 'Submission: Feb–Mar 2027'] },
];

function Page() {
  const [lang, setLang] = useState<Lang>(() => (new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar'));
  const [zoom, setZoom] = useState<{ img?: string; video?: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const t = (x: L) => x[lang === 'ar' ? 0 : 1];
  const T = (ar: string, en: string) => t([ar, en]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = T('فريق نبراس | ساعدوا ثلاثة طلاب من غزة على بناء روبوتهم الأول', 'Team Nibras | Help three students in Gaza build their first robot');
  }, [lang]);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(null);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);

  const left = Math.max(0, CONFIG.goal - CONFIG.raised);
  const pct = Math.min(100, Math.round((CONFIG.raised / CONFIG.goal) * 100));
  const message = T('السلام عليكم أنس، أريد دعم فريق نبراس. ما الطريقة المناسبة؟', 'Hi Anas, I would like to support Team Nibras. What is the best way?');
  const give = CONFIG.campaignUrl || `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
  const url = encodeURIComponent(CONFIG.pageUrl);
  const line = encodeURIComponent(t(TITLE));
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard refused */
    }
  };
  const shareAll = () => {
    if (navigator.share) navigator.share({ title: t(TITLE), url: CONFIG.pageUrl }).catch(() => {});
    else copy();
  };

  const donate = (cls: string) => (
    <a class={`btn ${cls}`} href={give} target="_blank" rel="noreferrer" title={CONFIG.campaignUrl ? undefined : T('عبر واتساب', 'Via WhatsApp')}>
      <Icon n="heart" />{T('تبرّع الآن', 'Donate now')}
    </a>
  );

  const block = (b: Block, i: number) => {
    switch (b.k) {
      case 'p': return <p key={i}>{t(b.t)}</p>;
      case 'mark': return <p key={i} class="mark">{t(b.t)}</p>;
      case 'ul': return <ul key={i} class="dots">{b.items.map((x) => <li key={x.t[1]}>{x.b && <b>{t(x.b)}: </b>}{t(x.t)}</li>)}</ul>;
      case 'table':
        return (
          <table key={i}>
            <thead><tr><th>{t(b.head[0])}</th><th>{t(b.head[1])}</th></tr></thead>
            <tbody>
              {b.rows.map((r) => <tr key={r[0][1]}><td>{t(r[0])}</td><td><bdi>{t(r[1])}</bdi></td></tr>)}
              {b.total && <tr class="sum"><td>{t(b.total[0])}</td><td><bdi dir="ltr">{t(b.total[1])}</bdi></td></tr>}
            </tbody>
          </table>
        );
      case 'concept':
        return (
          <figure key={i} class="main-img">
            <img src={`${M}/concept-dashboard.webp`} alt={T('تصور للعربة ولوحة البيانات', 'Concept of the rover and dashboard')} loading="lazy" />
            <figcaption>{T('تصور، العربة لم تُبنَ بعد', 'Concept; not built yet')}</figcaption>
          </figure>
        );
      case 'road':
        return (
          <div key={i} class="shots">
            {ROAD.map((r) => (
              <button type="button" key={r.img} title={t(r.t)} onClick={() => setZoom({ img: r.img })}>
                <img src={r.img} alt={t(r.t)} loading="lazy" />
                <span>{t(r.date)}</span>
              </button>
            ))}
          </div>
        );
      case 'wins':
        return (
          <ul key={i} class="wins">
            {WINS.map((w) => (
              <li key={w.t[1]}>
                <bdi dir="ltr">{w.y}</bdi>
                <span>{t(w.t)} {w.link && <a href={w.link.url} target="_blank" rel="noreferrer">{t(w.link.t)}</a>}{w.img && <button type="button" onClick={() => setZoom({ img: w.img })}>{T('الصورة', 'Photo')}</button>}</span>
              </li>
            ))}
          </ul>
        );
    }
  };

  return (
    <>
      <header class="bar">
        <div class="wrap">
          <a href="#top" class="name">{T('فريق نبراس', 'Team Nibras')}</a>
          <a href="/" class="plain">{T('موقع أنس', 'Anas’ site')}</a>
          <button type="button" class="plain" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{T('English', 'عربي')}</button>
          <a class="btn sm" href="#give">{T('تبرّع الآن', 'Donate now')}</a>
        </div>
      </header>

      <main>
        <section class="hero" id="top">
          <img src={`${M}/students/team-wide.webp`} alt={T('مجد والبراء وعلي', 'Majd, Al-Baraa and Ali')} />
          <div class="wrap">
            <span class="pill"><i />{T('حملة جارية', 'Campaign open')}</span>
            <h1>{t(TITLE)}</h1>
            <p>{T('عربة تكتشف حفر الطريق، يبنيها مجد والبراء وعلي.', 'A rover that finds potholes, built by Majd, Al-Baraa and Ali.')}</p>
            <div class="actions">
              {donate('white')}
              <button type="button" class="btn line" onClick={() => setZoom({ video: `${M}/students/talk.mp4` })}><Icon n="play" />{T('شاهدهم', 'Watch')}</button>
            </div>
          </div>
        </section>

        <div class="facts">
          <div class="wrap">
            <ul>{FACTS.map((f) => <li key={f.n}><Icon n={f.n} />{t(f.t)}</li>)}</ul>
            <div class="share">
              <a href={`https://wa.me/?text=${line}%20${url}`} target="_blank" rel="noreferrer" title="WhatsApp" aria-label="WhatsApp"><Icon n="whatsapp" /></a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noreferrer" title="Facebook" aria-label="Facebook"><Icon n="facebook" /></a>
              <a href={`https://twitter.com/intent/tweet?url=${url}&text=${line}`} target="_blank" rel="noreferrer" title="X" aria-label="X"><Icon n="x" /></a>
              <button type="button" onClick={copy} title={T('نسخ الرابط', 'Copy link')} aria-label={T('نسخ الرابط', 'Copy link')}><Icon n="link" /></button>
              <button type="button" class="btn sm" onClick={shareAll}><Icon n="share" /><span role="status">{copied ? T('نُسخ الرابط', 'Link copied') : T('شارك الحملة', 'Share')}</span></button>
            </div>
          </div>
        </div>

        <section class="wrap campaign">
          <h2 class="eyebrow">{T('التعريف بالحملة', 'About the campaign')}</h2>
          <div class="grid">
            <article>
              {INTRO.map(block)}
              {SECTIONS.map((s) => (
                <section key={s.h[1]}>
                  <h3>{t(s.h)}</h3>
                  {s.blocks.map(block)}
                </section>
              ))}
            </article>

            <aside id="give">
              <p class="total"><i><Icon n="heart" /></i><span><b><bdi dir="ltr">{money(CONFIG.goal)}</bdi></b>{T('التكلفة الإجمالية', 'Total cost')}</span></p>
              <div class="meter">
                <em style={{ insetInlineStart: `clamp(0px, calc(${pct}% - 20px), calc(100% - 40px))` }}><bdi dir="ltr">{pct}%</bdi></em>
                <div><i style={{ width: `${pct}%` }} /></div>
              </div>
              <p class="sums">
                <span>{T('تم جمع', 'Raised')} <bdi dir="ltr">{money(CONFIG.raised)}</bdi></span>
                <span>{T('متبقّي', 'Remaining')} <bdi dir="ltr">{money(left)}</bdi></span>
              </p>
              {donate('wide')}
              <a class="mail" href={`mailto:${CONFIG.email}?subject=${encodeURIComponent(T('دعم فريق نبراس', 'Supporting Team Nibras'))}&body=${encodeURIComponent(message)}`}>{T('أو بالبريد', 'Or by email')}</a>
            </aside>
          </div>
        </section>

        <section class="cta">
          <div class="wrap">
            <h2>{T('قد تكون مساهمتك هي التي توفر أول حساس', 'Your gift may buy the first sensor')}</h2>
            <div class="actions">
              {donate('white')}
              <a class="btn line" href="/">{T('تعرّف إلى المدرب', 'Meet the coach')}</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div class="wrap">
          <b>{T('فريق نبراس', 'Team Nibras')}</b>
          <a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer">{T('واتساب', 'WhatsApp')}</a>
          <a href={`mailto:${CONFIG.email}`}>{T('البريد', 'Email')}</a>
          <a href="/">{T('موقع أنس الأشقر', 'Anas Al-Ashqar’s website')}</a>
        </div>
      </footer>

      {zoom && (
        <div class="box" role="dialog" aria-modal="true" onClick={() => setZoom(null)}>
          <button type="button" aria-label={T('إغلاق', 'Close')}>×</button>
          {zoom.video ? <video src={zoom.video} controls autoPlay playsInline onClick={(e) => e.stopPropagation()} /> : <img src={zoom.img} alt="" />}
        </div>
      )}
    </>
  );
}

render(<Page />, document.getElementById('app')!);

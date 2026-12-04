import { render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import './styles/support.css';
import { ROAD, STORY, TITLE, WAFA, WINS, type Block, type L } from './data/story';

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
  chip: 'M7 7h10v10H7zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4',
  wave: 'M2 12h4l2-6 4 12 3-9 2 3h5',
  camera: 'M3 8h4l2-3h6l2 3h4v11H3zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  pin: 'M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  radar: 'M12 12l6-6M12 3a9 9 0 1 0 9 9M12 7.5a4.5 4.5 0 1 0 4.5 4.5',
  tool: 'M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5L15 12l-3-3z',
  link: 'M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.7-5.7l-1.6 1.6M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.7 5.7l1.6-1.6',
  whatsapp: 'M4 20l1.4-4.2A8 8 0 1 1 8.3 18.7zM9.2 8.8c0 3.4 2.6 6 6 6l.9-1.6-2.2-1-1 1c-1.2-.5-2-1.4-2.6-2.6l1-1-1-2.200z',
  x: 'M5 4l14 16M19 4L5 20',
  facebook: 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l.6-4H14V8z',
  play: 'M8 5.5v13l10.5-6.5z',
};
const Icon = ({ n }: { n: keyof typeof ICONS }) => (
  <svg viewBox="0 0 24 24" class={n === 'play' || n === 'facebook' ? 'solid' : ''} aria-hidden="true"><path d={ICONS[n]} /></svg>
);

const PARTS: { n: keyof typeof ICONS; t: L }[] = [
  { n: 'chip', t: ['متحكم ESP32', 'ESP32 controller'] },
  { n: 'wave', t: ['حساس اهتزاز', 'Motion sensor'] },
  { n: 'camera', t: ['كاميرا تصوّر الحفرة', 'Camera'] },
  { n: 'pin', t: ['خريطة الحفر', 'Pothole map'] },
];

const COSTS: { v: string; t: L }[] = [
  { v: '$2,060', t: ['قطع إلكترونية ومختبر من سوق غزة، 28 بنداً', 'Electronics and lab from the Gaza market, 28 items'] },
  { v: '$400', t: ['قطع عربة الحفر (تقدير)', 'Rover parts (estimate)'] },
  { v: '$390', t: ['اللقاءات والتشغيل حتى التسليم (تقدير)', 'Sessions and running costs to submission (estimate)'] },
  { v: '$150', t: ['رسوم الدفع والتحويل (تقدير)', 'Payment and transfer fees (estimate)'] },
];

const CREW: { n: keyof typeof ICONS; name: L; role: L }[] = [
  { n: 'code', name: ['مجد', 'Majd'], role: ['البرمجة والتحكم', 'Programming and control'] },
  { n: 'radar', name: ['البراء', 'Al-Baraa'], role: ['الحساسات والتجارب', 'Sensors and testing'] },
  { n: 'tool', name: ['علي', 'Ali'], role: ['التركيب والتصميم', 'Assembly and design'] },
];

type Shot = { img: string; video?: string; when: L; t: L };
const TALK: Shot = { img: `${M}/students/team-tall.webp`, video: `${M}/students/talk.mp4`, when: ['فيديو', 'Video'], t: ['مجد والبراء وعلي', 'Majd, Al-Baraa and Ali'] };
const SHOTS: Shot[] = [TALK, ...ROAD.map((r) => ({ img: r.img, when: r.date, t: r.t }))];

const NEXT: { when: L; t: L }[] = [
  { when: ['ديسمبر', 'December'], t: ['شراء المتحكم والحساس والكاميرا', 'Buy controller, sensor and camera'] },
  { when: ['يناير', 'January'], t: ['تركيب العربة وتسجيل الصدمات', 'Assemble the rover, record jolts'] },
  { when: ['فبراير', 'February'], t: ['تدريب النموذج: مطب أم حفرة', 'Train the model: bump or pothole'] },
  { when: ['فبراير', 'February'], t: ['ربط الكاميرا بالخريطة والاختبار', 'Link camera to map and test'] },
  { when: ['فبراير ومارس', 'Feb–Mar'], t: ['التوثيق والفيديو والتسليم', 'Documentation, video, submission'] },
];

/* القصة كاملة، كل باب يُفتح وحده */
const SHORT: Record<string, L> = {
  why: ['لماذا', 'Why'], idea: ['الفكرة', 'Idea'], team: ['الفريق', 'Team'], build: ['العربة', 'Rover'], progress: ['أين وصلنا', 'Progress'],
  plan: ['خطة التدريب', 'Training plan'], contest: ['المسابقة', 'Competition'], budget: ['الميزانية', 'Budget'], coach: ['المدرب', 'Coach'], trust: ['ثقتكم', 'Trust'], join: ['انضموا إلينا', 'Join us'],
};
const CHAPTERS = STORY.reduce<{ id: string; title: L; blocks: Block[] }[]>(
  (list, b) => {
    if (b.k === 'h') list.push({ id: b.id, title: b.t, blocks: [] });
    else list[list.length - 1]!.blocks.push(b);
    return list;
  },
  [{ id: 'why', title: ['لماذا هذه الحملة؟', 'Why this campaign?'], blocks: [] }],
);

function Page() {
  const [lang, setLang] = useState<Lang>(() => (new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar'));
  const [amount, setAmount] = useState('25');
  const [open, setOpen] = useState('');
  const [zoom, setZoom] = useState<{ img?: string; video?: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [dock, setDock] = useState(false);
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

  /* the floating button appears only while the card's own button is out of view */
  useEffect(() => {
    const check = () => {
      const r = document.querySelector('#give .btn')?.getBoundingClientRect();
      if (r) setDock(r.bottom < 60 || r.top > window.innerHeight);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  const left = Math.max(0, CONFIG.goal - CONFIG.raised);
  const pct = Math.min(100, Math.round((CONFIG.raised / CONFIG.goal) * 100));
  const message = T(
    `السلام عليكم أنس، أريد دعم فريق نبراس${amount ? ` بمبلغ $${amount}` : ''}. ما الطريقة المناسبة؟`,
    `Hi Anas, I would like to support Team Nibras${amount ? ` with $${amount}` : ''}. What is the best way?`,
  );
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
  const openChapter = (id: string) => {
    setOpen(id);
    setTimeout(() => document.getElementById(`ch-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };
  const show = (s: Shot) => setZoom(s.video ? { video: s.video } : { img: s.img });

  const share = (
    <div class="share">
      <a href={`https://wa.me/?text=${line}%20${url}`} target="_blank" rel="noreferrer" title="WhatsApp" aria-label="WhatsApp"><Icon n="whatsapp" /></a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noreferrer" title="Facebook" aria-label="Facebook"><Icon n="facebook" /></a>
      <a href={`https://twitter.com/intent/tweet?url=${url}&text=${line}`} target="_blank" rel="noreferrer" title="X" aria-label="X"><Icon n="x" /></a>
      <button type="button" onClick={copy} title={T('نسخ الرابط', 'Copy link')} aria-label={T('نسخ الرابط', 'Copy link')}><Icon n="link" /></button>
      {copied && <small role="status">{T('نُسخ', 'Copied')}</small>}
    </div>
  );

  const block = (b: Block, i: number) => {
    switch (b.k) {
      case 'p': return <p key={i}>{t(b.t)}</p>;
      case 'strong': return <p key={i} class="strong">{t(b.t)}</p>;
      case 'mark': return <p key={i} class="mark">{t(b.t)}</p>;
      case 'ul': return <ul key={i} class="dots">{b.items.map((x) => <li key={x[1]}>{t(x)}</li>)}</ul>;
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
      case 'member':
        return <div key={i} class="member"><h4>{t(b.name)} <small>{t(b.role)}</small></h4><p>{t(b.t)}</p></div>;
      case 'concept':
        return (
          <figure key={i}>
            <img src={`${M}/concept-dashboard.webp`} alt={T('تصور للعربة', 'Rover concept')} loading="lazy" />
            <figcaption>{T('صورة تصورية، العربة لم تُبنَ بعد', 'Concept image; the rover is not built yet')}</figcaption>
          </figure>
        );
      case 'road':
        return (
          <div key={i} class="strip">
            {ROAD.map((r) => <button type="button" key={r.img} title={`${t(r.date)}: ${t(r.t)}`} onClick={() => setZoom({ img: r.img })}><img src={r.img} alt={t(r.t)} loading="lazy" /></button>)}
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
      default: return null;
    }
  };

  return (
    <>
      <header class="bar">
        <div class="wrap">
          <a href="#top" class="name">{T('فريق نبراس', 'Team Nibras')}</a>
          <nav>
            <a href="#done">{T('ما أنجزناه', 'Done')}</a>
            <a href="#left">{T('ما تبقّى', 'Remaining')}</a>
            <a href="#story">{T('القصة', 'Story')}</a>
            <a href="/">{T('موقع أنس', 'Anas’ site')}</a>
          </nav>
          <button type="button" class="lang" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{T('English', 'عربي')}</button>
          <a class="btn sm" href="#give">{T('تبرّع', 'Donate')}</a>
        </div>
      </header>

      <main>
        <section class="hero" id="top">
          <button type="button" class="hero-photo" onClick={() => show(TALK)} aria-label={T('شاهد فيديو الطلاب', 'Watch the students')}>
            <img src={`${M}/students/team-wide.webp`} alt={t(TALK.t)} />
            <span><Icon n="play" />{T('شاهدهم', 'Watch')}</span>
          </button>
          <div class="wrap">
            <div class="hero-text">
              <span class="pill"><i />{T('الحملة جارية', 'Campaign open')}</span>
              <h1>{t(TITLE)}</h1>
              <p>{T('عربة صغيرة تكتشف حفر الطريق وتضعها على الخريطة، يبنيها مجد والبراء وعلي.', 'A small rover that finds potholes and maps them, built by Majd, Al-Baraa and Ali.')}</p>
              <div class="actions">
                <a class="btn light" href="#give">{T('تبرّع الآن', 'Donate now')}</a>
                <button type="button" class="btn ghost" onClick={() => openChapter('why')}>{T('القصة كاملة', 'Full story')}</button>
              </div>
              <ul class="rings">{PARTS.map((p) => <li key={p.n} title={t(p.t)} aria-label={t(p.t)}><Icon n={p.n} /></li>)}</ul>
            </div>
          </div>
        </section>

        <div class="meta">
          <div class="wrap">
            <ul class="tags">
              <li>{T('تعليم تقني', 'Tech education')}</li>
              <li>{T('3 طلاب، الصف الثامن', '3 eighth graders')}</li>
              <li>{T('غزة، مدرسة أوائل وقادة', 'Awael wa Qada School, Gaza')}</li>
              <li>{T('التسليم: فبراير ومارس 2027', 'Submission: Feb–Mar 2027')}</li>
            </ul>
            {share}
          </div>
        </div>

        <section class="wrap about">
          <div>
            <h2>{T('التعريف بالحملة', 'About the campaign')}</h2>
            <p>{T(
              'ندرّب ثلاثة طلاب على الإلكترونيات والبرمجة، ليبنوا عربة تميّز الحفرة من المطب، ويشاركوا بها في تحدي علوم المستقبل. فقد المدرب أدواته السابقة، وأسعار القطع في غزة ارتفعت بشدة.',
              'We are training three students in electronics and programming to build a rover that tells a pothole from a bump, and to enter the Future Science Challenge. The coach lost his earlier tools, and parts in Gaza have become very expensive.',
            )}</p>
            <ul class="costs">{COSTS.map((c) => <li key={c.v}><b><bdi dir="ltr">{c.v}</bdi></b>{t(c.t)}</li>)}</ul>
            <p class="pledge">{T('لا نجمع المال لشراء روبوت جاهز، بل ليصمم الطلاب روبوتهم ويبرمجوه ويختبروه بأيديهم.', 'We are not buying a ready-made robot. The students will design, program and test their own.')}</p>
            <button type="button" class="link" onClick={() => openChapter('budget')}>{T('تفاصيل الميزانية', 'Budget details')}</button>
          </div>

          <aside class="cost" id="give">
            <p class="total"><b><bdi dir="ltr">{money(CONFIG.goal)}</bdi></b><span>{T('التكلفة الإجمالية', 'Total cost')}</span></p>
            <div class="meter">
              <em style={{ insetInlineStart: `clamp(0px, calc(${pct}% - 18px), calc(100% - 36px))` }}><bdi dir="ltr">{pct}%</bdi></em>
              <div class="progress"><i style={{ width: `${pct}%` }} /></div>
            </div>
            <p class="sums">
              <span>{T('تم جمع', 'Raised')} <b><bdi dir="ltr">{money(CONFIG.raised)}</bdi></b></span>
              <span>{T('المتبقي', 'Remaining')} <b class="red"><bdi dir="ltr">{money(left)}</bdi></b></span>
            </p>
            <div class="chips">
              {['10', '25', '50', '100'].map((v) => <button type="button" key={v} aria-pressed={amount === v} onClick={() => setAmount(v)}><bdi dir="ltr">${v}</bdi></button>)}
            </div>
            <label class="field"><span>$</span><input inputMode="numeric" dir="ltr" value={amount} placeholder={T('قيمة أخرى', 'Other')} aria-label={T('قيمة المبلغ', 'Amount')} onInput={(e) => setAmount((e.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 6))} /></label>
            <a class="btn wide" href={give} target="_blank" rel="noreferrer">{T('تبرّع الآن', 'Donate now')}</a>
            <p class="note">
              {!CONFIG.campaignUrl && T('يفتح واتساب، ونتفق على طريقة آمنة قبل أي تحويل. ', 'Opens WhatsApp; we agree on a safe method before any transfer. ')}
              <a href={`mailto:${CONFIG.email}?subject=${encodeURIComponent(T('دعم فريق نبراس', 'Supporting Team Nibras'))}&body=${encodeURIComponent(message)}`}>{T('أو بالبريد', 'Or by email')}</a>
            </p>
          </aside>
        </section>

        <section class="wrap crew" aria-label={T('الفريق', 'The team')}>
          {CREW.map((c) => (
            <div key={c.n}>
              <i><Icon n={c.n} /></i>
              <p><b>{t(c.name)}</b><span>{t(c.role)}</span></p>
            </div>
          ))}
          <div>
            <img src="/media/anas-portrait.webp" alt="" />
            <p><b>{T('المدرب أنس الأشقر', 'Coach Anas Al-Ashqar')}</b><span><a href={WAFA} target="_blank" rel="noreferrer">{T('الأول عربياً، سيداري 2026', 'CEDARE 2026, first')}</a></span></p>
          </div>
        </section>

        <section class="band" id="done">
          <div class="wrap">
            <div class="band-head">
              <h2>{T('ما أنجزناه', 'What we have done')}</h2>
              <ul class="tags">
                <li>{T('3 لقاءات تأسيسية', '3 foundation sessions')}</li>
                <li>{T('34 مشاركة من الطلاب', '34 student submissions')}</li>
                <li>{T('نموذج ذكاء اصطناعي', 'An AI model')}</li>
                <li>{T('محاكاة سيارة', 'A car simulation')}</li>
              </ul>
            </div>
            <div class="shots">
              {SHOTS.map((s) => (
                <button type="button" key={s.img} onClick={() => show(s)}>
                  <img src={s.img} alt="" loading="lazy" />
                  {s.video && <i><Icon n="play" /></i>}
                  <span><small>{t(s.when)}</small>{t(s.t)}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section class="wrap todo" id="left">
          <h2>{T('ما تبقّى علينا', 'What is left')}</h2>
          <div class="plan">
            <figure>
              <img src={`${M}/concept-dashboard.webp`} alt={T('تصور للعربة ولوحة البيانات', 'Concept of the rover and dashboard')} loading="lazy" />
              <figcaption>{T('تصور، العربة لم تُبنَ بعد', 'Concept; not built yet')}</figcaption>
            </figure>
            <ol>
              <li class="first"><b><bdi dir="ltr">{money(left)}</bdi></b><span>{T('توفير المبلغ، وهنا دوركم', 'Raising the money: your part')}</span></li>
              {NEXT.map((n) => <li key={n.t[1]}><b>{t(n.when)}</b><span>{t(n.t)}</span></li>)}
            </ol>
          </div>
        </section>

        <section class="wrap story" id="story">
          <h2>{T('القصة كاملة', 'The full story')}</h2>
          <div class="faq">
            {CHAPTERS.map((c, n) => {
              const on = open === c.id;
              const next = CHAPTERS[n + 1];
              return (
                <div key={c.id} id={`ch-${c.id}`} class={on ? 'q open' : 'q'}>
                  <button type="button" aria-expanded={on} onClick={() => setOpen(on ? '' : c.id)}>
                    <span class="long">{t(c.title)}</span><span class="short">{t(SHORT[c.id]!)}</span><i aria-hidden="true">{on ? '−' : '+'}</i>
                  </button>
                  {on && (
                    <article>
                      <h3>{t(c.title)}</h3>
                      {c.blocks.map(block)}
                      {next && <button type="button" class="link" onClick={() => openChapter(next.id)}>{T('التالي: ', 'Next: ')}{t(SHORT[next.id]!)}</button>}
                    </article>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section class="cta">
          <div class="wrap">
            <h2>{T('قد تكون مساهمتك هي التي توفر أول حساس', 'Your gift may be the one that buys the first sensor')}</h2>
            <a class="btn light" href="#give">{T('تبرّع الآن', 'Donate now')}</a>
            {share}
          </div>
        </section>
      </main>

      <footer>
        <div class="wrap">
          <span>{T('فريق نبراس، مبادرة تعليمية من غزة', 'Team Nibras, an educational initiative from Gaza')}</span>
          <a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer">{T('واتساب', 'WhatsApp')}</a>
          <a href={`mailto:${CONFIG.email}`}>{T('البريد', 'Email')}</a>
          <a href="/">{T('موقع أنس الأشقر', 'Anas Al-Ashqar’s website')}</a>
        </div>
      </footer>

      <a class={dock ? 'btn dock on' : 'btn dock'} href="#give">{T('تبرّع الآن', 'Donate now')}<span>{T('المتبقي', 'Remaining')} <bdi dir="ltr">{money(left)}</bdi></span></a>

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

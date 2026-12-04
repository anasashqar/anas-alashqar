import { render, type ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import './styles/support.css';

/* ===== الإعدادات: عدّلها من هنا فقط =====
   campaignUrl: حين تفتح حملة على منصة تبرع ضع رابطها، فتذهب كل أزرار التبرع إليها.
   raised و donations: أضف المبالغ التي وصلتك فعلاً فقط، ويتحدث العداد والقائمة تلقائياً. */
const CONFIG = {
  goal: 3000,
  raised: 0,
  donations: [] as { name: string; amount: number }[],
  campaignUrl: '',
  whatsapp: '970592215136',
  email: 'anasashqar2006@gmail.com',
  pageUrl: 'https://anas-alashqar.pages.dev/support',
};

type Lang = 'ar' | 'en';
type L = [ar: string, en: string];
const M = '/media/support';
const AVATAR = '/media/anas-portrait.webp';
const WAFA =
  'https://www.wafa.ps/news/2026/10/4/%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9-%D9%81%D9%84%D8%B3%D8%B7%D9%8A%D9%86-%D8%AA%D8%AD%D8%B5%D8%AF-%D8%A7%D9%84%D9%85%D8%B1%D9%83%D8%B2-%D8%A7%D9%84%D8%A3%D9%88%D9%84-%D9%81%D9%8A-%D8%AC%D8%A7%D8%A6%D8%B2%D8%A9';

const TITLE: L = ['ثلاثة طلاب من غزة يبنون عربة تكتشف حفر الطريق', 'Three students in Gaza are building a pothole-finding rover'];

const SLIDES: { img: string; tall?: string; video?: string; alt: L; tag?: L }[] = [
  { img: `${M}/students/team-wide.webp`, tall: `${M}/students/team-tall.webp`, video: `${M}/students/talk.mp4`, alt: ['مجد والبراء وعلي خلال لقاء تدريبي', 'Majd, Al-Baraa and Ali in a training session'] },
  { img: '/media/gal-school-robotics.webp', alt: ['عرض النماذج في مدرسة أوائل وقادة', 'Presenting models at Awael wa Qada School'] },
  { img: `${M}/sim.webp`, alt: ['تمرين: سيارة ذكية على الشاشة', 'Exercise: a smart car on screen'] },
  { img: `${M}/concept-dashboard.webp`, alt: ['العربة التي نريد بناءها', 'The rover we want to build'], tag: ['صورة تصورية', 'Concept image'] },
];

const STORY: L[] = [
  ['أنا أنس الأشقر، طالب هندسة أنظمة حاسوب من غزة. أدرّب مجد والبراء وعلي، ثلاثة طلاب في الصف الثامن بمدرسة أوائل وقادة.', 'I am Anas Al-Ashqar, a computer systems engineering student in Gaza. I coach Majd, Al-Baraa and Ali, three eighth graders at Awael wa Qada School.'],
  ['بدأنا من الصفر. وخلال أسابيع صاروا يبنون دوائر Arduino في المحاكي، ويبرمجون المحركات والحساسات، ويدرّبون نماذج ذكاء اصطناعي تميّز الصور.', 'We started from zero. Within weeks they were building Arduino circuits in a simulator, programming motors and sensors, and training AI models that tell images apart.'],
  ['الآن نريد بناء عربة حقيقية تكتشف الحفرة في الطريق، وتميّزها من المطب، وتصوّرها وتضعها على الخريطة، لنشارك بها في «تحدي علوم المستقبل» (التسليم في فبراير ومارس 2027).', 'Now we want to build a real rover that finds a pothole, tells it apart from a speed bump, photographs it and maps it, and enter it in the Future Science Challenge (submission February to March 2027).'],
  ['نحن مستمرون بدعمكم أو بدونه. لكن القطع في غزة غالية، وأدواتي التي كنت أدرّب بها فُقدت. بدعمكم نصل أسرع.', 'We will keep going with or without support. But parts in Gaza are very expensive, and the tools I used to teach with are gone. With you, we get there sooner.'],
];

const COSTS: { t: L; v: number }[] = [
  { t: ['قطع من سوق غزة، 28 بنداً', 'Parts quoted in the Gaza market, 28 items'], v: 2060 },
  { t: ['قطع العربة (تقدير)', 'Rover parts (estimate)'], v: 400 },
  { t: ['لقاءات وتشغيل حتى مارس (تقدير)', 'Sessions and running costs to March (estimate)'], v: 390 },
  { t: ['رسوم وتحويل (تقدير)', 'Fees and transfer (estimate)'], v: 150 },
];

const TIERS: { v: number; t: L }[] = [
  { v: 25, t: ['نحو الحساسات', 'Toward sensors'] },
  { v: 50, t: ['نحو المتحكم والكاميرا', 'Toward the controller and camera'] },
  { v: 100, t: ['نحو العربة ومسار الاختبار', 'Toward the rover and test track'] },
  { v: 250, t: ['نحو مختبر التدريب', 'Toward the training lab'] },
];

/* الأحدث أولاً */
const UPDATES: { date: L; text: L; img: string }[] = [
  { date: ['2 ديسمبر', '2 Dec'], text: ['قراءة الحساسات لحظة بلحظة.', 'Reading sensors live.'], img: `${M}/c-analog.webp` },
  { date: ['29 نوفمبر', '29 Nov'], text: ['محرك يدور بضغطة زر.', 'A motor turns at the press of a button.'], img: `${M}/c-motor.webp` },
  { date: ['22 نوفمبر', '22 Nov'], text: ['في المدرسة: سيارة تقف للمشاة على الشاشة.', 'At school: an on-screen car that stops for people.'], img: `${M}/sim.webp` },
  { date: ['19 نوفمبر', '19 Nov'], text: ['ضوء ملوّن يتغيّر بالكود.', 'A colour light driven by code.'], img: `${M}/d-1119.webp` },
  { date: ['14 نوفمبر', '14 Nov'], text: ['مجد يشغّل الأضواء بالأزرار.', 'Majd switches lights with buttons.'], img: `${M}/c-buttons.webp` },
  { date: ['12 نوفمبر', '12 Nov'], text: ['تدريب نموذج ذكاء اصطناعي يميّز الصور.', 'Training an AI model to tell images apart.'], img: `${M}/ai-classifier.webp` },
  { date: ['8 نوفمبر', '8 Nov'], text: ['ضوء يشتعل بدائرة من صنعهم.', 'A light from a circuit of their own.'], img: `${M}/d-1108.webp` },
];

const money = (n: number) => `$${n.toLocaleString('en-US')}`;

function Icon({ d }: { d: string }) {
  return <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
}
const I = {
  share: 'M12 3v12M7 8l5-5 5 5M5 13v7h14v-7',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.600000-7 10-7 10z',
  next: 'M9 5l7 7-7 7',
  prev: 'M15 5l-7 7 7 7',
  cap: 'M2 9l10-5 10 5-10 5zM6 11.500000V16c3.500000 3 8.500000 3 12 0v-4.500000',
  pin: 'M12 21s7-6 7-11.500000a7 7 0 0 0-14 0C5 15 12 21 12 21zM12 7.500000a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  close: 'M6 6l12 12M18 6L6 18',
};

function Ring({ pct }: { pct: number }) {
  const r = 28;
  const c = 2 * Math.PI * r;
  return (
    <svg class="ring" viewBox="0 0 68 68" role="img" aria-label={`${pct}%`}>
      <circle cx="34" cy="34" r={r} class="ring-bg" />
      {pct > 0 && <circle cx="34" cy="34" r={r} class="ring-fg" stroke-dasharray={`${(c * Math.min(100, pct)) / 100} ${c}`} transform="rotate(-90 34 34)" />}
      <text x="34" y="39" direction="ltr">{pct}%</text>
    </svg>
  );
}

function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ComponentChildren }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open && !ref.current?.open) ref.current?.showModal();
    if (!open) ref.current?.close();
  }, [open]);
  return (
    <dialog ref={ref} class="sheet" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div>
        <header><h3>{title}</h3><button type="button" aria-label="×" onClick={onClose}><Icon d={I.close} /></button></header>
        {children}
      </div>
    </dialog>
  );
}

function Page() {
  const [lang, setLang] = useState<Lang>(() => (new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar'));
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [more, setMore] = useState(false);
  const [allUpdates, setAllUpdates] = useState(false);
  const [sheet, setSheet] = useState<'' | 'give' | 'share'>('');
  const [amount, setAmount] = useState('50');
  const [copied, setCopied] = useState(false);
  const [docked, setDocked] = useState(false);
  const actions = useRef<HTMLDivElement>(null);
  const t = (x: L) => x[lang === 'ar' ? 0 : 1];
  const T = (ar: string, en: string) => t([ar, en]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = `${t(TITLE)} | ${T('فريق نبراس', 'Team Nibras')}`;
  }, [lang]);

  useEffect(() => {
    const el = actions.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setDocked(!e!.isIntersecting && e!.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pct = Math.round((CONFIG.raised / CONFIG.goal) * 100);
  const count = CONFIG.donations.length;
  const give = (v?: number) => {
    if (CONFIG.campaignUrl) {
      window.open(CONFIG.campaignUrl, '_blank', 'noreferrer');
      return;
    }
    if (v) setAmount(String(v));
    setSheet('give');
  };
  const message = T(
    `السلام عليكم أنس، أريد دعم فريق نبراس${amount ? ` بمبلغ $${amount}` : ''}. ما الطريقة المناسبة؟`,
    `Hi Anas, I would like to support Team Nibras${amount ? ` with $${amount}` : ''}. What is the best way?`,
  );
  const url = CONFIG.pageUrl + (lang === 'en' ? '?lang=en' : '');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard is blocked: the address bar still has the link */
    }
  };
  const step = (n: number) => {
    setPlaying(false);
    setSlide((s) => (s + n + SLIDES.length) % SLIDES.length);
  };
  const cur = SLIDES[slide]!;
  const showBudget = () => {
    setMore(true);
    setTimeout(() => document.getElementById('budget')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
  };

  const donations = count ? (
    <ul class="people">
      {CONFIG.donations.map((d, i) => (
        <li key={i}><span class="dot"><Icon d={I.heart} /></span><div><span>{d.name}</span><b><bdi dir="ltr">{money(d.amount)}</bdi></b></div></li>
      ))}
    </ul>
  ) : null;

  return (
    <>
      <header class="nav">
        <div class="wrap">
          <a href="/" class="nav-side">{T('موقع أنس', 'Anas’ site')}</a>
          <span class="logo"><i />{T('نبراس', 'Nibras')}</span>
          <div class="nav-end">
            <button type="button" class="nav-lang" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{T('EN', 'عربي')}</button>
            <button type="button" class="pill outline small" onClick={() => setSheet('share')}>{T('شارك', 'Share')}</button>
          </div>
        </div>
      </header>

      <main class="wrap page">
        <h1 class="title">{t(TITLE)}</h1>

        <div class="media">
          <div class="frame">
            {playing && cur.video ? (
              <video src={cur.video} controls autoPlay playsInline />
            ) : (
              <>
                <picture>
                  {cur.tall && <source media="(max-width: 760px)" srcset={cur.tall} />}
                  <img src={cur.img} alt={t(cur.alt)} />
                </picture>
                {cur.video && (
                  <button type="button" class="play" aria-label={T('تشغيل الفيديو', 'Play video')} onClick={() => setPlaying(true)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500000v13l10-6.500000z" /></svg>
                  </button>
                )}
                {cur.tag && <span class="tag">{t(cur.tag)}</span>}
                <div class="overlay">
                  <span class="by"><img src={AVATAR} alt="" />{T('أنس الأشقر', 'Anas Al-Ashqar')}</span>
                  <p>{t(TITLE)}</p>
                </div>
              </>
            )}
            {/* hidden during playback so they never cover the video controls */}
            {!playing && (
              <div class="arrows">
                <button type="button" aria-label={T('السابق', 'Previous')} onClick={() => step(-1)}><Icon d={lang === 'ar' ? I.next : I.prev} /></button>
                <button type="button" aria-label={T('التالي', 'Next')} onClick={() => step(1)}><Icon d={lang === 'ar' ? I.prev : I.next} /></button>
              </div>
            )}
          </div>
        </div>

        <aside class="side">
          <div class="card">
            <div class="progress">
              <Ring pct={pct} />
              <div>
                <p><b><bdi dir="ltr">{money(CONFIG.raised)}</bdi> {T('جُمع', 'raised')}</b> <span>{T('من', 'of')} <bdi dir="ltr">{money(CONFIG.goal)}</bdi></span></p>
                <small>{count ? T(`${count} مساهمة`, `${count} donations`) : T('كن أول داعم', 'Be the first to give')}</small>
              </div>
            </div>
            <div class="main-actions" ref={actions}>
              <button type="button" class="pill lime" onClick={() => give()}>{T('تبرّع الآن', 'Donate now')}</button>
              <button type="button" class="pill dark" onClick={() => setSheet('share')}>{T('شارك', 'Share')}</button>
            </div>
            <div class="card-extra">
              {donations}
              <ul class="people tiers">
                {TIERS.map((x) => (
                  <li key={x.v}>
                    <button type="button" onClick={() => give(x.v)}>
                      <span class="dot"><Icon d={I.heart} /></span>
                      <div><b><bdi dir="ltr">{money(x.v)}</bdi></b><span>{t(x.t)}</span></div>
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" class="pill outline small wide" onClick={showBudget}>{T('أين يذهب المبلغ', 'Where it goes')}</button>
            </div>
          </div>
        </aside>

        <div class="body">
          <div class="organizer-line"><img src={AVATAR} alt="" /><span><b>{T('أنس الأشقر', 'Anas Al-Ashqar')}</b> {T('ينظم هذه الحملة', 'is organizing this campaign')}</span></div>
          <span class="chip"><Icon d={I.cap} />{T('تعليم وروبوت', 'Education and robotics')}</span>

          <div class={`story ${more ? 'open' : ''}`}>
            {STORY.map((p, i) => <p key={i}>{t(p)}</p>)}
            <div id="budget" class="budget">
              <h4>{T('أين يذهب المبلغ', 'Where the money goes')}</h4>
              <ul>{COSTS.map((c) => <li key={c.v}><span>{t(c.t)}</span><bdi dir="ltr">{money(c.v)}</bdi></li>)}</ul>
              <p>{T('ننشر فاتورة لكل ما نشتريه.', 'We publish a receipt for everything we buy.')}</p>
            </div>
          </div>
          <button type="button" class="read" onClick={() => setMore((v) => !v)}>{more ? T('عرض أقل', 'Read less') : T('اقرأ المزيد', 'Read more')}</button>

          <div class="twin">
            <button type="button" class="pill outline" onClick={() => give()}>{T('تبرّع', 'Donate')}</button>
            <button type="button" class="pill outline" onClick={() => setSheet('share')}>{T('شارك', 'Share')}</button>
          </div>

          <section>
            <h2>{T('المساهمات', 'Donations')} <em>{count}</em></h2>
            {donations ?? <p class="empty">{T('لا مساهمات بعد. كن أول من يفتح الطريق.', 'No donations yet. Be the first to open the road.')}</p>}
          </section>

          <section>
            <h2>{T('التحديثات', 'Updates')} <em>{UPDATES.length}</em></h2>
            <ol class="updates">
              {(allUpdates ? UPDATES : UPDATES.slice(0, 2)).map((u) => (
                <li key={u.date[1]}>
                  <div class="by"><img src={AVATAR} alt="" /><span><b>{T('أنس الأشقر', 'Anas Al-Ashqar')}</b><small>{t(u.date)}</small></span></div>
                  <p>{t(u.text)}</p>
                  <img src={u.img} alt={t(u.text)} loading="lazy" />
                </li>
              ))}
            </ol>
            <button type="button" class="pill outline wide" onClick={() => setAllUpdates((v) => !v)}>
              {allUpdates ? T('عرض أقل', 'Show less') : T('عرض كل التحديثات', 'See all updates')}
            </button>
          </section>

          <section class="spread">
            <h2>{T('المشاركة تساعد أكثر مما تتوقع', 'Sharing helps more than you think')}</h2>
            <p>{T('قد يصل الرابط الذي ترسله إلى من يستطيع الدعم.', 'The link you send may reach someone who can give.')}</p>
            <button type="button" class="pill dark" onClick={() => setSheet('share')}><Icon d={I.share} />{T('شارك الحملة', 'Share the campaign')}</button>
          </section>

          <section>
            <h2>{T('المنظم', 'Organizer')}</h2>
            <div class="organizer">
              <img src={AVATAR} alt="" />
              <div>
                <b>{T('أنس الأشقر', 'Anas Al-Ashqar')}</b>
                <small><Icon d={I.pin} />{T('غزة، فلسطين', 'Gaza, Palestine')}</small>
                <small>{T('الأول عربياً بجائزة سيداري للابتكار البيئي 2026', 'First in the Arab world, CEDARE environmental innovation award 2026')} <a href={WAFA} target="_blank" rel="noreferrer">{T('الخبر', 'News')}</a></small>
                <a class="pill outline small" href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer">{T('تواصل', 'Contact')}</a>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer class="foot"><div class="wrap"><a href="/">{T('موقع أنس الأشقر', 'Anas Al-Ashqar’s website')}</a><span>{T('فريق نبراس، غزة', 'Team Nibras, Gaza')}</span></div></footer>

      <div class={`dock ${docked ? 'on' : ''}`}>
        <button type="button" class="pill lime" onClick={() => give()}>{T('تبرّع', 'Donate')}</button>
        <button type="button" class="pill dark" onClick={() => setSheet('share')}>{T('شارك', 'Share')}</button>
      </div>

      <Sheet open={sheet === 'give'} onClose={() => setSheet('')} title={T('اختر مبلغ مساهمتك', 'Choose your amount')}>
        <div class="amounts">
          {TIERS.map((x) => <button type="button" key={x.v} aria-pressed={amount === String(x.v)} onClick={() => setAmount(String(x.v))}><bdi dir="ltr">${x.v}</bdi></button>)}
        </div>
        <label class="custom">
          <span>$</span>
          <input inputMode="numeric" dir="ltr" value={amount} aria-label={T('المبلغ', 'Amount')} onInput={(e) => setAmount((e.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 6))} />
        </label>
        <a class="pill lime wide" href={`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">{T('تابع عبر واتساب', 'Continue on WhatsApp')}</a>
        <a class="pill outline wide" href={`mailto:${CONFIG.email}?subject=${encodeURIComponent(T('دعم فريق نبراس', 'Supporting Team Nibras'))}&body=${encodeURIComponent(message)}`}>{T('أرسل بالبريد', 'Send by email')}</a>
        <p class="fine">{T('لا يتم أي تحويل قبل أن نتفق معك على طريقة آمنة.', 'No money moves until we agree on a safe method with you.')}</p>
      </Sheet>

      <Sheet open={sheet === 'share'} onClose={() => setSheet('')} title={T('شارك الحملة', 'Share the campaign')}>
        <div class="link"><span dir="ltr">{url.replace('https://', '')}</span><button type="button" class="pill dark small" onClick={copy}>{copied ? T('نُسخ', 'Copied') : T('نسخ', 'Copy')}</button></div>
        <a class="pill outline wide" href={`https://wa.me/?text=${encodeURIComponent(`${t(TITLE)} ${url}`)}`} target="_blank" rel="noreferrer">{T('واتساب', 'WhatsApp')}</a>
        <a class="pill outline wide" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">{T('فيسبوك', 'Facebook')}</a>
        <a class="pill outline wide" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(t(TITLE))}`} target="_blank" rel="noreferrer">X</a>
      </Sheet>
    </>
  );
}

render(<Page />, document.getElementById('app')!);

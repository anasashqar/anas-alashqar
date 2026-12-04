import { render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import './styles/main.css';
import './styles/support.css';
import { MiniStar, TatreezRibbonDivider, TatreezStar } from './components/Motifs';
import { ROAD, STORY, TITLE, WAFA, WINS, type Block, type L } from './data/story';

/* ===== الإعدادات: عدّلها من هنا فقط =====
   campaignUrl: رابط حملتك على منصة التبرع حين تفتحها، فتذهب إليه أزرار الدعم.
   donations: أضف ما وصلك فعلاً فقط، ويتحدث المجموع والقائمة تلقائياً. */
const CONFIG = {
  goal: 3000,
  donations: [] as { amount: number; note: string; when: string }[],
  campaignUrl: '',
  whatsapp: '970592215136',
  email: 'anasashqar2006@gmail.com',
  linkedin: 'https://www.linkedin.com/in/anasalashqar06/',
  facebook: 'https://www.facebook.com/anasashqar06',
  pageUrl: 'https://anas-alashqar.pages.dev/support',
};

type Lang = 'ar' | 'en';
const M = '/media/support';
const money = (n: number) => `$${n.toLocaleString('en-US')}`;

const NAV: { id: string; t: L }[] = [
  { id: 'story', t: ['القصة', 'Story'] },
  { id: 'team', t: ['الفريق', 'Team'] },
  { id: 'build', t: ['العربة', 'The rover'] },
  { id: 'progress', t: ['أين وصلنا', 'Progress'] },
  { id: 'budget', t: ['الميزانية', 'Budget'] },
  { id: 'trust', t: ['ثقتكم', 'Trust'] },
];

const SLIDES: { img: string; video?: string; alt: L }[] = [
  { img: `${M}/students/team-tall.webp`, video: `${M}/students/talk.mp4`, alt: ['مجد والبراء وعلي في لقاء تدريبي', 'Majd, Al-Baraa and Ali in a session'] },
  { img: `${M}/students/listen.webp`, alt: ['خلال لقاء تأسيسي', 'During a foundation session'] },
  { img: `${M}/board.webp`, alt: ['الشرح على اللوح', 'Teaching at the board'] },
  { img: '/media/gal-school-robotics.webp', alt: ['عرض النماذج في مدرسة أوائل وقادة', 'Presenting models at the school'] },
  { img: `${M}/sim.webp`, alt: ['محاكاة السيارة الذكية', 'The smart car simulation'] },
  { img: `${M}/c-motor.webp`, alt: ['دائرة محرك من عمل الطلاب', 'A motor circuit built by the students'] },
  { img: `${M}/concept-dashboard.webp`, alt: ['صورة تصورية للعربة التي نريد بناءها', 'Concept image of the rover we want to build'] },
];

const ICONS = {
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  radar: 'M4 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0M10 8a6 6 0 0 1 0 8M14 5a11 11 0 0 1 0 14M18 3a15 15 0 0 1 0 18',
  tool: 'M15 6a4 4 0 0 0 5 5l-9 9a2.8 2.8 0 0 1-4-4l9-9a4 4 0 0 1-1-1z',
  gift: 'M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7C9 7 7 5.500000 8 4s4 0 4 3c0-3 3-4.500000 4-3s-1 3-4 3',
  share: 'M12 3v12M7 8l5-5 5 5M5 13v7h14v-7',
  chat: 'M21 11.500000a8.500000 8.500000 0 0 1-12.700000 7.400000L3 21l2-5.300000A8.500000 8.500000 0 1 1 21 11.500000z',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  next: 'M9 5l7 7-7 7',
  prev: 'M15 5l-7 7 7 7',
};
const Icon = ({ d }: { d: string }) => <svg class="tn-ic" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;

function Page() {
  const [lang, setLang] = useState<Lang>(() => (new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar'));
  const [amount, setAmount] = useState('50');
  const [slide, setSlide] = useState(0);
  const [active, setActive] = useState('story');
  const [zoom, setZoom] = useState<{ img?: string; video?: string; title: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [dock, setDock] = useState(false);
  const t = (x: L) => x[lang === 'ar' ? 0 : 1];
  const T = (ar: string, en: string) => t([ar, en]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = `${T('فريق نبراس', 'Team Nibras')} | ${t(TITLE)}`;
  }, [lang]);

  useEffect(() => {
    const spy = new IntersectionObserver(
      (es) => {
        const hit = es.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-10% 0px -75% 0px' },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) spy.observe(el);
    });
    const give = document.getElementById('give');
    const onScroll = () => setDock(!!give && give.getBoundingClientRect().bottom < 0);
    window.addEventListener('scroll', onScroll, { passive: true });
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(null);
    window.addEventListener('keydown', esc);
    return () => {
      spy.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', esc);
    };
  }, []);

  const total = CONFIG.donations.reduce((a, d) => a + d.amount, 0);
  const message = T(
    `السلام عليكم أنس، أريد دعم فريق نبراس${amount ? ` بمبلغ $${amount}` : ''}. ما الطريقة المناسبة؟`,
    `Hi Anas, I would like to support Team Nibras${amount ? ` with $${amount}` : ''}. What is the best way?`,
  );
  const giveHref = CONFIG.campaignUrl || `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
  const mailHref = `mailto:${CONFIG.email}?subject=${encodeURIComponent(T('دعم فريق نبراس', 'Supporting Team Nibras'))}&body=${encodeURIComponent(message)}`;
  const toGive = () => document.getElementById('give')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: t(TITLE), url: CONFIG.pageUrl });
      else {
        await navigator.clipboard.writeText(CONFIG.pageUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      /* the visitor closed the share sheet */
    }
  };
  const cur = SLIDES[slide]!;
  const step = (n: number) => setSlide((s) => (s + n + SLIDES.length) % SLIDES.length);

  const block = (b: Block, i: number) => {
    switch (b.k) {
      case 'h':
        return <h2 key={i} id={b.id}><MiniStar size={13} /><span>{t(b.t)}</span></h2>;
      case 'p':
        return <p key={i}>{t(b.t)}</p>;
      case 'strong':
        return <p key={i} class="tn-strong">{t(b.t)}</p>;
      case 'mark':
        return <p key={i} class="tn-mark">{t(b.t)}</p>;
      case 'ul':
        return <ul key={i}>{b.items.map((x) => <li key={x[1]}>{t(x)}</li>)}</ul>;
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
        return (
          <div key={i} class="tn-member">
            <Icon d={ICONS[b.icon]} />
            <div><h3>{t(b.name)} <small>{t(b.role)}</small></h3><p>{t(b.t)}</p></div>
          </div>
        );
      case 'concept':
        return (
          <figure key={i}>
            <button type="button" onClick={() => setZoom({ img: `${M}/concept-dashboard.webp`, title: T('صورة تصورية', 'Concept image') })}>
              <img src={`${M}/concept-dashboard.webp`} alt={T('تصور للعربة', 'Rover concept')} loading="lazy" />
            </button>
            <figcaption>{T('صورة تصورية للعربة، ولم تُبنَ بعد', 'A concept image; the rover is not built yet')}</figcaption>
          </figure>
        );
      case 'road':
        return (
          <ol key={i} class="tn-road">
            {ROAD.map((r) => (
              <li key={r.img}>
                <button type="button" onClick={() => setZoom({ img: r.img, title: t(r.t) })}><img src={r.img} alt={t(r.t)} loading="lazy" /></button>
                <time>{t(r.date)}</time>
                <span>{t(r.t)}</span>
              </li>
            ))}
          </ol>
        );
      case 'wins':
        return (
          <ul key={i} class="tn-wins">
            {WINS.map((w) => (
              <li key={w.t[1]}>
                <bdi dir="ltr">{w.y}</bdi>
                <div>
                  {t(w.t)}
                  <span>
                    {w.link && <a href={w.link.url} target="_blank" rel="noreferrer">{t(w.link.t)}</a>}
                    {w.img && <button type="button" onClick={() => setZoom({ img: w.img, title: t(w.t) })}>{T('الصورة', 'Photo')}</button>}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        );
    }
  };

  return (
    <div class="tn">
      <aside class="tn-side">
        <a class="tn-brand" href="/"><TatreezStar size={34} /><span>{T('فريق نبراس', 'Team Nibras')}</span></a>
        <nav aria-label={T('أقسام الصفحة', 'Sections')}>
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`} class={active === n.id ? 'on' : ''}>{t(n.t)}</a>)}
        </nav>
        <div class="tn-side-mid">
          <h2>{T('ادعموا الطلاب مباشرة', 'Support the students directly')}</h2>
          <p>{T('ساعدوهم يبنوا عربتهم', 'Help them build their rover')}</p>
          <button type="button" class="tn-btn red" onClick={toGive}>{T('ادعم الآن', 'Give now')}</button>
        </div>
        <div class="tn-side-foot">
          <p>{T('مبادرة تعليمية من غزة يقودها أنس الأشقر.', 'An educational initiative from Gaza, led by Anas Al-Ashqar.')}</p>
          <div>
            <a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" title="WhatsApp"><Icon d={ICONS.chat} /></a>
            <a href={`mailto:${CONFIG.email}`} aria-label={T('البريد', 'Email')} title={T('البريد', 'Email')}><Icon d={ICONS.mail} /></a>
            <a href={CONFIG.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><b>in</b></a>
            <a href={CONFIG.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" title="Facebook"><b>f</b></a>
          </div>
          <a href="/" class="tn-home">{T('موقع أنس الأشقر', 'Anas Al-Ashqar’s website')}</a>
        </div>
      </aside>

      <main class="tn-main">
        <header class="tn-top">
          <div>
            <span class="tn-badge"><Icon d={ICONS.gift} />{T(`${CONFIG.donations.length} مساهمة`, `${CONFIG.donations.length} gifts received`)}</span>
            <h1>{T('فريق نبراس', 'Team Nibras')}</h1>
            <p>{t(TITLE)}</p>
          </div>
          <div class="tn-top-actions">
            <button type="button" class="tn-lang" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{T('English', 'عربي')}</button>
            <button type="button" class="tn-btn green" onClick={share}><Icon d={ICONS.share} />{copied ? T('نُسخ الرابط', 'Link copied') : T('شارك', 'Share')}</button>
          </div>
        </header>

        <p class="tn-trust">
          <b>{T('ثلاثة طلاب في الصف الثامن من غزة، ومدرّب.', 'Three eighth graders from Gaza, and their coach.')}</b>{' '}
          {T('كل مساهمة تذهب لقطع المشروع وتدريب الطلاب، وننشر فاتورة لكل ما نشتريه. المدرّب أنس الأشقر، الأول عربياً بجائزة سيداري للابتكار البيئي 2026.', 'Every gift goes to project parts and training, and we publish a receipt for everything we buy. The coach, Anas Al-Ashqar, placed first in the Arab world at the 2026 CEDARE environmental innovation award.')}{' '}
          <a href={WAFA} target="_blank" rel="noreferrer">{T('تحقّق من الخبر', 'Verify')}</a>
        </p>

        <section id="give" class="tn-give">
          <h2>{T('ادعم الفريق', 'Gift a donation')}</h2>
          <div class="tn-give-row">
            <div class="tn-amounts" role="group" aria-label={T('المبلغ', 'Amount')}>
              {['25', '50', '100', '250'].map((v) => <button type="button" key={v} aria-pressed={amount === v} onClick={() => setAmount(v)}><bdi dir="ltr">${v}</bdi></button>)}
              <label><span>$</span><input inputMode="numeric" dir="ltr" value={amount} aria-label={T('مبلغ آخر', 'Other amount')} onInput={(e) => setAmount((e.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 6))} /></label>
            </div>
            <a class="tn-btn red big" href={giveHref} target="_blank" rel="noreferrer">{CONFIG.campaignUrl ? T('تبرّع الآن', 'Donate now') : T('تابع عبر واتساب', 'Continue on WhatsApp')}</a>
          </div>
          <p>{T('لا يتم أي تحويل قبل أن نتفق معك على طريقة آمنة.', 'No money moves until we agree on a safe method with you.')} <a href={mailHref}>{T('أو راسلنا بالبريد', 'Or email us')}</a></p>
        </section>

        <div class="tn-cols">
          <article class="tn-story" id="story">{STORY.map(block)}</article>

          <div class="tn-media">
            <div class="tn-carousel">
              <div class="tn-stage">
              <button
                type="button" class="tn-slide"
                onClick={() => setZoom(cur.video ? { video: cur.video, title: t(cur.alt) } : { img: cur.img, title: t(cur.alt) })}
              >
                <img src={cur.img} alt={t(cur.alt)} />
                {cur.video && <i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.500000v13l10-6.500000z" /></svg></i>}
              </button>
              <button type="button" class="tn-arrow prev" aria-label={T('السابق', 'Previous')} onClick={() => step(-1)}><Icon d={lang === 'ar' ? ICONS.next : ICONS.prev} /></button>
              <button type="button" class="tn-arrow next" aria-label={T('التالي', 'Next')} onClick={() => step(1)}><Icon d={lang === 'ar' ? ICONS.prev : ICONS.next} /></button>
              </div>
              <p>{t(cur.alt)}</p>
              <div class="tn-dots">
                {SLIDES.map((s, n) => <button type="button" key={s.img} class={n === slide ? 'on' : ''} aria-label={`${n + 1}`} onClick={() => setSlide(n)} />)}
              </div>
            </div>

            <div class="tn-total">
              <span><Icon d={ICONS.gift} />{T(`${CONFIG.donations.length} مساهمة`, `${CONFIG.donations.length} gifts`)}</span>
              <b><bdi dir="ltr">{money(total)}</bdi></b>
              <small>{T('من هدف', 'of')} <bdi dir="ltr">{money(CONFIG.goal)}</bdi></small>
              <div><i style={{ width: `${Math.min(100, (total / CONFIG.goal) * 100)}%` }} /></div>
              <p>{CONFIG.donations.length ? T('شكراً لدعمكم.', 'Thank you for your support.') : T('كن أول من يدعم الفريق.', 'Be the first to support the team.')}</p>
            </div>

            {CONFIG.donations.length > 0 && (
              <ul class="tn-gifts">
                {CONFIG.donations.map((d, i) => <li key={i}><small>{d.when}</small><b><bdi dir="ltr">{money(d.amount)}</bdi></b><span>{d.note}</span></li>)}
              </ul>
            )}
          </div>
        </div>

        <TatreezRibbonDivider />

        <section class="tn-end">
          <TatreezStar size={46} />
          <h2>{T('مشينا، وما زلنا نمشي', 'We started, and we are still walking')}</h2>
          <div>
            <button type="button" class="tn-btn red big" onClick={toGive}>{T('ادعم الفريق', 'Support the team')}</button>
            <button type="button" class="tn-btn line big" onClick={share}>{T('شارك الصفحة', 'Share this page')}</button>
          </div>
        </section>

        <div class="horiz-keffiyeh" aria-hidden="true">
          <div class="hk-fishnet" />
          <div class="hk-olive"><div class="hk-olive-track" /></div>
        </div>
      </main>

      <div class={`tn-dock ${dock ? 'on' : ''}`}>
        <span><bdi dir="ltr">{money(total)} / {money(CONFIG.goal)}</bdi></span>
        <button type="button" class="tn-btn red" onClick={toGive}>{T('ادعم الفريق', 'Support')}</button>
      </div>

      {zoom && (
        <div class="lightbox" role="dialog" aria-modal="true" aria-label={zoom.title} onClick={() => setZoom(null)}>
          <div class="lightbox-box tn-box" onClick={(e) => e.stopPropagation()}>
            <div class="lightbox-head">
              <span class="lightbox-meta-pill"><MiniStar size={13} /><span>{zoom.title}</span></span>
              <button type="button" class="icon-nav-btn icon-close-btn" aria-label={T('إغلاق', 'Close')} onClick={() => setZoom(null)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>
              </button>
            </div>
            {zoom.video ? <video class="tn-player" src={zoom.video} controls autoPlay playsInline /> : <img class="lightbox-img" src={zoom.img} alt={zoom.title} />}
          </div>
        </div>
      )}
    </div>
  );
}

render(<Page />, document.getElementById('app')!);

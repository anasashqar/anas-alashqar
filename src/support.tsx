import { render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import './styles/main.css';
import './styles/support.css';
import { MiniStar, TatreezRibbonDivider } from './components/Motifs';
import {
  CampaignCard, ClosingBand, DonateDialog, HeroShell, Lightbox, ShareDialog, ShareFab, ShareIcon, SiteFooter, SiteHeader,
  moneyLine, useReveal, useSpy, type LightboxState,
} from './components/Shared';
import { CAMPAIGN } from './data/campaign';
import { SETTINGS } from './data/settings';
import { INTRO, ROAD, SECTIONS, TITLE, TITLE_EM, WINS, type Block, type L } from './data/story';

type Lang = 'ar' | 'en';
const M = '/media/support';
const CHAPTERS = [{ id: 'about', h: ['التعريف بالحملة', 'About the campaign'] as L, nav: ['الحملة', 'Campaign'] as L, blocks: INTRO }, ...SECTIONS];

function Page() {
  const [lang, setLang] = useState<Lang>(() => (new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar'));
  const [zoom, setZoom] = useState<LightboxState | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [donating, setDonating] = useState(() => new URLSearchParams(location.search).has('donate'));
  const en = lang === 'en';
  const t = (x: L) => x[en ? 1 : 0];
  const T = (ar: string, english: string) => t([ar, english]);

  useReveal();

  // the closing call takes over from the side card and the phone bar, so only one donate card is on screen
  useEffect(() => {
    const end = document.querySelector('.closing-band');
    if (!end) return;
    const obs = new IntersectionObserver(([e]) => document.body.classList.toggle('at-end', !!e?.isIntersecting), { threshold: 0.3 });
    obs.observe(end);
    return () => obs.disconnect();
  }, []);
  const active = useSpy(CHAPTERS.map((c) => c.id));

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = en ? 'ltr' : 'rtl';
    document.title = `${t(CAMPAIGN.team)} | ${t(TITLE)}`;
  }, [lang]);

  // the card is rendered by script, so a link to #give has to be followed once it exists
  useEffect(() => {
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
  }, []);

  const donate = { href: '#give', label: T('تبرّع الآن', 'Donate now'), onClick: () => setDonating(true) };
  const donateButton = <button type="button" class="btn-primary" onClick={donate.onClick}>{donate.label}</button>;
  const nav = CHAPTERS.filter((c) => c.id !== 'progress' && c.id !== 'trust').map((c) => ({ href: `#${c.id}`, label: t(c.nav) }));
  const photo = (src: string, title: string, badge?: string) => setZoom({ items: [{ src, title, badge }], index: 0 });
  const heading = t(TITLE);
  const em = t(TITLE_EM);

  const block = (b: Block, i: number) => {
    switch (b.k) {
      case 'p': return <p key={i}>{t(b.t)}</p>;
      case 'mark': return <p key={i} class="camp-mark">{t(b.t)}</p>;
      case 'ul': return <ul key={i} class="camp-dots">{b.items.map((x) => <li key={x.t[1]}>{x.b && <b>{t(x.b)}: </b>}{t(x.money ? moneyLine(x.t) : x.t)}</li>)}</ul>;
      case 'figure':
        return (
          <figure key={i} class="camp-figure photo">
            <img src={b.src} alt={t(b.t)} loading="lazy" />
            <figcaption>{t(b.t)}</figcaption>
          </figure>
        );
      case 'table':
        return (
          <table key={i} class="camp-table">
            <thead><tr><th>{t(b.head[0])}</th><th>{t(b.head[1])}</th></tr></thead>
            <tbody>
              {b.rows.map((r) => <tr key={r[0][1]}><td>{t(r[0])}</td><td><bdi>{t(r[1])}</bdi></td></tr>)}
              {b.total && <tr class="sum"><td>{t(b.total[0])}</td><td><bdi dir="ltr">{t(b.total[1])}</bdi></td></tr>}
            </tbody>
          </table>
        );
      case 'concept':
        return (
          <figure key={i} class="camp-figure">
            <img src={`${M}/concept-dashboard.webp`} alt={T('تصور للعربة ولوحة البيانات', 'Concept of the rover and dashboard')} loading="lazy" />
            <figcaption>{T('تصور، العربة لم تُبنَ بعد', 'Concept; not built yet')}</figcaption>
          </figure>
        );
      case 'road':
        return (
          <div key={i} class="camp-shots">
            {ROAD.map((r, n) => (
              <button type="button" key={r.img} title={t(r.t)} onClick={() => setZoom({ items: ROAD.map((x) => ({ src: x.img, title: t(x.t), badge: t(x.date) })), index: n })}>
                <img src={r.img} alt={t(r.t)} loading="lazy" />
                <span>{t(r.date)}</span>
              </button>
            ))}
          </div>
        );
      case 'needs':
        return (
          <div key={i} class="camp-needs">
            {b.items.map((x) => <div key={x.h[1]}><h3>{t(x.h)}</h3><p>{t(x.t)}</p></div>)}
          </div>
        );
      case 'wins':
        return (
          <ol key={i} class="timeline camp-wins">
            {WINS.map((w) => (
              <li class="tl-item" key={w.t[1]}>
                <div class="tl-node" aria-hidden="true"><MiniStar size={14} /></div>
                <div class="tl-body">
                  <div class="tl-meta"><span class="tl-year ltr">{w.y}</span></div>
                  <h3>{t(w.t)}</h3>
                  <div class="post-links">
                    {w.img && <button type="button" class="post-more-btn" onClick={() => photo(w.img!, t(w.t), w.y)}>{T('الصورة', 'Photo')}</button>}
                    {w.link && <a class="post-ext-link" href={w.link} target="_blank" rel="noreferrer">{T('المصدر', 'Source')}</a>}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        );
    }
  };

  return (
    <>
      <SiteHeader
        en={en}
        home="/"
        nav={nav}
        active={active}
        cta={{ ...donate, label: T('تبرّع', 'Donate') }}
        tools={<button type="button" class="hero-quiet-link" onClick={() => setLang(en ? 'ar' : 'en')}>{T('English', 'عربي')}</button>}
      />

      <main id="top">
        <HeroShell
          wide
          media={
            <button
              type="button"
              class="camp-photo"
              onClick={() => setZoom({ items: [{ video: `${M}/students/talk.mp4`, poster: `${M}/students/coach-team-tall.webp`, title: T('المدرب مع مجد والبراء وعلي', 'The coach with Majd, Al-Baraa and Ali') }], index: 0 })}
              aria-label={T('شاهد الفريق', 'Watch the team')}
            >
              <img src={`${M}/students/coach-team.webp`} alt={T('المدرب أنس مع مجد والبراء وعلي', 'Coach Anas with Majd, Al-Baraa and Ali')} />
              <i aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z" /></svg></i>
            </button>
          }
        >
          <div class="breadcrumb"><MiniStar size={11} /><span>{T('حملة جارية · غزة، فلسطين', 'Campaign open · Gaza, Palestine')}</span></div>
          <h1 class="profile-title camp-title">{heading.replace(em, '')}<em>{em}</em></h1>
          <p class="profile-sub">{t(CAMPAIGN.sub)}</p>
          <hr class="hero-rule" />
          <div class="btn-cluster">
            {donateButton}
            <a class="btn-outline" href="#about">{T('القصة', 'The story')}</a>
          </div>
        </HeroShell>

        <TatreezRibbonDivider />

        <div class="editorial-layout">
          <div class="wrap editorial-grid camp-grid">
            <article>
              {CHAPTERS.map((c, n) => (
                <section id={c.id} class="chapter reveal" data-reveal key={c.id}>
                  <div class="chapter-head"><span class="chapter-num ltr">{String(n + 1).padStart(2, '0')}</span><h2>{t(c.h)}</h2></div>
                  <div class="camp-prose">{c.blocks.map(block)}</div>
                </section>
              ))}
            </article>
            <aside class="camp-aside" id="give">
              <CampaignCard en={en} action={donate} />
            </aside>
          </div>
        </div>

        <ClosingBand kicker={T('بعربة من صنع أيديهم · الهدف $1,790', 'A rover built by their hands · Goal $1,790')} title={T('كن شريكهم في بلوغ', 'Be their partner to')} em={T('خط البداية', 'the starting line')}>
          {donateButton}
        </ClosingBand>
      </main>

      <SiteFooter en={en} links={[{ href: '/', label: T('الموقع الرئيسي', 'Main site') }, ...nav]} />

      {shareOpen && (
        <ShareDialog
          en={en}
          url={SETTINGS.pageUrl}
          heading={T('شارك الحملة', 'Share the campaign')}
          text={heading}
          card={{ image: `${M}/students/coach-team-tall.webp`, name: t(CAMPAIGN.team), sub: t(CAMPAIGN.sub) }}
          onClose={() => setShareOpen(false)}
        />
      )}
      <ShareFab label={T('شارك الحملة', 'Share')} url={SETTINGS.pageUrl} title={heading} onOpen={() => setShareOpen(true)} />
      <div class="camp-dock">
        {donateButton}
        <button type="button" class="btn-outline" aria-label={T('شارك الحملة', 'Share')} onClick={() => setShareOpen(true)}><ShareIcon /></button>
      </div>
      {donating && <DonateDialog en={en} onClose={() => setDonating(false)} />}
      <Lightbox en={en} state={zoom} onChange={setZoom} />
    </>
  );
}

render(<Page />, document.getElementById('app')!);

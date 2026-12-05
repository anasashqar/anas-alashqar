import { render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import './styles/main.css';
import './styles/support.css';
import { MiniStar, TatreezRibbonDivider } from './components/Motifs';
import {
  CampaignCard, ClosingBand, DonateDialog, HeroShell, Lightbox, ShareDialog, ShareFab, ShareIcon, SiteFooter, SiteHeader,
  money, moneyLine, useReveal, useSpy, type LightboxState,
} from './components/Shared';
import { CAMPAIGN } from './data/campaign';
import { SETTINGS } from './data/settings';
import { CLOSING, COVER, HERO_FACTS, HERO_LINE, KICKER, MONEY_NOW, ROAD, SECTIONS, SESSIONS, SHARE_TEXT, TITLE, TITLE_EM, WINS, type Block, type L } from './data/story';

type Lang = 'ar' | 'en';
const M = '/media/support';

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

  const active = useSpy(SECTIONS.map((c) => c.id));
  const pageUrl = en ? `${SETTINGS.pageUrl}?lang=en` : SETTINGS.pageUrl;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = en ? 'ltr' : 'rtl';
    document.title = `${t(CAMPAIGN.team)} | ${t(TITLE)}`;
  }, [lang]);

  // the card is rendered by script, so a link to a section has to be followed once it exists
  useEffect(() => {
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
  }, []);

  const donate = { href: '#give', label: T('تبرّع الآن', 'Donate now'), onClick: () => setDonating(true) };
  const donateButton = <button type="button" class="btn-primary" onClick={donate.onClick}>{donate.label}</button>;
  const shareLabel = T('شارك الحملة', 'Share campaign');
  const nav = SECTIONS.map((c) => ({ href: `#${c.id}`, label: t(c.nav) }));
  const photo = (src: string, title: string, badge?: string) => setZoom({ items: [{ src, title, badge }], index: 0 });
  const heading = t(TITLE);
  const em = t(TITLE_EM);

  const block = (b: Block, i: number) => {
    switch (b.k) {
      case 'p': return <p key={i}>{b.lead && <b>{t(b.lead)} </b>}{t(b.t)}</p>;
      case 'h4': return <h3 key={i} class="camp-sub">{t(b.t)}</h3>;
      case 'strong': return <p key={i} class="camp-mark">{t(b.t)}</p>;
      case 'money': return <p key={i}>{t(moneyLine(MONEY_NOW))}</p>;
      case 'figure':
        return (
          <figure key={i} class="camp-figure photo">
            <img src={b.src} alt={t(b.t)} loading="lazy" />
            <figcaption>{t(b.t)}</figcaption>
          </figure>
        );
      case 'concept':
        return (
          <figure key={i} class="camp-figure">
            <img src={`${M}/concept-dashboard.webp`} alt={t(b.t)} loading="lazy" />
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
      case 'prices':
        return (
          <div key={i} class="camp-prices">
            <h3 class="camp-sub">{t(b.h)}</h3>
            <ul>
              {b.items.map((x) => (
                <li key={x.n[1]}>
                  <span class="cp-name">{t(x.n)}</span>
                  <span class="cp-world">{T('عالمياً نحو', 'Globally about')} <bdi dir="ltr">{x.world}</bdi></span>
                  <b><bdi dir="ltr">{x.ils} ₪</bdi></b>
                  <span class="cp-gaza">{T('في غزة، نحو', 'In Gaza, about')} <bdi dir="ltr">${x.usd}</bdi></span>
                </li>
              ))}
            </ul>
            <small>{t(b.note)}</small>
          </div>
        );
      case 'packs':
        return (
          <div key={i}>
            <h3 class="camp-sub">{t(b.h)}</h3>
            <ul class="camp-packs">
              {CAMPAIGN.packages.map((k) => <li key={k.v}><b class="ltr">{money(k.v)}</b><span>{t(k.t)}</span></li>)}
            </ul>
          </div>
        );
      case 'dots':
        return (
          <div key={i}>
            <h3 class="camp-sub">{t(b.h)}</h3>
            <ul class="camp-dots">{b.items.map((x) => <li key={x[1]}>{t(x)}</li>)}</ul>
          </div>
        );
      case 'sessions':
        return (
          <ul key={i} class="camp-sessions">
            {SESSIONS.map((x, n) => (
              <li key={x.img}>
                <button type="button" onClick={() => setZoom({ items: SESSIONS.map((y) => ({ src: y.img, title: t(y.t) })), index: n })}>
                  <img src={x.img} alt={t(x.t)} style={{ objectPosition: x.pos }} loading="lazy" />
                  <span>{t(x.t)}</span>
                </button>
              </li>
            ))}
          </ul>
        );
      case 'road':
        return (
          <ol key={i} class="camp-proof">
            {ROAD.map((r, n) => (
              <li key={r.img} class={r.wide ? 'wide' : ''}>
                <button type="button" onClick={() => setZoom({ items: ROAD.map((x) => ({ src: x.img, title: t(x.t), badge: t(x.date) })), index: n })}>
                  <img src={r.img} alt={t(r.t)} loading="lazy" />
                </button>
                <p><b>{t(r.date)}</b> {t(r.t)}</p>
              </li>
            ))}
          </ol>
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
                  {w.note && <p class="camp-note">{t(w.note)}</p>}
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
        cta={{ ...donate, label: T('تبرّع', 'Donate'), heart: true }}
        tools={<button type="button" class="hero-quiet-link" onClick={() => setLang(en ? 'ar' : 'en')}>{T('English', 'عربي')}</button>}
      />

      <main id="top">
        <HeroShell
          wide
          media={
            <figure class="camp-cover">
              <button
                type="button"
                class="camp-photo"
                onClick={() => setZoom({ items: [{ video: `${M}/students/talk.mp4`, poster: `${M}/students/coach-team-tall.webp`, title: t(COVER) }], index: 0 })}
                aria-label={T('شاهد الفريق', 'Watch the team')}
              >
                <img src={`${M}/students/coach-team.webp`} alt={t(COVER)} />
                <i aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z" /></svg>{T('شاهد', 'Watch')}</i>
              </button>
              <figcaption>{t(COVER)}</figcaption>
            </figure>
          }
        >
          <div class="breadcrumb"><MiniStar size={11} /><span>{t(KICKER)}</span></div>
          <h1 class="profile-title camp-title">{heading.replace(em, '')}<em>{em}</em></h1>
          <p class="profile-sub camp-lead">{t(HERO_LINE)}</p>
          <dl class="camp-facts">
            {HERO_FACTS.map((f) => <div key={f.t[1]}><dt>{t(f.t)}</dt><dd>{t(f.v)}</dd></div>)}
          </dl>
          <div class="btn-cluster">
            {donateButton}
            <a class="btn-outline" href="#desk">{T('اقرأ القصة', 'Read the story')}</a>
          </div>
        </HeroShell>

        <TatreezRibbonDivider />

        <div class="editorial-layout">
          <div class="wrap editorial-grid camp-grid">
            <article>
              {SECTIONS.map((c, n) => (
                <section id={c.id} class="chapter reveal" data-reveal key={c.id}>
                  <div class="chapter-head"><span class="chapter-num ltr">{String(n + 1).padStart(2, '0')}</span><h2>{t(c.h)}</h2></div>
                  <div class="camp-prose">{c.blocks.map(block)}</div>
                </section>
              ))}
            </article>
            <aside class="camp-aside" id="give">
              <CampaignCard en={en} action={donate} remind />
            </aside>
          </div>
        </div>

        <ClosingBand long kicker={t(CAMPAIGN.team)} title={t(CLOSING.title)} em={t(CLOSING.em)} text={t(CLOSING.text)}>
          {donateButton}
          <button type="button" class="btn-outline" onClick={() => setShareOpen(true)}><ShareIcon /><span>{shareLabel}</span></button>
        </ClosingBand>
      </main>

      <SiteFooter en={en} links={[{ href: '/', label: T('الموقع الرئيسي', 'Main site') }, ...nav]} />

      <ShareFab label={shareLabel} url={pageUrl} title={t(SHARE_TEXT)} onOpen={() => setShareOpen(true)} />
      <div class="camp-dock">
        {donateButton}
        <button type="button" class="btn-outline" aria-label={shareLabel} onClick={() => setShareOpen(true)}><ShareIcon /></button>
      </div>

      {shareOpen && (
        <ShareDialog
          en={en}
          url={pageUrl}
          heading={shareLabel}
          text={t(SHARE_TEXT)}
          card={{ image: `${M}/students/coach-team-tall.webp`, name: t(CAMPAIGN.team), sub: t(CAMPAIGN.sub) }}
          onClose={() => setShareOpen(false)}
        />
      )}
      {donating && <DonateDialog en={en} remind onClose={() => setDonating(false)} />}
      <Lightbox en={en} state={zoom} onChange={setZoom} />
    </>
  );
}

render(<Page />, document.getElementById('app')!);

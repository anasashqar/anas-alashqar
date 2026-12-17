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
import { CLOSING, COVER, HERO_FACTS, HERO_LINE, HERO_RULE, MONEY_NOW, ROAD, SECTIONS, SESSIONS, SHARE_TEXT, TITLE, TITLE_EM, WINS, type Block, type L } from './data/story';

type Lang = 'ar' | 'en';
const M = '/media/support';

const order = ['desk', 'proof', 'build', 'start', 'budget', 'who'];
const chapters = [...SECTIONS].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

function Page() {
  const [lang, setLang] = useState<Lang>(() => (new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar'));
  const [zoom, setZoom] = useState<LightboxState | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [donating, setDonating] = useState(() => new URLSearchParams(location.search).has('donate'));
  const [coachOpen, setCoachOpen] = useState(false);
  const [budgetOpen, setBudgetOpen] = useState(location.hash === '#budget');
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

  const active = useSpy(chapters.map((c) => c.id));
  const pageUrl = en ? `${SETTINGS.pageUrl}?lang=en` : SETTINGS.pageUrl;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = en ? 'ltr' : 'rtl';
    document.title = t(TITLE);
    const u = new URL(location.href);
    if (en) u.searchParams.set('lang', 'en');
    else u.searchParams.delete('lang');
    if (u.href !== location.href) history.replaceState(null, '', u);
  }, [lang]);

  // the card is rendered by script, so a link to a section has to be followed once it exists
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  const donate = { href: '#give', label: T('تبرّع الآن', 'Donate now'), onClick: () => setDonating(true) };
  const offer = 'https://wa.me/' + SETTINGS.receiptWhatsapp + '?text=' + encodeURIComponent(
    T('السلام عليكم أنس، لديّ قطعة إلكترونية قد تفيد فريق نبراس. هل يمكنني إرسال مواصفاتها؟', 'Hi Anas, I may have a part for Team Nibras. Can I send you the specifications?')
  );
  const donateButton = <button type="button" class="btn-primary" onClick={donate.onClick}>{donate.label}</button>;
  const shareLabel = T('شارك الحملة', 'Share campaign');
  const nav = chapters.map((c) => ({ href: `#${c.id}`, label: t(c.nav) }));
  const photo = (src: string, title: string, badge?: string) => setZoom({ items: [{ src, title, badge }], index: 0 });
  const heading = t(TITLE);
  const em = t(TITLE_EM);

  const block = (b: Block, i: number) => {
    switch (b.k) {
      case 'p': return <p key={i}>{b.lead && <b>{t(b.lead)} </b>}{t(b.t)}</p>;
      case 'h4': return <h3 key={i} class="camp-sub">{t(b.t)}</h3>;
      case 'strong': return <p key={i} class="camp-mark"><MiniStar size={13} /><span>{t(b.t)}</span></p>;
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
          <div key={i} class="camp-table-wrap">
            <table class="camp-table">
              <thead><tr><th>{t(b.head[0])}</th><th>{t(b.head[1])}</th></tr></thead>
              <tbody>
                {b.rows.map((r) => <tr key={r[0][1]}><td>{t(r[0])}</td><td><bdi>{t(r[1])}</bdi></td></tr>)}
                {b.total && <tr class="sum"><td>{t(b.total[0])}</td><td><bdi dir="ltr">{t(b.total[1])}</bdi></td></tr>}
              </tbody>
            </table>
          </div>
        );
      case 'prices':
        return (
          <div key={i}>
            <h3 class="camp-sub">{t(b.h)}</h3>
            <div class="camp-table-wrap">
              <table class="camp-table camp-prices">
                <thead><tr>{b.head.map((h) => <th key={h[1]}>{t(h)}</th>)}</tr></thead>
                <tbody>
                  {b.items.map((x) => <tr key={x.n[1]}><td>{t(x.n)}</td><td><bdi dir="ltr">{x.world}</bdi></td><td><bdi>{en ? `ILS ${x.ils}` : `${x.ils} شيكل`}</bdi></td></tr>)}
                </tbody>
              </table>
            </div>
            <p class="camp-small">{t(b.note)}</p>
          </div>
        );
      case 'parts':
        return (
          <div key={i}>
            <h3 class="camp-sub">{t(b.h)}</h3>
            <div class="camp-table-wrap">
              <table class="camp-table camp-parts">
                <thead><tr><th>{T('القطعة', 'Part')}</th><th>{T('العدد', 'Quantity')}</th><th>{T('سعر الواحدة ₪', 'Unit Price (ILS)')}</th><th>{T('المجموع ₪', 'Total (ILS)')}</th></tr></thead>
                <tbody>
                  {b.rows.map((r) => <tr key={r.n[1]}><td>{t(r.n)}{r.est && ' *'}</td><td>{r.q}</td><td>{r.ils}</td><td>{r.q * r.ils}</td></tr>)}
                  <tr class="sum"><td colSpan={3}>{T('الإجمالي', 'Total')}</td><td>{b.total.toLocaleString('en-US')}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'note': return <p key={i} class="camp-small">{t(b.t)}</p>;
      case 'sheet':
        return (
          <figure key={i} class="camp-sheet">
            <button type="button" onClick={() => photo(b.src, t(b.t))}><img src={b.src} alt={t(b.t)} loading="lazy" /></button>
            <figcaption class="camp-small">{t(b.t)} · <button type="button" class="camp-sheet-hint" onClick={() => photo(b.src, t(b.t))}>{T('اضغط لتكبير الكشف', 'Tap to enlarge')}</button></figcaption>
          </figure>
        );
      case 'packs':
        return (
          <div key={i}>
            <h3 class="camp-sub">{t(b.h)}</h3>
            <ul class="camp-packs">
              {CAMPAIGN.packages.map((k) => <li key={k.v}><b class="ltr">{money(k.v)}</b><span>{t(k.long)}</span></li>)}
            </ul>
          </div>
        );
      case 'dots':
        return <ul key={i} class="camp-dots">{b.items.map((x) => <li key={x[1]}>{t(x)}</li>)}</ul>;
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
                  <p class="camp-note">{t(w.note)}</p>
                  <p class="camp-role">{T('دوري', 'My role')}: <b>{t(w.role)}</b></p>
                  <div class="camp-proofs">
                    {w.photos.map((ph) => (
                      <figure key={ph.src}>
                        <button type="button" onClick={() => photo(ph.src, t(ph.t), w.y)}><img src={ph.src} alt={t(ph.t)} style={ph.pos ? { objectPosition: ph.pos } : undefined} loading="lazy" /></button>
                        <figcaption>{t(ph.t)}</figcaption>
                      </figure>
                    ))}
                  </div>
                  {w.links.length > 0 && (
                    <div class="post-links">
                      {w.links.map((l) => <a key={l.url} class="post-ext-link" href={l.url} target="_blank" rel="noreferrer">{t(l.t)}</a>)}
                    </div>
                  )}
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
        tools={
          <button type="button" class="lang-toggle" onClick={() => setLang(en ? 'ar' : 'en')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
            <span>{T('English', 'عربي')}</span>
          </button>
        }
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
              <figcaption>{t(HERO_RULE)}</figcaption>
            </figure>
          }
        >
          <h1 class="profile-title camp-title">{heading.replace(em, '')}<em>{em}</em></h1>
          <p class="profile-sub camp-lead">{t(HERO_LINE)}</p>
          <p class="camp-rule"><MiniStar size={12} /><span>{t(COVER)}</span></p>
          <dl class="camp-facts">
            {HERO_FACTS.map((f) => <div key={f.t[1]}><dt>{t(f.t)}</dt><dd>{t(f.v)}</dd></div>)}
          </dl>
          <div class="btn-cluster">
            {donateButton}
            <a class="btn-outline" href="#budget" onClick={() => setBudgetOpen(true)}>{T('قائمة الاحتياجات', 'View budget')}</a>
            <a class="hero-quiet-link" href="#desk">{T('قصة الفريق', 'Our story')}</a>
          </div>
        </HeroShell>

        <TatreezRibbonDivider />

        <div class="wrap campaign-path">
          <a href="#proof"><b>{T('18 ساعة', '18 hours')}</b>{T('تدريب الطلاب', 'Student training')}</a>
          <a href="#proof"><b>{T('34 تسجيلًا', '34 recordings')}</b>{T('من تجارب الفريق', 'Student experiments')}</a>
          <a href="#build"><b>{T('370 صورة', '370 images')}</b>{T('من شوارع غزة', 'Roads in Gaza')}</a>
        </div>
        <div class="editorial-layout">
          <div class="wrap editorial-grid camp-grid">
            <article>
              {chapters.map((c, n) => {
                const isWho = c.id === 'who';
                const winsIdx = isWho ? c.blocks.findIndex((b) => b.k === 'wins') : -1;
                const isBudget = c.id === 'budget';
                const partsStart = isBudget ? c.blocks.findIndex((b) => b.k === 'parts') : -1;
                const noteEnd = isBudget ? c.blocks.findIndex((b) => b.k === 'note') : -1;
                return (
                  <section id={c.id} class="chapter reveal" data-reveal key={c.id}>
                    <div class="chapter-head"><span class="chapter-num ltr">{String(n + 1).padStart(2, '0')}</span><h2>{t(c.h)}</h2></div>
                    <div class="camp-prose">
                      {isBudget && partsStart > 0 && noteEnd >= partsStart ? (
                        <>
                          {c.blocks.slice(0, partsStart).map((b, j) => block(b, j))}
                          <button type="button" class="post-more-btn camp-coach-more" aria-expanded={budgetOpen} onClick={() => setBudgetOpen((v) => !v)}>
                            {budgetOpen ? T('إخفاء التفصيل الكامل ▴', 'Hide itemised breakdown ▴') : T('عرض التفصيل الكامل للقطع والتكاليف ▾', 'Show full itemised breakdown ▾')}
                          </button>
                          {budgetOpen && <div class="camp-coach-extra">{c.blocks.slice(partsStart, noteEnd + 1).map((b, j) => block(b, partsStart + j))}</div>}
                          <div class="part-offer">
                            <h3>{T('لديك قطعة يمكن أن يستفيد منها الفريق؟', 'Have a spare component?')}</h3>
                            <p>{T('نرحّب بالأدوات المستعملة بحالة جيدة. أرسل صورة القطعة أو رقم طرازها للتحقّق من ملاءمتها قبل الشراء أو الشحن.', 'Used parts in working order are welcome. Send a photo or model number so we can check compatibility before you buy or ship anything.')}</p>
                            <a class="post-ext-link" href={offer} target="_blank" rel="noreferrer">{T('تواصل مع أنس عبر واتساب', 'Message Anas on WhatsApp')} ↗</a>
                          </div>
                          {c.blocks.slice(noteEnd + 1).map((b, j) => block(b, noteEnd + 1 + j))}
                        </>
                      ) : isWho && winsIdx > 0 ? (
                        <>
                          {block(c.blocks[0]!, 0)}
                          <button type="button" class="post-more-btn camp-coach-more" aria-expanded={coachOpen} onClick={() => setCoachOpen((v) => !v)}>
                            {coachOpen ? T('إخفاء سجل التدريب والإنجازات ▴', 'Hide coaching record & milestones ▴') : T('عرض سجل التدريب والإنجازات ▾', 'Show coaching record & milestones ▾')}
                          </button>
                          {coachOpen && <div class="camp-coach-extra">{c.blocks.slice(1, winsIdx + 1).map((b, j) => block(b, j + 1))}</div>}
                          {c.blocks.slice(winsIdx + 1).map((b, j) => block(b, winsIdx + 1 + j))}
                        </>
                      ) : c.blocks.map(block)}
                    </div>
                  </section>
                );
              })}
            </article>
            <aside class="camp-aside" id="give">
              <CampaignCard en={en} action={donate} remind onShare={() => setShareOpen(true)} />
            </aside>
          </div>
        </div>

        <ClosingBand long kicker={t(CAMPAIGN.team)} title={t(CLOSING.title)} em={t(CLOSING.em)} text={t(CLOSING.text)}>
          {donateButton}
          <a class="btn-outline" href={offer} target="_blank" rel="noreferrer">{T('توفير قطعة', 'Offer a part')}</a>
          <button type="button" class="btn-outline" onClick={() => setShareOpen(true)}><ShareIcon /><span>{shareLabel}</span></button>
        </ClosingBand>
      </main>

      <SiteFooter en={en} links={nav} />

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

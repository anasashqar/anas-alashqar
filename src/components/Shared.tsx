/// <reference types="vite/client" />
/** الهيكل المشترك بين الموقع وصفحة الدعم: أي تعديل هنا يظهر في الصفحتين. */
import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { CAMPAIGN, type L } from '../data/campaign';
import { moneyAtLaunch } from '../data/money';
import { ANNOUNCEMENT, SITE } from '../data/profile';
import { SETTINGS } from '../data/settings';
import { MiniStar, OliveBranchIllustration, TatreezStar, WatermelonIllustration } from './Motifs';

export const money = (n: number) => `$${n.toLocaleString('en-US')}`;

/** القيم التجريبية لا تظهر في النسخة المنشورة */
export const showLaunchData = !SETTINGS.demo || import.meta.env.DEV;
/** سطر مستلم المال: من الإعدادات بعد الإطلاق، وإلا السطر المؤقت */
export const moneyLine = (now: L): L => (showLaunchData ? moneyAtLaunch() : now);

const stroke = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': true } as const;

export const ShareIcon = () => (
  <svg width="14" height="14" {...stroke}><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13" /></svg>
);
const CloseButton = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <button type="button" class="icon-nav-btn icon-close-btn" aria-label={label} title={label} onClick={onClick}>
    <svg {...stroke}><path d="M18 6L6 18M6 6l12 12" /></svg>
  </button>
);

/** نافذة المتصفح الأصلية: طبقة علوية وحصر للتركيز وزر Esc بلا أي مكتبة */
export function Modal({ label, kind, onClose, children }: { label: string; kind: string; onClose: () => void; children: ComponentChildren }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    if (!d.open) d.showModal();
    d.focus(); // keep the focus ring off the first button until Tab is used
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      class={`modal ${kind}`}
      tabIndex={-1}
      aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {children}
    </dialog>
  );
}

/** Smooth one-time scroll reveal for every [data-reveal] node (never flickers back out) */
export function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in-view');
            obs.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.01 }
    );
    document.querySelectorAll('[data-reveal]').forEach((n) => obs.observe(n));
    return () => obs.disconnect();
  }, []);
}

/** The id of the section currently being read */
export function useSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit?.target.id) setActive(hit.target.id);
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: 0.01 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  return active;
}

export interface NavLink { href: string; label: string }
export interface Action extends NavLink { onClick?: () => void; heart?: boolean }

const act = (a: Action) => a.onClick && ((e: Event) => { e.preventDefault(); a.onClick!(); });

export function SiteHeader({ en, home, nav, active, cta, tools, announce }: {
  en?: boolean;
  home: string;
  nav: NavLink[];
  active?: string;
  cta: Action;
  tools?: ComponentChildren;
  announce?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (!(event.target as Element).closest('.header-nav,.menu-toggle')) setMenuOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenuOpen(false); toggleRef.current?.focus(); }
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [menuOpen]);
  const chromeRef = useRef<HTMLDivElement>(null);
  const topbarRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Scroll progress + direction-aware sticky header, written straight to the DOM (no re-renders)
  useEffect(() => {
    const syncTopbarHeight = () => chromeRef.current?.style.setProperty('--topbar-h', `${topbarRef.current?.offsetHeight ?? 0}px`);
    syncTopbarHeight();
    let raf = 0;
    let lastY = window.scrollY;
    let accum = 0;
    const setHidden = (v: boolean) => chromeRef.current?.classList.toggle('topbar-hidden', v);
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      chromeRef.current?.classList.toggle('past-hero', y > 380);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, y / max)) : 0})`;
      const dy = y - lastY;
      lastY = y;
      if ((dy > 0 && accum < 0) || (dy < 0 && accum > 0)) accum = 0;
      accum += dy;
      if (y <= 24) { setHidden(false); accum = 0; }
      else if (accum > 10 && y > 64) { setHidden(true); accum = 0; }
      else if (accum < -4) { setHidden(false); accum = 0; }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncTopbarHeight, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', syncTopbarHeight);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={chromeRef} class="site-chrome">
      {announce && ANNOUNCEMENT.enabled && (
        <div ref={topbarRef} class="topbar" role="region" aria-label="شريط الإعلانات">
          <div class="wrap topbar-in">
            <div class="topbar-note">
              <span class="topbar-dot" aria-hidden="true" />
              {ANNOUNCEMENT.badge && (
                <>
                  {ANNOUNCEMENT.ctaHref
                    ? <a href={ANNOUNCEMENT.ctaHref} class="topbar-badge-link">{ANNOUNCEMENT.badge}</a>
                    : <span class="topbar-badge">{ANNOUNCEMENT.badge}</span>}
                  <span class="topbar-sep" aria-hidden="true">·</span>
                </>
              )}
              <span class="topbar-text">{ANNOUNCEMENT.text}</span>
            </div>
            {ANNOUNCEMENT.dateLabel && <span class="topbar-loc">{ANNOUNCEMENT.dateLabel}</span>}
          </div>
        </div>
      )}
      <header class="site-header">
        <div ref={progressRef} class="scroll-progress" aria-hidden="true" />
        <div class="wrap header-main">
          <a href={home} class="wordmark">
            <span>{en ? 'Anas' : SITE.firstName}</span>
            <em>{en ? 'Al-Ashqar' : SITE.lastName}</em>
          </a>
          <nav id="section-menu" class={menuOpen ? 'header-nav mobile-open' : 'header-nav'} aria-label={en ? 'Main' : 'التنقل الرئيسي'}>
            {nav.map((l) => <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} class={l.href === `#${active}` ? 'on' : ''}>{l.label}</a>)}
          </nav>
          <div class="header-tools">
            {tools}
            <button ref={toggleRef} type="button" class="menu-toggle" aria-label={en ? 'Sections' : 'أقسام الموقع'}
              aria-controls="section-menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
              <svg {...stroke}><path d={menuOpen ? 'M5 5l14 14M19 5 5 19' : 'M3 6h18M3 12h18M3 18h18'} /></svg>
            </button>
            <a href={cta.href} class={`cta-crimson ${cta.heart ? 'heart' : ''}`} onClick={act(cta) || undefined}>
              {cta.heart
                ? <svg {...stroke}><path d="M12 20s-8-4.8-8-11a4.4 4.4 0 0 1 8-2.5 4.4 4.4 0 0 1 8 2.5c0 6.2-8 11-8 11z" /></svg>
                : <svg {...stroke}><path d="M12 5v14M5 12h14" /></svg>}
              <span>{cta.label}</span>
            </a>
          </div>
        </div>
      </header>
    </div>
  );
}

export function HeroShell({ media, wide, children }: { media: ComponentChildren; wide?: boolean; children: ComponentChildren }) {
  return (
    <section class="profile-hero">
      {['right', 'left'].map((side) => (
        <div class={`hero-drape ${side}`} key={side} aria-hidden="true"><div class="drape-net" /><div class="drape-vine" /></div>
      ))}
      {!wide && (
        <>
          <TatreezStar size={94} className="hero-star hs-1" opacity={0.92} />
          <TatreezStar size={84} className="hero-star hs-3" opacity={0.88} />
        </>
      )}
      <div class={`wrap profile-hero-grid ${wide ? 'wide' : ''}`}>
        {media}
        <div class="hero-copy-col">{children}</div>
      </div>
    </section>
  );
}

/** زر المشاركة العائم: على الجوال يفتح قائمة المشاركة في النظام مباشرة، وإلا نافذتنا */
export function ShareFab({ label, url, title, onOpen }: { label: string; url: string; title: string; onOpen: () => void }) {
  const share = () => {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ url, title }).catch(() => {});
    else onOpen();
  };
  // it appears once the visitor has read past the first screen
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const check = () => setShown(window.scrollY > window.innerHeight * 0.6);
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);
  return (
    <button type="button" class={`share-fab ${shown ? 'on' : ''}`} onClick={share} aria-label={label} title={label}>
      <ShareIcon />
      <span>{label}</span>
    </button>
  );
}

/** ذكّرني لاحقاً: يترك الزائر بريده فيُحفظ في قاعدة الحملة، ويرسل أنس التذكير بنفسه */
function RemindForm({ en, onShare }: { en?: boolean; onShare?: () => void }) {
  const [state, setState] = useState<'closed' | 'open' | 'saving' | 'done' | 'error'>('closed');
  const T = (ar: string, english: string) => (en ? english : ar);
  const why = T('لا يُستعمل إلا لتذكيرك بهذه الحملة', 'Used only to remind you about this campaign');

  const send = async (e: Event) => {
    e.preventDefault();
    const f = new FormData(e.target as HTMLFormElement);
    setState('saving');
    try {
      const res = await fetch('/api/remind', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: f.get('email'), website: f.get('website'), lang: en ? 'en' : 'ar' }) });
      const ok = res.ok && (await res.json()).ok === true;
      setState(ok ? 'done' : 'error');
    } catch {
      setState('error');
    }
  };

  if (state === 'closed') {
    if (!onShare) return <button type="button" class="cc-remind" title={why} onClick={() => setState('open')}>{T('ذكّرني لاحقاً', 'Remind me later')}</button>;
    return (
      <div class="cc-links">
        <button type="button" class="cc-remind" title={why} onClick={() => setState('open')}>{T('ذكّرني لاحقاً', 'Remind me later')}</button>
        <span class="cc-sep" aria-hidden="true">·</span>
        <button type="button" class="cc-remind" onClick={onShare}>{T('شارك الحملة', 'Share campaign')}</button>
      </div>
    );
  }
  if (state === 'done') return <p class="cc-done" role="status">{T('حُفظ بريدك، سنذكّرك', 'Saved. We will remind you')}</p>;
  return (
    <form class="cc-form" onSubmit={send}>
      <input type="email" name="email" required maxLength={254} dir="ltr" autoComplete="email" placeholder="name@email.com" aria-label={T('بريدك الإلكتروني', 'Your email')} title={why} />
      <input type="text" name="website" class="cc-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" class="btn-outline" disabled={state === 'saving'}>{state === 'saving' ? '…' : T('ذكّرني', 'Remind me')}</button>
      <small>{state === 'error' ? <span role="alert">{T('تعذّر الحفظ، حاول مرة أخرى', 'Could not save, please try again')}</span> : why}</small>
    </form>
  );
}

export function CampaignCard({ en, action, titleHref, remind, onShare }: { en?: boolean; action: Action; titleHref?: string; remind?: boolean; onShare?: () => void }) {
  const i = en ? 1 : 0;
  const progress = SETTINGS.raised >= CAMPAIGN.progressFrom;
  const left = Math.max(0, CAMPAIGN.goal - SETTINGS.raised);
  const pct = Math.min(100, Math.round((SETTINGS.raised / CAMPAIGN.goal) * 100));
  return (
    <div class="campaign-card">
      <div class="cc-kicker">
        <TatreezStar size={16} />
        {titleHref ? <a href={titleHref}>{CAMPAIGN.team[i]}</a> : <span>{CAMPAIGN.team[i]}</span>}
      </div>
      <p class="cc-total"><b class="ltr">{money(CAMPAIGN.goal)}</b><span>{en ? 'Goal' : 'الهدف'}</span></p>
      {progress && (
        <>
          <div class="cc-meter" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${pct}%` }} /></div>
          <p class="cc-sums">
            <span>{en ? 'Raised' : 'تم جمع'} <b class="ltr">{money(SETTINGS.raised)}</b></span>
            <span>{en ? 'Remaining' : 'المتبقي'} <b class="ltr">{money(left)}</b></span>
          </p>
        </>
      )}
      <a class="btn-primary" href={action.href} onClick={act(action) || undefined}>{action.label}</a>
      {remind ? <RemindForm en={en} onShare={onShare} /> : onShare && <button type="button" class="cc-remind" onClick={onShare}>{en ? 'Share campaign' : 'شارك الحملة'}</button>}
    </div>
  );
}

/** اختيار المبلغ ثم مسارا الدفع: بطاقة، أو تحويل مباشر مع إرسال الإيصال */
export function DonateDialog({ en, remind, onClose }: { en?: boolean; remind?: boolean; onClose: () => void }) {
  const [pick, setPick] = useState(75);
  const [custom, setCustom] = useState('');
  const [copied, setCopied] = useState(false);
  const i = en ? 1 : 0;
  const T = (ar: string, english: string) => (en ? english : ar);
  const amount = custom ? Number(custom) : pick;
  const chosen = !custom ? CAMPAIGN.packages.find((k) => k.v === pick) : undefined;
  const sum = amount > 0 ? ` ${money(amount)}` : '';
  const wa = (text: string) => `https://wa.me/${SETTINGS.receiptWhatsapp}?text=${encodeURIComponent(text)}`;
  const { organizer: o, transfer } = SETTINGS;
  const copy = () => {
    navigator.clipboard?.writeText(transfer.account.replace(/\s/g, '')).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }).catch(() => {});
  };
  const out = { target: '_blank', rel: 'noreferrer' };

  return (
    <Modal kind="sheet don-sheet" label={T('تبرّع الآن', 'Donate now')} onClose={onClose}>
      <div class="sheet-in don-box">
        <div class="lightbox-head">
          <h3 class="lb-title">{T('تبرّع الآن', 'Donate now')}</h3>
          <CloseButton label={T('إغلاق', 'Close')} onClick={onClose} />
        </div>
        <div class="don-packs">
          {CAMPAIGN.packages.map((k) => (
            <button type="button" key={k.v} aria-pressed={!custom && pick === k.v} onClick={() => { setPick(k.v); setCustom(''); }}>
              <b class="ltr">{money(k.v)}</b><span>{k.t[i]}</span>
            </button>
          ))}
          <label class={custom ? 'on' : ''}>
            <span>{T('مبلغ حر', 'Other amount')}</span>
            <input inputMode="numeric" dir="ltr" placeholder="$" value={custom} onInput={(e) => setCustom((e.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 6))} />
          </label>
        </div>
        <p class="don-impact" aria-live="polite">
          {chosen ? chosen.long[i] : T('أي مبلغ يساهم في توفير القطع وتشغيل التدريب.', 'Every amount helps cover components and training.')}
        </p>

        {showLaunchData ? (
          <>
            {SETTINGS.demo && <p class="don-demo">{T('بيانات تجريبية للمعاينة، لا تحوّل عليها', 'Sample data for preview. Do not send money to it')}</p>}
            <div class="don-paths">
              <section>
                <h4>{T('بطاقة بنكية', 'Bank card')}</h4>
                <a class="btn-primary" href={SETTINGS.cardUrl} {...out}>{T('ادفع', 'Pay')}<span class="ltr">{sum}</span></a>
              </section>
              <section>
                <h4>{T('تحويل مباشر', 'Direct transfer')}</h4>
                <p class="don-bank"><span>{transfer.bank[i]}</span><span class="ltr">{transfer.holder}</span></p>
                <div class="share-copy-bar">
                  <span class="share-url-readout ltr">{transfer.account}</span>
                  <button type="button" class={`share-copy-btn ${copied ? 'copied' : ''}`} onClick={copy}>{copied ? T('تم النسخ', 'Copied') : T('نسخ', 'Copy')}</button>
                </div>
                <a class="btn-outline" href={wa(T(`السلام عليكم، حوّلت${sum} لفريق نبراس، وهذا الإيصال:`, `Hello, I sent${sum} to Team Nibras. Here is the receipt:`))} {...out}>{T('أرسل الإيصال بواتساب', 'Send receipt on WhatsApp')}</a>
              </section>
            </div>
            <p class="don-org">{T('المنظّم', 'Organiser')}: {o.name[i]}{T('، ', ', ')}{o.country[i]}{T('، ', ', ')}{o.relation[i]}</p>
          </>
        ) : (
          <a class="btn-primary don-wa" href={wa(T(`السلام عليكم، أريد التبرع${sum ? ` بمبلغ${sum}` : ''} لفريق نبراس.`, `Hello, I would like to donate${sum} to Team Nibras.`))} {...out}>
            {T('تبرّع عبر واتساب', 'Donate via WhatsApp')}<span class="ltr">{sum}</span>
          </a>
        )}
        {remind && <div class="don-remind"><RemindForm en={en} /></div>}
      </div>
    </Modal>
  );
}

export function ClosingBand({ id, kicker, title, em, text, long, children }: { id?: string; kicker: string; title: string; em: string; text?: string; long?: boolean; children: ComponentChildren }) {
  return (
    <section id={id} class="closing-band">
      <WatermelonIllustration className="closing-art right" />
      <OliveBranchIllustration className="closing-art left" />
      <div class="wrap closing-in reveal" data-reveal>
        <div class="closing-kicker"><TatreezStar size={16} /><span>{kicker}</span></div>
        <h2 class={`closing-title ${long ? 'long' : ''}`}>{title} <em>{em}</em></h2>
        {text && <p class="closing-text">{text}</p>}
        <div class="closing-actions">{children}</div>
      </div>
    </section>
  );
}

const KeffiyehDivider = () => (
  <div class="horiz-keffiyeh" aria-hidden="true">
    <div class="hk-fishnet" />
    <div class="hk-olive"><div class="hk-olive-track" /></div>
  </div>
);
export { KeffiyehDivider };

export function SiteFooter({ en, links }: { en?: boolean; links: NavLink[] }) {
  const c = SITE.contact;
  const contacts = [
    [c.whatsappUrl, c.whatsappDisplay],
    [`mailto:${c.email}`, c.email],
    [c.linkedinUrl, c.linkedinDisplay],
    [c.githubUrl, c.githubDisplay],
    [c.facebookUrl, c.facebookDisplay],
  ] as const;
  return (
    <>
      <KeffiyehDivider />
      <footer class="site-footer">
        <div class="wrap">
          <div class="footer-grid">
            <div>
              <div class="footer-brand">{en ? 'Anas' : SITE.firstName} <em>{en ? 'Al-Ashqar' : SITE.lastName}</em></div>
              <p class="footer-bio">{en ? SITE.locationEn : SITE.location}</p>
            </div>
            <div class="footer-col">
              <h4>{en ? 'Pages' : 'الأقسام'}</h4>
              <ul>{links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
            </div>
            <div class="footer-col">
              <h4>{en ? 'Contact' : 'التواصل'}</h4>
              <ul>{contacts.map(([href, label]) => <li key={href}><a href={href} class="ltr" {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{label}</a></li>)}</ul>
            </div>
          </div>
          <div class="footer-watermark" aria-hidden="true">{en ? 'Anas Al-Ashqar' : SITE.fullName}</div>
          <div class="footer-bottom">
            <span class="ltr">© 2026 Anas Al-Ashqar</span>
            <a href="#top" class="back-to-top"><span>{en ? 'Back to top' : 'العودة للأعلى'}</span><span class="btt-circle" aria-hidden="true">↑</span></a>
          </div>
        </div>
      </footer>
    </>
  );
}

export interface LightboxEntry { src?: string; video?: string; poster?: string; title: string; caption?: string; badge?: string }
export interface LightboxState { items: LightboxEntry[]; index: number }

const Chevron = ({ back }: { back?: boolean }) => (
  <svg class="vw-chevron" width="22" height="22" {...stroke}><path d={back ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'} /></svg>
);

/** عارض الصور والفيديو: الوسيط يملأ الشاشة بلا صندوق ولا تمرير، والسحب للتنقل أو الإغلاق */
export function Lightbox({ en, state, onChange }: { en?: boolean; state: LightboxState | null; onChange: (s: LightboxState | null) => void }) {
  return state ? <Viewer en={en} state={state} onChange={onChange} /> : null;
}

function Viewer({ en, state, onChange }: { en?: boolean; state: LightboxState; onChange: (s: LightboxState | null) => void }) {
  const [more, setMore] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const { items, index } = state;
  const item = items[index]!;
  const many = items.length > 1;
  const close = () => onChange(null);
  const move = (d: number) => { setMore(false); onChange({ items, index: (index + d + items.length) % items.length }); };
  const forward = en ? 'ArrowRight' : 'ArrowLeft';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (many && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) move(e.key === forward ? 1 : -1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // fetch the neighbours so the next step is instant
  useEffect(() => {
    if (many) [1, -1].forEach((d) => { const n = items[(index + d + items.length) % items.length]; if (n?.src) new Image().src = n.src; });
  }, [index]);

  const down = (e: PointerEvent) => {
    swiped.current = false;
    start.current = e.pointerType !== 'mouse' && (e.target as HTMLElement).tagName !== 'VIDEO' ? { x: e.clientX, y: e.clientY } : null;
  };
  const up = (e: PointerEvent) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current = null;
    if (many && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { swiped.current = true; move((en ? dx < 0 : dx > 0) ? 1 : -1); }
    else if (dy > 90) { swiped.current = true; close(); }
  };
  const backdrop = (e: MouseEvent) => { if (e.target === e.currentTarget && !swiped.current) close(); };
  const long = (item.caption?.length ?? 0) > 110 || !!item.caption?.includes('\n');
  const prev = en ? 'Previous' : 'السابق';
  const next = en ? 'Next' : 'التالي';

  return (
    <Modal kind="viewer" label={item.title} onClose={close}>
      <div class="vw">
        <div class="vw-top">
          <span class="vw-meta">{item.badge}{many && <bdi dir="ltr">{index + 1} / {items.length}</bdi>}</span>
          <CloseButton label={en ? 'Close' : 'إغلاق'} onClick={close} />
        </div>
        <div class="vw-stage" onPointerDown={down} onPointerUp={up} onPointerCancel={() => (start.current = null)} onClick={backdrop}>
          {item.video
            ? <video class="vw-media" key={item.video} src={item.video} poster={item.poster} controls autoPlay playsInline />
            : <img class="vw-media" key={item.src} src={item.src} alt={item.title} draggable={false} />}
          {many && (
            <>
              <button type="button" class="vw-nav back" aria-label={prev} title={prev} onClick={() => move(-1)}><Chevron back={!en} /></button>
              <button type="button" class="vw-nav fwd" aria-label={next} title={next} onClick={() => move(1)}><Chevron back={en} /></button>
            </>
          )}
        </div>
        <div class={`vw-info ${more ? 'open' : ''}`}>
          <h3>{item.title}</h3>
          {item.caption && <p>{item.caption}</p>}
          {long && <button type="button" onClick={() => setMore(!more)}>{more ? (en ? 'Less' : 'أقل') : (en ? 'More' : 'المزيد')}</button>}
        </div>
      </div>
    </Modal>
  );
}

export function ShareDialog({ en, url, heading, text, card, onClose }: {
  en?: boolean;
  url: string;
  heading: string;
  text: string;
  card: { image: string; name: string; sub: string };
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const T = (ar: string, english: string) => (en ? english : ar);
  const u = encodeURIComponent(url);
  const s = encodeURIComponent(text);
  const host = url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  const copy = () => {
    navigator.clipboard?.writeText(url).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }).catch(() => {});
  };
  const targets: [string, string, string, ComponentChildren][] = [
    [`https://wa.me/?text=${s}%20${u}`, T('واتساب', 'WhatsApp'), 'sp-wa', <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>],
    [`https://www.facebook.com/sharer/sharer.php?u=${u}`, T('فيسبوك', 'Facebook'), 'sp-fb', <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" /></svg>],
    [`https://twitter.com/intent/tweet?url=${u}&text=${s}`, T('منصة X', 'X'), 'sp-x', <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>],
    [`https://www.linkedin.com/sharing/share-offsite/?url=${u}`, T('لينكدإن', 'LinkedIn'), 'sp-li', <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" /></svg>],
    [`https://t.me/share/url?url=${u}&text=${s}`, T('تيليجرام', 'Telegram'), 'sp-tg', <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>],
    [`mailto:?subject=${s}&body=${s}%0A${u}`, T('البريد', 'Email'), 'sp-mail', <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>],
  ];

  return (
    <Modal kind="sheet share-sheet" label={heading} onClose={onClose}>
      <div class="share-dialog">
        <div class="share-head">
          <h3 class="share-title">{heading}</h3>
          <CloseButton label={T('إغلاق', 'Close')} onClick={onClose} />
        </div>
        <div class="share-preview">
          <img src={card.image} alt={card.name} />
          <div class="share-preview-copy">
            <strong>{card.name}</strong>
            <p>{card.sub}</p>
            <span class="share-preview-host ltr">{host}</span>
          </div>
        </div>
        <div class="share-grid">
          {targets.map(([href, label, cls, icon]) => (
            <a key={cls} href={href} target="_blank" rel="noreferrer" class={`share-platform-btn ${cls}`}>
              <span class="sp-badge" aria-hidden="true">{icon}</span>
              <span>{label}</span>
            </a>
          ))}
        </div>
        <div class="share-copy-bar">
          <span class="share-url-readout ltr">{url}</span>
          <button type="button" class={`share-copy-btn ${copied ? 'copied' : ''}`} onClick={copy} aria-live="polite">
            {copied ? T('✓ تم النسخ', '✓ Copied') : T('نسخ الرابط', 'Copy link')}
          </button>
        </div>
      </div>
    </Modal>
  );
}

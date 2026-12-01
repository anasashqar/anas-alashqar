import { useState, useMemo } from 'preact/hooks';
import {
  SITE,
  JOURNEYS,
  SHOWCASE,
  ACHIEVEMENTS,
  BOM_ITEMS,
  BOM_TOTAL_ILS,
  type ShowcaseCard,
} from './data/profile';
import { TatreezStar, MiniStar, CrimsonSwoosh, TrackIcon } from './components/Motifs';

export function App() {
  const [search, setSearch] = useState('');
  const [bomCat, setBomCat] = useState<'all' | 'controllers' | 'sensors' | 'actuators' | 'lab'>('all');
  const [activeCard, setActiveCard] = useState<ShowcaseCard | null>(null);

  const q = search.trim().toLowerCase();

  const visibleBom = useMemo(
    () =>
      BOM_ITEMS.filter((item) => {
        const catOk = bomCat === 'all' || item.category === bomCat;
        const qOk = !q || item.name.toLowerCase().includes(q) || item.categoryLabel.includes(q);
        return catOk && qOk;
      }),
    [bomCat, q]
  );

  const visibleBomTotal = useMemo(
    () => visibleBom.reduce((sum, i) => sum + i.total, 0),
    [visibleBom]
  );

  const visibleAchievements = useMemo(
    () =>
      !q
        ? ACHIEVEMENTS
        : ACHIEVEMENTS.filter(
            (a) => a.title.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q)
          ),
    [q]
  );

  const handleSearchJump = (e: Event) => {
    e.preventDefault();
    if (!q) return;
    const target = visibleBom.length < BOM_ITEMS.length ? '#bom' : '#achievements';
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Dark Bar + Heritage Stitch */}
      <div class="topbar">
        <div class="wrap topbar-in">
          <div class="topbar-note">
            <span class="topbar-dot" aria-hidden="true" />
            <span>{SITE.topBarNote}</span>
          </div>
          <nav class="topbar-links" aria-label="روابط سريعة">
            <a href="#about">من أنا</a>
            <a href="#team">الفريق</a>
            <a href="#gallery">الصور والشهادات</a>
            <a href="#achievements">الإنجازات</a>
            <a href="#bom">كشف القطع</a>
            <a href="#contact">تواصل</a>
          </nav>
        </div>
      </div>

      {/* Main Sticky Header (Faces of Palestine Layout) */}
      <header class="site-header">
        <div class="wrap header-main">
          <a href="#top" class="wordmark">
            <span>{SITE.nameFirst}</span>
            <em>{SITE.nameLast}</em>
          </a>

          <form class="search-pill" onSubmit={handleSearchJump}>
            <input
              type="search"
              placeholder="ابحث في الإنجازات أو قطع المشروع (مثل Arduino أو سيداري)..."
              value={search}
              onInput={(e) => setSearch((e.target as HTMLInputElement).value)}
            />
            <button type="submit" class="search-go" aria-label="بحث">←</button>
          </form>

          <a href="/dossier.pdf" download class="cta-crimson">
            <span>↓</span>
            <span>ملف الدعم PDF</span>
          </a>
        </div>

        <div class="paths-bar">
          <div class="wrap paths-bar-in">
            <a href="#top" class="all-link">⊞ كل الأقسام</a>
            <span class="sep-dia" aria-hidden="true">◆</span>
            <a href="#about">نبذة عني</a>
            <a href="#team">فريق تحدي علوم المستقبل</a>
            <a href="#gallery">صور الميدان والشهادات</a>
            <a href="#achievements">الجوائز والمسابقات</a>
            <a href="#bom">قائمة القطع ({BOM_TOTAL_ILS.toLocaleString('en-US')} ₪)</a>
            <a href="#contact">التحقق والروابط</a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* ICONIC HERO — Keffiyeh & Olive Side Columns + Floating Tatreez */}
        <section class="hero">
          <div class="hero-rail right" aria-hidden="true">
            <div class="rail-fishnet" />
            <div class="rail-olive" />
          </div>
          <div class="hero-rail left" aria-hidden="true">
            <div class="rail-fishnet" />
            <div class="rail-olive" />
          </div>

          <TatreezStar size={88} className="star-float star-1" />
          <TatreezStar size={54} className="star-float star-2" muted />
          <TatreezStar size={96} className="star-float star-3" />
          <TatreezStar size={50} className="star-float star-4" muted />

          <div class="hero-inner">
            <h1>
              {SITE.heroLine1}
              <br />
              {SITE.heroLine2}{' '}
              <span class="hero-accent">
                {SITE.heroAccent}
                <CrimsonSwoosh />
              </span>
            </h1>
            <p class="hero-sub">
              {SITE.heroSubPrefix}{' '}
              <span class="u-red">{SITE.heroSubHighlight}</span>{' '}
              {SITE.heroSubSuffix}
            </p>
            <div class="hero-btns">
              <a href="#team" class="pill-dark">
                <span>شوف قصة الفريق</span>
                <span>←</span>
              </a>
              <a href="#bom" class="pill-outline">
                <span>كشف القطع ({BOM_TOTAL_ILS.toLocaleString('en-US')} ₪)</span>
              </a>
            </div>
          </div>
        </section>

        {/* Tatreez Stitch Horizontal Divider + Medallion */}
        <div class="stitch-divider" aria-hidden="true">
          <div class="stitch-line" />
          <div class="stitch-medallion">
            <TatreezStar size={32} />
          </div>
        </div>

        {/* FEATURED POLAROID SPOTLIGHT ("Face of the Week" Signature Block) */}
        <section id="about" class="spotlight">
          <div class="wrap spotlight-grid">
            <div class="polaroid">
              <div class="wax-stamp">
                <span>{SITE.spotlightBadgeTop}</span>
                <strong>{SITE.spotlightBadgeBot}</strong>
              </div>
              <div class="polaroid-frame">
                <img src="/media/anas-portrait.webp" alt={SITE.fullName} fetchpriority="high" />
              </div>
            </div>

            <div>
              <div class="kicker">
                <MiniStar />
                <span>{SITE.spotlightKicker}</span>
              </div>
              <h2 class="spotlight-name">{SITE.fullName}</h2>
              <blockquote class="spotlight-quote">{SITE.spotlightQuote}</blockquote>

              <div class="meta-diamonds">
                {SITE.spotlightMeta.map((item, idx) => (
                  <>
                    <span key={item}>{item}</span>
                    {idx < SITE.spotlightMeta.length - 1 && <span class="dia" aria-hidden="true">◆</span>}
                  </>
                ))}
              </div>

              <div class="hero-btns" style="justify-content: flex-start;">
                <a href="#achievements" class="pill-dark">
                  <span>الإنجازات الموثّقة</span>
                  <span>←</span>
                </a>
                <a href={SITE.contact.whatsappUrl} target="_blank" rel="noreferrer" class="pill-outline">
                  <span>تواصل واتساب</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3-CARD COLLAGE JOURNEYS BAND (#EFE7D8) */}
        <section id="team" class="journeys-sec">
          <div class="wrap">
            <div class="sec-header">
              <div>
                <div class="kicker">
                  <MiniStar />
                  <span>فريق تحدي علوم المستقبل · 2026–2027</span>
                </div>
                <h2 class="sec-h2">
                  ثلاث خطوات. <em>هدف واحد.</em>
                </h2>
                <p class="sec-desc">
                  فريق من 3 طلاب بالصف الثامن في مدرسة أوائل وقادة يستعد لتمثيل فلسطين عربياً في إنترنت الأشياء والذكاء الاصطناعي.
                </p>
              </div>
              <a href="#bom" class="text-link">كشف القطع والتكاليف ←</a>
            </div>

            <div class="journeys-grid">
              {JOURNEYS.map((j) => (
                <article class="j-card" key={j.title}>
                  <div class="j-collage">
                    {j.photos.map((src, i) => (
                      <img src={src} alt={j.title} key={i} loading="lazy" />
                    ))}
                  </div>
                  <div class="j-kicker">{j.kicker}</div>
                  <h3>{j.title}</h3>
                  <p>{j.desc}</p>
                  <a href={j.href} class="j-cta">
                    <span>{j.cta}</span>
                    <span>←</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DARK-VIGNETTE DOCUMENTARY CARDS ("Faces the world should know") */}
        <section id="gallery" class="showcase-sec page-break">
          <div class="wrap">
            <div class="sec-header">
              <div>
                <div class="kicker">
                  <MiniStar />
                  <span>توثيق بالصور والشهادات</span>
                </div>
                <h2 class="sec-h2">
                  صور وشهادات <em>تتكلم عن نفسها.</em>
                </h2>
                <p class="sec-desc">
                  مرفقة مباشرة هنا وفي ملف الـ PDF للاطلاع الفوري دون الحاجة لفتح روابط خارجية (اضغط على أي لوحة لتكبيرها).
                </p>
              </div>
            </div>

            <div class="showcase-grid">
              {SHOWCASE.map((card) => (
                <button
                  type="button"
                  class="vignette-card"
                  key={card.id}
                  onClick={() => setActiveCard(card)}
                >
                  <img
                    src={card.src}
                    alt={card.title}
                    style={card.pos ? { objectPosition: card.pos } : undefined}
                    loading="lazy"
                  />
                  <div class="vignette-overlay">
                    <div class="vignette-top">
                      <span class={`v-badge ${card.badgeCrimson ? 'red' : ''}`}>{card.badge}</span>
                      <span class="v-year ltr">{card.year}</span>
                    </div>
                    <div class="vignette-bot">
                      <h3>{card.title}</h3>
                      <p>{card.caption}</p>
                      <div class="v-place">◎ {card.place}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* DEEP ESPRESSO DARK BAND WITH KEFFIYEH TEXTURE */}
        <section id="achievements" class="dark-band">
          <div class="wrap">
            <div class="sec-header">
              <div>
                <div class="kicker">
                  <MiniStar />
                  <span>مسيرة عملية · 2014–2026</span>
                </div>
                <h2 class="sec-h2">
                  شغل حقيقي. <em>نتائج موثّقة.</em>
                </h2>
                <p class="sec-desc">
                  أبرز الجوائز والتجارب الميدانية التي بنينا عليها ثقة تدريب هذا الفريق اليوم.
                </p>
              </div>
              <a href={SITE.contact.linkedinUrl} target="_blank" rel="noreferrer" class="text-link">
                ملف لينكدإن الكامل ←
              </a>
            </div>

            <div class="dark-grid">
              {visibleAchievements.map((a) => (
                <article class="dark-card" key={a.num}>
                  <div class="dark-icon">
                    <TrackIcon kind={a.icon} />
                  </div>
                  <div>
                    <h3>{a.title}</h3>
                    <span class="dark-tag">{a.tag}</span>
                    <p>{a.desc}</p>
                  </div>
                  <span class="dark-num ltr">{a.num}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ITEMIZED HARDWARE BOM SECTION */}
        <section id="bom" class="bom-sec page-break">
          <div class="wrap">
            <div class="sec-header">
              <div>
                <div class="kicker">
                  <MiniStar />
                  <span>الاحتياج الفعلي · أسعار سوق غزة اليوم</span>
                </div>
                <h2 class="sec-h2">
                  قائمة القطع <em>بكل شفافية.</em>
                </h2>
                <p class="sec-desc">
                  قائمة الـ 28 بنداً المطلوبة لإعادة بناء أدوات المختبر وتنفيذ نموذج الفريق المادي حتى التسليم في فبراير – مارس 2027.
                </p>
              </div>
              <button type="button" class="pill-outline no-print" onClick={() => window.print()}>
                طباعة الصفحة كـ PDF
              </button>
            </div>

            <div class="bom-pills">
              <span class="stat-pill red">الإجمالي: <b class="ltr">{BOM_TOTAL_ILS.toLocaleString('en-US')} ₪</b></span>
              <span class="stat-pill"><b>28</b> قطعة وبنداً</span>
              <span class="stat-pill"><b>3 طلاب</b> بالصف الثامن</span>
              <span class="stat-pill">التسليم: <b>فبراير – مارس 2027</b></span>
            </div>

            <div class="filter-row">
              <div class="filter-pills">
                {(
                  [
                    ['all', 'كل القطع (28)'],
                    ['controllers', 'متحكمات ومعالجات'],
                    ['sensors', 'حساسات واتصال'],
                    ['actuators', 'محركات وعرض'],
                    ['lab', 'قياس ومختبر'],
                  ] as const
                ).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    class={`fpill ${bomCat === k ? 'on' : ''}`}
                    onClick={() => setBomCat(k)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div class="bom-wrap">
              <table class="bom-tbl">
                <thead>
                  <tr>
                    <th class="num">#</th>
                    <th>القطعة الإلكترونية</th>
                    <th>الفئة</th>
                    <th class="num">السعر (₪)</th>
                    <th class="num">الكمية</th>
                    <th class="num">المجموع (₪)</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleBom.map((item) => (
                    <tr key={item.id}>
                      <td class="num">{item.id}</td>
                      <td class="en">{item.name}</td>
                      <td>{item.categoryLabel}</td>
                      <td class="num">{item.unitPrice}</td>
                      <td class="num">{item.qty}</td>
                      <td class="num"><strong>{item.total}</strong></td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={5}>
                      {bomCat === 'all' && !q
                        ? 'إجمالي القطع الإلكترونية بأسعار السوق المحلي في غزة'
                        : `مجموع البنود المعروضة (${visibleBom.length} بنداً)`}
                    </td>
                    <td class="num"><span class="ltr">{visibleBomTotal.toLocaleString('en-US')} ₪</span></td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <p class="bom-note">
              * إلى جانب القطع أعلاه، يشمل الدعم تغطية تكاليف التشغيل واللقاءات الأسبوعية والتدريب حتى موعد التسليم النهائي بين فبراير ومارس 2027.
            </p>
          </div>
        </section>
      </main>

      {/* HORIZONTAL KEFFIYEH + OLIVE FOOTER DIVIDER */}
      <div class="horiz-keffiyeh" aria-hidden="true">
        <div class="hk-fishnet" />
        <div class="hk-olive" />
      </div>

      {/* DARK FOOTER WITH MONUMENTAL WATERMARK */}
      <footer id="contact" class="site-footer">
        <div class="wrap">
          <div class="footer-grid">
            <div>
              <div class="footer-brand">
                {SITE.nameFirst} <em>{SITE.nameLast}</em>
              </div>
              <p class="footer-bio">
                طالب هندسة أنظمة حاسوب بجامعة الأزهر بغزة ومدرب روبوت منذ 2014. هذه الصفحة توثّق مسيرتي وملف دعم الفريق الطلابي المشارك في تحدي علوم المستقبل 2026–2027.
              </p>
            </div>

            <div class="footer-col">
              <h4>تواصل مباشر</h4>
              <ul>
                <li><a href={SITE.contact.whatsappUrl} target="_blank" rel="noreferrer" class="ltr">WhatsApp: {SITE.contact.whatsappDisplay}</a></li>
                <li><a href={`mailto:${SITE.contact.email}`} class="ltr">{SITE.contact.email}</a></li>
                <li><a href="/dossier.pdf" download>تحميل ملف الدعم (PDF)</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>روابط التحقق الرسمية</h4>
              <ul>
                <li><a href={SITE.contact.linkedinUrl} target="_blank" rel="noreferrer" class="ltr">{SITE.contact.linkedinDisplay}</a></li>
                <li><a href={SITE.contact.facebookUrl} target="_blank" rel="noreferrer" class="ltr">{SITE.contact.facebookDisplay}</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-watermark" aria-hidden="true">{SITE.fullName}</div>

          <div class="footer-bottom">
            <span>© 2026 {SITE.fullName} · غزة، فلسطين</span>
            <a href="#top" class="top-btn">العودة للأعلى ↑</a>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {activeCard && (
        <div class="lightbox" role="dialog" aria-modal="true" onClick={() => setActiveCard(null)}>
          <div class="lightbox-box" onClick={(e) => e.stopPropagation()}>
            <div class="lightbox-head">
              <span class="kicker" style="margin:0">
                <MiniStar />
                <span>{activeCard.badge} · {activeCard.year}</span>
              </span>
              <button type="button" class="lightbox-close" onClick={() => setActiveCard(null)}>
                إغلاق ✕
              </button>
            </div>
            <img class="lightbox-img" src={activeCard.src} alt={activeCard.title} />
            <h3 style="font-family:var(--fd);font-size:24px;margin-bottom:6px">{activeCard.title}</h3>
            <p style="font-size:15px;color:var(--ink-2)">{activeCard.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}

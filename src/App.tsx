import { useState, useMemo, useEffect, useRef } from 'preact/hooks';
import {
  SITE,
  STORY_POLAROIDS,
  PROJECTS,
  MILESTONES,
  SHOWCASE,
  BOM_ITEMS,
  BOM_TOTAL_ILS,
  type ProjectItem,
  type MilestoneCategory,
  type GalleryCategory,
  type ShowcaseCard,
} from './data/profile';
import {
  ArchTatreezFrame,
  ArchCrossHalo,
  MiniStar,
  StarButtonIcon,
  CpuEmblem,
  ProjectIcon,
} from './components/Motifs';

const TOC = [
  { id: 'story', num: '01', label: 'السيرة والمسيرة' },
  { id: 'projects', num: '02', label: 'المشاريع والأنظمة' },
  { id: 'milestones', num: '03', label: 'محطات وجوائز' },
  { id: 'gallery', num: '04', label: 'بالصور والشهادات' },
  { id: 'initiative', num: '05', label: 'فريق غزة 2027' },
  { id: 'contact', num: '06', label: 'التواصل والتحقق' },
];

interface LightboxEntry {
  src: string;
  title: string;
  caption: string;
  badge?: string;
}

export function App() {
  const [search, setSearch] = useState('');
  const [msCat, setMsCat] = useState<'all' | MilestoneCategory>('all');
  const [galCat, setGalCat] = useState<'all' | GalleryCategory>('all');
  const [bomOpen, setBomOpen] = useState(false);
  const [bomCat, setBomCat] = useState<'all' | 'controllers' | 'sensors' | 'actuators' | 'lab'>('all');
  const [activeSec, setActiveSec] = useState('story');
  const [scrollPct, setScrollPct] = useState(0);
  const [copied, setCopied] = useState<'site' | 'email' | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [lightboxState, setLightboxState] = useState<{ items: LightboxEntry[]; index: number } | null>(null);

  const searchRef = useRef<HTMLInputElement>(null);
  const q = search.trim().toLowerCase();

  // Scroll-spy for TOC + scroll-progress crimson thread
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit?.target?.id) setActiveSec(hit.target.id);
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: 0.01 }
    );
    TOC.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) obs.observe(el);
    });

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Keyboard shortcuts: '/' focuses search, Escape closes modals, Left/Right navigates lightbox
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && !lightboxState && !activeProject) {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key === 'Escape') {
        if (lightboxState) setLightboxState(null);
        else if (activeProject) setActiveProject(null);
        else if (document.activeElement === searchRef.current) searchRef.current?.blur();
      } else if (lightboxState && lightboxState.items.length > 1) {
        if (e.key === 'ArrowLeft') {
          setLightboxState((s) => (s ? { ...s, index: (s.index + 1) % s.items.length } : null));
        } else if (e.key === 'ArrowRight') {
          setLightboxState((s) => (s ? { ...s, index: (s.index - 1 + s.items.length) % s.items.length } : null));
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxState, activeProject]);

  const visibleProjects = useMemo(
    () =>
      !q
        ? PROJECTS
        : PROJECTS.filter(
            (p) =>
              p.title.toLowerCase().includes(q) ||
              p.subtitle.toLowerCase().includes(q) ||
              p.summary.toLowerCase().includes(q) ||
              p.details.toLowerCase().includes(q) ||
              p.stack.some((s) => s.toLowerCase().includes(q))
          ),
    [q]
  );

  const visibleMilestones = useMemo(
    () =>
      MILESTONES.filter((m) => {
        const catOk = msCat === 'all' || m.category === msCat;
        const qOk =
          !q ||
          m.title.toLowerCase().includes(q) ||
          m.detail.toLowerCase().includes(q) ||
          m.year.toLowerCase().includes(q);
        return catOk && qOk;
      }),
    [msCat, q]
  );

  const visibleShowcase = useMemo(
    () =>
      SHOWCASE.filter((c) => {
        const catOk = galCat === 'all' || c.category === galCat;
        const qOk =
          !q ||
          c.title.toLowerCase().includes(q) ||
          c.caption.toLowerCase().includes(q) ||
          c.badge.toLowerCase().includes(q) ||
          c.year.includes(q);
        return catOk && qOk;
      }),
    [galCat, q]
  );

  const visibleBom = useMemo(
    () =>
      BOM_ITEMS.filter((item) => {
        const catOk = bomCat === 'all' || item.category === bomCat;
        const qOk = !q || item.name.toLowerCase().includes(q) || item.categoryLabel.includes(q);
        return catOk && qOk;
      }),
    [bomCat, q]
  );

  const visibleBomTotal = useMemo(() => visibleBom.reduce((s, i) => s + i.total, 0), [visibleBom]);

  const onSearchSubmit = (e: Event) => {
    e.preventDefault();
    if (!q) return;
    if (visibleProjects.length > 0 && visibleProjects.length < PROJECTS.length) {
      document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
    } else if (visibleMilestones.length > 0 && visibleMilestones.length < MILESTONES.length) {
      document.querySelector('#milestones')?.scrollIntoView({ behavior: 'smooth' });
    } else if (visibleBom.length > 0 && visibleBom.length < BOM_ITEMS.length) {
      setBomOpen(true);
      document.querySelector('#initiative')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyText = (kind: 'site' | 'email', text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(kind);
    window.setTimeout(() => setCopied((c) => (c === kind ? null : c)), 2200);
  };

  const openPolaroids = (idx: number) => {
    setLightboxState({
      items: STORY_POLAROIDS.map((s) => ({ src: s.src, title: s.title, caption: s.caption, badge: 'بالصور' })),
      index: idx,
    });
  };

  const openGallery = (idx: number) => {
    setLightboxState({
      items: visibleShowcase.map((c) => ({
        src: c.src,
        title: c.title,
        caption: c.caption,
        badge: `${c.badge} · ${c.year}`,
      })),
      index: idx,
    });
  };

  const currentLb = lightboxState ? lightboxState.items[lightboxState.index] : null;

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
            <a href="#story">السيرة</a>
            <a href="#projects">المشاريع</a>
            <a href="#milestones">المحطات</a>
            <a href="#gallery">الصور</a>
            <a href="#initiative">فريق غزة 2027</a>
            <a href="#contact">تواصل</a>
          </nav>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header class="site-header">
        <div class="wrap header-main">
          <a href="#top" class="wordmark">
            <span>{SITE.firstName}</span>
            <em>{SITE.lastName}</em>
          </a>

          <form class="search-pill" onSubmit={onSearchSubmit}>
            <input
              ref={searchRef}
              type="search"
              placeholder="ابحث في المشاريع أو الجوائز (مثل نقاء، WaterSync، نبرة، النيزك)..."
              value={search}
              onInput={(e) => setSearch((e.target as HTMLInputElement).value)}
              aria-label="ابحث في الموقع"
            />
            {search ? (
              <button type="button" class="search-clear" onClick={() => setSearch('')} aria-label="مسح البحث">
                ✕
              </button>
            ) : (
              <span class="search-kbd" aria-hidden="true">/</span>
            )}
            <button type="submit" class="search-go" aria-label="بحث">←</button>
          </form>

          <a href="#contact" class="cta-crimson">
            <span>تواصل معي</span>
          </a>
        </div>

        <div class="paths-bar">
          <div class="wrap paths-bar-in">
            <a href="#top" class="all-link">⊞ كل الأقسام</a>
            <span class="sep-dia" aria-hidden="true">◆</span>
            {TOC.map((t) => (
              <a key={t.id} href={`#${t.id}`} class={activeSec === t.id ? 'on' : ''}>
                {t.label}
              </a>
            ))}
          </div>
          <div class="scroll-progress" style={{ transform: `scaleX(${scrollPct})` }} aria-hidden="true" />
        </div>
      </header>

      <main id="top">
        {/* 1:1 FACES OF PALESTINE PROFILE HERO — Arched Tatreez Portrait */}
        <section class="profile-hero">
          <div class="wrap profile-hero-grid">
            <div class="arch-stage">
              <ArchCrossHalo />
              <div class="arch-photo-mask">
                <img src="/media/anas-portrait.webp" alt={SITE.fullName} fetchpriority="high" />
              </div>
              <ArchTatreezFrame />
              <div class="arch-medallion" title="هندسة أنظمة الحاسوب والروبوت">
                <CpuEmblem />
              </div>
            </div>

            <div class="hero-copy">
              <div class="breadcrumb">
                <span>{SITE.breadcrumb[0]}</span>
                <span>/</span>
                <span>{SITE.breadcrumb[1]}</span>
              </div>

              <h1 class="profile-title">
                {SITE.firstName} <em>{SITE.lastName}</em>
              </h1>
              <p class="profile-sub">{SITE.subtitle}</p>
              <hr class="hero-rule" />

              <div class="meta-cols">
                <div class="meta-col">
                  <small>{SITE.meta.placeLabel}</small>
                  <span>{SITE.meta.placeVal}</span>
                </div>
                <div class="meta-col">
                  <small>{SITE.meta.eduLabel}</small>
                  <span>{SITE.meta.eduVal}</span>
                </div>
                <div class="meta-col">
                  <small>{SITE.meta.pathLabel}</small>
                  <span class="path-chip">
                    <MiniStar size={11} />
                    <span>{SITE.meta.pathVal}</span>
                  </span>
                </div>
              </div>

              <div class="btn-cluster">
                <a href="#story" class="pill-red">
                  <span>اقرأ المسيرة</span>
                  <span class="arr-down" aria-hidden="true">↓</span>
                </a>
                <a href="#projects" class="pill-black">
                  <span>المشاريع والأنظمة ({PROJECTS.length})</span>
                </a>
                <a href="#initiative" class="pill-white">
                  <StarButtonIcon />
                  <span>فريق غزة 2027</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FULL-WIDTH DARK KEFFIYEH STATEMENT BAND */}
        <section class="statement-band">
          <div class="statement-in">
            <div class="statement-kicker">
              <MiniStar size={15} />
              <span>{SITE.darkStatementKicker}</span>
            </div>
            <blockquote>{SITE.darkStatement}</blockquote>
          </div>
        </section>

        {/* TWO-COLUMN EDITORIAL BODY + STICKY "في هذه الصفحة" SIDEBAR */}
        <div class="editorial-layout">
          <div class="wrap editorial-grid">
            <div>
              {q && (
                <div class="search-banner">
                  <span>
                    نتائج البحث عن <strong>«{search}»</strong>: {visibleProjects.length} مشروع · {visibleMilestones.length} محطة · {visibleShowcase.length} صورة
                  </span>
                  <button type="button" onClick={() => setSearch('')}>إظهار الكل</button>
                </div>
              )}

              {/* 01 · STORY + IN PICTURES POLAROIDS */}
              <section id="story" class="chapter">
                <div class="chapter-head">
                  <span class="chapter-num ltr">01</span>
                  <h2>السيرة والمسيرة</h2>
                </div>
                <p class="chapter-sub">
                  بين هندسة أنظمة الحاسوب والمشاريع الميدانية وتدريب الناشئة في غزة منذ 2014.
                </p>

                <div class="story-prose">
                  {SITE.storyParagraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div class="in-pictures-lbl">بالصور · من محطات المسيرة</div>
                <div class="polaroid-strip">
                  {STORY_POLAROIDS.map((shot, idx) => (
                    <button
                      type="button"
                      class="mini-polaroid"
                      key={shot.title}
                      onClick={() => openPolaroids(idx)}
                    >
                      <div class="ph">
                        <img src={shot.src} alt={shot.title} loading="lazy" />
                      </div>
                      <span>{shot.title}</span>
                    </button>
                  ))}
                </div>
              </section>

              {/* 02 · PROJECTS — DARK KEFFIYEH SELF-SEWING STITCH TILES */}
              <section id="projects" class="chapter">
                <div class="chapter-head">
                  <span class="chapter-num ltr">02</span>
                  <h2>المشاريع والأنظمة</h2>
                </div>
                <p class="chapter-sub">
                  مشاريع تقنية وهندسية نُفّذت لخدمة الميدان والتعليم والمجتمع (اضغط على أي مشروع لعرض التفاصيل).
                </p>

                <div class="projects-dark-panel">
                  <ul class="proj-grid">
                    {visibleProjects.map((proj) => (
                      <li key={proj.id}>
                        <button
                          type="button"
                          class="proj-tile"
                          onClick={() => setActiveProject(proj)}
                        >
                          <span class="proj-stitch" aria-hidden="true" />
                          <span class="proj-icon">
                            <ProjectIcon name={proj.icon} />
                          </span>
                          <span class="proj-copy">
                            <h3>{proj.title}</h3>
                            <p>{proj.summary}</p>
                          </span>
                          <span class="proj-num ltr">{proj.num}</span>
                          <span class="proj-go" aria-hidden="true">←</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  {visibleProjects.length === 0 && (
                    <p style="text-align:center;color:rgba(246,240,228,.7);padding:16px 0">
                      لا توجد مشاريع مطابقة لبحثك الحالي.
                    </p>
                  )}
                </div>
              </section>

              {/* 03 · MILESTONES TIMELINE (2014–2026) */}
              <section id="milestones" class="chapter">
                <div class="chapter-head">
                  <span class="chapter-num ltr">03</span>
                  <h2>محطات وجوائز (2014–2026)</h2>
                </div>
                <p class="chapter-sub">
                  السجل الزمني الكامل للجوائز العربية والعالمية، الهاكاثونات، التدريب، والتميز الأكاديمي.
                </p>

                <div class="filter-pills">
                  {(
                    [
                      ['all', `الكل (${MILESTONES.length})`],
                      ['awards', 'جوائز عربية وعالمية'],
                      ['projects', 'هاكاثونات ومشاريع'],
                      ['mentoring', 'تدريب وإشراف'],
                      ['academic', 'تميز أكاديمي وقرآني'],
                    ] as const
                  ).map(([k, lbl]) => (
                    <button
                      key={k}
                      type="button"
                      class={`fpill ${msCat === k ? 'on' : ''}`}
                      onClick={() => setMsCat(k)}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <ol class="timeline">
                  {visibleMilestones.map((m) => (
                    <li class="tl-item" key={m.year + m.title}>
                      <div class="tl-node" aria-hidden="true">×</div>
                      <div class="tl-body">
                        <div class="tl-meta">
                          <span class="tl-year ltr">{m.year}</span>
                          <span class="tl-cat">{m.categoryLabel}</span>
                        </div>
                        <h3>{m.title}</h3>
                        <p>{m.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              {/* 04 · STAGGERED DARK-VIGNETTE DOCUMENTARY GALLERY */}
              <section id="gallery" class="chapter">
                <div class="chapter-head">
                  <span class="chapter-num ltr">04</span>
                  <h2>بالصور والشهادات</h2>
                </div>
                <p class="chapter-sub">
                  لقطات موثّقة من الجوائز والفعاليات والميدان والشهادات الرسمية (اضغط للتكبير والتنقل).
                </p>

                <div class="filter-pills">
                  {(
                    [
                      ['all', `الكل (${SHOWCASE.length})`],
                      ['awards', 'جوائز ومنصات'],
                      ['field', 'مشاريع وميدان'],
                      ['certs', 'شهادات موثّقة'],
                    ] as const
                  ).map(([k, lbl]) => (
                    <button
                      key={k}
                      type="button"
                      class={`fpill ${galCat === k ? 'on' : ''}`}
                      onClick={() => setGalCat(k)}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <div class="stagger-grid">
                  {visibleShowcase.map((card: ShowcaseCard, idx: number) => (
                    <button
                      type="button"
                      class="vignette-card"
                      key={card.id}
                      onClick={() => openGallery(idx)}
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
              </section>

              {/* 05 · CURRENT INITIATIVE: FUTURE SCIENCE CHALLENGE GAZA TEAM */}
              <section id="initiative" class="chapter">
                <div class="chapter-head">
                  <span class="chapter-num ltr">05</span>
                  <h2>مبادرة حالية: فريق تحدي علوم المستقبل</h2>
                </div>
                <p class="chapter-sub">
                  تدريب ثلاثة طلاب بالصف الثامن من مدرسة أوائل وقادة في غزة لتمثيل فلسطين في دورة 2026–2027.
                </p>

                <div class="fsc-card">
                  <div class="fsc-top">
                    <div class="fsc-copy">
                      <p>
                        أدرّب حالياً ثلاثة طلاب موهوبين من الصف الثامن بمدرسة أوائل وقادة (الحاضنة الأولى للموهوبين) من الصفر للمشاركة في «تحدي علوم المستقبل» العربي (مؤسسة حمدان بن راشد) في مجال إنترنت الأشياء والذكاء الاصطناعي للتنقل الذكي.
                      </p>
                      <p>
                        أنجزنا ثلاثة لقاءات تأسيسية بنظام لقاء أسبوعي وجاهي ومتابعة عن بُعد، وبنينا مع الطلاب نموذج ذكاء اصطناعي لتصنيف 5 فئات من إشارات المرور. والخطوة الحالية هي توفير القطع الإلكترونية الفعلية لتحويل العمل البرمجي إلى نموذج مادي قبل التسليم بين فبراير ومارس 2027.
                      </p>
                    </div>
                    <div class="fsc-photos">
                      <button
                        type="button"
                        class="fsc-thumb"
                        onClick={() =>
                          setLightboxState({
                            items: [
                              {
                                src: '/media/gal-school-robotics.webp',
                                title: 'لقاء مدرسة أوائل وقادة للموهوبين',
                                caption: 'استعراض النماذج الروبوتية ومناقشة خطة تدريب طلاب الصف الثامن مع إدارة المدرسة.',
                                badge: 'فريق غزة 2027',
                              },
                              {
                                src: '/media/fsc-ai-model.webp',
                                title: 'نموذج تصنيف إشارات المرور بالذكاء الاصطناعي',
                                caption: 'تحسين بيانات 5 فئات من إشارات المرور لتدريب كاميرا السيارة الذكية مع الطلاب.',
                                badge: 'فريق غزة 2027',
                              },
                            ],
                            index: 0,
                          })
                        }
                      >
                        <img src="/media/gal-school-robotics.webp" alt="لقاء مدرسة أوائل وقادة" loading="lazy" />
                      </button>
                      <button
                        type="button"
                        class="fsc-thumb"
                        onClick={() =>
                          setLightboxState({
                            items: [
                              {
                                src: '/media/gal-school-robotics.webp',
                                title: 'لقاء مدرسة أوائل وقادة للموهوبين',
                                caption: 'استعراض النماذج الروبوتية ومناقشة خطة تدريب طلاب الصف الثامن مع إدارة المدرسة.',
                                badge: 'فريق غزة 2027',
                              },
                              {
                                src: '/media/fsc-ai-model.webp',
                                title: 'نموذج تصنيف إشارات المرور بالذكاء الاصطناعي',
                                caption: 'تحسين بيانات 5 فئات من إشارات المرور لتدريب كاميرا السيارة الذكية مع الطلاب.',
                                badge: 'فريق غزة 2027',
                              },
                            ],
                            index: 1,
                          })
                        }
                      >
                        <img src="/media/fsc-ai-model.webp" alt="نموذج إشارات المرور" style="object-position:top center" loading="lazy" />
                      </button>
                    </div>
                  </div>

                  <div class="bom-pills">
                    <span class="stat-pill red">
                      القطع المطلوبة: <b class="ltr">{BOM_TOTAL_ILS.toLocaleString('en-US')} ₪</b>
                    </span>
                    <span class="stat-pill"><b>28</b> بنداً مرصوداً</span>
                    <span class="stat-pill"><b>3 طلاب</b> بالصف الثامن</span>
                    <span class="stat-pill">التسليم: <b>فبراير – مارس 2027</b></span>
                  </div>

                  <button
                    type="button"
                    class="bom-toggle-btn"
                    aria-expanded={bomOpen}
                    onClick={() => setBomOpen((o) => !o)}
                  >
                    <span>
                      {bomOpen
                        ? 'إخفاء كشف القطع الإلكترونية'
                        : `عرض كشف القطع بالأسعار الفعلية في غزة (28 بنداً · ${BOM_TOTAL_ILS.toLocaleString('en-US')} ₪)`}
                    </span>
                    <span class="bom-chev" aria-hidden="true">▾</span>
                  </button>

                  {bomOpen && (
                    <div class="bom-drawer">
                      <div class="filter-pills" style="margin-bottom:12px">
                        {(
                          [
                            ['all', 'الكل (28)'],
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
                                  ? 'إجمالي القطع الإلكترونية بالأسعار الفعلية في غزة'
                                  : `مجموع البنود المعروضة (${visibleBom.length} بنداً)`}
                              </td>
                              <td class="num">
                                <span class="ltr">{visibleBomTotal.toLocaleString('en-US')} ₪</span>
                              </td>
                            </tr>
                          </tfoot>
                        </table>
                      </div>

                      <p class="bom-note">
                        * يشمل الدعم المطلوب إلى جانب القطع أعلاه تغطية تكاليف التشغيل واللقاءات الأسبوعية حتى التسليم النهائي بين فبراير ومارس 2027. للتواصل بخصوص رعاية الفريق: عبر واتساب أو البريد أدناه.
                      </p>
                    </div>
                  )}
                </div>
              </section>

              {/* 06 · CONTACT & OFFICIAL VERIFICATION */}
              <section id="contact" class="chapter">
                <div class="chapter-head">
                  <span class="chapter-num ltr">06</span>
                  <h2>التواصل والتحقق</h2>
                </div>
                <p class="chapter-sub">
                  للتعاون الهندسي أو الاستفسار أو دعم مبادرات التدريب الطلابي في غزة.
                </p>

                <div class="links-grid">
                  <a class="link-card" href={SITE.contact.whatsappUrl} target="_blank" rel="noreferrer">
                    <div>
                      <small>واتساب مباشر</small>
                      <strong class="ltr">{SITE.contact.whatsappDisplay}</strong>
                    </div>
                    <span class="link-arr">←</span>
                  </a>
                  <button
                    type="button"
                    class="link-card"
                    onClick={() => copyText('email', SITE.contact.email)}
                  >
                    <div>
                      <small>{copied === 'email' ? 'تم نسخ البريد ✓' : 'البريد الإلكتروني (اضغط للنسخ)'}</small>
                      <strong class="ltr">{SITE.contact.email}</strong>
                    </div>
                    <span class="link-arr">{copied === 'email' ? '✓' : '←'}</span>
                  </button>
                  <a class="link-card" href={SITE.contact.linkedinUrl} target="_blank" rel="noreferrer">
                    <div>
                      <small>ملف لينكدإن الرسمي</small>
                      <strong class="ltr">{SITE.contact.linkedinDisplay}</strong>
                    </div>
                    <span class="link-arr">←</span>
                  </a>
                  <a class="link-card" href={SITE.contact.githubUrl} target="_blank" rel="noreferrer">
                    <div>
                      <small>المستودعات البرمجية — GitHub</small>
                      <strong class="ltr">{SITE.contact.githubDisplay}</strong>
                    </div>
                    <span class="link-arr">←</span>
                  </a>
                  <a class="link-card" href={SITE.contact.facebookUrl} target="_blank" rel="noreferrer">
                    <div>
                      <small>صفحة فيسبوك الرسمية</small>
                      <strong class="ltr">{SITE.contact.facebookDisplay}</strong>
                    </div>
                    <span class="link-arr">←</span>
                  </a>
                  <a class="link-card" href={`mailto:${SITE.contact.email}`}>
                    <div>
                      <small>إرسال رسالة بريدية</small>
                      <strong>فتح تطبيق البريد مباشرة</strong>
                    </div>
                    <span class="link-arr">←</span>
                  </a>
                </div>
              </section>
            </div>

            {/* STICKY "ON THIS PAGE" VERTICAL TIMELINE SIDEBAR */}
            <aside class="toc-aside" aria-label="في هذه الصفحة">
              <div class="toc-label">في هذه الصفحة</div>
              <ul class="toc-list">
                {TOC.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} class={activeSec === t.id ? 'active' : ''}>
                      <span class="toc-num ltr">{t.num}</span>
                      <span>{t.label}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div class="toc-box">
                <button
                  type="button"
                  class="toc-share-btn"
                  onClick={() => copyText('site', window.location.href)}
                >
                  <span>{copied === 'site' ? 'تم نسخ رابط الموقع ✓' : 'مشاركة رابط الموقع'}</span>
                </button>
                <p>
                  للتعاون التقني أو دعم فريق طلاب غزة، تواصل مباشرة عبر{' '}
                  <a href={SITE.contact.whatsappUrl} target="_blank" rel="noreferrer" class="red-link">
                    واتساب
                  </a>{' '}
                  أو{' '}
                  <a href={`mailto:${SITE.contact.email}`} class="red-link">
                    البريد
                  </a>
                  .
                </p>
                <div class="toc-updated">
                  <span>ديسمبر 2026</span>
                  <button type="button" class="red-link" onClick={() => window.print()}>
                    طباعة
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* HORIZONTAL KEFFIYEH + ANIMATED OLIVE FOOTER DIVIDER */}
      <div class="horiz-keffiyeh" aria-hidden="true">
        <div class="hk-fishnet" />
        <div class="hk-olive" />
      </div>

      {/* DARK FOOTER WITH MONUMENTAL WATERMARK */}
      <footer class="site-footer">
        <div class="wrap">
          <div class="footer-grid">
            <div>
              <div class="footer-brand">
                {SITE.firstName} <em>{SITE.lastName}</em>
              </div>
              <p class="footer-bio">
                طالب هندسة أنظمة حاسوب بجامعة الأزهر – غزة، مطوّر أنظمة ويب وذكاء اصطناعي وخرائط جغرافية، ومدرّب روبوت للناشئة منذ 2014.
              </p>
            </div>
            <div class="footer-col">
              <h4>أقسام الموقع</h4>
              <ul>
                <li><a href="#story">السيرة والمسيرة</a></li>
                <li><a href="#projects">المشاريع والأنظمة ({PROJECTS.length})</a></li>
                <li><a href="#milestones">محطات وجوائز (2014–2026)</a></li>
                <li><a href="#gallery">بالصور والشهادات</a></li>
                <li><a href="#initiative">فريق تحدي علوم المستقبل</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>التواصل والتحقق</h4>
              <ul>
                <li><a href={SITE.contact.whatsappUrl} target="_blank" rel="noreferrer" class="ltr">{SITE.contact.whatsappDisplay}</a></li>
                <li><a href={`mailto:${SITE.contact.email}`} class="ltr">{SITE.contact.email}</a></li>
                <li><a href={SITE.contact.linkedinUrl} target="_blank" rel="noreferrer" class="ltr">{SITE.contact.linkedinDisplay}</a></li>
                <li><a href={SITE.contact.githubUrl} target="_blank" rel="noreferrer" class="ltr">{SITE.contact.githubDisplay}</a></li>
                <li><a href={SITE.contact.facebookUrl} target="_blank" rel="noreferrer" class="ltr">{SITE.contact.facebookDisplay}</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-watermark" aria-hidden="true">{SITE.fullName}</div>

          <div class="footer-bottom">
            <span>© 2026 {SITE.fullName} · غزة، فلسطين</span>
            <a href="#top" class="no-print">العودة للأعلى ↑</a>
          </div>
        </div>
      </footer>

      {/* Project Detail Dialog */}
      {activeProject && (
        <div class="lightbox" role="dialog" aria-modal="true" onClick={() => setActiveProject(null)}>
          <div class="lightbox-box proj-dialog" onClick={(e) => e.stopPropagation()}>
            <div class="lightbox-head">
              <span class="lightbox-meta-pill">
                <MiniStar size={13} />
                <span>{activeProject.tag} · {activeProject.year}</span>
              </span>
              <button type="button" class="lightbox-close" onClick={() => setActiveProject(null)}>إغلاق ✕</button>
            </div>
            <h3 class="lb-title">{activeProject.title}</h3>
            <p style="font-size:13.5px;font-weight:700;color:var(--thread-red);margin-bottom:12px">
              {activeProject.subtitle}
            </p>
            <p class="lb-caption">{activeProject.details}</p>
            <div class="proj-stack">
              {activeProject.stack.map((tech) => (
                <span key={tech} class="ltr">{tech}</span>
              ))}
            </div>
            {activeProject.link && (
              <a
                href={activeProject.link.url}
                target="_blank"
                rel="noreferrer"
                class="pill-red"
                style="height:42px;padding:0 20px;font-size:13.5px"
              >
                <span>{activeProject.link.label}</span>
                <span aria-hidden="true">←</span>
              </a>
            )}
          </div>
        </div>
      )}

      {/* Archival Photo Lightbox with Keyboard & Prev/Next Navigation */}
      {lightboxState && currentLb && (
        <div class="lightbox" role="dialog" aria-modal="true" onClick={() => setLightboxState(null)}>
          <div class="lightbox-box" onClick={(e) => e.stopPropagation()}>
            <div class="lightbox-head">
              <span class="lightbox-meta-pill">
                <MiniStar size={13} />
                <span>{currentLb.badge || 'توثيق'}</span>
                {lightboxState.items.length > 1 && (
                  <span class="ltr" style="color:var(--ink-3);font-weight:600">
                    ({lightboxState.index + 1} / {lightboxState.items.length})
                  </span>
                )}
              </span>
              <div class="lightbox-controls">
                {lightboxState.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      class="lb-nav-btn"
                      aria-label="السابق"
                      onClick={() =>
                        setLightboxState((s) =>
                          s ? { ...s, index: (s.index - 1 + s.items.length) % s.items.length } : null
                        )
                      }
                    >
                      →
                    </button>
                    <button
                      type="button"
                      class="lb-nav-btn"
                      aria-label="التالي"
                      onClick={() =>
                        setLightboxState((s) => (s ? { ...s, index: (s.index + 1) % s.items.length } : null))
                      }
                    >
                      ←
                    </button>
                  </>
                )}
                <button type="button" class="lightbox-close" onClick={() => setLightboxState(null)}>إغلاق ✕</button>
              </div>
            </div>
            <img class="lightbox-img" src={currentLb.src} alt={currentLb.title} />
            <h3 class="lb-title">{currentLb.title}</h3>
            <p class="lb-caption">{currentLb.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}

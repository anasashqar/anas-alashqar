import { useState, useMemo, useEffect, useRef } from 'preact/hooks';
import {
  SITE,
  JOURNEY_TRACKS,
  GALLERY_STRIP,
  ARCHIVE_POSTS,
  LEGACY_PILLARS,
  PROJECTS,
  BOM_ITEMS,
  BOM_TOTAL_ILS,
  type EraFilter,
  type JourneyTrack,
  type ProjectItem,
} from './data/profile';
import {
  ArchTatreezFrame,
  ArchCrossHalo,
  TatreezStar,
  TatreezRibbonDivider,
  WatermelonIllustration,
  OliveBranchIllustration,
  MiniStar,
  CpuEmblem,
  ProjectIcon,
} from './components/Motifs';
import { PalestineMap } from './components/PalestineMap';

const TOC = [
  { id: 'story', num: '01', label: 'السيرة والمسارات' },
  { id: 'archive', num: '02', label: 'المحطات والشهادات' },
  { id: 'legacy', num: '03', label: 'ركائز الأثر' },
  { id: 'initiative', num: '04', label: 'فريق غزة 2027' },
  { id: 'gaza', num: '05', label: 'من غزة، فلسطين' },
];

interface LightboxEntry {
  src: string;
  title: string;
  caption: string;
  badge?: string;
}

export function App() {
  const [eraFilter, setEraFilter] = useState<EraFilter>('featured');
  const [expandedPosts, setExpandedPosts] = useState<Record<string, boolean>>({});
  const [bomOpen, setBomOpen] = useState(false);
  const [bomCat, setBomCat] = useState<'all' | 'controllers' | 'sensors' | 'actuators' | 'lab'>('all');
  const [activeSec, setActiveSec] = useState('story');
  const [copied, setCopied] = useState<'site' | 'email' | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [lightboxState, setLightboxState] = useState<{ items: LightboxEntry[]; index: number } | null>(null);
  const [galleryPaused, setGalleryPaused] = useState(false);

  // Direct DOM refs -> ZERO React re-renders during scroll or gallery glide!
  const progressRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const galleryHoverRef = useRef(false);
  const galleryVisibleRef = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit?.target?.id) setActiveSec(hit.target.id);
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: 0.01 }
    );
    [...TOC.map((t) => t.id), 'gallery', 'projects'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    let raf = 0;
    const updateProgress = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${pct})`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  // Smart visibility-aware gentle gallery glide (auto-pauses offscreen, on hover/touch, or reduced-motion)
  useEffect(() => {
    const el = galleryRef.current;
    if (!el) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const visObs = new IntersectionObserver(
      ([entry]) => {
        galleryVisibleRef.current = !!entry?.isIntersecting;
      },
      { threshold: 0.15 }
    );
    visObs.observe(el);

    let rafId = 0;
    let lastTs = 0;
    let dir = -1; // RTL starts at 0 and scrolls negative toward left end

    const step = (ts: number) => {
      rafId = window.requestAnimationFrame(step);
      if (!lastTs) {
        lastTs = ts;
        return;
      }
      const dt = Math.min(48, ts - lastTs);
      lastTs = ts;
      if (galleryPaused || galleryHoverRef.current || !galleryVisibleRef.current) return;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 10) return;

      const delta = (dt * 0.032) * dir;
      el.scrollLeft += delta;

      // Gently reverse direction at either end (handles both negative-RTL and positive scrollLeft engines)
      const absLeft = Math.abs(el.scrollLeft);
      if (absLeft >= maxScroll - 2) {
        dir = el.scrollLeft < 0 ? 1 : -1;
      } else if (absLeft <= 1) {
        dir = -1;
      }
    };
    rafId = window.requestAnimationFrame(step);
    return () => {
      visObs.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [galleryPaused]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxState) setLightboxState(null);
        else if (activeProject) setActiveProject(null);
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

  const visibleArchive = useMemo(() => {
    if (eraFilter === 'all') return ARCHIVE_POSTS;
    if (eraFilter === 'featured') return ARCHIVE_POSTS.filter((p) => p.featured);
    return ARCHIVE_POSTS.filter((p) => p.era === eraFilter);
  }, [eraFilter]);

  const visibleBom = useMemo(
    () => BOM_ITEMS.filter((item) => bomCat === 'all' || item.category === bomCat),
    [bomCat]
  );

  const visibleBomTotal = useMemo(() => visibleBom.reduce((s, i) => s + i.total, 0), [visibleBom]);

  const togglePostExpand = (id: string) => {
    setExpandedPosts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyText = (kind: 'site' | 'email', text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(kind);
    window.setTimeout(() => setCopied((c) => (c === kind ? null : c)), 2200);
  };

  const handleTrackClick = (track: JourneyTrack) => {
    if (track.action.type === 'era') {
      setEraFilter(track.action.era);
      document.getElementById('archive')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      document.getElementById(track.action.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollGalleryBy = (direction: 'prev' | 'next') => {
    const el = galleryRef.current;
    if (!el) return;
    // In RTL: "next" moves leftward (negative), "prev" moves rightward (positive)
    const offset = direction === 'next' ? -300 : 300;
    el.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const currentLb = lightboxState ? lightboxState.items[lightboxState.index] : null;

  return (
    <>
      {/* Slim Top Utility Strip — Zero Duplicate Nav Links */}
      <div class="topbar">
        <div class="wrap topbar-in">
          <div class="topbar-note">
            <span class="topbar-dot" aria-hidden="true" />
            <span>{SITE.topBarNote}</span>
          </div>
          <span class="topbar-loc">غزة، فلسطين · ديسمبر 2026</span>
        </div>
      </div>

      {/* Main Sticky Header — Single Authoritative Nav + Spinning '+' CTA */}
      <header class="site-header">
        <div ref={progressRef} class="scroll-progress" aria-hidden="true" />
        <div class="wrap header-main">
          <a href="#top" class="wordmark">
            <span>{SITE.firstName}</span>
            <em>{SITE.lastName}</em>
          </a>

          <nav class="header-nav" aria-label="التنقل الرئيسي">
            <a href="#story" class={activeSec === 'story' ? 'on' : ''}>السيرة</a>
            <a href="#archive" class={activeSec === 'archive' ? 'on' : ''}>المحطات</a>
            <a href="#legacy" class={activeSec === 'legacy' ? 'on' : ''}>الأثر</a>
            <a href="#initiative" class={activeSec === 'initiative' ? 'on' : ''}>فريق 2027</a>
            <a href="#gaza" class={activeSec === 'gaza' ? 'on' : ''}>غزة</a>
            <a href="#gallery" class={activeSec === 'gallery' ? 'on' : ''}>المعرض</a>
            <a href="#projects" class={activeSec === 'projects' ? 'on' : ''}>المشاريع</a>
          </nav>

          <a href="#contact" class="cta-crimson">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span>تواصل معي</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* PROFILE HERO — Authentic Tatreez 8-Point Stars + Arched Portrait + Keffiyeh Drapes */}
        <section class="profile-hero">
          <div class="hero-drape right" aria-hidden="true">
            <div class="drape-net" />
            <div class="drape-vine" />
          </div>
          <div class="hero-drape left" aria-hidden="true">
            <div class="drape-net" />
            <div class="drape-vine" />
          </div>

          {/* Authentic Palestinian 8-point embroidered tatreez stars framing the hero */}
          <TatreezStar size={54} className="hero-star hs-1" opacity={0.82} />
          <TatreezStar size={32} className="hero-star hs-2" opacity={0.44} />
          <TatreezStar size={64} className="hero-star hs-3" opacity={0.78} />
          <TatreezStar size={30} className="hero-star hs-4" opacity={0.38} />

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

            <div>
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
                <a href="#archive" class="btn-primary">
                  <span>المحطات والشهادات ({ARCHIVE_POSTS.length})</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a href="#projects" class="hero-quiet-link">
                  <span>دليل المشاريع ({PROJECTS.length})</span>
                  <span aria-hidden="true">←</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* HORIZONTAL EMBROIDERED TATREEZ RIBBON + CENTER STAR MEDALLION */}
        <TatreezRibbonDivider />

        {/* FULL-WIDTH DARK KEFFIYEH STATEMENT BAND + INSET CRIMSON THREADS */}
        <section class="statement-band">
          <div class="band-thread top" aria-hidden="true" />
          <div class="statement-in">
            <div class="statement-kicker">
              <MiniStar size={15} />
              <span>{SITE.darkStatementKicker}</span>
            </div>
            <blockquote>{SITE.darkStatement}</blockquote>
          </div>
          <div class="band-thread bot" aria-hidden="true" />
        </section>

        {/* TWO-COLUMN EDITORIAL BODY (LIGHT PARCHMENT) + STICKY SIDEBAR */}
        <div class="editorial-layout">
          <div class="wrap editorial-grid">
            <div>
              {/* 01 · STORY + 3 FANNED-POLAROID JOURNEY TRACK CARDS */}
              <section id="story" class="chapter">
                <div class="chapter-head">
                  <span class="chapter-num ltr">01</span>
                  <h2>السيرة والمسارات</h2>
                </div>

                <div class="story-prose">
                  <p>
                    <span class="story-lead-word">{SITE.storyLeadWord}</span>
                    {SITE.storyParagraphs[0]}
                  </p>
                  <p>{SITE.storyParagraphs[1]}</p>
                </div>

                <div class="tracks-kicker">
                  <TatreezStar size={15} />
                  <span>ثلاثة مسارات تختصر الرحلة</span>
                </div>
                <div class="journey-grid">
                  {JOURNEY_TRACKS.map((track) => (
                    <button
                      type="button"
                      class="journey-card"
                      key={track.id}
                      onClick={() => handleTrackClick(track)}
                    >
                      <div class="journey-fan" aria-hidden="true">
                        {track.photos.map((ph, idx) => (
                          <span class={`jf-frame jf-${idx}`} key={ph.src}>
                            <img
                              src={ph.src}
                              alt={ph.alt}
                              style={ph.pos ? { objectPosition: ph.pos } : undefined}
                              loading="lazy"
                            />
                          </span>
                        ))}
                      </div>
                      <span class="journey-meta">{track.meta}</span>
                      <h3>{track.title}</h3>
                      <p>{track.desc}</p>
                      <span class="journey-cta">
                        <span>{track.cta}</span>
                        <span class="jc-arrow" aria-hidden="true">←</span>
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* 02 · SEPARATED MILESTONES & CERTIFICATES (3-up photos + more) */}
              <section id="archive" class="chapter">
                <div class="chapter-head">
                  <span class="chapter-num ltr">02</span>
                  <h2>المحطات والشهادات (2014–2026)</h2>
                </div>
                <p class="chapter-sub">
                  كل محطة مفصولة بتفاصيلها ومنشوراتها وشهاداتها الرسمية — تصفّح الأبرز أو انتقل لأي مرحلة.
                </p>

                <div class="filter-pills">
                  {(
                    [
                      ['featured', 'الأبرز (7)'],
                      ['2026', '2026'],
                      ['2023-2025', '2023 – 2025'],
                      ['2021-2022', '2021 – 2022'],
                      ['2014-2019', '2014 – 2019'],
                      ['all', `عرض الكل (${ARCHIVE_POSTS.length})`],
                    ] as const
                  ).map(([k, lbl]) => (
                    <button
                      key={k}
                      type="button"
                      class={`fpill ${eraFilter === k ? 'on' : ''}`}
                      onClick={() => setEraFilter(k)}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <ol class="timeline">
                  {visibleArchive.map((post) => {
                    const isOpen = !!expandedPosts[post.id];
                    const photos = post.photos || [];
                    const previewPhotos = photos.slice(0, 3);
                    const hiddenCount = photos.length - previewPhotos.length;

                    return (
                      <li class="tl-item" key={post.id}>
                        <div class="tl-node" aria-hidden="true">×</div>
                        <div class="tl-body">
                          <div class="tl-meta">
                            <span class="tl-year">{post.date}</span>
                            <span class="tl-source">{post.source}</span>
                            <span class="tl-cat">{post.categoryLabel}</span>
                          </div>
                          <h3>{post.title}</h3>
                          <p>{post.excerpt}</p>

                          {post.fullText && (
                            <>
                              {isOpen && <div class="post-full-text">{post.fullText}</div>}
                              <button
                                type="button"
                                class="post-more-btn"
                                onClick={() => togglePostExpand(post.id)}
                              >
                                {isOpen ? 'إخفاء التكملة ▴' : 'قراءة النص كاملاً ▾'}
                              </button>
                            </>
                          )}

                          {previewPhotos.length > 0 && (
                            <div class="post-photos">
                              {previewPhotos.map((ph, idx) => {
                                const showMoreBadge = idx === previewPhotos.length - 1 && hiddenCount > 0;
                                return (
                                  <button
                                    type="button"
                                    class="post-thumb"
                                    key={ph.src}
                                    onClick={() =>
                                      setLightboxState({
                                        items: photos.map((item) => ({
                                          src: item.src,
                                          title: post.title,
                                          caption: item.caption + (post.fullText ? `\n\n${post.fullText}` : ''),
                                          badge: `${post.source} · ${post.date}`,
                                        })),
                                        index: idx,
                                      })
                                    }
                                  >
                                    <img
                                      src={ph.src}
                                      alt={ph.alt}
                                      style={ph.pos ? { objectPosition: ph.pos } : undefined}
                                      loading="lazy"
                                    />
                                    {showMoreBadge ? (
                                      <span class="post-thumb-more">
                                        {hiddenCount === 1 ? '+1 صورة' : `+${hiddenCount} صور`}
                                      </span>
                                    ) : (
                                      <span class="post-thumb-zoom">عرض</span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>

                {eraFilter === 'featured' && (
                  <div class="archive-expand-bar">
                    <button
                      type="button"
                      class="btn-outline"
                      onClick={() => setEraFilter('all')}
                    >
                      <span>عرض كل المحطات والشهادات ({ARCHIVE_POSTS.length} محطة)</span>
                    </button>
                  </div>
                )}
              </section>

              {/* 03 · LEGACY PILLARS — Deliberate Slow Progressive Stitch & Number Tint */}
              <section id="legacy" class="chapter">
                <div class="chapter-head">
                  <span class="chapter-num ltr">03</span>
                  <h2>ركائز الأثر</h2>
                </div>
                <p class="chapter-sub">
                  ما يجمع بين الهندسة والتعلّم والعمل الميداني عبر هذه المسيرة.
                </p>

                <div class="legacy-grid">
                  {LEGACY_PILLARS.map((item) => (
                    <article class="legacy-card" key={item.num}>
                      <span class="legacy-num ltr">{item.num}</span>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </article>
                  ))}
                </div>
              </section>

              {/* 04 · CURRENT INITIATIVE — DOUBLE-STITCHED CREAM CARD */}
              <section id="initiative" class="chapter">
                <div class="chapter-head">
                  <span class="chapter-num ltr">04</span>
                  <h2>فريق تحدي علوم المستقبل (2026–2027)</h2>
                </div>
                <p class="chapter-sub">
                  مبادرة تدريب جارية لثلاثة طلاب بالصف الثامن من مدرسة أوائل وقادة في غزة.
                </p>

                <div class="stitched-card">
                  <div class="stitched-inner">
                    <div class="fsc-top">
                      <div class="fsc-copy">
                        <p>
                          أدرّب حالياً ثلاثة طلاب موهوبين من الصف الثامن بمدرسة أوائل وقادة (الحاضنة الأولى للموهوبين) من الصفر للمشاركة في «تحدي علوم المستقبل» العربي (مؤسسة حمدان بن راشد) في إنترنت الأشياء والذكاء الاصطناعي للتنقل الذكي.
                        </p>
                        <p>
                          أنجزنا ثلاثة لقاءات تأسيسية وبنينا مع الطلاب نموذج ذكاء اصطناعي لتصنيف 5 فئات من إشارات المرور. والخطوة الحالية هي توفير القطع الإلكترونية لتحويل العمل البرمجي إلى نموذج مادي قبل التسليم بين فبراير ومارس 2027.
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
                                  caption: 'مناقشة النماذج الروبوتية وخطة تدريب طلاب الصف الثامن مع إدارة المدرسة في غزة.',
                                  badge: 'فريق غزة 2027',
                                },
                                {
                                  src: '/media/fsc-ai-model.webp',
                                  title: 'نموذج تصنيف إشارات المرور بالذكاء الاصطناعي',
                                  caption: 'تدريب كاميرا السيارة الذكية على 5 فئات من إشارات المرور مع طلاب الفريق.',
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
                                  caption: 'مناقشة النماذج الروبوتية وخطة تدريب طلاب الصف الثامن مع إدارة المدرسة في غزة.',
                                  badge: 'فريق غزة 2027',
                                },
                                {
                                  src: '/media/fsc-ai-model.webp',
                                  title: 'نموذج تصنيف إشارات المرور بالذكاء الاصطناعي',
                                  caption: 'تدريب كاميرا السيارة الذكية على 5 فئات من إشارات المرور مع طلاب الفريق.',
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
                                  {bomCat === 'all'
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
                          * يشمل الدعم المطلوب إلى جانب القطع أعلاه تكاليف التشغيل واللقاءات الأسبوعية حتى التسليم النهائي.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </section>

              {/* 05 · FROM GAZA, PALESTINE — HISTORIC PALESTINE MAP HIGHLIGHTING GAZA */}
              <section id="gaza" class="chapter">
                <div class="chapter-head">
                  <span class="chapter-num ltr">05</span>
                  <h2>من غزة، فلسطين</h2>
                </div>
                <p class="chapter-sub">
                  جذور في هذه الأرض، وعمل هندسي وميداني ينطلق منها نحو العالم.
                </p>

                <div class="stitched-card gaza-card">
                  <div class="stitched-inner gaza-grid">
                    <div class="gaza-copy">
                      <span class="gaza-badge">
                        <MiniStar size={12} />
                        <span>غزة · فلسطين التاريخية</span>
                      </span>
                      <h3>من هذه المدينة وُلدت كل فكرة وكل مشروع.</h3>
                      <p>
                        أن تكون من غزة يعني أن تصنع الحلول وسط انقطاع الكهرباء وإغلاق المعابر، وأن تواصل التعلّم والتدريب وبناء الأنظمة الجيومكانية والذكية لخدمة الناس على الأرض — بفخر بالانتماء وإيمان بأن العلم والعمل هما أصدق ما يُقدَّم للوطن.
                      </p>
                      <div class="gaza-facts">
                        <div class="gaza-fact">
                          <small>الانتماء</small>
                          <strong>غزة، فلسطين</strong>
                        </div>
                        <div class="gaza-fact">
                          <small>التأثير الميداني</small>
                          <strong>نقاء · ماء عادل · فريق 2027</strong>
                        </div>
                      </div>
                    </div>

                    <div class="gaza-map-col">
                      <PalestineMap />
                      <p class="map-credit">
                        حدود أقضية فلسطين التاريخية (1945) — Wikimedia Commons (CC BY-SA 4.0)
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* STICKY "في هذه الصفحة" VERTICAL TIMELINE SIDEBAR */}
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
                <li>
                  <a href="#gallery" class={activeSec === 'gallery' ? 'active' : ''}>
                    <span class="toc-num ltr">06</span>
                    <span>معرض الصور</span>
                  </a>
                </li>
                <li>
                  <a href="#projects" class={activeSec === 'projects' ? 'active' : ''}>
                    <span class="toc-num ltr">07</span>
                    <span>دليل المشاريع</span>
                  </a>
                </li>
              </ul>

              <div class="toc-box">
                <button
                  type="button"
                  class="toc-share-btn"
                  onClick={() => copyText('site', window.location.href)}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                    <polyline points="16 6 12 2 8 6" />
                    <line x1="12" y1="2" x2="12" y2="15" />
                  </svg>
                  <span>{copied === 'site' ? 'تم نسخ الرابط ✓' : 'مشاركة الصفحة'}</span>
                </button>
                <p>
                  للتعاون أو الاستفسار، تواصل مباشرة عبر{' '}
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
                  <span>آخر تحديث: ديسمبر 2026</span>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* FULL-BLEED WARM-SAND INTERACTIVE STAGGERED PHOTO GALLERY STRIP */}
        <section id="gallery" class="gallery-band">
          <div class="wrap gallery-head">
            <div>
              <div class="gallery-kicker">
                <TatreezStar size={15} />
                <span>المعرض الموثّق · {GALLERY_STRIP.length} لقطة</span>
              </div>
              <h2 class="gallery-title">
                لقطات من <em>الميدان والمنصات</em>
              </h2>
            </div>

            <div class="gallery-controls">
              <button
                type="button"
                class="gal-ctrl-btn"
                aria-label="السابق"
                onClick={() => scrollGalleryBy('prev')}
              >
                →
              </button>
              <button
                type="button"
                class={`gal-ctrl-btn gal-play-btn ${galleryPaused ? '' : 'live'}`}
                onClick={() => setGalleryPaused((p) => !p)}
              >
                {galleryPaused ? 'تشغيل الحركة' : 'إيقاف الحركة'}
              </button>
              <button
                type="button"
                class="gal-ctrl-btn"
                aria-label="التالي"
                onClick={() => scrollGalleryBy('next')}
              >
                ←
              </button>
            </div>
          </div>

          <div
            ref={galleryRef}
            class="gallery-strip"
            onMouseEnter={() => { galleryHoverRef.current = true; }}
            onMouseLeave={() => { galleryHoverRef.current = false; }}
            onTouchStart={() => { galleryHoverRef.current = true; }}
            onTouchEnd={() => { galleryHoverRef.current = false; }}
          >
            {GALLERY_STRIP.map((item, idx) => (
              <button
                type="button"
                key={item.id}
                class={`gallery-card ${idx % 2 === 1 ? 'stagger' : ''}`}
                onClick={() =>
                  setLightboxState({
                    items: GALLERY_STRIP.map((g) => ({
                      src: g.src,
                      title: g.title,
                      caption: g.caption,
                      badge: `${g.tag} · ${g.year}`,
                    })),
                    index: idx,
                  })
                }
              >
                <img
                  src={item.src}
                  alt={item.title}
                  style={item.pos ? { objectPosition: item.pos } : undefined}
                  loading="lazy"
                />
                <div class="gc-top">
                  <span class="gc-tag">{item.tag}</span>
                  <span class="gc-year ltr">{item.year}</span>
                </div>
                <div class="gc-caption">
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* FULL-BLEED DARK KEFFIYEH PROJECTS BAND + INSET CRIMSON THREADS */}
        <section id="projects" class="projects-band">
          <div class="band-thread top" aria-hidden="true" />
          <div class="wrap projects-band-in">
            <div class="band-head">
              <div>
                <div class="band-kicker">
                  <MiniStar size={13} />
                  <span>فهرس الأعمال التقنية والنماذج</span>
                </div>
                <h2 class="band-title">
                  مشاريع متعددة، <em>أثر واحد.</em>
                </h2>
              </div>
              <p class="band-sub">
                اضغط على أي مشروع لاستعراض المعمارية والتقنيات وروابط GitHub والمنصات الحية.
              </p>
            </div>

            <ul class="proj-grid">
              {PROJECTS.map((proj) => (
                <li key={proj.id}>
                  <button
                    type="button"
                    class="proj-tile"
                    onClick={() => setActiveProject(proj)}
                  >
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
          </div>
          <div class="band-thread bot" aria-hidden="true" />
        </section>

        {/* LIGHT PARCHMENT CLOSING HERITAGE BAND — BREAKS DARK-ON-DARK WITH WATERMELON & OLIVE BRANCH */}
        <section id="contact" class="closing-band">
          <WatermelonIllustration className="closing-art right" />
          <OliveBranchIllustration className="closing-art left" />

          <div class="wrap closing-in">
            <div class="closing-kicker">
              <TatreezStar size={16} />
              <span>تعاون هندسي · تدريب · دعم فريق غزة</span>
            </div>
            <h2 class="closing-title">
              فكرة هندسية أو <em>تعاون قادم؟</em>
            </h2>
            <p class="closing-sub">
              أرحّب بالمشاريع البرمجية والأنظمة الجيومكانية ومبادرات تدريب الطلبة في غزة — تواصل مباشرة عبر واتساب أو البريد الإلكتروني.
            </p>
            <div class="closing-actions">
              <a
                href={SITE.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                class="btn-primary"
              >
                <span>تواصل عبر واتساب</span>
                <span aria-hidden="true">←</span>
              </a>
              <button
                type="button"
                class="btn-outline"
                onClick={() => copyText('email', SITE.contact.email)}
              >
                <span>
                  {copied === 'email'
                    ? 'تم نسخ البريد الإلكتروني ✓'
                    : SITE.contact.email}
                </span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* HORIZONTAL KEFFIYEH + OLIVE FOOTER DIVIDER */}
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
                طالب هندسة أنظمة حاسوب بجامعة الأزهر – غزة، مطوّر أنظمة ويب وذكاء اصطناعي وخرائط جغرافية، ومسار تعلّم ومشاركات وتدريب في STEM والروبوت منذ 2014.
              </p>
            </div>
            <div class="footer-col">
              <h4>أقسام الموقع</h4>
              <ul>
                <li><a href="#story">السيرة والمسارات</a></li>
                <li><a href="#archive">المحطات والشهادات ({ARCHIVE_POSTS.length})</a></li>
                <li><a href="#initiative">فريق تحدي علوم المستقبل</a></li>
                <li><a href="#gaza">من غزة، فلسطين</a></li>
                <li><a href="#gallery">معرض الصور ({GALLERY_STRIP.length})</a></li>
                <li><a href="#projects">دليل المشاريع ({PROJECTS.length})</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>الحسابات والتواصل</h4>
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
            <a href="#top">العودة للأعلى ↑</a>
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
                class="btn-primary"
              >
                <span>{activeProject.link.label}</span>
                <span aria-hidden="true">←</span>
              </a>
            )}
          </div>
        </div>
      )}

      {/* Archival Photo + Certificate Lightbox */}
      {lightboxState && currentLb && (
        <div class="lightbox" role="dialog" aria-modal="true" onClick={() => setLightboxState(null)}>
          <div class="lightbox-box" onClick={(e) => e.stopPropagation()}>
            <div class="lightbox-head">
              <span class="lightbox-meta-pill">
                <MiniStar size={13} />
                <span>{currentLb.badge || 'وثيقة'}</span>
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

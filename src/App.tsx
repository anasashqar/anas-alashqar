import { useState, useMemo, useEffect, useRef } from 'preact/hooks';
import {
  SITE,
  JOURNEY_TRACKS,
  GALLERY_STRIP,
  ARCHIVE_POSTS,
  LEGACY_PILLARS,
  PROJECTS,
  type JourneyTrack,
  type ProjectItem,
} from './data/profile';
import {
  ArchTatreezFrame,
  TatreezStar,
  MiniStar,
  CpuEmblem,
  ProjectIcon,
} from './components/Motifs';
import {
  CampaignCard,
  ClosingBand,
  HeroShell,
  KeffiyehDivider,
  Lightbox,
  ShareDialog,
  ShareFab,
  SiteFooter,
  SiteHeader,
  Modal,
  useReveal,
  useSpy,
  type LightboxState,
} from './components/Shared';
import { PalestineMap } from './components/PalestineMap';

const TOC = [
  { id: 'story', num: '01', label: 'نبذة عني' },
  { id: 'archive', num: '02', label: 'الإنجازات والمشاركات' },
  { id: 'legacy', num: '03', label: 'مجالات عملي التقنية' },
  { id: 'gaza', num: '04', label: 'العمل من غزة' },
  { id: 'gallery', num: '05', label: 'معرض الصور' },
  { id: 'projects', num: '06', label: 'مشاريعي التقنية' },
];

const NAV = [
  { href: '#story', label: 'نبذة عني' },
  { href: '#archive', label: 'الإنجازات' },
  { href: '#projects', label: 'مشاريعي' },
  { href: '#gallery', label: 'معرض الصور' },
  { href: '/support', label: 'فريق نبراس' },
];

type ArchiveFilter = 'featured' | '2026' | 'earlier' | 'all';

const FOOTER = [
  ...TOC.map((t) => ({ href: `#${t.id}`, label: t.id === 'legacy' ? 'مجالات عملي' : t.label })),
  { href: '/support', label: 'ادعم فريق نبراس' },
];

export function App() {
  const [search, setSearch] = useState('');
  const [eraFilter, setEraFilter] = useState<ArchiveFilter>('featured');
  const [expandedPosts, setExpandedPosts] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [lightboxState, setLightboxState] = useState<LightboxState | null>(null);
  const [galleryPaused, setGalleryPaused] = useState(false);

  const galleryViewportRef = useRef<HTMLDivElement>(null);
  const galleryTrackRef = useRef<HTMLDivElement>(null);
  const galleryHoverRef = useRef(false);
  const galleryVisibleRef = useRef(true);
  const galleryOffsetRef = useRef(0);
  const galleryTargetShiftRef = useRef(0);

  useReveal();
  const activeSec = useSpy(TOC.map((c) => c.id));

  // Butter-smooth GPU translate3d infinite gallery glide (ZERO integer scrollLeft truncation bug!)
  useEffect(() => {
    const vp = galleryViewportRef.current;
    const track = galleryTrackRef.current;
    if (!vp || !track) return;

    const visObs = new IntersectionObserver(
      ([entry]) => {
        galleryVisibleRef.current = !!entry?.isIntersecting;
      },
      { threshold: 0.05 }
    );
    visObs.observe(vp);

    let rafId = 0;
    let lastTs = 0;

    const tick = (ts: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!lastTs) {
        lastTs = ts;
        return;
      }
      const dt = Math.min(48, ts - lastTs);
      lastTs = ts;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth <= 0) return;

      // Smoothly absorb manual arrow button steps
      if (Math.abs(galleryTargetShiftRef.current) > 0.2) {
        const step = galleryTargetShiftRef.current * 0.14;
        galleryOffsetRef.current += step;
        galleryTargetShiftRef.current -= step;
      } else {
        galleryTargetShiftRef.current = 0;
      }

      // Continuous calm cinematic drift when visible, active, and not hovered
      if (!galleryPaused && !galleryHoverRef.current && galleryVisibleRef.current) {
        galleryOffsetRef.current -= (dt / 1000) * 42; // 42px/sec silky sub-pixel motion
      }

      // Wrap seamlessly in [-halfWidth, 0]
      if (galleryOffsetRef.current <= -halfWidth) {
        galleryOffsetRef.current += halfWidth;
      } else if (galleryOffsetRef.current > 0) {
        galleryOffsetRef.current -= halfWidth;
      }

      track.style.transform = `translate3d(${galleryOffsetRef.current.toFixed(2)}px, 0, 0)`;
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      visObs.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [galleryPaused]);

  const filteredArchive = useMemo(() => {
    if (eraFilter === 'all') return ARCHIVE_POSTS;
    if (eraFilter === 'featured') return ARCHIVE_POSTS.filter((p) => p.featured);
    if (eraFilter === 'earlier') return ARCHIVE_POSTS.filter((p) => p.era !== '2026');
    return ARCHIVE_POSTS.filter((p) => p.era === '2026');
  }, [eraFilter]);

  const normalize = (text: string) => text.toLowerCase().normalize('NFKD')
    .replace(/[\u0640\u064b-\u065f]/g, '').replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 1632));
  const terms = normalize(search).split(/\s+/).filter(Boolean);
  const visibleArchive = terms.length ? filteredArchive.filter(post => {
    const text = normalize([post.title, post.titleEn, post.excerpt, post.fullText, post.date, post.role, post.points?.flat().join(' ')].join(' '));
    return terms.every(term => text.includes(term));
  }) : filteredArchive;

  const togglePostExpand = (id: string) => {
    setExpandedPosts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(SITE.contact.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleTrackClick = (track: JourneyTrack) => {
    if (track.action.type === 'era') {
      setSearch('');
      setEraFilter(track.action.era === '2026' ? '2026' : 'earlier');
      document.getElementById('archive')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      document.getElementById(track.action.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const stepGallery = (direction: 'prev' | 'next') => {
    galleryTargetShiftRef.current += direction === 'next' ? -270 : 270;
  };

  const doubledGallery = useMemo(() => [...GALLERY_STRIP, ...GALLERY_STRIP], []);

  return (
    <>
      <SiteHeader announce home="#top" nav={NAV} active={activeSec} cta={{ href: '#contact', label: 'تواصل معي' }} />

      <main id="top">
        {/* PROFILE HERO — Bold Visible Tatreez 8-Point Stars + Cinematic Arch Portrait + Clean Unrepeated Copy */}
        <HeroShell
          media={
            <div class="arch-stage">
              <div class="arch-photo-mask">
                <img src="/media/anas-portrait.webp" alt={SITE.fullName} fetchpriority="high" />
              </div>
              <ArchTatreezFrame />
              <div class="arch-medallion" title="هندسة أنظمة الحاسوب">
                <CpuEmblem />
              </div>
            </div>
          }
        >
          <div class="breadcrumb">
            <MiniStar size={11} />
            <span>{SITE.location}</span>
          </div>
          <h1 class="profile-title">
            {SITE.firstName} <em>{SITE.lastName}</em>
          </h1>
          <p class="profile-sub">{SITE.subtitle}</p>
          <hr class="hero-rule" />
          <div class="btn-cluster">
            <a href="#archive" class="btn-primary">
              <span>تصفّح الأرشيف</span>
              <span class="btn-arrow-down" aria-hidden="true">↓</span>
            </a>
            <a href="#projects" class="btn-outline">
              <span>مشاريعي التقنية</span>
            </a>
            <a href="#story" class="hero-quiet-link">نبذة عني</a>
          </div>
        </HeroShell>

        {/* HORIZONTAL EMBROIDERED TATREEZ RIBBON + CENTER STAR MEDALLION */}
        <KeffiyehDivider />

        {/* FULL-WIDTH DARK KEFFIYEH STATEMENT BAND */}
        <section class="statement-band">
          <div class="band-thread top" aria-hidden="true" />
          <div class="statement-in reveal" data-reveal>
            <div class="statement-kicker">
              <MiniStar size={15} />
              <span>{SITE.darkStatementKicker}</span>
            </div>
            <blockquote>{SITE.darkStatement}</blockquote>
            <p class="statement-context">
              <a href={SITE.darkStatementSource} target="_blank" rel="noreferrer">{SITE.darkStatementContext} <span aria-hidden="true">↗</span></a>
            </p>
          </div>
          <div class="band-thread bot" aria-hidden="true" />
        </section>

        {/* TWO-COLUMN EDITORIAL BODY (LIGHT PARCHMENT) + STICKY SIDEBAR */}
        <div class="editorial-layout">
          <div class="wrap editorial-grid">
            <div>
              {/* 01 · STORY + 3 FANNED-POLAROID JOURNEY TRACK CARDS */}
              <section id="story" class="chapter reveal" data-reveal>
                <div class="chapter-head">
                  <span class="chapter-num ltr">01</span>
                  <h2>نبذة عني</h2>
                </div>

                <div class="story-prose">
                  {SITE.storyParagraphs.map((text, i) => (
                    <p key={text}>
                      {i === 0 && <><span class="story-lead-word">{SITE.storyLeadWord}</span>{' '}</>}
                      {text}
                    </p>
                  ))}
                </div>

                <div class="tracks-kicker">
                  <TatreezStar size={16} />
                  <span>محطات من رحلتي</span>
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

              {/* 02 · SEPARATED MILESTONES & CERTIFICATES — MINIMAL LABELS, VEILED THUMBNAILS */}
              <section id="archive" class="chapter reveal" data-reveal>
                <div class="chapter-head">
                  <span class="chapter-num ltr">02</span>
                  <h2>الإنجازات والمشاركات</h2>
                </div>

                  <div class="archive-find">
                    <input type="search" value={search} aria-label="بحث في الأرشيف"
                      placeholder="ابحث باسم مشروع أو مسابقة أو سنة"
                      onInput={e => {
                        const next = e.currentTarget.value;
                        if (next && !search) setEraFilter('all');
                        setSearch(next);
                      }} />
                    <span role="status">{visibleArchive.length} من {ARCHIVE_POSTS.length}</span>
                  </div>
                <div class="filter-pills">
                  {(
                    [
                      ['featured', 'مختارات'],
                      ['2026', '2026'],
                      ['earlier', '2014 – 2025'],
                      ['all', `الكل (${ARCHIVE_POSTS.length})`],
                    ] as const
                  ).map(([k, lbl]) => (
                    <button
                      key={k}
                      type="button"
                      class={`fpill ${eraFilter === k ? 'on' : ''}`}
                      aria-pressed={eraFilter === k}
                      onClick={() => setEraFilter(k)}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                  {!visibleArchive.length && <p class="empty-search">لم نجد نتائج ضمن هذا الاختيار. <button class="post-more-btn" onClick={() => {setSearch(''); setEraFilter('all');}}>عرض الأرشيف كاملًا</button></p>}
                <ol class="timeline">
                  {visibleArchive.map((post) => {
                    const isOpen = !!expandedPosts[post.id];
                    const photos = post.photos || [];
                    const previewPhotos = photos.slice(0, 3);
                    const hiddenCount = photos.length - previewPhotos.length;

                    return (
                      <li class="tl-item" key={post.id}>
                        <div class="tl-node" aria-hidden="true">
                          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
                            <path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6" />
                          </svg>
                        </div>
                        <div class="tl-body">
                          <div class="tl-meta">
                            <span class="tl-year">{post.date}</span>
                          </div>
                          <h3>{post.title}</h3>
                          {post.role && <span class="tl-role">دوري: {post.role}</span>}
                          <p>{post.excerpt}</p>

                          {post.points && (
                            <ul class="tl-points">
                              {post.points.map(([year, text]) => <li key={text}><b class="ltr">{year}</b><span>{text}</span></li>)}
                            </ul>
                          )}

                          {post.fullText && (
                            <>
                              {isOpen && <div class="post-full-text">{post.fullText}</div>}
                              <button
                                type="button"
                                class="post-more-btn"
                                onClick={() => togglePostExpand(post.id)}
                              >
                                {isOpen ? 'إخفاء التكملة ▴' : 'قراءة التكملة ▾'}
                              </button>
                            </>
                          )}

                          {post.links && post.links.length > 0 && (
                            <div class="post-links">
                              <span class="post-links-icon" title="روابط التغطية" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                                </svg>
                              </span>
                              {post.links.map((lnk, idx) => (
                                <>
                                  {idx > 0 && <span class="post-links-sep" aria-hidden="true">·</span>}
                                  <a
                                    key={lnk.url}
                                    href={lnk.url}
                                    target={lnk.url.startsWith('/') ? undefined : '_blank'}
                                    rel="noreferrer"
                                    class="post-ext-link"
                                  >
                                    <span>{lnk.label}</span>
                                    <span class="ext-arrow" aria-hidden="true">
                                      <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
                                        <path d="M3 9L9 3M4 3h5v5" />
                                      </svg>
                                    </span>
                                  </a>
                                </>
                              ))}
                            </div>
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
                                          badge: post.date,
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
                                      <span class="post-thumb-zoom">معاينة</span>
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
              </section>

              {/* 03 · EXPERIENCE & TECHNICAL PRACTICE */}
              <section id="legacy" class="chapter reveal" data-reveal>
                <div class="chapter-head">
                  <span class="chapter-num ltr">03</span>
                  <h2>مجالات عملي التقنية</h2>
                </div>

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

              {/* 04 · FROM GAZA, PALESTINE — ACCURATE GEOGRAPHIC PALESTINE & GAZA STRIP MAP */}
              <section id="gaza" class="chapter reveal" data-reveal>
                <div class="chapter-head">
                  <span class="chapter-num ltr">04</span>
                  <h2>العمل من غزة</h2>
                </div>

                <div class="stitched-card gaza-card">
                  <div class="stitched-inner gaza-grid">
                    <div class="gaza-copy">
                      <h3>كيف تصل المياه إلى حيّ لم تصله صهاريج التوزيع؟</h3>
                      <p>
                        في مشروع «ماء عادل» عملنا على جمع بيانات الاحتياج والتوزيع في خريطة واحدة، لتتمكّن فرق الإغاثة من تحديد المناطق التي لم تحصل على كفايتها من المياه.
                      </p>
                      <p>
                        وفي مشروع «نقاء» استخدمت الخرائط للإجابة عن سؤال آخر يواجه البلديات كل يوم. أيّ طريق تسلكه شاحنة جمع النفايات عندما يغلق الركام بعض الشوارع ويقلّ الوقود؟
                      </p>
                    </div>

                    <div class="gaza-map-col">
                      <PalestineMap />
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
              </ul>

              <CampaignCard titleHref="/support" action={{ href: '/support', label: 'ادعم الفريق' }} />
            </aside>
          </div>
        </div>

        <KeffiyehDivider />

        {/* FULL-BLEED WARM-SAND SILKY 60FPS INFINITE STAGGERED PHOTO GALLERY STRIP */}
        <section id="gallery" class="gallery-band">
          <div class="wrap gallery-head reveal" data-reveal>
            <div>
              <div class="gallery-kicker">
                <TatreezStar size={16} />
                <span>صور من المشاريع والفعاليات</span>
              </div>
              <h2 class="gallery-title">
                من <em>الميدان والمنصات</em>
              </h2>
            </div>

            <div class="gallery-controls">
              <button
                type="button"
                class="icon-nav-btn gal-arrow-prev"
                aria-label="السابق"
                title="السابق"
                onClick={() => stepGallery('prev')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
              <button
                type="button"
                class={`icon-nav-btn gal-play-btn ${galleryPaused ? '' : 'live'}`}
                aria-label={galleryPaused ? 'تشغيل الحركة' : 'إيقاف الحركة'}
                title={galleryPaused ? 'تشغيل الحركة' : 'إيقاف الحركة'}
                onClick={() => setGalleryPaused((p) => !p)}
              >
                {galleryPaused ? (
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5.5v13l10-6.5-10-6.5z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="6.5" y="5" width="3.8" height="14" rx="1.2" />
                    <rect x="13.7" y="5" width="3.8" height="14" rx="1.2" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                class="icon-nav-btn gal-arrow-next"
                aria-label="التالي"
                title="التالي"
                onClick={() => stepGallery('next')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
              </button>
            </div>
          </div>

          <div
            ref={galleryViewportRef}
            class="gallery-viewport"
            dir="ltr"
            onMouseEnter={() => { galleryHoverRef.current = true; }}
            onMouseLeave={() => { galleryHoverRef.current = false; }}
            onTouchStart={() => { galleryHoverRef.current = true; }}
            onTouchEnd={() => { galleryHoverRef.current = false; }}
          >
            <div ref={galleryTrackRef} class="gallery-track">
              {doubledGallery.map((item, idx) => {
                const realIdx = idx % GALLERY_STRIP.length;
                return (
                  <button
                    type="button"
                    key={`${item.id}-${idx}`}
                    aria-hidden={idx >= GALLERY_STRIP.length}
                    tabIndex={idx >= GALLERY_STRIP.length ? -1 : 0}
                    dir="rtl"
                    class="gallery-card"
                    onClick={() =>
                      setLightboxState({
                        items: GALLERY_STRIP.map((g) => ({
                          src: g.src,
                          title: g.title,
                          caption: g.caption,
                          badge: `${g.tag} · ${g.year}`,
                        })),
                        index: realIdx,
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
                      <span class="gc-year ltr">{item.year}</span>
                    </div>
                    <div class="gc-caption">
                      <h3>{item.title}</h3>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <KeffiyehDivider />

        {/* FULL-BLEED DARK KEFFIYEH CURATED FLAGSHIP PROJECTS BAND (6 Priority Works) */}
        <section id="projects" class="projects-band">
          <div class="band-thread top" aria-hidden="true" />
          <div class="wrap projects-band-in reveal" data-reveal>
            <div class="band-head">
              <div>
                <h2 class="band-title">
                  مشاريعي <em>التقنية.</em>
                </h2>
              </div>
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
                      <h3>{proj.title}{proj.status && <i class="proj-status">{proj.status}</i>}</h3>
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

        <ClosingBand id="contact" kicker="تواصل" title="لديك فكرة" em="لمشروع مشترك؟" text="أرحّب بمقترحات التعاون في البرمجة والخرائط وتدريب الفرق الطلابية. راسلني بفكرة المشروع والدور الذي يمكنني أن أشارك به.">
          <a href={SITE.contact.whatsappUrl} target="_blank" rel="noreferrer" class="btn-primary">
            <span>راسلني عبر واتساب</span>
            <span class="btn-arrow-ext" aria-hidden="true">↗</span>
          </a>
          <button type="button" class={`btn-outline btn-copy-email ${copied ? 'copied' : ''}`} onClick={() => copyEmail()} aria-live="polite">
            {copied ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
            )}
            <span class={copied ? '' : 'ltr'}>{copied ? 'تم نسخ البريد' : SITE.contact.email}</span>
          </button>
        </ClosingBand>
      </main>

      <SiteFooter links={FOOTER} />

      {/* Project Detail Dialog */}
      {activeProject && (
        <Modal kind="sheet" label={activeProject.title} onClose={() => setActiveProject(null)}>
          <div class="sheet-in">
            <div class="lightbox-head">
              <span class="lightbox-meta-pill">
                <MiniStar size={13} />
                <span>{[activeProject.tag, activeProject.year, activeProject.status].filter(Boolean).join(' · ')}</span>
              </span>
              <button
                type="button"
                class="icon-nav-btn icon-close-btn"
                aria-label="إغلاق"
                title="إغلاق"
                onClick={() => setActiveProject(null)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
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
                <span class="btn-arrow-ext" aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </Modal>
      )}

      <ShareFab
        label="شارك"
        url="https://anas-alashqar.pages.dev/"
        title={SITE.fullName}
        onOpen={() => setShareOpen(true)}
      />

      {shareOpen && (
        <ShareDialog
          url={typeof window !== 'undefined' ? window.location.origin + window.location.pathname : 'https://anas-alashqar.pages.dev'}
          heading="شارك صفحة أنس"
          text={SITE.fullName}
          card={{ image: '/media/anas-portrait.webp', name: SITE.fullName, sub: 'طالب هندسة أنظمة الحاسوب · جامعة الأزهر' }}
          onClose={() => setShareOpen(false)}
        />
      )}

      <Lightbox state={lightboxState} onChange={setLightboxState} />
    </>
  );
}

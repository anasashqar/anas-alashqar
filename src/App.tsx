import { useState, useMemo, useEffect, useRef } from 'preact/hooks';
import {
  SITE,
  ANNOUNCEMENT,
  JOURNEY_TRACKS,
  GALLERY_STRIP,
  ARCHIVE_POSTS,
  LEGACY_PILLARS,
  PROJECTS,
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
  { id: 'story', num: '01', label: 'السيرة والمسيرة' },
  { id: 'archive', num: '02', label: 'الإنجازات والشهادات' },
  { id: 'legacy', num: '03', label: 'مجالات الخبرة' },
  { id: 'gaza', num: '04', label: 'من غزة، فلسطين' },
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
  const [activeSec, setActiveSec] = useState('story');
  const [copied, setCopied] = useState<'site' | 'email' | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [lightboxState, setLightboxState] = useState<{ items: LightboxEntry[]; index: number } | null>(null);
  const [galleryPaused, setGalleryPaused] = useState(false);

  // Direct DOM refs -> ZERO React re-renders during scroll or 60fps gallery glide!
  const chromeRef = useRef<HTMLDivElement>(null);
  const topbarRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const galleryViewportRef = useRef<HTMLDivElement>(null);
  const galleryTrackRef = useRef<HTMLDivElement>(null);
  const galleryHoverRef = useRef(false);
  const galleryVisibleRef = useRef(true);
  const galleryOffsetRef = useRef(0);
  const galleryTargetShiftRef = useRef(0);

  // Scroll progress bar + Active section spy + Bidirectional cinematic scroll reveal
  useEffect(() => {
    const spyObs = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit?.target?.id) setActiveSec(hit.target.id);
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: 0.01 }
    );
    [...TOC.map((t) => t.id), 'gallery', 'projects'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) spyObs.observe(el);
    });

    // Bidirectional cinematic reveal (enters smoothly scrolling down OR up!)
    const revNodes = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
    const revObs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in-view');
          } else {
            e.target.classList.remove('in-view');
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.04 }
    );
    revNodes.forEach((n) => revObs.observe(n));

    const syncTopbarHeight = () => {
      if (!chromeRef.current) return;
      const h = topbarRef.current ? topbarRef.current.offsetHeight : 0;
      chromeRef.current.style.setProperty('--topbar-h', `${h}px`);
    };
    syncTopbarHeight();
    const ro = topbarRef.current && 'ResizeObserver' in window ? new ResizeObserver(syncTopbarHeight) : null;
    if (ro && topbarRef.current) ro.observe(topbarRef.current);

    let raf = 0;
    let lastY = window.scrollY;
    let accum = 0;
    let isBarHidden = false;

    const setBarHidden = (next: boolean) => {
      if (isBarHidden === next) return;
      isBarHidden = next;
      chromeRef.current?.classList.toggle('topbar-hidden', next);
    };

    const updateProgress = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${pct})`;
      }

      // Direction-Aware Sticky Header (Headroom pattern) — GPU-only, zero layout thrash
      const dy = y - lastY;
      lastY = y;
      if ((dy > 0 && accum < 0) || (dy < 0 && accum > 0)) {
        accum = 0;
      }
      accum += dy;

      if (y <= 24) {
        setBarHidden(false);
        accum = 0;
      } else if (accum > 10 && y > 64) {
        setBarHidden(true);
        accum = 0;
      } else if (accum < -4) {
        setBarHidden(false);
        accum = 0;
      }
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncTopbarHeight, { passive: true });

    return () => {
      spyObs.disconnect();
      revObs.disconnect();
      ro?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', syncTopbarHeight);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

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

  const stepGallery = (direction: 'prev' | 'next') => {
    galleryTargetShiftRef.current += direction === 'next' ? -270 : 270;
  };

  const currentLb = lightboxState ? lightboxState.items[lightboxState.index] : null;
  const doubledGallery = useMemo(() => [...GALLERY_STRIP, ...GALLERY_STRIP], []);

  return (
    <>
      {/* Unified Sticky Chrome: Configurable Announcement Bar + Direction-Aware Sticky Header */}
      <div ref={chromeRef} class="site-chrome">
        {ANNOUNCEMENT.enabled && (
          <div ref={topbarRef} class="topbar" role="region" aria-label="شريط الإعلانات">
            <div class="wrap topbar-in">
              <div class="topbar-note">
                <span class="topbar-dot" aria-hidden="true" />
                {ANNOUNCEMENT.badge && (
                  <>
                    <span class="topbar-badge">{ANNOUNCEMENT.badge}</span>
                    <span class="topbar-sep" aria-hidden="true">·</span>
                  </>
                )}
                <span class="topbar-text">{ANNOUNCEMENT.text}</span>
                {ANNOUNCEMENT.ctaLabel && ANNOUNCEMENT.ctaHref && (
                  <a
                    href={ANNOUNCEMENT.ctaHref}
                    class="topbar-cta"
                    {...(ANNOUNCEMENT.ctaHref.startsWith('http')
                      ? { target: '_blank', rel: 'noreferrer' }
                      : {})}
                  >
                    <span>{ANNOUNCEMENT.ctaLabel}</span>
                    <span class="topbar-cta-arrow" aria-hidden="true">←</span>
                  </a>
                )}
              </div>
              {ANNOUNCEMENT.dateLabel && <span class="topbar-loc">{ANNOUNCEMENT.dateLabel}</span>}
            </div>
          </div>
        )}

        {/* Main Sticky Header — Single Authoritative Nav + Smooth Reverse-Spin '+' CTA */}
        <header class="site-header">
        <div ref={progressRef} class="scroll-progress" aria-hidden="true" />
        <div class="wrap header-main">
          <a href="#top" class="wordmark">
            <span>{SITE.firstName}</span>
            <em>{SITE.lastName}</em>
          </a>

          <nav class="header-nav" aria-label="التنقل الرئيسي">
            <a href="#story" class={activeSec === 'story' ? 'on' : ''}>السيرة</a>
            <a href="#archive" class={activeSec === 'archive' ? 'on' : ''}>الإنجازات</a>
            <a href="#legacy" class={activeSec === 'legacy' ? 'on' : ''}>الخبرات</a>
            <a href="#gaza" class={activeSec === 'gaza' ? 'on' : ''}>غزة</a>
            <a href="#gallery" class={activeSec === 'gallery' ? 'on' : ''}>المعرض</a>
            <a href="#projects" class={activeSec === 'projects' ? 'on' : ''}>الأعمال التقنية</a>
          </nav>

          <a href="#contact" class="cta-crimson">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span>تواصل معي</span>
          </a>
        </div>
      </header>
      </div>

      <main id="top">
        {/* PROFILE HERO — Bold Visible Tatreez 8-Point Stars + Cinematic Arch Portrait + Clean Unrepeated Copy */}
        <section class="profile-hero">
          <div class="hero-drape right" aria-hidden="true">
            <div class="drape-net" />
            <div class="drape-vine" />
          </div>
          <div class="hero-drape left" aria-hidden="true">
            <div class="drape-net" />
            <div class="drape-vine" />
          </div>

          {/* Large, unmistakable embroidered Palestinian 8-point tatreez stars visible on ALL laptop & desktop screens */}
          <TatreezStar size={94} className="hero-star hs-1" opacity={0.92} />
          <TatreezStar size={44} className="hero-star hs-2" opacity={0.55} />
          <TatreezStar size={84} className="hero-star hs-3" opacity={0.88} />
          <TatreezStar size={40} className="hero-star hs-4" opacity={0.48} />

          <div class="wrap profile-hero-grid">
            <div class="arch-stage">
              <ArchCrossHalo />
              <div class="arch-photo-mask">
                <img src="/media/anas-portrait.webp" alt={SITE.fullName} fetchpriority="high" />
              </div>
              <ArchTatreezFrame />
              <div class="arch-medallion" title="هندسة أنظمة الحاسوب">
                <CpuEmblem />
              </div>
            </div>

            <div class="hero-copy-col">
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
                  <span>سجل الإنجازات والشهادات</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a href="#projects" class="hero-quiet-link">
                  <span>الأعمال التقنية ({PROJECTS.length})</span>
                  <span aria-hidden="true">←</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* HORIZONTAL EMBROIDERED TATREEZ RIBBON + CENTER STAR MEDALLION */}
        <TatreezRibbonDivider />

        {/* FULL-WIDTH DARK KEFFIYEH STATEMENT BAND */}
        <section class="statement-band">
          <div class="band-thread top" aria-hidden="true" />
          <div class="statement-in reveal" data-reveal>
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
              <section id="story" class="chapter reveal" data-reveal>
                <div class="chapter-head">
                  <span class="chapter-num ltr">01</span>
                  <h2>السيرة والمسيرة</h2>
                </div>

                <div class="story-prose">
                  <p>
                    <span class="story-lead-word">{SITE.storyLeadWord}</span>
                    {SITE.storyParagraphs[0]}
                  </p>
                  <p>{SITE.storyParagraphs[1]}</p>
                </div>

                <div class="tracks-kicker">
                  <TatreezStar size={16} />
                  <span>محاور المسيرة الرئيسية</span>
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
                  <h2>سجل الإنجازات والشهادات</h2>
                </div>
                <p class="chapter-sub">
                  أبرز الجوائز والشهادات والمشاركات الموثّقة — اضغط على أي صورة لعرضها بكامل وضوحها.
                </p>

                <div class="filter-pills">
                  {(
                    [
                      ['featured', 'الأبرز (7)'],
                      ['2026', '2026'],
                      ['2023-2025', '2023 – 2025'],
                      ['2021-2022', '2021 – 2022'],
                      ['2014-2019', '2014 – 2019'],
                      ['all', `الكل (${ARCHIVE_POSTS.length})`],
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
                          <p>{post.excerpt}</p>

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
                                    target="_blank"
                                    rel="noreferrer"
                                    class="post-ext-link"
                                  >
                                    <span>{lnk.label}</span>
                                    <span class="ext-arrow" aria-hidden="true">↗</span>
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

                {eraFilter === 'featured' && (
                  <div class="archive-expand-bar">
                    <button
                      type="button"
                      class="btn-outline"
                      onClick={() => setEraFilter('all')}
                    >
                      <span>عرض السجل الكامل ({ARCHIVE_POSTS.length})</span>
                    </button>
                  </div>
                )}
              </section>

              {/* 03 · EXPERIENCE & TECHNICAL PRACTICE */}
              <section id="legacy" class="chapter reveal" data-reveal>
                <div class="chapter-head">
                  <span class="chapter-num ltr">03</span>
                  <h2>مجالات الخبرة والعمل</h2>
                </div>
                <p class="chapter-sub">
                  المجالات التقنية والعملية التي أعمل عليها وأبني فيها مشاريعي.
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

              {/* 04 · FROM GAZA, PALESTINE — ACCURATE GEOGRAPHIC PALESTINE & GAZA STRIP MAP */}
              <section id="gaza" class="chapter reveal" data-reveal>
                <div class="chapter-head">
                  <span class="chapter-num ltr">04</span>
                  <h2>من غزة، فلسطين</h2>
                </div>
                <p class="chapter-sub">
                  جذوري في هذه الأرض، ومنها بدأت رحلتي في التعلّم والبناء.
                </p>

                <div class="stitched-card gaza-card">
                  <div class="stitched-inner gaza-grid">
                    <div class="gaza-copy">
                      <span class="gaza-badge">
                        <MiniStar size={12} />
                        <span>قطاع غزة · فلسطين</span>
                      </span>
                      <h3>من هذه المدينة وُلدت كل فكرة وكل مشروع.</h3>
                      <p>
                        العمل من غزة يعني أن تتعلّم وتبني مشاريعك وسط انقطاع الكهرباء وضعف الإنترنت وإغلاق المعابر؛ أن تبحث عن حلول حقيقية لمشاكل تراها أمامك كل يوم، وتواصل التطوير رغم كل الظروف.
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
                <li>
                  <a href="#gallery" class={activeSec === 'gallery' ? 'active' : ''}>
                    <span class="toc-num ltr">05</span>
                    <span>معرض الصور</span>
                  </a>
                </li>
                <li>
                  <a href="#projects" class={activeSec === 'projects' ? 'active' : ''}>
                    <span class="toc-num ltr">06</span>
                    <span>الأعمال التقنية</span>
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
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                  <span>{copied === 'site' ? 'تم نسخ الرابط ✓' : 'نسخ رابط الصفحة'}</span>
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
              </div>
            </aside>
          </div>
        </div>

        {/* KEFFIYEH & OLIVE DIVIDER BETWEEN EDITORIAL BIOGRAPHY AND PHOTO ARCHIVE */}
        <div class="horiz-keffiyeh" aria-hidden="true">
          <div class="hk-fishnet" />
          <div class="hk-olive">
            <div class="hk-olive-track" />
          </div>
        </div>

        {/* FULL-BLEED WARM-SAND SILKY 60FPS INFINITE STAGGERED PHOTO GALLERY STRIP */}
        <section id="gallery" class="gallery-band">
          <div class="wrap gallery-head reveal" data-reveal>
            <div>
              <div class="gallery-kicker">
                <TatreezStar size={16} />
                <span>المعرض · {GALLERY_STRIP.length} لقطة</span>
              </div>
              <h2 class="gallery-title">
                لقطات من <em>الميدان والمنصات</em>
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
                    dir="rtl"
                    class={`gallery-card ${idx % 2 === 1 ? 'stagger' : ''}`}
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
                      <span class="gc-tag">{item.tag}</span>
                      <span class="gc-year ltr">{item.year}</span>
                    </div>
                    <div class="gc-caption">
                      <h3>{item.title}</h3>
                      <p>{item.caption}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* FULL-BLEED DARK KEFFIYEH CURATED FLAGSHIP PROJECTS BAND (6 Priority Works) */}
        <section id="projects" class="projects-band">
          <div class="band-thread top" aria-hidden="true" />
          <div class="wrap projects-band-in reveal" data-reveal>
            <div class="band-head">
              <div>
                <div class="band-kicker">
                  <MiniStar size={13} />
                  <span>أنظمة وتطبيقات منجزة</span>
                </div>
                <h2 class="band-title">
                  الأعمال <em>التقنية.</em>
                </h2>
              </div>
              <p class="band-sub">
                اضغط على أي نظام أو مشروع تقني لاستعراض التفاصيل والتقنيات وروابط التحقق.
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

        {/* LIGHT PARCHMENT CLOSING HERITAGE BAND — WATERMELON & OLIVE BRANCH */}
        <section id="contact" class="closing-band">
          <WatermelonIllustration className="closing-art right" />
          <OliveBranchIllustration className="closing-art left" />

          <div class="wrap closing-in reveal" data-reveal>
            <div class="closing-kicker">
              <TatreezStar size={16} />
              <span>تعاون هندسي · تطوير أنظمة</span>
            </div>
            <h2 class="closing-title">
              فكرة هندسية أو <em>تعاون قادم؟</em>
            </h2>
            <p class="closing-sub">
              أرحّب بالمشاريع البرمجية والأنظمة الجيومكانية والتقنية — تواصل مباشرة عبر واتساب أو البريد الإلكتروني.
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
        <div class="hk-olive">
          <div class="hk-olive-track" />
        </div>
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
                طالب هندسة أنظمة الحاسوب بجامعة الأزهر، وتطوير أنظمة الويب والذكاء الاصطناعي والخرائط الجغرافية — غزة، فلسطين.
              </p>
            </div>
            <div class="footer-col">
              <h4>أقسام الموقع</h4>
              <ul>
                <li><a href="#story">السيرة والمسيرة</a></li>
                <li><a href="#archive">سجل الإنجازات والشهادات</a></li>
                <li><a href="#legacy">مجالات الخبرة والعمل</a></li>
                <li><a href="#gaza">من غزة، فلسطين</a></li>
                <li><a href="#gallery">معرض الصور</a></li>
                <li><a href="#projects">الأعمال التقنية</a></li>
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
            <span class="ltr">© 2026 Made By Anas Ashqar</span>
            <span class="footer-inspired">
              مستلهم من{' '}
              <a href="https://facesofpalestine.org" target="_blank" rel="noreferrer" class="ltr">
                facesofpalestine
              </a>
            </span>
            <a href="#top" class="back-to-top">
              <span>العودة للأعلى</span>
              <span class="btt-circle" aria-hidden="true">↑</span>
            </a>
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
                <span aria-hidden="true">←</span>
              </a>
            )}
          </div>
        </div>
      )}

      {/* Full-Clarity Archival Photo + Certificate Lightbox (100% crisp, un-veiled!) */}
      {lightboxState && currentLb && (
        <div class="lightbox" role="dialog" aria-modal="true" onClick={() => setLightboxState(null)}>
          <div class="lightbox-box" onClick={(e) => e.stopPropagation()}>
            <div class="lightbox-head">
              <span class="lightbox-meta-pill">
                <MiniStar size={13} />
                <span>{currentLb.badge || 'معاينة'}</span>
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
                      class="icon-nav-btn gal-arrow-prev"
                      aria-label="السابق"
                      title="السابق"
                      onClick={() =>
                        setLightboxState((s) =>
                          s ? { ...s, index: (s.index - 1 + s.items.length) % s.items.length } : null
                        )
                      }
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      class="icon-nav-btn gal-arrow-next"
                      aria-label="التالي"
                      title="التالي"
                      onClick={() =>
                        setLightboxState((s) => (s ? { ...s, index: (s.index + 1) % s.items.length } : null))
                      }
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M19 12H5M11 6l-6 6 6 6" />
                      </svg>
                    </button>
                  </>
                )}
                <button
                  type="button"
                  class="icon-nav-btn icon-close-btn"
                  aria-label="إغلاق"
                  title="إغلاق"
                  onClick={() => setLightboxState(null)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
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

import { useEffect, useRef, useState } from 'preact/hooks';
import { MiniStar, TatreezStar } from './components/Motifs';
import { persistLang, resolveInitialLang, syncLangUrl, withLang, type Lang } from './data/lang';

export function ComingSoon() {
  const [lang, setLang] = useState<Lang>(resolveInitialLang);
  const firstRender = useRef(true);
  const en = lang === 'en';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = en ? 'ltr' : 'rtl';
    document.title = en ? 'Anas Al-Ashqar — Coming Soon' : 'أنس الأشقر — قريباً';
    syncLangUrl(lang, firstRender.current);
    firstRender.current = false;
  }, [lang]);

  const toggleLang = () => {
    const next: Lang = en ? 'ar' : 'en';
    persistLang(next);
    setLang(next);
  };

  return (
    <main class="coming-page">
      <div class="coming-card">
        <div class="coming-top">
          <button type="button" class="lang-toggle" onClick={toggleLang}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
            <span>{en ? 'العربية' : 'English'}</span>
          </button>
        </div>
        <div class="coming-star" aria-hidden="true">
          <TatreezStar size={44} />
        </div>
        <div class="coming-kicker">
          <MiniStar size={11} />
          <span>{en ? 'Anas Al-Ashqar' : 'أنس الأشقر'}</span>
        </div>
        <h1>{en ? 'Personal Website Coming Soon' : 'الموقع الشخصي قيد التحديث'}</h1>
        <p class="coming-copy">
          {en
            ? 'An updated version of the personal website is currently being prepared and will be back soon.'
            : 'نعمل حالياً على تجهيز نسخة محدّثة من الموقع، وسنعود قريباً.'}
        </p>
        <a href={withLang('/support', lang)} class="btn-primary coming-cta">
          <span>{en ? 'Go to Team Nibras Campaign' : 'الانتقال إلى حملة فريق نبراس'}</span>
          <span aria-hidden="true">{en ? '→' : '←'}</span>
        </a>
      </div>
    </main>
  );
}

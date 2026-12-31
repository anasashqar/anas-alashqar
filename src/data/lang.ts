export type Lang = 'ar' | 'en';

const STORAGE_KEY = 'anas_site_lang';

export function getUrlLang(): Lang | null {
  const param = new URLSearchParams(location.search).get('lang');
  return param === 'ar' || param === 'en' ? param : null;
}

/** Explicit ?lang=ar|en always wins, then saved choice, then English by default. */
export function resolveInitialLang(): Lang {
  const explicit = getUrlLang();
  if (explicit) {
    persistLang(explicit);
    return explicit;
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // ignore private browsing storage errors
  }
  return 'en';
}

export function persistLang(lang: Lang): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // ignore storage errors
  }
}

export function syncLangUrl(lang: Lang, keepExplicitEn = false): void {
  const u = new URL(location.href);
  if (lang === 'ar') {
    u.searchParams.set('lang', 'ar');
  } else if (!(keepExplicitEn && u.searchParams.get('lang') === 'en')) {
    u.searchParams.delete('lang');
  }
  if (u.href !== location.href) history.replaceState(null, '', u);
}

export function withLang(href: string, lang: Lang): string {
  if (lang !== 'ar') return href;
  const [path, hash] = href.split('#');
  const sep = path!.includes('?') ? '&' : '?';
  return `${path}${sep}lang=ar${hash ? `#${hash}` : ''}`;
}

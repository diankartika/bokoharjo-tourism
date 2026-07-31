import type { LangCode } from '../types';

const STORAGE_KEY = 'bokoharjo-lang';
const SUPPORTED: LangCode[] = ['id', 'en', 'ja'];

/**
 * Figures out which language to show on first load:
 * 1. If the visitor already picked a language before, use that.
 * 2. Otherwise, match it against the device/browser's language.
 * 3. Otherwise, fall back to Indonesian.
 */
export function detectInitialLang(): LangCode {
  if (typeof window === 'undefined') return 'id';

  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && SUPPORTED.includes(saved as LangCode)) {
    return saved as LangCode;
  }

  const browserLangs = navigator.languages && navigator.languages.length
    ? navigator.languages
    : [navigator.language];

  for (const raw of browserLangs) {
    const code = raw.toLowerCase();
    if (code.startsWith('ja')) return 'ja';
    if (code.startsWith('en')) return 'en';
    if (code.startsWith('id') || code.startsWith('ms')) return 'id'; // ms: Malay, close enough to default sensibly
  }

  return 'id';
}

/** Remember the visitor's manual language choice for next time they visit. */
export function persistLang(lang: LangCode) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, lang);
}
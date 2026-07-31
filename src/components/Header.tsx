import { Sun, Moon, Laptop } from 'lucide-react';
import GuidebookMenu from './GuidebookMenu';
import LanguageMenu from './LanguageMenu';
import type { Locale, LangCode, ThemeMode } from '../types';

interface Props {
  t: Locale;
  scrolled: boolean;
  theme: ThemeMode;
  setTheme: (m: ThemeMode) => void;
  resolvedTheme: 'light' | 'dark';
  currentLang: LangCode;
  switchLanguage: (lang: LangCode) => void;
}

const NAV_IDS = ['temples', 'visit', 'gallery'] as const;

const THEME_OPTIONS: { mode: ThemeMode; icon: typeof Sun; label: Record<LangCode, string> }[] = [
  { mode: 'light', icon: Sun, label: { id: 'Terang', en: 'Light', ja: 'ライト' } },
  { mode: 'dark', icon: Moon, label: { id: 'Gelap', en: 'Dark', ja: 'ダーク' } },
  { mode: 'system', icon: Laptop, label: { id: 'Sistem', en: 'System', ja: 'システム' } },
];

const LANG_OPTIONS: { code: LangCode; label: string; flag: string }[] = [
  { code: 'id', label: 'ID', flag: '🇮🇩' },
  { code: 'en', label: 'EN', flag: '🇬🇧' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
];

export default function Header({ t, scrolled, theme, setTheme, resolvedTheme, currentLang, switchLanguage }: Props) {
  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
      scrolled ? 'py-3 bg-[#F7F5F0]/90 dark:bg-[#121110]/90 backdrop-blur-md shadow-sm border-b border-stone-300/60 dark:border-stone-800' : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">

        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-full border border-stone-300 dark:border-stone-700 bg-[#1E3A2B] text-amber-200 flex items-center justify-center font-serif-heritage text-xl shadow-sm group-hover:bg-[#C2593F] transition-colors">
            🏛️
          </div>
          <div>
            <span className={`text-xl font-serif-heritage font-bold tracking-tight block leading-none transition-colors ${
              scrolled ? 'text-[#1B1B1B] dark:text-stone-100' : 'text-stone-900 dark:text-white md:text-white'
            }`}>
              BOKOHARJO
            </span>
            <span className={`text-[7px] sm:text-[10px] tracking-tight sm:tracking-widest uppercase font-semibold transition-colors whitespace-nowrap ${
              scrolled ? 'text-stone-500 dark:text-stone-400' : 'text-stone-300 md:text-stone-200'
            }`}>
              Prambanan • Digital Repository
            </span>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-7 bg-white/50 dark:bg-stone-900/50 backdrop-blur-md px-6 py-2 rounded-full border border-stone-200/80 dark:border-stone-800 shadow-xs">
          {NAV_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-[11px] font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300 hover:text-[#C2593F] dark:hover:text-amber-400 transition-colors"
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:flex bg-white/80 dark:bg-stone-900/80 border border-stone-200 dark:border-stone-800 rounded-full p-1 items-center gap-0.5 shadow-xs">
            {THEME_OPTIONS.map((item) => {
              const IconComponent = item.icon;
              const isActive = theme === item.mode;
              return (
                <button
                  key={item.mode}
                  onClick={() => setTheme(item.mode)}
                  title={item.label[currentLang] || item.label.id}
                  className={`p-1.5 rounded-full text-xs transition-all flex items-center gap-1 font-medium ${
                    isActive
                      ? 'bg-[#1E3A2B] dark:bg-amber-400 text-amber-100 dark:text-stone-950 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`}
                >
                  <IconComponent className="w-3.5 h-3.5" />
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
            title={resolvedTheme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="sm:hidden p-2.5 rounded-full bg-white/80 dark:bg-stone-900/80 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-200 shadow-xs"
          >
            {resolvedTheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <div className="hidden sm:flex bg-white/80 dark:bg-stone-900/80 border border-stone-200 dark:border-stone-800 rounded-full p-1 items-center gap-1 shadow-xs">
            {LANG_OPTIONS.map((lang) => (
              <button
                key={lang.code}
                onClick={() => switchLanguage(lang.code)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                  currentLang === lang.code
                    ? 'bg-[#1E3A2B] dark:bg-amber-400 text-amber-100 dark:text-stone-950 shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                <span className="mr-1">{lang.flag}</span>
                <span>{lang.label}</span>
              </button>
            ))}
          </div>

          <LanguageMenu currentLang={currentLang} switchLanguage={switchLanguage} className="sm:hidden" />

          <GuidebookMenu t={t} />
        </div>
      </div>
    </header>
  );
}
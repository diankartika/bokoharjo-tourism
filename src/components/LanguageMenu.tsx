import { useEffect, useRef, useState } from 'react';
import { Globe } from 'lucide-react';
import type { LangCode } from '../types';

interface Props {
  currentLang: LangCode;
  switchLanguage: (lang: LangCode) => void;
  className?: string;
}

const LANG_OPTIONS: { code: LangCode; label: string; flag: string }[] = [
  { code: 'id', label: 'Bahasa Indonesia', flag: '🇮🇩' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
];

/** Mobile-only compact language toggle: one button showing the current
 * language, tap to reveal the other two. Desktop keeps the always-visible
 * 3-button row in Header.tsx instead of this. */
export default function LanguageMenu({ currentLang, switchLanguage, className = '' }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = LANG_OPTIONS.find((l) => l.code === currentLang) || LANG_OPTIONS[0];

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className={`relative ${className}`} ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/80 dark:bg-stone-900/80 border border-stone-200 dark:border-stone-800 text-xs font-bold text-stone-700 dark:text-stone-200 shadow-xs"
      >
        <Globe className="w-3.5 h-3.5 text-[#1E3A2B] dark:text-amber-400" />
        <span>{active.flag} {active.code.toUpperCase()}</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-[#1C1A18] border border-stone-200 dark:border-stone-800 rounded-2xl shadow-xl p-1.5 z-50">
          {LANG_OPTIONS.map((lang) => (
            <button
              key={lang.code}
              onClick={() => { switchLanguage(lang.code); setOpen(false); }}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-left transition-colors ${
                currentLang === lang.code
                  ? 'bg-[#1E3A2B] dark:bg-amber-400 text-amber-100 dark:text-stone-950'
                  : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              <span>{lang.flag}</span>
              <span>{lang.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
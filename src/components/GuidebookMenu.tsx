import { useState, useRef, useEffect } from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import { GUIDEBOOKS } from '../data/guidebooks';
import type { Locale } from '../types';

interface Props {
  t: Locale;
}

/** Compact header version: a pill button that opens a small dropdown with the 3 language PDFs. */
export default function GuidebookMenu({ t }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1E3A2B] dark:bg-amber-400 text-amber-100 dark:text-stone-950 text-[11px] font-bold shadow-xs hover:bg-[#15291e] dark:hover:bg-amber-300 transition-all"
      >
        <BookOpen className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">{t.guidebook.button}</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-[#1C1A18] border border-stone-200 dark:border-stone-800 rounded-2xl shadow-xl p-3 z-50">
          <p className="text-[11px] font-bold text-stone-800 dark:text-stone-200 px-2 pb-1">{t.guidebook.title}</p>
          <p className="text-[10px] text-stone-500 dark:text-stone-400 px-2 pb-2">{t.guidebook.hint}</p>
          <div className="space-y-1">
            {GUIDEBOOKS.map((gb) => (
              <a
                key={gb.lang}
                href={gb.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              >
                <span>{gb.label}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#C2593F] dark:text-amber-400" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
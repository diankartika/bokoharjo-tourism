import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { RotateCcw } from 'lucide-react';

interface Props {
  number: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  accentColor: string;
  title: string;
  children: React.ReactNode;
}

/**
 * PlanningCard
 *
 * A passport-stamp-styled flip card. Front face shows a big ghost
 * numeral, an icon that idles with a gentle float, and the title.
 * Tapping/clicking flips it in 3D to reveal the full tip on the back.
 * Works identically on touch and mouse since it's click-driven, not
 * hover-driven — no dead-end interaction on mobile.
 */
export default function PlanningCard({ number, icon: Icon, iconBg, iconColor, accentColor, title, children }: Props) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`flip-card h-[300px] cursor-pointer group ${flipped ? 'is-flipped' : ''}`}
      onClick={() => setFlipped((v) => !v)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped((v) => !v); } }}
      aria-pressed={flipped}
    >
      <div className="flip-card-inner">

        {/* FRONT */}
        <div className="flip-card-face bg-white dark:bg-[#1C1A18] rounded-3xl border border-stone-200 dark:border-stone-800 shadow-xs hover:shadow-lg transition-shadow p-8 flex flex-col justify-between overflow-hidden">
          <span
            className="pointer-events-none absolute -top-3 -right-2 font-serif-heritage font-bold text-8xl select-none"
            style={{ color: accentColor, opacity: 0.08 }}
          >
            {number}
          </span>

          <div
            className={`stamp-badge w-14 h-14 rounded-full ${iconBg} ${iconColor} flex items-center justify-center animate-float`}
          >
            <Icon className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <h3 className="font-serif-heritage text-xl md:text-2xl font-bold text-[#1B1B1B] dark:text-stone-100 leading-snug">
              {title}
            </h3>
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-stone-400 dark:text-stone-500 group-hover:text-[#C2593F] dark:group-hover:text-amber-400 transition-colors">
              <RotateCcw className="w-3 h-3" />
              <span>Ketuk / Tap</span>
            </div>
          </div>
        </div>

        {/* BACK */}
        <div className="flip-card-face flip-card-back bg-[#1E3A2B] dark:bg-stone-900 rounded-3xl border border-emerald-900 dark:border-stone-800 shadow-lg p-7 flex flex-col overflow-y-auto">
          <div className="flex items-center gap-2 mb-3">
            <div className={`w-8 h-8 rounded-full ${iconBg} ${iconColor} flex items-center justify-center shrink-0`}>
              <Icon className="w-4 h-4" />
            </div>
            <h4 className="font-serif-heritage text-base font-bold text-amber-100 leading-tight">{title}</h4>
          </div>
          <div className="text-xs text-stone-300 leading-relaxed font-light flex-1">
            {children}
          </div>
        </div>

      </div>
    </div>
  );
}
import { Sun, Navigation, Clock, ShieldAlert, Download } from 'lucide-react';
import { GUIDEBOOKS } from '../data/guidebooks';
import type { Locale } from '../types';

interface Props {
  t: Locale;
}

export default function PlanningSection({ t }: Props) {
  return (
    <section id="visit" className="py-28 bg-[#EFECE6]/50 dark:bg-[#181715]/50 border-b border-stone-300/70 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <span className="text-xs font-bold text-[#C2593F] dark:text-amber-400 uppercase tracking-widest block">{t.planning.tag}</span>
          <h2 className="font-serif-heritage text-3xl md:text-5xl font-semibold text-[#1B1B1B] dark:text-stone-100">
            {t.planning.title}
          </h2>
          <p className="text-stone-600 dark:text-stone-400 text-sm md:text-base font-light">
            {t.planning.subtitle}
          </p>
        </div>

        {/* Guidebook PDF download block */}
        <div className="max-w-3xl mx-auto mb-16 bg-white dark:bg-[#1C1A18] border border-stone-200 dark:border-stone-800 rounded-3xl p-6 md:p-8 shadow-xs">
          <h3 className="font-serif-heritage text-xl font-bold text-[#1B1B1B] dark:text-stone-100 mb-1">{t.guidebook.title}</h3>
          <p className="text-xs text-stone-500 dark:text-stone-400 mb-5">{t.guidebook.hint}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {GUIDEBOOKS.map((gb) => (
              <a
                key={gb.lang}
                href={gb.href}
                download
                className="flex items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-[#EFECE6] dark:bg-[#22201D] border border-stone-200 dark:border-stone-800 text-xs font-bold text-stone-700 dark:text-stone-200 hover:bg-[#1E3A2B] hover:text-amber-100 dark:hover:bg-amber-400 dark:hover:text-stone-950 transition-colors"
              >
                <span>{gb.label}</span>
                <Download className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-white dark:bg-[#1C1A18] p-8 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-xs space-y-4">
            <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-950/60 text-[#C2593F] dark:text-amber-300 flex items-center justify-center">
              <Sun className="w-5 h-5" />
            </div>
            <h3 className="font-serif-heritage text-xl font-bold text-[#1B1B1B] dark:text-stone-100">{t.planning.prepTitle}</h3>
            <ul className="space-y-2 text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-light">
              {t.planning.prepItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#C2593F] dark:text-amber-400 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white dark:bg-[#1C1A18] p-8 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-xs space-y-4">
            <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-[#1E3A2B] dark:text-emerald-300 flex items-center justify-center">
              <Navigation className="w-5 h-5" />
            </div>
            <h3 className="font-serif-heritage text-xl font-bold text-[#1B1B1B] dark:text-stone-100">{t.planning.routeTitle}</h3>
            <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-light">
              {t.planning.routeDesc}
            </p>
          </div>

          <div className="bg-white dark:bg-[#1C1A18] p-8 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-xs space-y-4">
            <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-serif-heritage text-xl font-bold text-[#1B1B1B] dark:text-stone-100">{t.planning.timeTitle}</h3>
            <ul className="space-y-2 text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-light">
              {t.planning.timeItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-700 dark:text-amber-400 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white dark:bg-[#1C1A18] p-8 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-xs space-y-4">
            <div className="w-10 h-10 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="font-serif-heritage text-xl font-bold text-[#1B1B1B] dark:text-stone-100">{t.planning.ticketTitle}</h3>
            <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-light">
              {t.planning.ticketDesc}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

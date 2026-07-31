import { Scroll } from 'lucide-react';
import HistoricalGeographicAtlas from './HistoricalGeographicAtlas';
import type { Locale } from '../types';

interface Props {
  t: Locale;
}

export default function KingdomSection({ t }: Props) {
  return (
    <section id="kingdom" className="py-28 max-w-6xl mx-auto px-6 md:px-12 border-b border-stone-300/70 dark:border-stone-800">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 text-[#C2593F] dark:text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Scroll className="w-4 h-4" />
            <span>{t.kingdom.tag}</span>
          </div>

          <h2 className="font-serif-heritage text-3xl md:text-5xl text-[#1B1B1B] dark:text-stone-100 leading-tight font-semibold">
            {t.kingdom.title}
          </h2>

          <p className="text-stone-600 dark:text-stone-300 font-serif-heritage text-xl italic border-l-2 border-[#C2593F] dark:border-amber-400 pl-4">
            "{t.kingdom.subtitle}"
          </p>

          <div className="space-y-4 text-stone-700 dark:text-stone-300 text-base md:text-lg leading-relaxed font-light">
            <p>{t.kingdom.p1}</p>
            <p>{t.kingdom.p2}</p>
          </div>

          <div className="bg-[#EFECE6] dark:bg-[#1A1918] p-6 rounded-2xl border border-stone-300 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300 italic space-y-2">
            <span className="font-bold text-[#1E3A2B] dark:text-amber-400 uppercase tracking-wider block">Catatan Geologis & Spiritual</span>
            <p>{t.kingdom.quote}</p>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <HistoricalGeographicAtlas t={t} />
        </div>

      </div>
    </section>
  );
}
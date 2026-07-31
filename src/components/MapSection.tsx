import { Map as MapIcon } from 'lucide-react';
import { THREE_TEMPLES } from '../data/temples';
import type { Locale, LangCode, Temple, MapFilter } from '../types';

interface Props {
  t: Locale;
  currentLang: LangCode;
  activeMapFilter: MapFilter;
  setActiveMapFilter: (f: MapFilter) => void;
  onSelectTemple: (temple: Temple) => void;
}

const FILTERS: MapFilter[] = ['all', 'temple', 'village'];

export default function MapSection({ t, currentLang, activeMapFilter, setActiveMapFilter, onSelectTemple }: Props) {
  return (
    <section id="map" className="py-28 max-w-7xl mx-auto px-6 md:px-12 border-b border-stone-300/70 dark:border-stone-800">

      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span className="text-xs font-bold text-[#C2593F] dark:text-amber-400 uppercase tracking-widest block">{t.map.tag}</span>
        <h2 className="font-serif-heritage text-3xl md:text-5xl font-semibold text-[#1B1B1B] dark:text-stone-100">
          {t.map.title}
        </h2>
        <p className="text-stone-600 dark:text-stone-400 text-sm md:text-base font-light">
          {t.map.subtitle}
        </p>
      </div>

      <div className="relative rounded-3xl overflow-hidden bg-[#E8E4D9] dark:bg-[#1A1816] border border-stone-300 dark:border-stone-800 h-[500px] shadow-inner p-6 flex flex-col justify-between">

        <div className="absolute inset-0 bg-[radial-gradient(#1E3A2B_1px,transparent_1px)] dark:bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

        <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-cyan-600/40 dark:stroke-cyan-400/30" strokeWidth={12} fill="none">
          <path d="M 100 0 Q 250 150, 220 300 T 400 500" strokeDasharray="8 4" />
        </svg>

        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/80 dark:bg-stone-900/80 backdrop-blur-md p-4 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold text-stone-800 dark:text-stone-200">
            <MapIcon className="w-4 h-4 text-[#1E3A2B] dark:text-amber-400" />
            <span>Kalurahan Bokoharjo (7.7711° S, 110.4878° E)</span>
          </div>

          <div className="flex items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveMapFilter(f)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                  activeMapFilter === f
                    ? 'bg-[#1E3A2B] dark:bg-amber-400 text-amber-100 dark:text-stone-950'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200'
                }`}
              >
                {f === 'all' ? 'Semua Penanda' : f === 'temple' ? 'Candi Utama' : 'Wilayah Desa'}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full h-full">
          {THREE_TEMPLES.map((temple) => {
            const name = temple.name[currentLang] || temple.name.id;
            if (activeMapFilter === 'village') return null;

            return (
              <div
                key={temple.id}
                style={{ top: temple.coord.top, left: temple.coord.left }}
                onClick={() => onSelectTemple(temple)}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
              >
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-8 h-8 rounded-full bg-[#1E3A2B] dark:bg-amber-400 animate-glow" />
                  <div className="w-8 h-8 rounded-full bg-[#1E3A2B] dark:bg-amber-400 text-amber-200 dark:text-stone-950 flex items-center justify-center shadow-lg group-hover:scale-125 transition-transform border-2 border-white dark:border-stone-900">
                    🏛️
                  </div>
                  <div className="absolute top-10 whitespace-nowrap bg-stone-900/90 text-white text-[11px] font-semibold px-3 py-1 rounded-lg backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity border border-white/20 shadow-xl">
                    {name}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative z-10 bg-white/80 dark:bg-stone-900/80 backdrop-blur-md p-3 rounded-2xl border border-stone-200 dark:border-stone-800 flex items-center justify-between text-xs text-stone-600 dark:text-stone-400">
          <span className="font-bold text-stone-800 dark:text-stone-200">{t.map.legendTitle}:</span>
          <div className="flex items-center gap-6 text-[11px]">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#1E3A2B] dark:bg-amber-400" /> {t.map.legendTemples}</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-cyan-500" /> {t.map.legendRiver}</span>
          </div>
        </div>

      </div>

    </section>
  );
}

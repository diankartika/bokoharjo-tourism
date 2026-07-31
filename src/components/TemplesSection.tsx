import { Eye } from 'lucide-react';
import { THREE_TEMPLES } from '../data/temples';
import PhotoCredit from './PhotoCredit';
import type { Locale, LangCode, Temple } from '../types';

interface Props {
  t: Locale;
  currentLang: LangCode;
  onSelectTemple: (temple: Temple) => void;
}

export default function TemplesSection({ t, currentLang, onSelectTemple }: Props) {
  return (
    <section id="temples" className="py-28 max-w-7xl mx-auto px-6 md:px-12 border-b border-stone-300/70 dark:border-stone-800">

      <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
        <span className="text-xs font-bold text-[#C2593F] dark:text-amber-400 uppercase tracking-widest block">{t.templesSection.tag}</span>
        <h2 className="font-serif-heritage text-3xl md:text-5xl font-semibold text-[#1B1B1B] dark:text-stone-100">
          {t.templesSection.title}
        </h2>
        <p className="text-stone-600 dark:text-stone-400 text-sm md:text-base font-light">
          {t.templesSection.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {THREE_TEMPLES.map((temple) => {
          const templeName = temple.name[currentLang] || temple.name.id;
          const shortDesc = temple.shortDesc[currentLang] || temple.shortDesc.id;

          return (
            <div
              key={temple.id}
              className="bg-white dark:bg-[#1C1A18] rounded-3xl overflow-hidden border border-stone-200 dark:border-stone-800 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={temple.heroImage}
                    alt={templeName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-amber-200 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-white/20">
                    {temple.period}
                  </div>

                  <div className="absolute bottom-4 left-6 right-6 text-white space-y-1">
                    <span className="text-[11px] text-stone-300 block">{temple.type}</span>
                    <h3 className="font-serif-heritage text-2xl font-bold">{templeName}</h3>
                  </div>
                  <PhotoCredit credit={temple.imageCredit} />
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-stone-700 dark:text-stone-300 text-sm leading-relaxed font-light">{shortDesc}</p>

                  <div className="border-t border-stone-100 dark:border-stone-800 pt-3 text-xs text-stone-500 dark:text-stone-400 space-y-1">
                    <div><strong className="text-stone-800 dark:text-stone-200">Dinasti:</strong> {temple.dynasty}</div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => onSelectTemple(temple)}
                  className="w-full bg-[#1E3A2B] dark:bg-amber-400 hover:bg-[#15291e] dark:hover:bg-amber-300 text-amber-100 dark:text-stone-950 py-3 rounded-full text-xs font-semibold tracking-wider transition-colors flex items-center justify-center gap-2 shadow-xs"
                >
                  <Eye className="w-4 h-4" />
                  <span>{t.templesSection.exploreBtn}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}

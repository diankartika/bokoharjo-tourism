import type { Locale } from '../types';

interface Props {
  t: Locale;
}

export default function CultureTodaySection({ t }: Props) {
  return (
    <section id="culture" className="py-28 max-w-7xl mx-auto px-6 md:px-12 border-b border-stone-300/70 dark:border-stone-800">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span className="text-xs font-bold text-[#C2593F] dark:text-amber-400 uppercase tracking-widest block">{t.cultureToday.tag}</span>
        <h2 className="font-serif-heritage text-3xl md:text-5xl font-semibold text-[#1B1B1B] dark:text-stone-100">
          {t.cultureToday.title}
        </h2>
        <p className="text-stone-600 dark:text-stone-400 text-sm md:text-base font-light">
          {t.cultureToday.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {t.cultureToday.items.map((item, idx) => (
          <div key={idx} className="bg-white dark:bg-[#1C1A18] p-8 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-xs hover:shadow-md transition-all space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#C2593F] dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 px-3 py-1 rounded-full border border-amber-200 dark:border-amber-800/60 inline-block">
                {item.category}
              </span>
              <h3 className="font-serif-heritage text-2xl font-bold text-[#1B1B1B] dark:text-stone-100">{item.title}</h3>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-light">{item.desc}</p>
            </div>
            <div className="pt-4 border-t border-stone-100 dark:border-stone-800 text-[11px] font-semibold text-[#1E3A2B] dark:text-amber-400">
              Warisan Takbenda Desa
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

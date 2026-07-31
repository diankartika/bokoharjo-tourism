import BatikPatternBackground from './BatikPatternBackground';
import type { Locale } from '../types';

interface Props {
  t: Locale;
}

export default function TimelineSection({ t }: Props) {
  return (
    <section id="timeline" className="relative py-28 bg-[#EFECE6]/70 dark:bg-[#181715]/70 border-b border-stone-300/70 dark:border-stone-800 overflow-hidden">
      <BatikPatternBackground />
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12">

        <div className="text-center max-w-2xl mx-auto mb-20 space-y-3">
          <span className="text-xs font-bold text-[#C2593F] dark:text-amber-400 uppercase tracking-widest block">{t.timeline.tag}</span>
          <h2 className="font-serif-heritage text-3xl md:text-5xl font-semibold text-[#1B1B1B] dark:text-stone-100">
            {t.timeline.title}
          </h2>
          <p className="text-stone-600 dark:text-stone-400 text-sm md:text-base font-light">
            {t.timeline.subtitle}
          </p>
        </div>

        <div className="relative border-l-2 border-stone-300 dark:border-stone-700 ml-4 md:ml-32 space-y-12">
          {t.timeline.events.map((ev, idx) => (
            <div key={idx} className="relative pl-8 md:pl-12 group">
              <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-[#1E3A2B] text-amber-200 border-4 border-[#F7F5F0] dark:border-[#121110] flex items-center justify-center text-xs font-bold shadow-md group-hover:bg-[#C2593F] transition-colors">
                <div className="w-2 h-2 rounded-full bg-amber-300" />
              </div>

              <div className="bg-white dark:bg-[#1C1A18] p-6 md:p-8 rounded-2xl border border-stone-200/90 dark:border-stone-800 shadow-xs hover:shadow-md transition-all space-y-2">
                <span className="inline-block px-3 py-1 bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 font-mono text-xs font-bold rounded-full">
                  {ev.year}
                </span>
                <h3 className="font-serif-heritage text-2xl font-bold text-[#1B1B1B] dark:text-stone-100">{ev.title}</h3>
                <p className="text-stone-600 dark:text-stone-300 text-sm leading-relaxed font-light">{ev.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
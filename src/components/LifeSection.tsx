import PhotoCredit from './PhotoCredit';
import type { Locale } from '../types';

interface Props {
  t: Locale;
}

export default function LifeSection({ t }: Props) {
  return (
    <section id="life" className="py-28 bg-[#EFECE6]/50 dark:bg-[#181715]/50 border-b border-stone-300/70 dark:border-stone-800">
      <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs font-bold text-[#C2593F] dark:text-amber-400 uppercase tracking-widest block">{t.life.tag}</span>
          <h2 className="font-serif-heritage text-3xl md:text-5xl font-semibold text-[#1B1B1B] dark:text-stone-100">
            {t.life.title}
          </h2>
          <p className="text-stone-600 dark:text-stone-300 font-serif-heritage text-xl italic border-l-2 border-[#1E3A2B] dark:border-amber-400 pl-4">
            "{t.life.subtitle}"
          </p>
          <p className="text-stone-700 dark:text-stone-300 text-base leading-relaxed font-light">
            {t.life.desc}
          </p>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="relative rounded-2xl overflow-hidden h-64 border border-stone-200 dark:border-stone-800 shadow-sm">
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop" alt="Rice Paddies" className="w-full h-full object-cover" />
            <PhotoCredit credit="Foto: Unsplash (ganti dengan sumber asli)" />
          </div>
          <div className="relative rounded-2xl overflow-hidden h-64 border border-stone-200 dark:border-stone-800 shadow-sm mt-8">
            <img src="https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=800&auto=format&fit=crop" alt="Village Craft" className="w-full h-full object-cover" />
            <PhotoCredit credit="Foto: Unsplash (ganti dengan sumber asli)" />
          </div>
        </div>

      </div>
    </section>
  );
}

import { Scroll } from 'lucide-react';
import PhotoCredit from './PhotoCredit';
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
          <div className="relative rounded-3xl overflow-hidden border-8 border-white dark:border-stone-900 shadow-2xl bg-stone-200 dark:bg-stone-800 group">
            <img
              src="https://images.unsplash.com/photo-1596402184320-417e7178b2cd?q=80&w=1000&auto=format&fit=crop"
              alt="Ancient Mataram Stone Wall"
              className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <PhotoCredit credit="Foto: Unsplash (ganti dengan sumber asli)" />
            <div className="p-4 bg-white dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400 italic">
              Sisa dinding batu vulkanik dan fondasi punden berundak di perbukitan Bokoharjo.
            </div>
          </div>

          <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-[#1E3A2B] text-amber-100 p-6 rounded-2xl shadow-xl max-w-xs flex-col space-y-1 border border-emerald-900">
            <span className="text-[10px] uppercase font-bold text-amber-300 tracking-widest">Lembah Mataram</span>
            <span className="font-serif-heritage text-lg font-bold">Wangsa Sanjaya & Syailendra</span>
            <span className="text-xs text-stone-300">Harmonisasi Tradisi Siwa-Buddha (750 - 929 M)</span>
          </div>
        </div>

      </div>
    </section>
  );
}

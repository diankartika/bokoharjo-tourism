import { Sparkles, ChevronRight } from 'lucide-react';
import PhotoCredit from './PhotoCredit';
import type { Locale } from '../types';

interface Props {
  t: Locale;
}

export default function Hero({ t }: Props) {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-stone-900">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=2000&auto=format&fit=crop"
          alt="Ratu Boko Sunset"
          className="w-full h-full object-cover scale-105 filter brightness-75 contrast-110 dark:brightness-50 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F7F5F0] dark:from-[#121110] via-black/40 to-black/60" />
        <PhotoCredit credit="Foto: Unsplash (ganti dengan sumber asli)" className="!bottom-4 !right-auto !left-4" />
      </div>

      <div className="absolute top-24 left-0 pointer-events-none z-10 animate-birds opacity-40">
        <svg width="60" height="20" viewBox="0 0 60 20" fill="none" className="text-stone-200">
          <path d="M0 10 Q 15 0, 30 10 Q 45 0, 60 10" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      </div>

      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        <div className="absolute top-[15%] w-40 h-12 bg-white/10 rounded-full blur-xl animate-cloud" style={{ animationDelay: '0s' }} />
        <div className="absolute top-[32%] w-56 h-16 bg-white/10 rounded-full blur-xl animate-cloud" style={{ animationDelay: '-18s' }} />
        <div className="absolute top-[48%] w-32 h-10 bg-white/10 rounded-full blur-xl animate-cloud" style={{ animationDelay: '-30s' }} />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center text-white space-y-6 pt-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 dark:bg-stone-900/60 backdrop-blur-md border border-white/20 text-amber-200 text-xs font-semibold uppercase tracking-widest animate-float">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>{t.hero.tag}</span>
        </div>

        <h1 className="font-serif-heritage text-5xl md:text-7xl lg:text-8xl font-normal tracking-tight text-stone-100 leading-none">
          {t.hero.titleLine1}
          <span className="block italic text-amber-200/90 font-light text-3xl md:text-5xl lg:text-6xl mt-2">
            "{t.hero.titleLine2}"
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-stone-200 text-sm md:text-base font-light leading-relaxed opacity-90">
          {t.hero.subtitle}
        </p>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#kingdom"
            className="px-8 py-3.5 rounded-full bg-[#1E3A2B] hover:bg-[#15291e] text-amber-100 dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-stone-950 text-xs font-semibold tracking-wider transition-all shadow-lg flex items-center gap-2 group"
          >
            <span>{t.hero.btnExplore}</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#visit"
            className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-stone-100 text-xs font-semibold tracking-wider transition-all"
          >
            {t.hero.btnVisit}
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 z-20 text-[10px] text-stone-300/80 font-mono tracking-widest uppercase bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
        {t.hero.watermark}
      </div>
    </section>
  );
}

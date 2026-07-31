import { ChevronDown } from 'lucide-react';
import type { Locale } from '../types';

interface Props {
  t: Locale;
  activeFaq: number | null;
  setActiveFaq: (idx: number | null) => void;
}

export default function FAQSection({ t, activeFaq, setActiveFaq }: Props) {
  return (
    <section className="py-28 max-w-4xl mx-auto px-6 md:px-12">
      <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
        <span className="text-xs font-bold text-[#C2593F] dark:text-amber-400 uppercase tracking-widest block">{t.faq.tag}</span>
        <h2 className="font-serif-heritage text-3xl md:text-5xl font-semibold text-[#1B1B1B] dark:text-stone-100">
          {t.faq.title}
        </h2>
      </div>

      <div className="space-y-4">
        {t.faq.items.map((item, idx) => (
          <div key={idx} className="bg-white dark:bg-[#1C1A18] rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden shadow-xs">
            <button
              onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
              className="w-full p-6 text-left flex items-center justify-between gap-4 font-serif-heritage text-lg font-semibold text-[#1B1B1B] dark:text-stone-100"
            >
              <span>{item.q}</span>
              <ChevronDown className={`w-5 h-5 text-stone-400 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
            </button>

            {activeFaq === idx && (
              <div className="px-6 pb-6 text-sm text-stone-600 dark:text-stone-300 leading-relaxed font-light border-t border-stone-100 dark:border-stone-800 pt-4">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

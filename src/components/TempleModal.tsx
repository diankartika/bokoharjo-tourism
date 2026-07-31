import { X } from 'lucide-react';
import PhotoCredit from './PhotoCredit';
import type { Temple, LangCode } from '../types';

interface Props {
  temple: Temple | null;
  currentLang: LangCode;
  onClose: () => void;
}

export default function TempleModal({ temple, currentLang, onClose }: Props) {
  if (!temple) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8">
      <div className="bg-white dark:bg-[#1A1918] text-stone-900 dark:text-stone-100 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl border border-stone-200 dark:border-stone-800">

        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2.5 bg-stone-900/70 hover:bg-stone-900 text-white rounded-full transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-80 w-full overflow-hidden">
          <img
            src={temple.heroImage}
            alt={temple.name[currentLang] || temple.name.id}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-8 right-8 text-white">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">{temple.period}</span>
            <h3 className="font-serif-heritage text-3xl font-bold">
              {temple.name[currentLang] || temple.name.id}
            </h3>
          </div>
          <PhotoCredit credit={temple.imageCredit} />
        </div>

        <div className="p-8 space-y-6">

          <div className="space-y-2 border-b border-stone-200 dark:border-stone-800 pb-4">
            <h4 className="font-serif-heritage text-2xl font-bold text-[#1B1B1B] dark:text-stone-100">Sejarah & Asal Usul</h4>
            <p className="text-stone-700 dark:text-stone-300 text-sm leading-relaxed font-light">
              {temple.history[currentLang] || temple.history.id}
            </p>
          </div>

          <div className="space-y-2 border-b border-stone-200 dark:border-stone-800 pb-4">
            <h4 className="font-serif-heritage text-2xl font-bold text-[#1B1B1B] dark:text-stone-100">Keunikan Arsitektur</h4>
            <p className="text-stone-700 dark:text-stone-300 text-sm leading-relaxed font-light">
              {temple.architecture[currentLang] || temple.architecture.id}
            </p>
          </div>

          <div className="space-y-2 border-b border-stone-200 dark:border-stone-800 pb-4">
            <h4 className="font-serif-heritage text-2xl font-bold text-[#1B1B1B] dark:text-stone-100">Signifikansi Budaya</h4>
            <p className="text-stone-700 dark:text-stone-300 text-sm leading-relaxed font-light">
              {temple.culturalSignificance[currentLang] || temple.culturalSignificance.id}
            </p>
          </div>

          <div className="bg-[#EFECE6] dark:bg-[#22201D] p-6 rounded-2xl border border-stone-300 dark:border-stone-800 space-y-2">
            <h5 className="text-xs font-bold text-[#1E3A2B] dark:text-amber-400 uppercase tracking-wider">Fakta Menarik Site</h5>
            <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300 font-light">
              {temple.facts.map((f, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#C2593F] dark:text-amber-400 font-bold">•</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              onClick={onClose}
              className="bg-[#1E3A2B] dark:bg-amber-400 text-amber-100 dark:text-stone-950 px-6 py-2.5 rounded-full text-xs font-bold"
            >
              Tutup Modul Eksibisi
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

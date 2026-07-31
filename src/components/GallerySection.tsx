import { GALLERY_IMAGES } from '../data/gallery';
import PhotoCredit from './PhotoCredit';
import { getLocalizedText } from '../utils/getLocalizedText';
import type { Locale, LangCode } from '../types';

interface Props {
  t: Locale;
  currentLang: LangCode;
  onSelectImage: (url: string, credit: string) => void;
}

export default function GallerySection({ t, currentLang, onSelectImage }: Props) {
  return (
    <section id="gallery" className="py-28 max-w-7xl mx-auto px-6 md:px-12 border-b border-stone-300/70 dark:border-stone-800">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span className="text-xs font-bold text-[#C2593F] dark:text-amber-400 uppercase tracking-widest block">{t.gallery.tag}</span>
        <h2 className="font-serif-heritage text-3xl md:text-5xl font-semibold text-[#1B1B1B] dark:text-stone-100">
          {t.gallery.title}
        </h2>
        <p className="text-stone-600 dark:text-stone-400 text-sm font-light">
          {t.gallery.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {GALLERY_IMAGES.map((img, idx) => {
          const cap = getLocalizedText(img.cap, currentLang);
          const loc = getLocalizedText(img.loc, currentLang);
          return (
            <div
              key={idx}
              onClick={() => onSelectImage(img.url, img.credit)}
              className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer bg-stone-200 dark:bg-stone-800 border border-stone-200 dark:border-stone-800 shadow-xs"
            >
              <img
                src={img.url}
                alt={cap}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end text-white">
                <span className="text-[10px] text-amber-300 uppercase tracking-widest font-semibold">{loc}</span>
                <h4 className="font-serif-heritage text-lg font-bold">{cap}</h4>
              </div>
              <PhotoCredit credit={img.credit} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
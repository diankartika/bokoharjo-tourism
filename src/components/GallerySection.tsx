import { useState } from 'react';
import { GALLERY_IMAGES } from '../data/gallery';
import PhotoCredit from './PhotoCredit';
import { getLocalizedText } from '../utils/getLocalizedText';
import type { Locale, LangCode } from '../types';

interface Props {
  t: Locale;
  currentLang: LangCode;
  onSelectImage: (url: string, credit: string) => void;
}

/** True on devices with a real pointer that can hover (mouse/trackpad).
 * False on touch-only devices, regardless of screen width — this is more
 * reliable than a viewport breakpoint for deciding tap-vs-hover behavior. */
function supportsHover() {
  return typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;
}

export default function GallerySection({ t, currentLang, onSelectImage }: Props) {
  const [revealedIdx, setRevealedIdx] = useState<number | null>(null);

  const handleCardClick = (idx: number, url: string, credit: string) => {
    if (supportsHover()) {
      // Desktop: unchanged — hover already shows the caption, click opens the lightbox.
      onSelectImage(url, credit);
      return;
    }
    // Touch device: first tap reveals the caption (mirroring hover), second tap opens the lightbox.
    if (revealedIdx === idx) {
      onSelectImage(url, credit);
      setRevealedIdx(null);
    } else {
      setRevealedIdx(idx);
    }
  };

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
          const isRevealed = revealedIdx === idx;
          return (
            <div
              key={idx}
              onClick={() => handleCardClick(idx, img.url, img.credit)}
              className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer bg-stone-200 dark:bg-stone-800 border border-stone-200 dark:border-stone-800 shadow-xs"
            >
              <img
                src={img.url}
                alt={cap}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity p-6 flex flex-col justify-end text-white group-hover:opacity-100 ${
                  isRevealed ? 'opacity-100' : 'opacity-0'
                }`}
              >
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
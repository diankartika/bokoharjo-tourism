import type { Locale } from '../types';

interface Props {
  t: Locale;
}

export default function Footer({ t }: Props) {
  return (
    <footer className="bg-[#151413] text-stone-300 pt-20 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-stone-800">

          <div className="lg:col-span-7 space-y-4">
            <div>
              <span className="text-xs text-amber-300 uppercase tracking-widest font-bold block">{t.footer.attributionTitle}</span>
              <h4 className="font-serif-heritage text-xl text-white font-bold">{t.footer.attributionMain}</h4>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed font-light max-w-xl">
              {t.footer.attributionDesc}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-widest text-amber-300">{t.footer.quickNav}</h5>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><a href="#temples" className="hover:text-white transition-colors">{t.nav.temples}</a></li>
              <li><a href="#visit" className="hover:text-white transition-colors">{t.nav.visit}</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">{t.nav.gallery}</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-widest text-amber-300">{t.footer.contact}</h5>
            <p className="text-xs text-stone-400 leading-relaxed font-light">
              {t.footer.officeAddress}
            </p>
          </div>

        </div>

        <div className="pt-8 text-center text-xs text-stone-500">
          <p>{t.footer.rights}</p>
        </div>

      </div>
    </footer>
  );
}
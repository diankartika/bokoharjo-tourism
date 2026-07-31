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
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-amber-200 text-stone-900 flex items-center justify-center font-serif-heritage font-bold text-xl border-2 border-amber-400">
                UGM
              </div>
              <div>
                <span className="text-xs text-amber-300 uppercase tracking-widest font-bold block">{t.footer.attributionTitle}</span>
                <h4 className="font-serif-heritage text-xl text-white font-bold">{t.footer.attributionMain}</h4>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed font-light max-w-xl">
              {t.footer.attributionDesc}
            </p>

            <div className="inline-block bg-stone-900 border border-stone-800 px-4 py-2 rounded-xl text-[11px] text-amber-200 italic">
              "{t.footer.ugmTagline}"
            </div>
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
            <div className="text-xs text-stone-400 pt-2 space-y-1">
              <div>Email: <span className="text-white">kalurahan.bokoharjo@slemankab.go.id</span></div>
              <div>KKN UGM: <span className="text-white">kkn.bokoharjo.2026@ugm.ac.id</span></div>
            </div>
          </div>

        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>{t.footer.rights}</p>
          <div className="flex items-center gap-6">
            <span>Universitas Gadjah Mada</span>
            <span>Pemerintah Kabupaten Sleman</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

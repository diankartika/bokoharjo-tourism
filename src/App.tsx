import { useMemo, useState } from 'react';
import { LOCALES } from './data/locales';
import { detectInitialLang, persistLang } from './utils/language';
import type { LangCode, Temple, MapFilter } from './types';

import { useTheme } from './hooks/useTheme';
import { useLoadingProgress } from './hooks/useLoadingProgress';
import { useScrollAndMouse } from './hooks/useScrollAndMouse';

import GlobalStyles from './components/GlobalStyles';
import AmbientCursor from './components/AmbientCursor';
import LoadingScreen from './components/LoadingScreen';
import Header from './components/Header';
import Hero from './components/Hero';
import KingdomSection from './components/KingdomSection';
import TimelineSection from './components/TimelineSection';
import TemplesSection from './components/TemplesSection';
import TempleModal from './components/TempleModal';
import LifeSection from './components/LifeSection';
import CultureTodaySection from './components/CultureTodaySection';
import PlanningSection from './components/PlanningSection';
import MapSection from './components/MapSection';
import GallerySection from './components/GallerySection';
import Lightbox from './components/Lightbox';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';

export default function App() {
  const [currentLang, setCurrentLang] = useState<LangCode>(detectInitialLang);
  const { theme, setTheme } = useTheme();
  const { loading, loadingProgress, closing } = useLoadingProgress();
  const { scrolled, mousePos } = useScrollAndMouse();

  const [selectedTempleModal, setSelectedTempleModal] = useState<Temple | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [lightboxCredit, setLightboxCredit] = useState<string>('');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeMapFilter, setActiveMapFilter] = useState<MapFilter>('all');

  const t = useMemo(() => LOCALES[currentLang] || LOCALES.id, [currentLang]);

  const switchLanguage = (langCode: LangCode) => {
    setCurrentLang(langCode);
    persistLang(langCode);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] dark:bg-[#121110] text-[#1B1B1B] dark:text-stone-200 font-sans-heritage selection:bg-[#1E3A2B] selection:text-amber-100 antialiased overflow-x-hidden relative transition-colors duration-700">
      <GlobalStyles />
      <AmbientCursor x={mousePos.x} y={mousePos.y} />
      <LoadingScreen loading={loading} loadingProgress={loadingProgress} closing={closing} t={t} />

      <Header
        t={t}
        scrolled={scrolled}
        theme={theme}
        setTheme={setTheme}
        currentLang={currentLang}
        switchLanguage={switchLanguage}
      />

      <Hero t={t} />
      <KingdomSection t={t} />
      <TimelineSection t={t} />
      <TemplesSection t={t} currentLang={currentLang} onSelectTemple={setSelectedTempleModal} />
      <LifeSection t={t} />
      <CultureTodaySection t={t} />
      <PlanningSection t={t} />
      <MapSection
        t={t}
        currentLang={currentLang}
        activeMapFilter={activeMapFilter}
        setActiveMapFilter={setActiveMapFilter}
        onSelectTemple={setSelectedTempleModal}
      />
      <GallerySection t={t} onSelectImage={(url, credit) => { setLightboxImage(url); setLightboxCredit(credit); }} />
      <FAQSection t={t} activeFaq={activeFaq} setActiveFaq={setActiveFaq} />
      <Footer t={t} />

      <TempleModal temple={selectedTempleModal} currentLang={currentLang} onClose={() => setSelectedTempleModal(null)} />
      <Lightbox image={lightboxImage} credit={lightboxCredit} onClose={() => setLightboxImage(null)} />
    </div>
  );
}
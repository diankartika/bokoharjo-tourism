import { useEffect, useMemo, useRef, useState } from 'react';
import { Compass, MapPin, Layers3, RotateCcw, X, Info, RefreshCw } from 'lucide-react';
import { THREE_TEMPLES } from '../data/temples';
import { useLeaflet } from '../hooks/useLeaflet';
import type { Locale, LangCode, Temple, MultiLangText } from '../types';

interface Props {
  t: Locale;
  currentLang: LangCode;
  resolvedTheme: 'light' | 'dark';
}

function getLocalizedText(field: MultiLangText | string | undefined, lang: LangCode): string {
  if (!field) return '';
  if (typeof field === 'string') return field;
  return field[lang] || field.id || field.en || field.ja || '';
}

// Village boundary and Kali Opak river path are illustrative
// approximations for the map visualization, not surveyed GIS data.
const BOUNDARY_COORDS: [number, number][] = [
  [-7.7480, 110.4850],
  [-7.7480, 110.4980],
  [-7.7600, 110.5050],
  [-7.7850, 110.5020],
  [-7.7850, 110.4820],
  [-7.7620, 110.4810],
];
const RIVER_COORDS: [number, number][] = [
  [-7.7450, 110.4910],
  [-7.7520, 110.4890],
  [-7.7600, 110.4860],
  [-7.7700, 110.4830],
  [-7.7850, 110.4800],
];
const VILLAGE_CENTER: [number, number] = [-7.767, 110.492];

export default function MapSection({ t, currentLang, resolvedTheme }: Props) {
  const [activeSite, setActiveSite] = useState<Temple | null>(null);
  const [showLayersModal, setShowLayersModal] = useState(false);

  const [visibleLayers, setVisibleLayers] = useState({
    sites: true,
    boundary: true,
    river: true,
    roads: true,
    satellite: false,
  });

  const leafletLoaded = useLeaflet();
  const [riverHovered, setRiverHovered] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  // Leaflet is loaded from a CDN script (see useLeaflet), not an ES
  // import, so we don't have its TS types here — `any` is intentional.
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<Record<string, any>>({});
  const polygonRef = useRef<any>(null);
  const riverRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);

  // Initialize the map once Leaflet is ready.
  useEffect(() => {
    if (!leafletLoaded || !mapContainerRef.current) return;
    const L = (window as any).L;
    if (!L) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: VILLAGE_CENTER,
        zoom: 14,
        zoomControl: false,
        scrollWheelZoom: false,
      });
      L.control.zoom({ position: 'bottomleft' }).addTo(map);
      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;

    if (tileLayerRef.current) map.removeLayer(tileLayerRef.current);
    let tileUrl = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
    if (visibleLayers.satellite) {
      tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
    } else if (resolvedTheme === 'dark') {
      tileUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    }
    tileLayerRef.current = L.tileLayer(tileUrl, {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap &copy; CARTO',
    }).addTo(map);

    if (polygonRef.current) map.removeLayer(polygonRef.current);
    if (visibleLayers.boundary) {
      polygonRef.current = L.polygon(BOUNDARY_COORDS, {
        color: '#1F7A5C',
        weight: 2.5,
        dashArray: '6, 6',
        fillColor: '#1F7A5C',
        fillOpacity: resolvedTheme === 'dark' ? 0.15 : 0.08,
      }).addTo(map);
    }

    if (riverRef.current) map.removeLayer(riverRef.current);
    if (visibleLayers.river) {
      riverRef.current = L.polyline(RIVER_COORDS, {
        color: '#00A8E8',
        weight: 6,
        opacity: 0.85,
      }).addTo(map);
      riverRef.current.on('mouseover', () => setRiverHovered(true));
      riverRef.current.on('mouseout', () => setRiverHovered(false));
    }

    Object.keys(markersRef.current).forEach((key) => map.removeLayer(markersRef.current[key]));
    markersRef.current = {};

    if (visibleLayers.sites) {
      THREE_TEMPLES.forEach((site) => {
        const isSelected = activeSite?.id === site.id;
        const customIcon = L.divIcon({
          className: 'custom-heritage-marker-wrapper',
          html: `
            <div style="
              width: ${isSelected ? '48px' : '38px'};
              height: ${isSelected ? '48px' : '38px'};
              background: ${isSelected ? '#1F7A5C' : '#1B1B1B'};
              border: 2px solid ${isSelected ? '#B8FF45' : '#D4AF37'};
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              box-shadow: ${isSelected ? '0 0 25px rgba(184, 255, 69, 0.6)' : '0 10px 20px rgba(0,0,0,0.4)'};
              cursor: pointer;
              transition: all 0.3s ease;
            ">
              <span style="font-size: ${isSelected ? '20px' : '16px'};">🛕</span>
            </div>
          `,
          iconSize: [44, 44],
          iconAnchor: [22, 22],
        });

        const marker = L.marker([site.lat, site.lng], { icon: customIcon }).addTo(map);
        marker.on('click', () => {
          setActiveSite(site);
          map.flyTo([site.lat, site.lng], 16, { duration: 1.2 });
        });
        markersRef.current[site.id] = marker;
      });
    }
    // NOTE: `roads` is exposed as a layer toggle for future use, but
    // there's no village road GeoJSON data yet, so it doesn't draw
    // anything on the map itself right now.
  }, [leafletLoaded, resolvedTheme, visibleLayers, activeSite]);

  const handleSelectSite = (site: Temple) => {
    setActiveSite(site);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([site.lat, site.lng], 16, { duration: 1.2 });
    }
  };

  const handleResetView = () => {
    setActiveSite(null);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(VILLAGE_CENTER, 14, { duration: 1.2 });
    }
  };

  const layerToggleList = useMemo(
    () => [
      { key: 'sites' as const, label: t.map.layersModal.sites },
      { key: 'boundary' as const, label: t.map.layersModal.boundary },
      { key: 'river' as const, label: t.map.layersModal.river },
      { key: 'roads' as const, label: t.map.layersModal.roads },
      { key: 'satellite' as const, label: t.map.layersModal.terrain },
    ],
    [t]
  );

  return (
    <section id="map" className="py-20 bg-[#F8F9FA] dark:bg-[#141312] text-stone-900 dark:text-stone-100 transition-colors duration-500 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stone-200 dark:border-stone-800 pb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1F7A5C]/10 dark:bg-emerald-950/60 border border-[#1F7A5C]/30 text-[#1F7A5C] dark:text-emerald-400 text-xs font-bold uppercase tracking-widest">
              <Compass className="w-3.5 h-3.5" />
              <span>{t.map.tag}</span>
            </div>
            <h2 className="font-serif-heritage text-3xl md:text-5xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
              {t.map.subtitle}
            </h2>
            <p className="text-stone-600 dark:text-stone-300 text-sm md:text-base font-light leading-relaxed">
              {t.map.desc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowLayersModal(!showLayersModal)}
              className="px-3 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 bg-stone-200/80 dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-stone-300 dark:hover:bg-stone-700"
            >
              <Layers3 className="w-3.5 h-3.5 text-[#1F7A5C] dark:text-emerald-400" />
              <span>{t.map.controls.layers}</span>
            </button>

            <button
              onClick={handleResetView}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                activeSite === null
                  ? 'bg-[#1F7A5C] text-white shadow-md'
                  : 'bg-stone-200/80 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.map.controls.allSites}</span>
            </button>

            {THREE_TEMPLES.map((site) => {
              const name = getLocalizedText(site.name, currentLang);
              const isSelected = activeSite?.id === site.id;
              return (
                <button
                  key={site.id}
                  onClick={() => handleSelectSite(site)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#1F7A5C] text-white shadow-md ring-2 ring-[#B8FF45]'
                      : 'bg-stone-200/80 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                  <span>{name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Layer Controls Modal */}
        {showLayersModal && (
          <div className="bg-white dark:bg-[#1C1A18] p-5 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-2">
              <h4 className="font-serif-heritage text-lg font-bold">{t.map.layersModal.title}</h4>
              <button onClick={() => setShowLayersModal(false)} className="text-stone-500 hover:text-stone-900 dark:hover:text-stone-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              {layerToggleList.map((layer) => (
                <label key={layer.key} className="flex items-center gap-2 cursor-pointer bg-stone-100 dark:bg-stone-800/60 p-2.5 rounded-xl border border-stone-200 dark:border-stone-700">
                  <input
                    type="checkbox"
                    checked={visibleLayers[layer.key]}
                    onChange={() => setVisibleLayers((prev) => ({ ...prev, [layer.key]: !prev[layer.key] }))}
                    className="accent-[#1F7A5C] rounded"
                  />
                  <span>{layer.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Map Shell */}
        <div className="relative rounded-3xl overflow-hidden border-2 border-stone-200 dark:border-stone-800 shadow-2xl h-[640px] w-full bg-stone-100 dark:bg-stone-900">

          <div ref={mapContainerRef} className="w-full h-full z-10" />

          {!leafletLoaded && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-stone-100 dark:bg-stone-900 text-stone-500 dark:text-stone-400 text-xs font-mono">
              <RefreshCw className="w-5 h-5 animate-spin mr-2" /> Loading map…
            </div>
          )}

          {riverHovered && (
            <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 bg-stone-900/90 text-white backdrop-blur-md p-4 rounded-2xl max-w-md text-xs border border-cyan-500/40 shadow-2xl space-y-1">
              <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider text-[10px]">
                <Info className="w-3.5 h-3.5" />
                <span>Kali Opak</span>
              </div>
              <p className="leading-relaxed font-light text-stone-300">
                "{t.map.opakTooltip}"
              </p>
            </div>
          )}

          {/* Compact fun-fact card — replaces the old full detail panel */}
          {activeSite && (
            <div className="absolute top-6 right-6 z-30 w-[calc(100%-3rem)] sm:w-96 max-w-sm bg-[#1E3A2B] dark:bg-stone-900 text-amber-100 rounded-3xl shadow-2xl border border-emerald-900 dark:border-stone-800 p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300/80">
                    {activeSite.type} • {activeSite.elevation}
                  </span>
                  <h3 className="font-serif-heritage text-xl font-bold text-white leading-snug">
                    {getLocalizedText(activeSite.name, currentLang)}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveSite(null)}
                  className="p-1.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors shrink-0"
                  title={t.map.panel.closePanel}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
                  <span>💡</span>
                  <span>{t.map.panel.didYouKnow}</span>
                </div>
                <p className="text-sm font-serif-heritage italic text-stone-100 leading-relaxed">
                  "{getLocalizedText(activeSite.didYouKnow, currentLang)}"
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
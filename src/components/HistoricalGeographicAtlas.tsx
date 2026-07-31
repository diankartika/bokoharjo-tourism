import type { Locale } from '../types';

interface Props {
  t: Locale;
}

/**
 * HistoricalGeographicAtlas
 *
 * A stylized cartographic illustration showing the geographical relationship
 * between Kali Opak, Pegunungan Seribu, and the three major heritage sites of
 * Bokoharjo. Designed to feel like a National Geographic / UNESCO museum
 * exhibition graphic. Replaces a plain photo in the Kingdom section with
 * something that actually teaches the geography.
 */
export default function HistoricalGeographicAtlas({ t }: Props) {
  const a = t.atlas;

  return (
    <div className="relative group transition-all">
      <div className="rounded-3xl overflow-hidden border-4 border-stone-200 dark:border-stone-800 shadow-2xl bg-[#F4F0E6] dark:bg-[#161513]">

      {/* Atlas Header Bar */}
      <div className="bg-[#1E3A2B] dark:bg-stone-900 text-amber-100 px-5 py-3 border-b border-amber-900/30 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-serif-heritage font-bold tracking-wider">
          <span className="text-amber-400 text-base">🗺️</span>
          <span>{a.title}</span>
        </div>
        <span className="shrink-0 whitespace-nowrap text-[10px] font-mono text-amber-300/80 uppercase tracking-widest bg-emerald-950/80 px-3 py-1 rounded border border-amber-500/20">
          {a.period}
        </span>
      </div>

      {/* Main Vector Cartographic Illustration Canvas */}
      <div className="relative w-full h-[480px] overflow-hidden select-none">
        <svg className="w-full h-full" viewBox="0 0 600 520" fill="none" xmlns="http://www.w3.org/2000/svg">

          {/* Terrain Base Fill */}
          <rect width="600" height="520" fill="currentColor" className="text-[#FAF7F0] dark:text-[#171614]" />

          {/* Alluvial Valley Soil Layer (Merapi Volcanic Deposit) */}
          <path
            d="M 0 0 L 360 0 C 340 120, 290 200, 240 320 C 180 420, 100 480, 0 520 Z"
            fill="currentColor"
            className="text-[#E7EFE0] dark:text-[#1B271E] transition-colors"
          />

          {/* Pegunungan Seribu Hill Range / Relief Contours */}
          <g className="text-[#D8DFCE] dark:text-[#232F24] transition-colors">
            <path d="M 280 520 Q 340 380, 420 300 T 600 210 L 600 520 Z" fill="currentColor" />
            <path d="M 330 520 Q 390 410, 480 340 T 600 270 L 600 520 Z" fill="currentColor" opacity="0.6" />
            <path d="M 320 480 Q 360 430, 420 420 T 520 350" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" fill="none" />
            <path d="M 360 520 Q 420 460, 470 450 T 580 380" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" fill="none" />
          </g>

          {/* Kalurahan Bokoharjo Territory Boundary */}
          <path
            d="M 120 70 Q 280 40, 420 80 Q 520 180, 500 320 Q 420 470, 260 480 Q 150 420, 100 260 Z"
            stroke="#C2593F"
            strokeWidth="2"
            strokeDasharray="6 4"
            fill="#C2593F"
            fillOpacity="0.06"
            className="animate-pulse"
          />

          {/* Kali Opak River System */}
          <g id="kali-opak-system">
            <path
              d="M 230 0 Q 210 100, 180 180 T 130 340 Q 100 420, 20 520"
              stroke="#2B7A88"
              strokeWidth="12"
              strokeOpacity="0.15"
              fill="none"
            />
            <path
              d="M 230 0 Q 210 100, 180 180 T 130 340 Q 100 420, 20 520"
              stroke="#2B7A88"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              className="dark:stroke-cyan-500"
            />
            <path
              d="M 230 0 Q 210 100, 180 180 T 130 340 Q 100 420, 20 520"
              stroke="#B8FF45"
              strokeWidth="2"
              strokeDasharray="12 24"
              strokeLinecap="round"
              fill="none"
              opacity="0.8"
            >
              <animate attributeName="stroke-dashoffset" from="0" to="-72" dur="4s" repeatCount="indefinite" />
            </path>
          </g>

          {/* Drifting Clouds Micro Animation */}
          <g className="opacity-40 text-stone-400 dark:text-stone-600">
            <path d="M 50 120 Q 70 110, 90 120 Q 100 110, 120 120 Q 120 130, 50 130 Z" fill="currentColor">
              <animateTransform attributeName="transform" type="translate" from="-60 0" to="500 0" dur="40s" repeatCount="indefinite" />
            </path>
            <path d="M 200 280 Q 220 270, 240 280 Q 250 270, 270 280 Q 270 290, 200 290 Z" fill="currentColor">
              <animateTransform attributeName="transform" type="translate" from="-100 0" to="450 0" dur="32s" repeatCount="indefinite" />
            </path>
          </g>

          {/* 1. Kali Opak Label */}
          <g transform="translate(110, 210) rotate(-65)">
            <text fill="#1E525C" className="dark:fill-cyan-300" fontSize="11" fontWeight={700} letterSpacing="2" fontFamily="serif">
              {a.river}
            </text>
          </g>

          {/* 2. Pegunungan Seribu Label */}
          <g transform="translate(380, 440) rotate(-22)">
            <text fill="#3E5235" className="dark:fill-emerald-400" fontSize="11" fontWeight={700} letterSpacing="1.5" fontFamily="serif">
              {a.hills}
            </text>
            <text fill="#6B7280" className="dark:fill-stone-400" fontSize="8" x="0" y="12" fontFamily="sans-serif">
              {a.hillsSub}
            </text>
          </g>

          {/* 3. Lembah Aluvial Label */}
          <g transform="translate(50, 60)">
            <text fill="#2D4A22" className="dark:fill-emerald-300" fontSize="10" fontWeight={700} letterSpacing="1">
              {a.valley}
            </text>
            <text fill="#65755E" className="dark:fill-stone-400" fontSize="8" y="11">
              {a.valleySub}
            </text>
          </g>

          {/* 4. Kalurahan Bokoharjo Boundary Label */}
          <g transform="translate(190, 85)">
            <rect x="-6" y="-12" width="170" height="18" rx="4" fill="#C2593F" fillOpacity="0.15" />
            <text fill="#C2593F" className="dark:fill-amber-400" fontSize="9" fontWeight={800} letterSpacing="1">
              {a.boundary}
            </text>
          </g>

          {/* THREE MAJOR HERITAGE SITES ICONS & CALLOUTS */}

          {/* Site 1: Candi Prambanan (North Plains near Opak River) */}
          <g transform="translate(240, 110)" className="cursor-pointer group">
            <circle r="16" fill="#C2593F" fillOpacity="0.2">
              <animate attributeName="r" values="12;20;12" dur="3s" repeatCount="indefinite" />
              <animate attributeName="fill-opacity" values="0.3;0.05;0.3" dur="3s" repeatCount="indefinite" />
            </circle>
            <path d="M 0 -12 L 4 -2 L 8 8 L -8 8 L -4 -2 Z M 0 -12 L 0 8" fill="#1E3A2B" stroke="#D4AF37" strokeWidth="1.5" className="dark:fill-amber-400 dark:stroke-stone-900" />
            <g transform="translate(14, -6)">
              <rect x="0" y="-10" width="125" height="24" rx="4" fill="#1E3A2B" className="dark:fill-stone-900" stroke="#D4AF37" strokeWidth="1" />
              <text x="6" y="2" fill="#FFF" fontSize="9" fontWeight={700}>{a.prambananName}</text>
              <text x="6" y="10" fill="#D4AF37" fontSize="7">{a.prambananMeta}</text>
            </g>
          </g>

          {/* Site 2: Keraton Ratu Boko (Hill Plateau) */}
          <g transform="translate(380, 260)" className="cursor-pointer group">
            <circle r="16" fill="#1E3A2B" fillOpacity="0.2">
              <animate attributeName="r" values="12;20;12" dur="3.5s" repeatCount="indefinite" />
              <animate attributeName="fill-opacity" values="0.3;0.05;0.3" dur="3.5s" repeatCount="indefinite" />
            </circle>
            <path d="M -8 6 L -8 -6 L -3 -6 L -3 -10 L 3 -10 L 3 -6 L 8 -6 L 8 6 Z M -3 6 L -3 0 L 3 0 L 3 6 Z" fill="#C2593F" stroke="#FFF" strokeWidth="1" className="dark:fill-amber-400 dark:stroke-stone-900" />
            <g transform="translate(14, -6)">
              <rect x="0" y="-10" width="125" height="24" rx="4" fill="#1E3A2B" className="dark:fill-stone-900" stroke="#C2593F" strokeWidth="1" />
              <text x="6" y="2" fill="#FFF" fontSize="9" fontWeight={700}>{a.ratuBokoName}</text>
              <text x="6" y="10" fill="#F59E0B" fontSize="7">{a.ratuBokoMeta}</text>
            </g>
          </g>

          {/* Site 3: Candi Banyunibo (South Valley) */}
          <g transform="translate(330, 390)" className="cursor-pointer group">
            <circle r="16" fill="#D4AF37" fillOpacity="0.25">
              <animate attributeName="r" values="12;18;12" dur="2.8s" repeatCount="indefinite" />
              <animate attributeName="fill-opacity" values="0.35;0.08;0.35" dur="2.8s" repeatCount="indefinite" />
            </circle>
            <path d="M 0 -10 A 6 6 0 0 1 6 0 L 8 6 L -8 6 L -6 0 A 6 6 0 0 1 0 -10 Z" fill="#2B7A88" stroke="#B8FF45" strokeWidth="1" className="dark:fill-cyan-400 dark:stroke-stone-900" />
            <g transform="translate(14, -6)">
              <rect x="0" y="-10" width="125" height="24" rx="4" fill="#1E3A2B" className="dark:fill-stone-900" stroke="#2B7A88" strokeWidth="1" />
              <text x="6" y="2" fill="#FFF" fontSize="9" fontWeight={700}>{a.banyuniboName}</text>
              <text x="6" y="10" fill="#B8FF45" fontSize="7">{a.banyuniboMeta}</text>
            </g>
          </g>

          {/* Compass Rose (North Arrow) */}
          <g transform="translate(540, 50)">
            <circle r="18" fill="currentColor" className="text-white/80 dark:text-stone-900/80" stroke="#1E3A2B" strokeWidth="1" />
            <path d="M 0 -14 L 4 0 L 0 3 L -4 0 Z" fill="#C2593F" />
            <path d="M 0 14 L 4 0 L 0 -3 L -4 0 Z" fill="#1E3A2B" className="dark:fill-stone-400" />
            <text x="-3" y="-16" fill="#1E3A2B" className="dark:fill-stone-100" fontSize="9" fontWeight={900}>U</text>
          </g>

          {/* Scale Bar */}
          <g transform="translate(20, 485)">
            <rect x="0" y="0" width="90" height="18" rx="3" fill="currentColor" className="text-white/90 dark:text-stone-900/90" />
            <line x1="10" y1="12" x2="80" y2="12" stroke="#1E3A2B" className="dark:stroke-stone-300" strokeWidth="2" />
            <line x1="10" y1="8" x2="10" y2="14" stroke="#1E3A2B" className="dark:stroke-stone-300" strokeWidth="2" />
            <line x1="80" y1="8" x2="80" y2="14" stroke="#1E3A2B" className="dark:stroke-stone-300" strokeWidth="2" />
            <text x="32" y="8" fill="#1E3A2B" className="dark:fill-stone-200" fontSize="8" fontWeight={700}>1 KM</text>
          </g>

        </svg>
      </div>

      {/* Atlas Map Legend Footer */}
      <div className="bg-[#EFECE6] dark:bg-[#1A1917] p-3.5 border-t border-stone-300 dark:border-stone-800 text-[11px] text-stone-700 dark:text-stone-300 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-1 rounded bg-[#2B7A88]" />
            <span>{a.legendRiver}</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded bg-[#D8DFCE] dark:bg-[#232F24] border border-stone-400" />
            <span>{a.legendHills}</span>
          </span>
        </div>
        <span className="text-[10px] text-stone-500 italic">
          {a.note}
        </span>
      </div>

      </div>

      {/* Floating Info Badge — sits outside the clipped box above, so it's never cut off */}
      <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-[#1E3A2B] text-amber-100 p-5 rounded-2xl shadow-xl max-w-xs flex-col space-y-1 border border-emerald-900 z-10">
        <span className="text-[10px] uppercase font-bold text-amber-300 tracking-widest">{a.badgeTitle}</span>
        <span className="font-serif-heritage text-base font-bold">{a.badgeDynasty}</span>
        <span className="text-xs text-stone-300">{a.badgeDesc}</span>
      </div>

    </div>
  );
}
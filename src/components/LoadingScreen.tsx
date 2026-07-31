import type { Locale } from '../types';

interface Props {
  loading: boolean;
  loadingProgress: number;
  closing: boolean;
  t: Locale;
}

export default function LoadingScreen({ loading, loadingProgress, closing, t }: Props) {
  if (!loading) return null;

  // While progress climbs 0→100, the glow brightens and grows with it.
  // Once `closing` kicks in, the CSS keyframe animation takes over from
  // roughly this same point, so the motion reads as one continuous beat.
  const progressRatio = loadingProgress / 100;
  const glowStyle = closing
    ? undefined
    : {
        background: 'radial-gradient(circle, rgba(251,191,36,0.9) 0%, rgba(251,191,36,0.35) 35%, rgba(251,191,36,0) 65%)',
        opacity: progressRatio * 0.85,
        transform: `scale(${0.5 + progressRatio * 0.7})`,
      };

  return (
    <div
      className={`loading-overlay fixed inset-0 z-50 bg-[#151413] flex items-center justify-center p-6 overflow-hidden ${
        closing ? 'is-closing' : ''
      }`}
    >
      {/* Warm burst of light that brightens with progress, then blooms outward on close */}
      <div
        className={`light-flash pointer-events-none absolute w-[140vmax] h-[140vmax] rounded-full ${closing ? 'is-closing' : ''}`}
        style={glowStyle}
      />

      <div
        className={`relative z-10 max-w-md w-full text-center space-y-6 transition-opacity duration-300 ${
          closing ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="w-20 h-20 mx-auto rounded-full border border-amber-500/30 bg-[#1E3A2B] flex items-center justify-center text-3xl animate-pulse shadow-2xl">
          📜
        </div>

        <div className="space-y-2">
          <span className="text-[10px] font-bold tracking-widest text-amber-400 uppercase">
            {t.loader.manuscript}
          </span>
          <h2 className="font-serif-heritage text-2xl md:text-3xl text-stone-100 font-semibold italic">
            "{t.loader.subtitle}"
          </h2>
        </div>

        <div className="w-full bg-stone-800 rounded-full h-1 overflow-hidden relative border border-stone-700">
          <div
            className="bg-gradient-to-r from-amber-600 via-amber-400 to-amber-200 h-full transition-all duration-300"
            style={{ width: `${loadingProgress}%` }}
          />
        </div>

        <div className="text-[11px] text-stone-400 font-mono tracking-wider flex items-center justify-between">
          <span>{t.loader.status}</span>
          <span>{loadingProgress}%</span>
        </div>

        <div className="text-[10px] text-stone-500 italic pt-4">
          Kalurahan Bokoharjo • Prambanan • D.I. Yogyakarta
        </div>
      </div>
    </div>
  );
}
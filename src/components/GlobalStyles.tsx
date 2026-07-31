// Fonts and custom keyframe animations that aren't expressible as
// plain Tailwind utility classes. Kept as one small injected style
// block, same as the original — moving this into index.css works
// identically, this file just keeps the intent co-located and named.
export default function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

      .font-serif-heritage { font-family: 'Cormorant Garamond', Georgia, serif; }
      .font-sans-heritage { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif; }

      * {
        transition: background-color 0.5s ease, border-color 0.5s ease, color 0.5s ease, box-shadow 0.5s ease;
      }

      @keyframes floatSlow {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-8px) rotate(0.5deg); }
      }
      @keyframes cloudDrift {
        0% { transform: translateX(-10%); }
        100% { transform: translateX(110%); }
      }
      @keyframes birdFly {
        0% { transform: translate(-50px, 0px) scale(0.8); }
        50% { transform: translate(50vw, -30px) scale(1); }
        100% { transform: translate(105vw, -10px) scale(0.8); }
      }
      @keyframes pulseGlow {
        0%, 100% { opacity: 0.3; transform: scale(1); }
        50% { opacity: 0.6; transform: scale(1.05); }
      }
      .animate-float { animation: floatSlow 6s ease-in-out infinite; }
      .animate-cloud { animation: cloudDrift 45s linear infinite; }
      .animate-birds { animation: birdFly 35s linear infinite; }
      .animate-glow { animation: pulseGlow 4s ease-in-out infinite; }

      /* Loading screen exit: a warm burst of light blooms from the
         center as the overlay itself softly fades and zooms out,
         smoothly revealing the hero underneath. This picks up from
         wherever the progress-driven glow (see inline styles) left
         off at 100%, so the handoff reads as one continuous motion. */
      @keyframes lightFlash {
        0%   { opacity: 0.85; transform: scale(1.2); }
        50%  { opacity: 1;    transform: scale(1.55); }
        100% { opacity: 0;    transform: scale(1.9); }
      }
      .light-flash.is-closing {
        animation: lightFlash 900ms ease-out forwards;
      }
      .loading-overlay {
        transition: opacity 950ms cubic-bezier(.22,.61,.36,1), transform 950ms cubic-bezier(.22,.61,.36,1);
        opacity: 1;
        transform: scale(1);
      }
      .loading-overlay.is-closing {
        opacity: 0;
        transform: scale(1.04);
      }

      /* Slow diagonal drift for the batik "parang" motif background —
         subtle, never distracting, just enough to feel alive. */
      @keyframes batikDrift {
        0%   { transform: translate(0px, 0px); }
        100% { transform: translate(-56px, -56px); }
      }
      .animate-batik {
        animation: batikDrift 14s linear infinite;
      }

      /* 3D flip cards for the Visitor Guide section — front shows an
         icon like a passport stamp, back reveals the full tip. */
      .flip-card { perspective: 1400px; }
      .flip-card-inner {
        position: relative;
        width: 100%;
        height: 100%;
        transition: transform 700ms cubic-bezier(0.45, 0.2, 0.2, 1);
        transform-style: preserve-3d;
      }
      .flip-card.is-flipped .flip-card-inner {
        transform: rotateY(180deg);
      }
      .flip-card-face {
        position: absolute;
        inset: 0;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
      }
      .flip-card-back {
        transform: rotateY(180deg);
      }
      @keyframes stampPop {
        0% { transform: scale(0.6) rotate(-8deg); opacity: 0; }
        60% { transform: scale(1.08) rotate(3deg); opacity: 1; }
        100% { transform: scale(1) rotate(-6deg); opacity: 1; }
      }
      .flip-card.is-flipped .stamp-badge {
        animation: stampPop 500ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
      }
    `}</style>
  );
}
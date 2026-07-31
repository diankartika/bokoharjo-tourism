interface Props {
  className?: string;
}

/**
 * BatikPatternBackground
 *
 * A subtle, slowly-drifting batik "parang" (diagonal wave) motif used as
 * a decorative background layer. Kept low-opacity and pointer-events-none
 * so it never interferes with the readability of content placed on top.
 */
export default function BatikPatternBackground({ className = '' }: Props) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}>
      <svg
        className="absolute -inset-y-full -inset-x-full w-[300%] h-[300%] text-[#1E3A2B] dark:text-amber-400 opacity-[0.07] dark:opacity-[0.06] animate-batik"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="batikParang" width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <path d="M0 14 Q14 0 28 14 T56 14" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <path d="M0 42 Q14 28 28 42 T56 42" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <circle cx="14" cy="14" r="1.6" fill="currentColor" />
            <circle cx="42" cy="42" r="1.6" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#batikParang)" />
      </svg>
    </div>
  );
}
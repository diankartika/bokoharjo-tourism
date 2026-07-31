interface Props {
  credit: string;
  className?: string;
}

/** Small overlay caption crediting a photo's source. Renders nothing if `credit` is empty. */
export default function PhotoCredit({ credit, className = '' }: Props) {
  if (!credit) return null;
  return (
    <span
      className={`absolute bottom-2 right-2 z-10 text-[9px] leading-none text-white/85 bg-black/45 backdrop-blur-sm px-2 py-1 rounded-full pointer-events-none ${className}`}
    >
      {credit}
    </span>
  );
}

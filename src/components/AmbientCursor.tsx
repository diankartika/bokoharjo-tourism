interface Props {
  x: number;
  y: number;
}

export default function AmbientCursor({ x, y }: Props) {
  return (
    <div
      className="pointer-events-none fixed z-40 w-96 h-96 rounded-full bg-amber-200/20 dark:bg-amber-500/10 blur-3xl transition-transform duration-300 -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${x}px`, top: `${y}px` }}
    />
  );
}

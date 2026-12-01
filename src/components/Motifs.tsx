/** Palestinian Tatreez cross-stitch star (original SVG motif inspired by traditional cross-stitch) */
export function TatreezStar({
  size = 84,
  className = '',
  muted = false,
}: {
  size?: number;
  className?: string;
  muted?: boolean;
}) {
  const red = '#b3202c';
  const olive = '#2f5a3a';
  const rPts: [number, number][] = [
    [5, 0],
    [4, 1], [6, 1],
    [3, 2], [7, 2],
    [1, 3], [2, 3], [8, 3], [9, 3],
    [2, 4], [8, 4],
    [0, 5], [1, 5], [9, 5], [10, 5],
    [2, 6], [8, 6],
    [1, 7], [2, 7], [8, 7], [9, 7],
    [3, 8], [7, 8],
    [4, 9], [6, 9],
    [5, 10],
  ];
  const gPts: [number, number][] = [
    [5, 3],
    [4, 4], [5, 4], [6, 4],
    [3, 5], [4, 5], [6, 5], [7, 5],
    [4, 6], [5, 6], [6, 6],
    [5, 7],
  ];
  const cross = (x: number, y: number, color: string, key: string) => {
    const cx = x * 8 + 4;
    const cy = y * 8 + 4;
    return (
      <path
        key={key}
        d={`M${cx - 2.6} ${cy - 2.6}L${cx + 2.6} ${cy + 2.6}M${cx + 2.6} ${cy - 2.6}L${cx - 2.6} ${cy + 2.6}`}
        stroke={color}
        stroke-width="1.8"
        stroke-linecap="round"
      />
    );
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 88 88"
      fill="none"
      aria-hidden="true"
      class={className}
      style={muted ? { opacity: 0.35 } : undefined}
    >
      {rPts.map(([x, y], i) => cross(x, y, red, `r${i}`))}
      {gPts.map(([x, y], i) => cross(x, y, olive, `g${i}`))}
      {cross(5, 5, red, 'center')}
    </svg>
  );
}

/** Tiny inline tatreez diamond used beside section kickers */
export function MiniStar() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" style="flex:none">
      <path d="M7 0.5L13.5 7L7 13.5L0.5 7Z" fill="#b3202c" />
      <path d="M7 3.8L10.2 7L7 10.2L3.8 7Z" fill="#f6f0e4" />
      <circle cx="7" cy="7" r="1.4" fill="#2f5a3a" />
    </svg>
  );
}

/** Hand-drawn crimson swoosh underline beneath the hero highlight word */
export function CrimsonSwoosh() {
  return (
    <svg
      class="hero-swoosh"
      viewBox="0 0 260 18"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M4 13.5C68 5.5 182 3.5 256 9.5"
        stroke="#b3202c"
        stroke-width="5"
        stroke-linecap="round"
      />
    </svg>
  );
}

/** Minimal line icons for the dark achievement cards */
export function TrackIcon({ kind }: { kind: 'award' | 'handshake' | 'trophy' | 'users' | 'globe' | 'cpu' }) {
  const props = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.7, 'stroke-linecap': 'round' as const, 'stroke-linejoin': 'round' as const };
  switch (kind) {
    case 'trophy':
      return <svg {...props}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" /></svg>;
    case 'handshake':
      return <svg {...props}><path d="M12 22c4-4 8-7.5 8-12a4 4 0 0 0-8 0 4 4 0 0 0-8 0c0 4.5 4 8 8 12Z" /></svg>;
    case 'users':
      return <svg {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
    case 'globe':
      return <svg {...props}><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>;
    case 'cpu':
      return <svg {...props}><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" /></svg>;
    default:
      return <svg {...props}><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" /></svg>;
  }
}

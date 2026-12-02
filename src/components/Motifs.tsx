/** Arched Palestinian Tatreez cross-stitch frame matching Image 3:
 *  - Tangential crimson '×' stitches following the exact arch curve
 *  - Soft blush outer arch guide + outer delicate dashed border
 *  - Zero heavy continuous animations for silky 60fps performance
 */
export function ArchTatreezFrame() {
  const stitches: { x: number; y: number; rot: number }[] = [];
  const cx = 190, cy = 190, r = 175;
  const bottomY = 426;

  // Semicircle top arch (from angle PI to 0) with tangential rotation
  const archSteps = 44;
  for (let i = 0; i <= archSteps; i++) {
    const a = Math.PI - (i / archSteps) * Math.PI;
    const deg = (Math.PI / 2 - a) * (180 / Math.PI);
    stitches.push({ x: cx + r * Math.cos(a), y: cy - r * Math.sin(a), rot: deg });
  }
  // Right vertical edge
  for (let y = cy + 12; y <= bottomY; y += 12) {
    stitches.push({ x: cx + r, y, rot: 0 });
  }
  // Left vertical edge
  for (let y = cy + 12; y <= bottomY; y += 12) {
    stitches.push({ x: cx - r, y, rot: 0 });
  }
  // Bottom horizontal edge (leave clean gap for center crimson medallion)
  for (let x = cx - r + 12; x <= cx + r - 12; x += 12) {
    if (Math.abs(x - cx) < 40) continue;
    stitches.push({ x, y: bottomY, rot: 0 });
  }

  return (
    <svg class="arch-svg" viewBox="0 0 380 440" fill="none" aria-hidden="true">
      {/* Subtle outer blush arch silhouette */}
      <path
        d="M 10 431 L 10 190 A 180 180 0 0 1 370 190 L 370 431 Z"
        stroke="rgba(179,32,44,0.12)"
        stroke-width="6"
      />
      {/* Delicate outer dashed frame */}
      <path
        d="M 4 436 L 4 190 A 186 186 0 0 1 376 190 L 376 436 Z"
        stroke="rgba(179,32,44,0.34)"
        stroke-width="1"
        stroke-dasharray="3 4"
      />
      {/* Tangential crimson tatreez cross-stitches */}
      {stitches.map((s, idx) => (
        <g key={idx} transform={`translate(${s.x.toFixed(1)},${s.y.toFixed(1)}) rotate(${s.rot.toFixed(1)})`}>
          <path d="M-3 -3L3 3M3 -3L-3 3" stroke="#b3202c" stroke-width="1.35" stroke-linecap="round" />
        </g>
      ))}
    </svg>
  );
}

/** Symmetrical Palestinian Tatreez geometric '×' stitch clusters flanking the arch (exact Image 3!) */
export function ArchCrossHalo() {
  // Structured tatreez grid coordinates matching Image 3: upright crisp blush '×' motifs in balanced left/right columns
  const step = 38;
  const cols: [number, number][] = [
    // Left flank diamond clusters
    [20, 74], [20, 112],
    [58, 112],
    [20, 198], [20, 236], [-18, 236], [58, 236], [20, 274],
    [20, 344], [20, 382], [58, 382],
    // Right flank mirror clusters
    [360, 74], [360, 112],
    [322, 112],
    [360, 198], [360, 236], [398, 236], [322, 236], [360, 274],
    [360, 344], [360, 382], [322, 382],
    // Top crown accent stitches
    [114, 18], [266, 18],
  ];
  void step;

  return (
    <svg class="arch-halo" viewBox="-40 -10 460 460" fill="none" aria-hidden="true">
      {cols.map(([x, y], i) => (
        <g key={i} transform={`translate(${x},${y})`}>
          <path
            d="M-11 -11L11 11M11 -11L-11 11"
            stroke="#b3202c"
            stroke-opacity="0.11"
            stroke-width="6.5"
            stroke-linecap="round"
          />
        </g>
      ))}
    </svg>
  );
}

/** Tiny inline tatreez diamond used beside section kickers */
export function MiniStar({ size = 14 }: { size?: number }) {
  return (
    <svg class="mini-star" width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M7 0.5L13.5 7L7 13.5L0.5 7Z" fill="#b3202c" />
      <path d="M7 3.8L10.2 7L7 10.2L3.8 7Z" fill="#f6f0e4" />
      <circle cx="7" cy="7" r="1.4" fill="#2f5a3a" />
    </svg>
  );
}

/** Crisp crimson tatreez star button icon */
export function StarButtonIcon() {
  return (
    <svg class="star-btn-ico" width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" stroke="currentColor" stroke-opacity="0.35" stroke-width="1" />
      <path d="M12 4.5L19.5 12L12 19.5L4.5 12Z" stroke="#b3202c" stroke-width="1.35" />
      <path d="M12 8L16 12L12 16L8 12Z" fill="#b3202c" fill-opacity="0.18" stroke="#b3202c" stroke-width="1" />
      <circle cx="12" cy="12" r="1.5" fill="#2f5a3a" />
    </svg>
  );
}

/** Robotics / Engineering emblem inside the arch bottom medallion */
export function CpuEmblem() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="5" y="5" width="14" height="14" rx="2.5" />
      <rect x="9.5" y="9.5" width="5" height="5" />
      <path d="M9 2v3M15 2v3M9 19v3M15 19v3M19 9h3M19 15h3M2 9h3M2 15h3" />
    </svg>
  );
}

export type ProjectIconName =
  | 'leaf'
  | 'droplet'
  | 'wave'
  | 'flask'
  | 'shield'
  | 'compass'
  | 'school'
  | 'ledger'
  | 'eye'
  | 'car'
  | 'hand'
  | 'book';

export function ProjectIcon({ name }: { name: ProjectIconName }) {
  const common = {
    width: 19,
    height: 19,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': 1.7,
    'stroke-linecap': 'round' as const,
    'stroke-linejoin': 'round' as const,
    'aria-hidden': true,
  };
  switch (name) {
    case 'leaf':
      return (
        <svg {...common}>
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      );
    case 'droplet':
      return (
        <svg {...common}>
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      );
    case 'wave':
      return (
        <svg {...common}>
          <path d="M2 12h2l2-5 3 10 3-14 3 12 2-5 2 2h3" />
        </svg>
      );
    case 'flask':
      return (
        <svg {...common}>
          <path d="M9 3h6M10 3v5.5L4.8 18.2A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.8L14 8.5V3" />
          <path d="M7.5 15h9" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M12 8v4M12 16h.01" />
        </svg>
      );
    case 'compass':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9.5" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    case 'school':
      return (
        <svg {...common}>
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case 'ledger':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M7 9h10M7 13h6M7 17h4" />
        </svg>
      );
    case 'eye':
      return (
        <svg {...common}>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'car':
      return (
        <svg {...common}>
          <path d="M5 17h14v-5l-2-5H7l-2 5v5Z" />
          <circle cx="7.5" cy="17.5" r="1.5" />
          <circle cx="16.5" cy="17.5" r="1.5" />
          <path d="M5 12h14" />
        </svg>
      );
    case 'hand':
      return (
        <svg {...common}>
          <path d="M18 11V6a2 2 0 0 0-4 0v4M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8a6 6 0 0 0 12 0v-3Z" />
        </svg>
      );
    case 'book':
      return (
        <svg {...common}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      );
  }
}

// Compact, zero-dependency ISO/IEC 18004 Byte-mode QR matrix generator (Versions 1–4, ECC-M)

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a: number, b: number): number {
  return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsPoly(ecCount: number): number[] {
  let poly = [1];
  for (let i = 0; i < ecCount; i++) {
    const next = new Array<number>(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data: number[], ecCount: number): number[] {
  const gen = rsPoly(ecCount);
  const res = new Array<number>(ecCount).fill(0);
  for (const b of data) {
    const lead = b ^ res[0];
    res.shift();
    res.push(0);
    for (let j = 0; j < ecCount; j++) {
      res[j] ^= gfMul(gen[j + 1], lead);
    }
  }
  return res;
}

// Versions 1–4, ECC Level M specs: [totalDataBytes, ecBytesPerBlock, numBlocks, alignCenter]
const QR_SPEC: Record<number, { dataBytes: number; ecBytes: number; blocks: number; align: number[] }> = {
  1: { dataBytes: 16, ecBytes: 10, blocks: 1, align: [] },
  2: { dataBytes: 28, ecBytes: 16, blocks: 1, align: [18] },
  3: { dataBytes: 44, ecBytes: 26, blocks: 1, align: [22] },
  4: { dataBytes: 64, ecBytes: 18, blocks: 2, align: [26] },
};

function encodeBytes(input: string): { version: number; codewords: number[] } {
  const bytes = Array.from(new TextEncoder().encode(input));
  let version = 4;
  for (const v of [1, 2, 3, 4]) {
    if (bytes.length <= QR_SPEC[v].dataBytes - 2) {
      version = v;
      break;
    }
  }
  const spec = QR_SPEC[version];
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };

  pushBits(0b0100, 4); // Byte mode
  pushBits(Math.min(bytes.length, spec.dataBytes - 2), 8);
  for (let i = 0; i < Math.min(bytes.length, spec.dataBytes - 2); i++) {
    pushBits(bytes[i], 8);
  }
  const maxBits = spec.dataBytes * 8;
  for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const data: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    data.push(b);
  }
  let padToggle = 0;
  while (data.length < spec.dataBytes) {
    data.push(padToggle++ % 2 === 0 ? 0xec : 0x11);
  }

  // Split blocks & compute ECC
  const blockLen = Math.floor(data.length / spec.blocks);
  const dataBlocks: number[][] = [];
  const ecBlocks: number[][] = [];
  for (let b = 0; b < spec.blocks; b++) {
    const slice = data.slice(b * blockLen, (b + 1) * blockLen);
    dataBlocks.push(slice);
    ecBlocks.push(rsRemainder(slice, spec.ecBytes));
  }

  const codewords: number[] = [];
  for (let i = 0; i < blockLen; i++) {
    for (let b = 0; b < spec.blocks; b++) codewords.push(dataBlocks[b][i]);
  }
  for (let i = 0; i < spec.ecBytes; i++) {
    for (let b = 0; b < spec.blocks; b++) codewords.push(ecBlocks[b][i]);
  }

  return { version, codewords };
}

function formatBits(mask: number): number {
  // ECC Level M = 00
  const data = mask & 7; // (00 << 3) | mask
  let rem = data << 10;
  const poly = 0x537;
  for (let i = 14; i >= 10; i--) {
    if (rem & (1 << i)) rem ^= poly << (i - 10);
  }
  return ((data << 10) | rem) ^ 0x5412;
}

export function generateQrMatrix(text: string): boolean[][] {
  const { version, codewords } = encodeBytes(text);
  const size = 17 + version * 4;
  const spec = QR_SPEC[version];
  const grid: (boolean | null)[][] = Array.from({ length: size }, () => Array(size).fill(null));
  const reserved: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const setFixed = (r: number, c: number, val: boolean) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      grid[r][c] = val;
      reserved[r][c] = true;
    }
  };

  const placeFinder = (tr: number, tc: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const dark =
          inBox &&
          (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setFixed(tr + dr, tc + dc, dark);
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  for (const center of spec.align) {
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        setFixed(center + dr, center + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
      }
    }
  }

  for (let i = 8; i < size - 8; i++) {
    setFixed(6, i, i % 2 === 0);
    setFixed(i, 6, i % 2 === 0);
  }
  setFixed(size - 8, 8, true); // Dark module

  // Reserve format info cells
  for (let i = 0; i < 9; i++) {
    if (i !== 6) {
      reserved[8][i] = true;
      reserved[i][8] = true;
    }
  }
  for (let i = 0; i < 8; i++) {
    reserved[8][size - 1 - i] = true;
    reserved[size - 1 - i][8] = true;
  }

  // Zigzag bitstream placement
  const bitStream: number[] = [];
  for (const cw of codewords) {
    for (let b = 7; b >= 0; b--) bitStream.push((cw >> b) & 1);
  }

  let bitIdx = 0;
  let up = true;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < size; step++) {
      const r = up ? size - 1 - step : step;
      for (const c of [col, col - 1]) {
        if (!reserved[r][c]) {
          grid[r][c] = bitIdx < bitStream.length ? bitStream[bitIdx++] === 1 : false;
        }
      }
    }
    up = !up;
  }

  // Pick mask 0..7 with lowest run/box penalty
  const maskPred = (m: number, r: number, c: number): boolean => {
    switch (m) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }
  };

  let bestGrid: boolean[][] = [];
  let bestPenalty = Infinity;

  for (let mask = 0; mask < 8; mask++) {
    const candidate = grid.map((row, r) =>
      row.map((cell, c) => {
        const base = Boolean(cell);
        return !reserved[r][c] && maskPred(mask, r, c) ? !base : base;
      })
    );

    const fmt = formatBits(mask);
    for (let i = 0; i < 6; i++) {
      const bit = ((fmt >> i) & 1) === 1;
      candidate[i][8] = bit;
      candidate[8][size - 1 - i] = bit;
    }
    candidate[7][8] = ((fmt >> 6) & 1) === 1;
    candidate[8][size - 7] = ((fmt >> 6) & 1) === 1;
    candidate[8][8] = ((fmt >> 7) & 1) === 1;
    candidate[8][size - 8] = ((fmt >> 7) & 1) === 1;
    candidate[8][7] = ((fmt >> 8) & 1) === 1;
    candidate[size - 7][8] = ((fmt >> 8) & 1) === 1;
    for (let i = 9; i < 15; i++) {
      const bit = ((fmt >> i) & 1) === 1;
      candidate[8][14 - i] = bit;
      candidate[size - 15 + i][8] = bit;
    }

    let penalty = 0;
    for (let r = 0; r < size; r++) {
      let run = 1;
      for (let c = 1; c < size; c++) {
        if (candidate[r][c] === candidate[r][c - 1]) run++;
        else {
          if (run >= 5) penalty += run - 2;
          run = 1;
        }
      }
      if (run >= 5) penalty += run - 2;
    }
    for (let c = 0; c < size; c++) {
      let run = 1;
      for (let r = 1; r < size; r++) {
        if (candidate[r][c] === candidate[r - 1][c]) run++;
        else {
          if (run >= 5) penalty += run - 2;
          run = 1;
        }
      }
      if (run >= 5) penalty += run - 2;
    }
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = candidate[r][c];
        if (v === candidate[r][c + 1] && v === candidate[r + 1][c] && v === candidate[r + 1][c + 1]) {
          penalty += 3;
        }
      }
    }

    if (penalty < bestPenalty) {
      bestPenalty = penalty;
      bestGrid = candidate;
    }
  }

  return bestGrid;
}

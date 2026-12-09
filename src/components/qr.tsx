'use client';
import { useMemo } from 'react';
import { cx } from './util';

/* Compact QR Code generator (ISO/IEC 18004): byte mode, versions 1-40, error correction L/M/Q/H, automatic mask choice.
   Own implementation of the public algorithm, no dependencies. */

export type QrEcc = 'L' | 'M' | 'Q' | 'H';
const ECC_BITS: Record<QrEcc, number> = { L: 1, M: 0, Q: 3, H: 2 };
const ECC_PER_BLOCK: Record<QrEcc, number[]> = {
  L: [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
  M: [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
  Q: [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
  H: [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
};
const NUM_BLOCKS: Record<QrEcc, number[]> = {
  L: [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
  M: [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
  Q: [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
  H: [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81],
};

const rawModules = (v: number) => {
  let r = (16 * v + 128) * v + 64;
  if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; }
  return r;
};
const dataCodewords = (v: number, e: QrEcc) => Math.floor(rawModules(v) / 8) - ECC_PER_BLOCK[e][v]! * NUM_BLOCKS[e][v]!;

function gfMul(x: number, y: number) { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z; }
function rsDivisor(degree: number) {
  const r = new Array<number>(degree).fill(0); r[degree - 1] = 1;
  let root = 1;
  for (let i = 0; i < degree; i++) { for (let j = 0; j < degree; j++) { r[j] = gfMul(r[j]!, root); if (j + 1 < degree) r[j]! ^= r[j + 1]!; } root = gfMul(root, 2); }
  return r;
}
function rsRemainder(data: number[], divisor: number[]) {
  const r = divisor.map(() => 0);
  for (const b of data) { const f = b ^ r.shift()!; r.push(0); divisor.forEach((c, i) => { r[i]! ^= gfMul(c, f); }); }
  return r;
}
const bit = (x: number, i: number) => ((x >>> i) & 1) !== 0;

export interface QrMatrix { size: number; version: number; /** `modules[y][x]` is true for a dark module. */ modules: boolean[][] }

/** Encodes text (UTF-8, byte mode) into a QR matrix. Picks the smallest version that fits; throws when the text exceeds the largest QR code. */
export function encodeQr(text: string, ecc: QrEcc = 'M'): QrMatrix {
  const bytes = [...new TextEncoder().encode(text)];
  let version = 1;
  for (;; version++) {
    if (version > 40) throw new RangeError('Text is too long for a QR code');
    if (4 + (version <= 9 ? 8 : 16) + bytes.length * 8 <= dataCodewords(version, ecc) * 8) break;
  }
  const bits: number[] = [];
  const push = (val: number, len: number) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
  push(0b0100, 4); push(bytes.length, version <= 9 ? 8 : 16); bytes.forEach((b) => push(b, 8));
  const cap = dataCodewords(version, ecc) * 8;
  push(0, Math.min(4, cap - bits.length)); push(0, (8 - (bits.length % 8)) % 8);
  for (let pad = 0xec; bits.length < cap; pad ^= 0xec ^ 0x11) push(pad, 8);
  const data: number[] = new Array(bits.length / 8).fill(0);
  bits.forEach((b, i) => { data[i >>> 3]! |= b << (7 - (i & 7)); });

  // error correction + interleave
  const nb = NUM_BLOCKS[ecc][version]!, eccLen = ECC_PER_BLOCK[ecc][version]!, raw = Math.floor(rawModules(version) / 8);
  const shortBlocks = nb - (raw % nb), shortLen = Math.floor(raw / nb);
  const div = rsDivisor(eccLen), blocks: number[][] = [];
  for (let i = 0, k = 0; i < nb; i++) {
    const dat = data.slice(k, k + shortLen - eccLen + (i < shortBlocks ? 0 : 1)); k += dat.length;
    const e = rsRemainder(dat, div); if (i < shortBlocks) dat.push(0); blocks.push(dat.concat(e));
  }
  const all: number[] = [];
  for (let i = 0; i < blocks[0]!.length; i++) blocks.forEach((blk, j) => { if (i !== shortLen - eccLen || j >= shortBlocks) all.push(blk[i]!); });

  // function patterns
  const size = version * 4 + 17;
  const m = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  const fn = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  const set = (x: number, y: number, dark: boolean) => { m[y]![x] = dark; fn[y]![x] = true; };
  for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  const finder = (cx: number, cy: number) => {
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const d = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy;
      if (x >= 0 && x < size && y >= 0 && y < size) set(x, y, d !== 2 && d !== 4);
    }
  };
  finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
  const align: number[] = [];
  if (version > 1) {
    const n = Math.floor(version / 7) + 2, step = version === 32 ? 26 : Math.ceil((version * 4 + 4) / (n * 2 - 2)) * 2;
    align.push(6); for (let p = size - 7; align.length < n; p -= step) align.splice(1, 0, p);
  }
  align.forEach((ax, i) => align.forEach((ay, j) => {
    if ((i === 0 && j === 0) || (i === 0 && j === align.length - 1) || (i === align.length - 1 && j === 0)) return;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  }));
  const formatBits = (mask: number) => {
    const d = (ECC_BITS[ecc] << 3) | mask; let rem = d;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    const b = ((d << 10) | rem) ^ 0x5412;
    for (let i = 0; i <= 5; i++) set(8, i, bit(b, i));
    set(8, 7, bit(b, 6)); set(8, 8, bit(b, 7)); set(7, 8, bit(b, 8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(b, i));
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(b, i));
    for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(b, i));
    set(8, size - 8, true);
  };
  formatBits(0);
  if (version >= 7) {
    let rem = version;
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    const b = (version << 12) | rem;
    for (let i = 0; i < 18; i++) { const c = bit(b, i), a = size - 11 + (i % 3), q = Math.floor(i / 3); set(a, q, c); set(q, a, c); }
  }
  // data modules
  for (let i = 0, right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
      const x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert;
      if (!fn[y]![x] && i < all.length * 8) { m[y]![x] = bit(all[i >>> 3]!, 7 - (i & 7)); i++; }
    }
  }
  // masks
  const mask = (k: number) => {
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const inv = [(x + y) % 2 === 0, y % 2 === 0, x % 3 === 0, (x + y) % 3 === 0, (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, ((x * y) % 2) + ((x * y) % 3) === 0, (((x * y) % 2) + ((x * y) % 3)) % 2 === 0, (((x + y) % 2) + ((x * y) % 3)) % 2 === 0][k]!;
      if (!fn[y]![x] && inv) m[y]![x] = !m[y]![x];
    }
  };
  const penalty = () => {
    let p = 0, dark = 0;
    const lines: string[] = [];
    for (let y = 0; y < size; y++) lines.push(m[y]!.map((v) => (v ? '1' : '0')).join(''));
    for (let x = 0; x < size; x++) lines.push(m.map((row) => (row[x] ? '1' : '0')).join(''));
    for (const l of lines) {
      for (const r of l.match(/0+|1+/g)!) if (r.length >= 5) p += 3 + r.length - 5;
      for (const pat of ['10111010000', '00001011101']) for (let i = l.indexOf(pat); i >= 0; i = l.indexOf(pat, i + 1)) p += 40;
    }
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      if (m[y]![x]) dark++;
      if (x < size - 1 && y < size - 1 && m[y]![x] === m[y]![x + 1] && m[y]![x] === m[y + 1]![x] && m[y]![x] === m[y + 1]![x + 1]) p += 3;
    }
    return p + (Math.ceil(Math.abs(dark * 20 - size * size * 10) / (size * size)) - 1) * 10;
  };
  let best = 0, bestP = Infinity;
  for (let k = 0; k < 8; k++) { mask(k); formatBits(k); const p = penalty(); if (p < bestP) { best = k; bestP = p; } mask(k); }
  mask(best); formatBits(best);
  return { size, version, modules: m };
}

export interface QrCodeProps {
  /** Text or URL to encode (UTF-8). */ value: string;
  /** Rendered size in px (square). Default 192. */ size?: number;
  /** Error correction: L 7%, M 15% (default), Q 25%, H 30%. */ ecc?: QrEcc;
  /** Quiet-zone width in modules. Scanners need at least 2 to 4. Default 3. */ margin?: number;
  /**
   * `theme` (default) draws with the Telegram text and surface colors, so it follows light and dark themes. Scanners cope best with dark-on-light;
   * use `classic` (black on white) for codes that must scan reliably in any theme.
   */
  tone?: 'theme' | 'classic';
  /** Accessible description, e.g. "QR code for the invite link". Default `QR code`. */ label?: string; className?: string;
}
/** QR code as an inline SVG, generated on the client with no dependencies. Renders nothing when the text is too long for a QR code. */
export function QrCode({ value, size = 192, ecc = 'M', margin = 3, tone = 'theme', label = 'QR code', className }: QrCodeProps) {
  const qr = useMemo(() => { try { return encodeQr(value, ecc); } catch { return null; } }, [value, ecc]);
  const path = useMemo(() => {
    if (!qr) return '';
    let d = '';
    qr.modules.forEach((row, y) => { for (let x = 0; x < qr.size; x++) { if (!row[x]) continue; let n = 1; while (row[x + n]) n++; d += `M${x + margin} ${y + margin}h${n}v1h-${n}z`; x += n - 1; } });
    return d;
  }, [qr, margin]);
  if (!qr) return null;
  const n = qr.size + margin * 2;
  return (
    <svg className={cx('tnu-qr', tone === 'classic' && 'tnu-qr--classic', className)} width={size} height={size} viewBox={`0 0 ${n} ${n}`} role="img" aria-label={label} shapeRendering="crispEdges">
      <rect className="tnu-qr__bg" width={n} height={n} /><path className="tnu-qr__fg" d={path} />
    </svg>
  );
}

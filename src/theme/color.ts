const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
const h2 = (n: number) => Math.round(clamp(n / 255) * 255).toString(16).padStart(2, '0');
const rgbHex = (r: number, g: number, b: number) => `#${h2(r)}${h2(g)}${h2(b)}`;

function parseNum(s: string, scale = 1): number {
  return s.endsWith('%') ? (parseFloat(s) / 100) * scale : parseFloat(s);
}
function args(input: string): string[] {
  const m = input.match(/\(([^)]*)\)/);
  if (!m || !m[1]) return [];
  return m[1].replace(/\s*\/\s*[^)]*$/, '').split(/[\s,]+/).filter(Boolean);
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0) * 255, f(8) * 255, f(4) * 255];
}

function oklchToRgb(L: number, C: number, hDeg: number): [number, number, number] {
  const h = (hDeg * Math.PI) / 180;
  const a = C * Math.cos(h), b = C * Math.sin(h);
  const l_ = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m_ = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s_ = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const lin = [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ];
  const enc = (x: number) => { const v = clamp(x); return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055); };
  return [enc(lin[0]!), enc(lin[1]!), enc(lin[2]!)];
}

/**
 * Telegram only accepts `#RRGGBB` for header/background/bottom bar colors.
 * Converts hex (3/6/8 digits), rgb(), hsl() and oklch() to that format.
 */
export function toHexColor(input: string): string | undefined {
  const v = input.trim().toLowerCase();
  let m = v.match(/^#([0-9a-f]{3})$/);
  if (m) return '#' + m[1]!.split('').map((c) => c + c).join('');
  m = v.match(/^#([0-9a-f]{6})(?:[0-9a-f]{2})?$/);
  if (m) return '#' + m[1];
  const a = args(v);
  if (v.startsWith('rgb') && a.length >= 3) return rgbHex(parseNum(a[0]!, 255), parseNum(a[1]!, 255), parseNum(a[2]!, 255));
  if (v.startsWith('hsl') && a.length >= 3) {
    const [r, g, b] = hslToRgb(parseFloat(a[0]!), parseNum(a[1]!, 1), parseNum(a[2]!, 1));
    return rgbHex(r, g, b);
  }
  if (v.startsWith('oklch') && a.length >= 3) {
    const [r, g, b] = oklchToRgb(parseNum(a[0]!, 1), parseNum(a[1]!, 0.4), parseFloat(a[2]!));
    return rgbHex(r, g, b);
  }
  return undefined;
}

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * ch[0]! + 0.7152 * ch[1]! + 0.0722 * ch[2]!;
}

/** WCAG contrast ratio of two `#RRGGBB` colors (1..21). */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

const hex2 = (n: number) => Math.round(clamp(n / 255) * 255).toString(16).padStart(2, '0');
function mixHex(a: string, b: string, p: number): string {
  const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
  const ch = (n: number) => [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
  const [ar, ag, ab] = ch(x), [br, bg, bb] = ch(y);
  return `#${hex2(ar + (br - ar) * p)}${hex2(ag + (bg - ag) * p)}${hex2(ab + (bb - ab) * p)}`;
}

/**
 * Nudges `fg` toward black or white (whichever the backgrounds allow) until it reaches `min` contrast on every
 * background in `bgs`. Returns `fg` untouched when it already passes, `undefined` when an input is not a color.
 */
export function ensureContrast(fg: string, bgs: string[], min = 4.5): string | undefined {
  const f = toHexColor(fg); const b = bgs.map(toHexColor);
  if (!f || b.some((x) => !x)) return undefined;
  const list = b as string[];
  if (list.every((x) => contrastRatio(f, x) >= min)) return f;
  const dark = list.reduce((s, x) => s + luminance(x), 0) / list.length > 0.4;
  const target = dark ? '#000000' : '#ffffff';
  for (let p = 0.02; p <= 1.0001; p += 0.02) { const c = mixHex(f, target, p); if (list.every((x) => contrastRatio(c, x) >= min)) return c; }
  return target;
}

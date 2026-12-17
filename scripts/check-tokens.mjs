// Every var(--tnu-*) used without a fallback must be defined in the default theme (styles.css), so it never silently drops outside the cabinet appearance.
import { readFileSync, readdirSync } from 'node:fs';
const base = readFileSync('src/tokens.css', 'utf8') + readFileSync('src/styles.css', 'utf8');
const cabinet = readFileSync('src/cabinet.css', 'utf8');
const defined = new Set([...base.matchAll(/(--tnu-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
const inline = new Set([...base.matchAll(/--tnu-[a-z0-9-]+/g)].map((m) => m[0]));
const cabinetDefined = new Set([...cabinet.matchAll(/(--tnu-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
const missing = new Set();
for (const [name, css] of [['styles.css', base], ['cabinet.css', cabinet]]) {
  for (const m of css.matchAll(/var\((--tnu-[a-z0-9-]+)\)/g)) if (!defined.has(m[1]) && !(name === 'cabinet.css' && cabinetDefined.has(m[1]))) missing.add(`${m[1]} (${name})`);
}
// Tokens set at runtime from TSX (inline style / CSSOM) are allowed.
const runtime = readdirSync('src/components').filter((f) => /\.tsx?$/.test(f) && !/\.test\./.test(f)).flatMap((f) => [...readFileSync(`src/components/${f}`, 'utf8').matchAll(/--tnu-[a-z0-9-]+/g)].map((m) => m[0]));
const bad = [...missing].filter((x) => !runtime.some((r) => x.startsWith(r + ' ')));
if (bad.length) { console.error('Tokens used without a fallback but not defined in the default theme:\n  ' + bad.join('\n  ')); process.exit(1); }
console.log('check-tokens: ok', inline.size, 'tokens');

// Hardcode lint: styles.css and cabinet.css take every metric and color from tokens.css.
const hard = [];
const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
const GLYPH_FS = new Set(['112', '192', '54', '46', '44', '64']); // decorative glyph sizes
for (const f of ['src/styles.css', 'src/cabinet.css']) {
  strip(readFileSync(f, 'utf8')).split('\n').forEach((line, i) => {
    const at = `${f}:${i + 1}`;
    for (const m of line.matchAll(/#([0-9a-fA-F]{3,8})\b/g)) if (!['fff', 'ffffff', '000', '000000'].includes(m[1].toLowerCase())) hard.push(`${at} hex ${m[0]}`);
    if (/\brgba?\(/.test(line)) hard.push(`${at} rgb/rgba`);
    if (/border-radius:[^;}]*\b\d+(\.\d+)?px/.test(line) && !/border-radius:[^;}]*var\(/.test(line)) hard.push(`${at} border-radius px`);
    if (/z-index:\s*-?\d+/.test(line)) hard.push(`${at} numeric z-index`);
    for (const m of line.matchAll(/font-size:\s*(\d+(?:\.\d+)?)px/g)) if (!GLYPH_FS.has(m[1])) hard.push(`${at} font-size ${m[1]}px`);
  });
}
if (hard.length) { console.error('Hardcode outside tokens.css:\n  ' + hard.slice(0, 40).join('\n  ')); process.exit(1); }
console.log('check-tokens: no hardcode in styles.css/cabinet.css');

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

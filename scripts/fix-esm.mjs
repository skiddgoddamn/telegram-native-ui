// tsc keeps extensionless relative specifiers ("./icons", "../hooks"), which Node ESM and vitest-without-inline cannot resolve.
// Rewrite them in dist/**/*.js and *.d.ts to explicit files ("./icons.js") or directories ("../hooks/index.js").
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';

const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const RE = /(\b(?:from|import)\s*\(?\s*)(['"])(\.{1,2}\/[^'"]*)\2/g;
let changed = 0;
for (const file of walk('dist').filter((f) => /\.(js|d\.ts)$/.test(f))) {
  const src = readFileSync(file, 'utf8');
  const out = src.replace(RE, (m, pre, q, spec) => {
    if (/\.(js|css|json|mjs)$/.test(spec)) return m;
    const base = resolve(dirname(file), spec);
    const ext = file.endsWith('.d.ts') ? '.d.ts' : '.js';
    let next;
    if (existsSync(base + ext)) next = spec + '.js';
    else if (existsSync(join(base, 'index' + ext))) next = spec.replace(/\/$/, '') + '/index.js';
    else return m;
    return `${pre}${q}${next}${q}`;
  });
  if (out !== src) { writeFileSync(file, out); changed++; }
}
process.stderr.write(`fix-esm: rewrote relative imports in ${changed} files
`); // stderr: `npm pack --json` output must stay clean

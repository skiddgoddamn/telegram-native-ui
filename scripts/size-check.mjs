// Bundles each public entry with Vite (react/lottie external, minified) and compares gzip size to the budget from SPEC section 10.
import { build } from 'vite';
import { gzipSync } from 'node:zlib';
import { readFileSync } from 'node:fs';

const budgets = [
  { name: 'core (components + theme), JS', entry: 'dist/index.js', max: 62.5 },
  { name: 'hooks, JS', entry: 'dist/hooks/index.js', max: 6 },
  { name: 'data (charts, table, stats), JS', entry: 'dist/data/index.js', max: 15 },
  { name: 'qr (QrCode, encodeQr), JS', entry: 'dist/qr/index.js', max: 5 },
  { name: 'camera (CameraCapture), JS', entry: 'dist/camera/index.js', max: 12 },
  { name: 'barcode (excl. @zxing/library), JS', entry: 'dist/barcode/index.js', max: 10 },
  { name: 'sticker (excl. lottie-web), JS', entry: 'dist/sticker/index.js', max: 3 },
];
let failed = false;
for (const b of budgets) {
  const out = await build({
    logLevel: 'silent', configFile: false,
    build: { write: false, minify: true, lib: { entry: b.entry, formats: ['es'], fileName: 'o' }, rollupOptions: { external: [/^react($|\/)/, /^react-dom($|\/)/, /^lottie-web/, /^@zxing\//] } },
  });
  const chunks = (Array.isArray(out) ? out : [out]).flatMap((o) => o.output).filter((c) => c.type === 'chunk');
  const bytes = chunks.reduce((n, c) => n + gzipSync(c.code).length, 0);
  const kb = bytes / 1024;
  const ok = kb <= b.max; failed ||= !ok;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${b.name}: ${kb.toFixed(2)} kB gz (budget ${b.max} kB)`);
}
const css = gzipSync(readFileSync('dist/styles.css')).length / 1024;
console.log(`INFO styles.css: ${css.toFixed(2)} kB gz`);
process.exit(failed ? 1 : 0);

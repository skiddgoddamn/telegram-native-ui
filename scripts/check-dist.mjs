// Smoke test of the published layout: every public entry must import in plain Node ESM (no bundler, no vitest inline).
const entries = ['index', 'hooks/index', 'data/index', 'server/index', 'server/csp', 'sticker/index', 'qr/index', 'camera/index', 'barcode/index'];
for (const e of entries) {
  const m = await import(new URL(`../dist/${e}.js`, import.meta.url));
  if (!Object.keys(m).length) throw new Error(`dist/${e}.js has no exports`);
}
console.log(`check-dist: ${entries.length} entries import in Node ESM`);

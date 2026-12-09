// End-to-end check of the published artifacts: pack both packages, scaffold a fresh app from the packed CLI,
// install the packed library, build it and run its strict-CSP Playwright suite. Nothing is published.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const work = mkdtempSync(join(tmpdir(), 'tnu-cli-'));
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const run = (cmd, args, cwd, env = {}) => {
  console.log(`\n$ ${cmd} ${args.join(' ')}   (${cwd})`);
  const r = spawnSync(cmd, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32', env: { ...process.env, ...env } });
  if (r.status !== 0) { console.error(`FAILED: ${cmd} ${args.join(' ')}`); process.exit(r.status ?? 1); }
};
const pack = (dir) => {
  const out = execFileSync(npm, ['pack', '--pack-destination', work, '--json'], { cwd: dir, shell: process.platform === 'win32', encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
  return join(work, JSON.parse(out)[0].filename);
};

const libTgz = pack(root);
const cliTgz = pack(join(root, 'create-telegram-native-ui'));
console.log({ libTgz, cliTgz });

// 1. Install the CLI from its tarball into an isolated dir and run its bin, exactly as `npm create` would.
const tool = join(work, 'tool');
run(npm, ['init', '-y', '--prefix', tool], work);
run(npm, ['install', '--prefix', tool, '--no-audit', '--no-fund', cliTgz], work);
const bin = join(tool, 'node_modules', 'create-telegram-native-ui', 'bin.mjs');
run('node', [bin, 'my-app'], work);

const app = join(work, 'my-app');
for (const f of ['.gitignore', '.env.example', 'proxy.ts', 'app/layout.tsx', 'e2e/csp.spec.ts']) if (!existsSync(join(app, f))) { console.error(`scaffold is missing ${f}`); process.exit(1); }
for (const f of ['.next', 'node_modules', 'test-results']) if (existsSync(join(app, f))) { console.error(`scaffold leaked ${f}`); process.exit(1); }
const pkg = JSON.parse(readFileSync(join(app, 'package.json'), 'utf8'));
if (pkg.name !== 'my-app' || !/^\^\d/.test(pkg.dependencies['telegram-native-ui'])) { console.error('package.json not rewritten', pkg); process.exit(1); }

// 2. The library is not on the registry yet: point the scaffold at the packed tarball instead.
pkg.dependencies['telegram-native-ui'] = `file:${libTgz.split(String.fromCharCode(92)).join('/')}`;
writeFileSync(join(app, 'package.json'), JSON.stringify(pkg, null, 2));
run(npm, ['install', '--no-audit', '--no-fund'], app);
run(npm, ['run', 'typecheck'], app);
// 3. Production build + Playwright under the strict nonce CSP (the config starts `next build && next start`).
run(npm, ['run', 'e2e'], app);

console.log('\nCLI scaffold e2e passed');
if (!process.env.KEEP) rmSync(work, { recursive: true, force: true }); else console.log(`kept ${work}`);

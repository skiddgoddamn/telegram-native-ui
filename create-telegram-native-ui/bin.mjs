#!/usr/bin/env node
import { cpSync, existsSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const target = process.argv[2];
if (!target || target.startsWith('-')) { console.error('Usage: npm create telegram-native-ui <project-dir>'); process.exit(1); }
const dest = resolve(process.cwd(), target);
if (existsSync(dest) && readdirSync(dest).length) { console.error(`Directory ${dest} is not empty.`); process.exit(1); }

const skip = new Set(['node_modules', '.next', 'test-results', 'package-lock.json', 'tsconfig.tsbuildinfo', 'next-env.d.ts']);
cpSync(join(here, 'template'), dest, { recursive: true, filter: (src) => !skip.has(basename(src)) });
if (existsSync(join(dest, 'gitignore'))) renameSync(join(dest, 'gitignore'), join(dest, '.gitignore'));

// Versioned in lockstep with the library (changesets `fixed` group), so this package's own version is the lib range.
// Versioned in lockstep with the library (changesets `fixed` group): this package's own version is the lib range.
const libVersion = JSON.parse(readFileSync(join(here, 'package.json'), 'utf8').toString().replace(/^\uFEFF/, '')).version ?? '0.1.0';
const pkgPath = join(dest, 'package.json');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
pkg.name = basename(dest).toLowerCase().replace(/[^a-z0-9-_]/g, '-');
pkg.dependencies['telegram-native-ui'] = `^${libVersion}`;
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');

console.log(`\nCreated ${pkg.name} in ${dest}\n\n  cd ${target}\n  npm install\n  cp .env.example .env.local   # set BOT_TOKEN\n  npm run dev\n`);

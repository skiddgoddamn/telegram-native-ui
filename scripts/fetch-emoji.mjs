// Dev-only: downloads a sticker set's .tgs files to .fetched/<set>/<index>.tgs for Storybook/screenshots. Output is git-ignored.
// Usage: BOT_TOKEN=... node scripts/fetch-emoji.mjs [SetName]   (or BOT_TOKEN_FILE=path)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const set = process.argv[2] ?? 'RestrictedEmoji';
const token = process.env.BOT_TOKEN ?? (process.env.BOT_TOKEN_FILE ? readFileSync(process.env.BOT_TOKEN_FILE, 'utf8').trim() : '');
if (!token) { console.error('Set BOT_TOKEN or BOT_TOKEN_FILE'); process.exit(1); }
const api = async (m, p) => {
  for (let i = 0; i < 4; i++) {
    try { const r = await fetch(`https://api.telegram.org/bot${token}/${m}?${new URLSearchParams(p)}`); const j = await r.json(); if (j.ok) return j.result; throw new Error(j.description); }
    catch (e) { if (i === 3) throw new Error(String(e.message).replaceAll(token, '***')); await new Promise((r) => setTimeout(r, 800 * (i + 1))); }
  }
};
const info = await api('getStickerSet', { name: set });
mkdirSync(`.fetched/${set}`, { recursive: true });
let n = 0;
for (const [i, s] of info.stickers.entries()) {
  const f = await api('getFile', { file_id: s.file_id });
  const r = await fetch(`https://api.telegram.org/file/bot${token}/${f.file_path}`);
  writeFileSync(`.fetched/${set}/${i}.${f.file_path.split('.').pop()}`, Buffer.from(await r.arrayBuffer())); n++;
}
console.log(`saved ${n} files to .fetched/${set}`);

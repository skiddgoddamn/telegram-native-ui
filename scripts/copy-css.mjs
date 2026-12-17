import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
mkdirSync('dist', { recursive: true });
// tokens.css (single token source) + styles.css (native Telegram look) + cabinet.css (opt-in appearance="cabinet"), one static sheet (soft.css is gone since 0.53).
writeFileSync('dist/styles.css', readFileSync('src/tokens.css', 'utf8') + '\n' + readFileSync('src/styles.css', 'utf8') + '\n' + readFileSync('src/cabinet.css', 'utf8'));

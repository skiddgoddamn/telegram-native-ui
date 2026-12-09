import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
mkdirSync('dist', { recursive: true });
// styles.css (native Telegram look) + cabinet.css (opt-in appearance="cabinet"), one static sheet.
writeFileSync('dist/styles.css', readFileSync('src/styles.css', 'utf8') + '\n' + readFileSync('src/cabinet.css', 'utf8'));

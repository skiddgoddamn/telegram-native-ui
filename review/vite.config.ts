import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const FILE = process.env.REVIEW_CHOICES_FILE ?? new URL('./choices.json', import.meta.url).pathname;
const read = (): unknown[] => { try { const v = JSON.parse(fs.readFileSync(FILE, 'utf8')); return Array.isArray(v) ? v : []; } catch { return []; } };

function choices(): Plugin {
  return {
    name: 'tnui-review-choices',
    configureServer(server) {
      server.middlewares.use('/api/choices', (req, res) => {
        res.setHeader('content-type', 'application/json');
        res.end(JSON.stringify(read()));
      });
      server.middlewares.use('/api/choice', (req, res) => {
        if (req.method !== 'POST') { res.statusCode = 405; res.end('{"error":"POST only"}'); return; }
        let body = '';
        req.on('data', (c) => { body += c; if (body.length > 20000) req.destroy(); });
        req.on('end', () => {
          try {
            const { component, choice, comment } = JSON.parse(body);
            if (typeof component !== 'string' || !['A', 'B', 'C'].includes(choice)) throw new Error('bad input');
            const list = (read() as { component: string }[]).filter((x) => x.component !== component);
            list.push({ component, choice, comment: typeof comment === 'string' ? comment.slice(0, 2000) : '', ts: new Date().toISOString() } as never);
            fs.mkdirSync(path.dirname(FILE), { recursive: true });
            fs.writeFileSync(FILE, JSON.stringify(list, null, 2));
            res.setHeader('content-type', 'application/json'); res.end('{"ok":true}');
          } catch (e) { res.statusCode = 400; res.end(JSON.stringify({ error: String(e) })); }
        });
      });
    },
  };
}

export default defineConfig({
  root: import.meta.dirname,
  plugins: [react(), choices()],
  server: { port: 5180, host: 'localhost', strictPort: true },
});

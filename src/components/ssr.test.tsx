import { it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { TelegramScript } from './TelegramScript';
it('TelegramScript carries the nonce', () => {
  expect(renderToString(<TelegramScript nonce="abc" />)).toContain('nonce="abc"');
});

import { describe, it, expect, vi } from 'vitest';
import { applyBarColors } from './apply';
import type { TelegramWebApp } from '../hooks/webapp';

describe('applyBarColors', () => {
  it('paints html/body with the background color and guards by version', () => {
    const app = { isVersionAtLeast: (v: string) => v !== '7.10', setHeaderColor: vi.fn(), setBackgroundColor: vi.fn(), setBottomBarColor: vi.fn() } as unknown as TelegramWebApp;
    applyBarColors(app, { header: '#111111', background: '#222222', bottom: '#333333' });
    expect(app.setBackgroundColor).toHaveBeenCalledWith('#222222');
    expect(app.setBottomBarColor).not.toHaveBeenCalled();
    expect(document.documentElement.style.backgroundColor).toBe('rgb(34, 34, 34)');
    expect(document.body.style.backgroundColor).toBe('rgb(34, 34, 34)');
  });
});

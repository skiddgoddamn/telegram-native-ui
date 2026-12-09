import { describe, it, expect } from 'vitest';
import { syncTelegramTheme } from './apply';
import { mockTelegramEnv } from '../hooks/mock';

describe('syncTelegramTheme', () => {
  it('mirrors theme and safe area onto the document root and follows themeChanged', () => {
    const app = mockTelegramEnv({ platform: 'ios', safeArea: { top: 47, bottom: 34 } });
    const stop = syncTelegramTheme();
    const root = document.documentElement;
    expect(root.style.getPropertyValue('--tg-bg')).toBe('#ffffff');
    expect(root.style.getPropertyValue('--tg-safe-top')).toBe('47px');
    expect(root.dataset.platform).toBe('ios');
    app.setTheme('dark');
    expect(root.style.getPropertyValue('--tg-bg')).toBe('#17212b');
    stop();
    app.setTheme('light');
    expect(root.style.getPropertyValue('--tg-bg')).toBe('#17212b');
    root.removeAttribute('style'); root.removeAttribute('data-platform'); root.removeAttribute('data-scheme');
  });
  it('writes to a custom target with overrides', () => {
    mockTelegramEnv();
    const el = document.createElement('div');
    syncTelegramTheme({ target: el, overrides: { link_color: '#123456' } })();
    expect(el.style.getPropertyValue('--tg-link')).toBe('#123456');
  });
});

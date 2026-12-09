import { describe, it, expect } from 'vitest';
import { applyTheme, syncTelegramTheme, themeContrastWarnings } from './apply';
import { contrastRatio } from './color';
import { mockTelegramEnv } from '../hooks/mock';

describe('applyTheme', () => {
  it('sets --tg-* variables through the CSSOM and platform/scheme attributes', () => {
    const app = mockTelegramEnv({ platform: 'android', colorScheme: 'dark' });
    const el = document.createElement('div');
    applyTheme(app, el);
    expect(el.style.getPropertyValue('--tg-bg')).toBe('#17212b');
    expect(el.dataset.platform).toBe('android');
    expect(el.dataset.scheme).toBe('dark');
  });
  it('outside Telegram (no initData) leaves the scheme to prefers-color-scheme, and a forced scheme wins', () => {
    const app = mockTelegramEnv({ colorScheme: 'light' });
    app.initData = ''; app.platform = 'unknown';
    const el = document.createElement('div'); el.dataset.scheme = 'dark';
    applyTheme(app, el);
    expect(el.dataset.scheme).toBeUndefined();
    const cleanup = syncTelegramTheme({ target: el, scheme: 'dark' });
    expect(el.dataset.scheme).toBe('dark'); cleanup();
  });
  it('applies Telegram colors verbatim by default (no contrast nudging) and nudges only when opted in', () => {
    const app = mockTelegramEnv({ colorScheme: 'dark' });
    const def = document.createElement('div'); applyTheme(app, def);
    expect(def.style.getPropertyValue('--tg-button')).toBe('#5288c1');
    expect(def.style.getPropertyValue('--tg-hint')).toBe(app.themeParams.hint_color);
    const fixed = document.createElement('div'); applyTheme(app, fixed, { ensureContrast: true });
    expect(contrastRatio(fixed.style.getPropertyValue('--tg-button'), '#ffffff')).toBeGreaterThanOrEqual(4.5);
  });
  it('maps safe areas to px variables', () => {
    const app = mockTelegramEnv({ safeArea: { top: 47, bottom: 34 } });
    const el = document.createElement('div');
    applyTheme(app, el);
    expect(el.style.getPropertyValue('--tg-safe-top')).toBe('47px');
    expect(el.style.getPropertyValue('--tg-safe-bottom')).toBe('34px');
  });
  it('normalises unknown platforms to web', () => {
    const app = mockTelegramEnv({ platform: 'macos' });
    const el = document.createElement('div');
    applyTheme(app, el);
    expect(el.dataset.platform).toBe('tdesktop');
  });
});

describe('themeContrastWarnings', () => {
  it('flags low contrast text/bg', () => {
    expect(themeContrastWarnings({ bg_color: '#ffffff', text_color: '#eeeeee' }).length).toBe(1);
    expect(themeContrastWarnings({ bg_color: '#ffffff', text_color: '#000000' })).toEqual([]);
  });
});

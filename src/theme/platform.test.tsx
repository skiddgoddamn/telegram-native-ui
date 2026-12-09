import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import { AppRoot } from '../index';
import { mockTelegramEnv } from '../hooks/mock';

/** Values from docs/AUDIT-telegram-style.md: iOS ItemListUI (group radius 11, row 44, 17pt, separator inset 16/59), Android Cells (row 50dp, 16sp, 21dp insets, flat sections). */
const css = readFileSync('src/styles.css', 'utf8').replace(/\r\n/g, '\n');
/** All rule bodies for exactly this selector (palette block and metrics block), joined. */
const block = (sel: string) => {
  const out: string[] = []; let i = css.indexOf(`${sel} {`);
  while (i >= 0) { out.push(css.slice(i, css.indexOf('\n}', i))); i = css.indexOf(`${sel} {`, i + 1); }
  if (!out.length) throw new Error(`no block ${sel}`);
  return out.join('\n');
};
const tok = (b: string, name: string) => new RegExp(`${name}:\\s*([^;]+);`).exec(b)?.[1]?.trim();

describe('iOS and Android styles really differ (docs/AUDIT-telegram-style.md)', () => {
  const ios = block('.tnu-root[data-platform="ios"]\n'.trim()), android = block('.tnu-root[data-platform="android"]');
  it('list metrics: row height, title size, separator insets, section radius', () => {
    expect(tok(ios, '--tnu-cell-h')).toBe('44px'); expect(tok(android, '--tnu-cell-h')).toBe('50px');
    expect(tok(ios, '--tnu-cell-title')).toBe('17px'); expect(tok(android, '--tnu-cell-title')).toBeUndefined();
    expect(tok(android, '--tnu-sep-inset')).toBe('21px'); expect(tok(android, '--tnu-cell-px')).toBe('21px');
    expect(tok(ios, '--tnu-r-section')).toBe('var(--tnui-radius, var(--tnu-radius, 11px))'); expect(tok(android, '--tnu-r-section')).toBe('0px');
  });
  it('buttons, bubbles, weights and fonts differ', () => {
    expect(tok(ios, '--tnu-r-btn')).toContain('12px'); expect(tok(android, '--tnu-r-btn')).toContain('8px');
    expect(tok(ios, '--tnu-r-bubble')).toBe('17px'); expect(tok(android, '--tnu-r-bubble')).toBe('18px');
    expect(tok(android, '--tnu-w-strong')).toBe('500'); expect(tok(ios, '--tnu-font')).toMatch(/SF Pro/); expect(tok(android, '--tnu-font')).toMatch(/Roboto/);
  });
  it('Android switch, checkbox, buttons, section headers and navigation have their own rules', () => {
    for (const sel of ['.tnu-switch__track', '.tnu-check__box', '.tnu-btn', '.tnu-section__header', '.tnu-cell__chevron', '.tnu-cellicon', '.tnu-sidebar__item', '.tnu-pop', '.tnu-menu__item'])
      expect(css, sel).toContain(`.tnu-root[data-platform="android"] ${sel}`);
    expect(css).toContain('.tnu-root[data-platform="ios"] .tnu-shell__side');
  });
});

describe('platform switch applies the styles', () => {
  it('AppRoot platform prop and the mock WebApp both set data-platform, with the Android palette keyed to it', () => {
    const { unmount } = render(<AppRoot platform="android" data-testid="a">x</AppRoot>);
    expect(screen.getByTestId('a').dataset.platform).toBe('android'); unmount();
    mockTelegramEnv({ platform: 'ios' });
    render(<AppRoot data-testid="b">x</AppRoot>);
    expect(screen.getByTestId('b').dataset.platform).toBe('ios');
    expect(css).toContain('.tnu-root[data-platform="android"] {\n    --tg-bg: #ffffff; --tg-text: #1a1d21');
  });
  it('mock platform names map to the visual families (macos -> tdesktop)', () => {
    mockTelegramEnv({ platform: 'macos' });
    render(<AppRoot data-testid="c">x</AppRoot>);
    expect(screen.getByTestId('c').dataset.platform).toBe('tdesktop');
  });
});

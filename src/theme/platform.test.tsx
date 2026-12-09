import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import { AppRoot } from '../index';
import { mockTelegramEnv } from '../hooks/mock';

/** The default look is Telegram's BotFather Mini App on every platform (docs/REFERENCE-botfather.md): metrics are shared, colors come from themeParams. */
const css = readFileSync('src/styles.css', 'utf8').replace(/\r\n/g, '\n');
/** All rule bodies for exactly this selector (palette block and metrics block), joined. */
const block = (sel: string) => {
  const out: string[] = []; let i = css.indexOf(`${sel} {`);
  while (i >= 0) { out.push(css.slice(i, css.indexOf('\n}', i))); i = css.indexOf(`${sel} {`, i + 1); }
  if (!out.length) throw new Error(`no block ${sel}`);
  return out.join('\n');
};
const tok = (b: string, name: string) => new RegExp(`${name}:\\s*([^;]+);`).exec(b)?.[1]?.trim();

describe('BotFather metrics are shared, platform-aware bits remain (docs/REFERENCE-botfather.md)', () => {
  const root = block('.tnu-root'), ios = block('.tnu-root[data-platform="ios"]'), android = block('.tnu-root[data-platform="android"]');
  it('list metrics: row 42, 14px title, 8px group radius, 1px gap separator', () => {
    expect(tok(root, '--tnu-cell-h')).toBe('42px'); expect(tok(root, '--tnu-cell-title')).toBe('14px'); expect(tok(root, '--tnu-gap')).toBe('1px');
    expect(tok(root, '--tnu-r-section')).toBe('var(--tnui-radius, var(--tnu-radius, 8px))');
    expect(tok(ios, '--tnu-cell-h')).toBeUndefined(); expect(tok(android, '--tnu-cell-h')).toBeUndefined();
  });
  it('only the font family follows the platform', () => {
    expect(tok(ios, '--tnu-font')).toMatch(/SF Pro/); expect(tok(android, '--tnu-font')).toMatch(/Roboto/);
  });
  it('Android navigation, menus and composer layout keep their own rules', () => {
    for (const sel of ['.tnu-sidebar__item', '.tnu-pop', '.tnu-menu__item', '.tnu-pagehead', '.tnu-composer'])
      expect(css, sel).toContain(`.tnu-root[data-platform="android"] ${sel}`);
    expect(css).toContain('.tnu-root[data-platform="ios"] .tnu-shell__side');
  });
});

describe('platform switch applies the styles', () => {
  it('AppRoot platform prop and the mock WebApp both set data-platform, with the platform font keyed to it', () => {
    const { unmount } = render(<AppRoot platform="android" data-testid="a">x</AppRoot>);
    expect(screen.getByTestId('a').dataset.platform).toBe('android'); unmount();
    mockTelegramEnv({ platform: 'ios' });
    render(<AppRoot data-testid="b">x</AppRoot>);
    expect(screen.getByTestId('b').dataset.platform).toBe('ios');
    expect(css).toContain('.tnu-root[data-platform="android"] { --tnu-font: Roboto');
  });
  it('mock platform names map to the visual families (macos -> tdesktop)', () => {
    mockTelegramEnv({ platform: 'macos' });
    render(<AppRoot data-testid="c">x</AppRoot>);
    expect(screen.getByTestId('c').dataset.platform).toBe('tdesktop');
  });
});

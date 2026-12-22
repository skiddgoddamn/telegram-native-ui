import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import { AppRoot } from '../index';
import { mockTelegramEnv } from '../hooks/mock';

/** One iOS-like look on every platform (docs/unify/spec.md): metrics live in tokens.css, no data-platform selectors in any stylesheet. */
const read = (f: string) => readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const tokens = read('src/tokens.css'), styles = read('src/styles.css'), cabinet = read('src/cabinet.css');
const block = (css: string, sel: string) => { const i = css.indexOf(`${sel} {`); if (i < 0) throw new Error(`no block ${sel}`); return css.slice(i, css.indexOf('\n}', i)); };
const tok = (b: string, name: string) => new RegExp(`${name}:\\s*([^;]+);`).exec(b)?.[1]?.trim();

describe('token metrics, no platform branching in CSS', () => {
  it('mobile list metrics: row 46, 17px body, 12px cell radius (overridable via --tnu-radius)', () => {
    const root = block(tokens, '.tnu-root');
    expect(tok(root, '--tnu-h-cell')).toBe('46px'); expect(tok(root, '--tnu-fs-body')).toBe('17px'); expect(tok(root, '--tnu-gap')).toBe('1px');
    expect(tok(root, '--tnu-radius-cell')).toBe('var(--tnui-radius, var(--tnu-radius, 12px))');
  });
  it('cabinet appearance only overrides token values (Web A: row 52, 16px body)', () => {
    const cab = block(tokens, '.tnu-root[data-appearance="cabinet"]');
    expect(tok(cab, '--tnu-h-cell')).toBe('52px'); expect(tok(cab, '--tnu-fs-body')).toBe('16px'); expect(tok(cab, '--tnu-font')).toMatch(/^Roboto/);
  });
  it('deprecated token aliases resolve to the new scale', () => {
    const root = block(tokens, '.tnu-root');
    expect(tok(root, '--tnu-r-section')).toBe('var(--tnu-radius-cell)'); expect(tok(root, '--tnu-h-m')).toBe('var(--tnu-h-ctl-m)'); expect(tok(root, '--tnu-ease-menu')).toBe('var(--tnu-ease)');
  });
  it('no stylesheet branches on data-platform or data-appearance for metrics', () => {
    for (const css of [styles]) expect(css).not.toMatch(/data-platform/);
    expect(styles).not.toMatch(/data-appearance="cabinet"/);
    expect(cabinet).not.toMatch(/data-platform/);
  });
});

describe('platform attribute stays available to consumers', () => {
  it('AppRoot platform prop and the mock WebApp both set data-platform', () => {
    const { unmount } = render(<AppRoot platform="android" data-testid="a">x</AppRoot>);
    expect(screen.getByTestId('a').dataset.platform).toBe('android'); unmount();
    mockTelegramEnv({ platform: 'ios' });
    render(<AppRoot data-testid="b">x</AppRoot>);
    expect(screen.getByTestId('b').dataset.platform).toBe('ios');
  });
  it('mock platform names map to the visual families (macos -> tdesktop)', () => {
    mockTelegramEnv({ platform: 'macos' });
    render(<AppRoot data-testid="c">x</AppRoot>);
    expect(screen.getByTestId('c').dataset.platform).toBe('tdesktop');
  });
});

it('plain ListboxSelect trigger can shrink below a long option label', () => {
  expect(styles).toMatch(/\.tnu-lb--plain \.tnu-lb__trigger \{[^}]*min-width: 0; max-width: 100%/);
});

describe('popover surface survives minifiers', () => {
  it('writes -webkit-backdrop-filter before backdrop-filter (lightningcss drops the standard one otherwise)', () => {
    expect(styles).not.toMatch(/(?<![-\w])backdrop-filter:[^;{}]+;\s*-webkit-backdrop-filter/);
  });
  it('keeps the menu popover background opaque', () => {
    expect(styles.match(/^\.tnu-pop \{.*$/m)?.[0]).toContain('background: var(--tg-section-bg);');
  });
});

import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { AppRoot, Button, FilePicker, Section } from '../index';
import { contrastRatio } from '../theme/color';

const css = readFileSync('src/styles.css', 'utf8');
const rule = (sel: string) => css.split('\n').filter((l) => l.includes(sel)).join('\n');

describe('round 3', () => {
  it('stretched buttons in a padded Section use the inset width, not 100%', () => {
    const r = rule('.tnu-section--padded > .tnu-section__body > :is(.tnu-btn--stretched');
    expect(r).toContain('.tnu-filepick--stretched');
    expect(r).toMatch(/width: auto/);
    expect(r).toMatch(/align-self: stretch/);
    const { container } = render(<AppRoot><Section padded><Button stretched>A</Button><FilePicker stretched onFiles={() => {}}>P</FilePicker></Section></AppRoot>);
    expect(container.querySelector('.tnu-section--padded > .tnu-section__body > .tnu-section__row > .tnu-btn--stretched')).toBeTruthy();
    expect(container.querySelector('.tnu-section--padded > .tnu-section__body > .tnu-filepick--stretched')).toBeTruthy();
  });

  // Resolve the deck icon colors the way the CSS does: color-mix(srgb, accent p%, text).
  const mix = (a: string, b: string, p: number) => {
    const c = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const x = c(a), y = c(b);
    return '#' + x.map((v, i) => Math.round(v * p + y[i]! * (1 - p)).toString(16).padStart(2, '0')).join('');
  };
  const pct = (sel: string) => Number(/color-mix\(in srgb, var\(--[\w-]+\) (\d+)%, var\(--tg-text\)\)/.exec(rule(sel))?.[1]) / 100;
  const like = pct('.tnu-deck__btn--like'), skip = pct('.tnu-deck__btn--skip');
  const palettes = {
    light: { bg: '#ffffff', text: '#10161c', green: '#1d6d31', destructive: '#d63c31' },
    dark: { bg: '#212a33', text: '#ffffff', green: '#7ed176', destructive: '#f88277' },
    'dark, Telegram-native red': { bg: '#212a33', text: '#ffffff', green: '#1d6d31', destructive: '#ec3942' },
  };
  for (const [name, p] of Object.entries(palettes)) {
    it(`deck like/skip icons keep >= 3:1 on the button surface (${name})`, () => {
      expect(like).toBeGreaterThan(0); expect(skip).toBeGreaterThan(0);
      expect(contrastRatio(mix(p.green, p.text, like), p.bg)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(mix(p.destructive, p.text, skip), p.bg)).toBeGreaterThanOrEqual(3);
    });
  }
});

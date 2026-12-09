import { describe, it, expect } from 'vitest';
import { toHexColor, contrastRatio } from './color';

describe('toHexColor', () => {
  it('passes #RRGGBB through lowercase-normalised', () => { expect(toHexColor('#AABBCC')).toBe('#aabbcc'); });
  it('expands #RGB', () => { expect(toHexColor('#abc')).toBe('#aabbcc'); });
  it('drops alpha from #RRGGBBAA', () => { expect(toHexColor('#11223344')).toBe('#112233'); });
  it('converts rgb()', () => { expect(toHexColor('rgb(255, 0, 128)')).toBe('#ff0080'); });
  it('converts rgb() space syntax', () => { expect(toHexColor('rgb(0 255 0)')).toBe('#00ff00'); });
  it('converts hsl()', () => { expect(toHexColor('hsl(0 100% 50%)')).toBe('#ff0000'); });
  it('converts oklch()', () => {
    expect(toHexColor('oklch(1 0 0)')).toBe('#ffffff');
    expect(toHexColor('oklch(0 0 0)')).toBe('#000000');
    expect(toHexColor('oklch(0.628 0.2577 29.23)')).toBe('#ff0000');
  });
  it('returns undefined for garbage', () => { expect(toHexColor('banana')).toBeUndefined(); });
});

describe('contrastRatio', () => {
  it('is 21 for black on white', () => { expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 0); });
  it('is 1 for identical colors', () => { expect(contrastRatio('#336699', '#336699')).toBeCloseTo(1, 5); });
});

import { ensureContrast as _ec } from './color';
describe('ensureContrast', () => {
  it('leaves passing colors alone and fixes failing ones', () => {
    expect(_ec('#000000', ['#ffffff'])).toBe('#000000');
    const fixed = _ec('#8e8e93', ['#ffffff', '#f2f2f7'])!;
    expect(contrastRatio(fixed, '#f2f2f7')).toBeGreaterThanOrEqual(4.5);
  });
  it('lightens on dark surfaces and rejects non-colors', () => {
    const fixed = _ec('#708499', ['#17212b'])!;
    expect(contrastRatio(fixed, '#17212b')).toBeGreaterThanOrEqual(4.5);
    expect(_ec('nope', ['#fff'])).toBeUndefined();
  });
});

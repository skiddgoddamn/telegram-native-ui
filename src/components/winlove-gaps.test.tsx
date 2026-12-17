import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AppRoot, EmptyState, ErrorState, Placeholder } from '../index';

const css = readFileSync('src/styles.css', 'utf8');
const rule = (sel: string) => css.split('\n').filter((l) => l.includes(sel)).join('\n');

describe('Placeholder fill', () => {
  it('is top-aligned by default and centred with fill (EmptyState, ErrorState, Placeholder)', () => {
    render(<AppRoot><EmptyState title="e" /><ErrorState title="x" fill /><Placeholder title="p" fill /></AppRoot>);
    expect(screen.getByText('e').parentElement!.className).not.toContain('--fill');
    expect(screen.getByText('x').parentElement!.className).toContain('tnu-placeholder--fill');
    expect(screen.getByText('p').parentElement!.className).toContain('tnu-placeholder--fill');
    expect(rule('.tnu-placeholder--fill')).toMatch(/justify-content: center/);
  });
});

describe('CSS gaps', () => {
  it('gaps stacked Section buttons', () => expect(rule('.tnu-section__body > .tnu-btn + .tnu-btn')).toContain('margin-top: 8px'));
  it('spaces the stat grid from the sibling above', () => expect(rule('.tnu-seg + .tnu-statgrid')).toContain('margin-top: 12px'));
  it('insets fields and chip groups in a Section by the cell padding', () => expect(rule('.tnu-section__body > :is(.tnu-field')).toContain('var(--tnu-cell-px)'));
  it('deck buttons use a neutral surface and text-safe colours, not raw red/green on the accent fill', () => {
    const r = rule('.tnu-deck__btn');
    expect(r).toContain('var(--tg-section-bg)');
    expect(r).toContain('var(--tnu-destructive-text)');
    expect(r).not.toContain('#ff3b30; }\n.tnu-deck__btn--skip');
  });
});

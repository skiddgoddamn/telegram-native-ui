import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AppRoot, Button, DateWheels, FilePicker, PhotoGridEditor, Section } from '../index';

const css = readFileSync('src/styles.css', 'utf8');
const rule = (sel: string) => css.split('\n').filter((l) => l.includes(sel)).join('\n');

describe('round 2', () => {
  it('padded Section buttons are excluded from padding and inset by margin', () => {
    expect(rule('.tnu-section--padded > .tnu-section__body > :not(')).toContain('.tnu-btn');
    expect(rule('.tnu-section--padded > .tnu-section__body > :is(.tnu-btn')).toMatch(/margin: 4px var\(--tnu-cell-px\)/);
    const { container } = render(<AppRoot><Section padded><Button stretched>A</Button><Button>B</Button></Section></AppRoot>);
    expect(container.querySelectorAll('.tnu-section--padded > .tnu-section__body > .tnu-section__row > .tnu-btn')).toHaveLength(2);
  });
  it('button links never underline', () => expect(rule('.tnu-btn { text-decoration')).toContain('text-decoration: none'));
  it('FilePicker stretched', () => {
    const { container } = render(<AppRoot><FilePicker stretched onFiles={() => {}}>Pick</FilePicker></AppRoot>);
    expect(container.querySelector('.tnu-filepick--stretched')).toBeTruthy();
    expect(container.querySelector('.tnu-btn--stretched')).toBeTruthy();
  });
  it('DateWheels showLabel renders a visible caption and names the group by it', () => {
    render(<AppRoot><DateWheels value="2000-01-01" onChange={() => {}} label="Birthday" showLabel /></AppRoot>);
    expect(screen.getByText('Birthday').className).toContain('tnu-field__label');
    expect(screen.getByRole('group', { name: 'Birthday' })).toBeTruthy();
  });
  it('DateWheels default stays aria-only', () => {
    const { container } = render(<AppRoot><DateWheels value="2000-01-01" onChange={() => {}} label="Birthday" /></AppRoot>);
    expect(container.querySelector('.tnu-field__label')).toBeNull();
  });
  it('empty PhotoGridEditor add tile is solo, filled one is not', () => {
    const { container, rerender } = render(<AppRoot><PhotoGridEditor photos={[]} onAdd={() => {}} onRemove={() => {}} onReorder={() => {}} /></AppRoot>);
    expect(container.querySelector('.tnu-pgrid__add--solo')).toBeTruthy();
    rerender(<AppRoot><PhotoGridEditor photos={[{ id: 'a', src: 'x.png' }]} onAdd={() => {}} onRemove={() => {}} onReorder={() => {}} /></AppRoot>);
    expect(container.querySelector('.tnu-pgrid__add--solo')).toBeNull();
  });
});

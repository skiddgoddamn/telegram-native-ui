import { readFileSync } from 'node:fs';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppRoot, Button, ButtonCell, Cell, ChipGroup, TabBar, Modal, ProgressBar, Section, Select, SegmentedControl, Switch, Tabs, Textarea } from '../index';

describe('Tabs pills and wrap', () => {
  it('adds the pills and wrap modifiers, default stays underline', () => {
    const o = [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }];
    const { rerender } = render(<AppRoot><Tabs label="t" value="a" onChange={() => {}} options={o} /></AppRoot>);
    expect(screen.getByRole('tablist').className).not.toContain('--pills');
    rerender(<AppRoot><Tabs label="t" value="a" onChange={() => {}} options={o} variant="pills" wrap /></AppRoot>);
    expect(screen.getByRole('tablist').className).toContain('tnu-tabs--pills');
    expect(screen.getByRole('tablist').className).toContain('tnu-tabs--wrap');
  });
});

describe('Select options and onValueChange', () => {
  it('renders options and reports the value', () => {
    const onValueChange = vi.fn(); const onChange = vi.fn();
    render(<AppRoot><Select label="Plan" options={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} defaultValue="free" onValueChange={onValueChange} onChange={onChange} /></AppRoot>);
    fireEvent.change(screen.getByLabelText('Plan'), { target: { value: 'pro' } });
    expect(onValueChange).toHaveBeenCalledWith('pro'); expect(onChange).toHaveBeenCalled();
  });
});

describe('Modal onOpenChange', () => {
  it('calls onOpenChange(false) without onClose', () => {
    const onOpenChange = vi.fn();
    render(<AppRoot><Modal open onOpenChange={onOpenChange} title="T">x</Modal></AppRoot>);
    fireEvent.click(screen.getByLabelText('Close'));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

describe('AppRoot embedded', () => {
  it('sets data-embedded', () => {
    const { container } = render(<AppRoot embedded>x</AppRoot>);
    expect(container.querySelector('.tnu-root')?.hasAttribute('data-embedded')).toBe(true);
  });
});

describe('Textarea counter', () => {
  it('shows length / maxLength only when opted in', () => {
    const { rerender } = render(<AppRoot><Textarea label="Bio" counter maxLength={70} defaultValue="Hello" /></AppRoot>);
    expect(screen.getByText('5 / 70')).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Bio'), { target: { value: 'Hello!!' } });
    expect(screen.getByText('7 / 70')).toBeTruthy();
    rerender(<AppRoot><Textarea label="Bio" maxLength={70} defaultValue="Hello" /></AppRoot>);
    expect(screen.queryByText(/\/ 70/)).toBeNull();
  });
});

describe('desktop widths', () => {
  const css = readFileSync('src/styles.css', 'utf8');
  it('centres the chat feed on the composer column and caps paywall and onboarding', () => {
    expect(css).toMatch(/\.tnu-chatlist \{[^}]*padding: 8px max\(16px, calc\(\(100% - var\(--tnu-composer-max, 860px\)\) \/ 2\)\)/);
    expect(css).toMatch(/\.tnu-paywall \{[^}]*max-width: 480px; margin-inline: auto/);
    expect(css).toMatch(/\.tnu-onb > \* \{ width: 100%; max-width: 480px; margin-inline: auto; \}/);
  });
  it('gives pointer hover to controls that only had :active', () => {
    const block = css.slice(css.indexOf('Desktop pointer feedback'));
    for (const sel of ['.tnu-seg__item', '.tnu-stepper__btn', '.tnu-pager__btn', '.tnu-accordion__btn', '.tnu-tier', '.tnu-actionrow__item', '.tnu-toast__action', '.tnu-tabs__item']) expect(block).toContain(`${sel}`);
    expect(block.startsWith('Desktop pointer feedback')).toBe(true);
  });
});

describe('controls inside a section card', () => {
  const css = readFileSync('src/styles.css', 'utf8');
  it('inline switch toggles: input sits above the track and wins over app-global checkbox styles', () => {
    const onChange = vi.fn();
    render(<AppRoot><Section><Cell after={<Switch inline label="vsc" checked={false} onChange={onChange} />}>vsc</Cell></Section></AppRoot>);
    fireEvent.click(screen.getByRole('switch'));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(css).toMatch(/\.tnu-switch > input\[type\] \{[^}]*z-index: var\(--tnu-z-raised\);[^}]*appearance: none/);
  });
  it('switch off state is neutral, not red', () => {
    expect(css).not.toMatch(/--tnu-switch-off: #e3695d/);
    expect(readFileSync('src/tokens.css', 'utf8')).toMatch(/--tnu-switch-off: color-mix\(in srgb, var\(--tg-hint/);
  });
  it('segmented control has one unified look, with a thumb that follows the active item and a fit modifier', () => {
    expect(css).toMatch(/\.tnu-seg--fit \{ width: max-content; \}/);
    expect(css).toMatch(/\.tnu-seg \{ grid-auto-columns: minmax\(max-content, 1fr\); border-radius: var\(--tnu-radius-ctl\); background: color-mix\(in srgb, var\(--tg-text\) 8%/);
    expect(css).toMatch(/\.tnu-seg--fit \{ grid-auto-columns: minmax\(max-content, auto\); \}/);
    const { container } = render(<SegmentedControl fit label="S" value="b" onChange={() => {}} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} />);
    expect(container.querySelector('.tnu-seg--fit')).not.toBeNull(); expect(container.querySelector('.tnu-seg__thumb')).not.toBeNull();
  });
  it('segmented control has an inset track and card gutters in a section', () => {
    expect(css).toMatch(/\.tnu-seg \{ --n: 2; --tnu-seg-pad: 4px;[^}]*padding: var\(--tnu-seg-pad\)/);
    /* in a section the control keeps its own track and gets the card gutters as a margin (same control on every surface) */
    expect(css).toMatch(/\.tnu-section__body > \.tnu-seg \{ margin: 8px var\(--tnu-cell-px\);/);
    expect(css).not.toMatch(/\.tnu-section__body > \.tnu-seg \{[^}]*background: transparent/);
    expect(css).toMatch(/\.tnu-seg__thumb \{[^}]*top: var\(--tnu-seg-pad\)/);
  });
  it('progress in a section gets gutters and joins the cell above without a separator', () => {
    expect(css).toMatch(/\.tnu-section__body > \.tnu-progress \{ padding: 10px var\(--tnu-cell-px\) 12px; \}/);
    expect(css).toMatch(/\.tnu-section__body > \.tnu-cell \+ \.tnu-progress \{ padding-top: 0; \}/);
  });
  it('ProgressBar valueText replaces the percentage', () => {
    render(<AppRoot><ProgressBar label="5 Dec" value={3} max={10} valueText="1 040" showValue /></AppRoot>);
    expect(screen.getByText('1 040')).toBeTruthy();
    expect(screen.queryByText('30%')).toBeNull();
  });
});

describe('Section padded and ChipGroup showLabel', () => {
  const o = [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }];
  it('Section is not padded by default, padded adds the modifier', () => {
    const { container, rerender } = render(<AppRoot><Section><Cell>x</Cell></Section></AppRoot>);
    expect(container.querySelector('.tnu-section--padded')).toBeNull();
    rerender(<AppRoot><Section padded><Cell>x</Cell></Section></AppRoot>);
    expect(container.querySelector('.tnu-section.tnu-section--padded')).toBeTruthy();
    const css = readFileSync('src/styles.css', 'utf8');
    expect(css).toMatch(/\.tnu-section--padded > \.tnu-section__body > :not\(\.tnu-cell, \.tnu-list, \.tnu-seg[^)]*\) \{[^}]*padding: 10px var\(--tnu-cell-px\)/);
  });
  it('ChipGroup keeps its aria-only label by default', () => {
    const { container } = render(<AppRoot><ChipGroup label="Kind" options={o} value="" onChange={() => {}} /></AppRoot>);
    const g = container.querySelector('.tnu-chipgroup')!;
    expect(g.getAttribute('aria-label')).toBe('Kind');
    expect(g.hasAttribute('aria-labelledby')).toBe(false);
    expect(container.querySelector('.tnu-field')).toBeNull();
    expect(screen.queryByText('Kind')).toBeNull();
  });
  it('ChipGroup showLabel renders a field label and names the group by it', () => {
    const { container } = render(<AppRoot><ChipGroup showLabel label="Kind" options={o} value="" onChange={() => {}} /></AppRoot>);
    const label = container.querySelector('.tnu-field > .tnu-field__label')!;
    expect(label.textContent).toBe('Kind');
    const g = screen.getByRole('group', { name: 'Kind' });
    expect(g.getAttribute('aria-labelledby')).toBe(label.id);
    expect(g.hasAttribute('aria-label')).toBe(false);
  });
});

describe('0.55.2 fixes', () => {
  it('TabBar reserves its own room on the root and clears it on unmount', () => {
    const opts = [{ value: 'a', label: 'A', icon: 'home' }, { value: 'b', label: 'B', icon: 'user' }];
    const { container, unmount } = render(<AppRoot><TabBar value="a" onChange={() => {}} options={opts} /></AppRoot>);
    const root = container.querySelector<HTMLElement>('.tnu-root')!;
    expect(root.style.getPropertyValue('--tnu-tabbar-space')).toContain('var(--tnu-inset-bottom)');
    expect(root.style.getPropertyValue('--tnu-tabbar-space')).toContain('var(--tnu-tabbar-gap');
    expect(root.style.getPropertyValue('--tnu-tabbar-space')).toContain('env(safe-area-inset-bottom');
    unmount();
    expect(root.style.getPropertyValue('--tnu-tabbar-space')).toBe('');
  });
  it('Page adds the reserved TabBar room to its bottom padding and clips sideways overflow', () => {
    const css = readFileSync('src/styles.css', 'utf8');
    expect(css).toMatch(/\.tnu-page \{[^}]*var\(--tnu-tabbar-space, var\(--tnu-inset-bottom\)\)[^}]*overflow-x: clip/);
    expect(css).toMatch(/\.tnu-tabbar \{[^}]*position: fixed;[^}]*bottom: calc\(var\(--tnu-tabbar-gap, 12px\) \+ max\(env\(safe-area-inset-bottom, 0px\), var\(--tnu-inset-bottom\)\)\)/);
    expect(css).toMatch(/\.tnu-root:not\(\[data-embedded\]\) \{ overflow-x: clip; \}/);
  });
  it('ButtonCell is an accent Cell button; a Button directly in a Section warns in dev', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {}); const onClick = vi.fn();
    const { container } = render(<AppRoot><Section><Cell>A</Cell><ButtonCell before="check" onClick={onClick}>Verify</ButtonCell><ButtonCell tone="danger">Out</ButtonCell></Section></AppRoot>);
    const b = screen.getByRole('button', { name: 'Verify' }); fireEvent.click(b); expect(onClick).toHaveBeenCalled();
    expect(b.className).toContain('tnu-cell'); expect(b.className).toContain('tnu-cell--accent');
    expect(screen.getByRole('button', { name: 'Out' }).className).toContain('tnu-cell--destructive');
    expect(warn).not.toHaveBeenCalled();
    render(<AppRoot><Section><Button>Go</Button></Section></AppRoot>);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('ButtonCell')); warn.mockRestore();
    expect(container.querySelector('.tnu-section__body > .tnu-cell--accent')).toBeTruthy();
  });
  it('a Button in a Section body takes the Cell metrics and has no radius of its own', () => {
    const css = readFileSync('src/styles.css', 'utf8');
    expect(css).toMatch(/\.tnu-section__body > \.tnu-btn[^{]*\{[^}]*min-height: var\(--tnu-h-cell\)[^}]*border-radius: 0[^}]*color: var\(--tnu-accent-text\)/);
  });
  it('selected chips, choice marks and filled buttons use the plain button colour; the fallback palette is the iOS blue', () => {
    const css = readFileSync('src/styles.css', 'utf8'); const tokens = readFileSync('src/tokens.css', 'utf8');
    expect(css).toMatch(/\.tnu-chip2--on \{ background: var\(--tg-button\);/);
    expect(css).toMatch(/\.tnu-choice--on \.tnu-choice__mark \{ background: var\(--tg-button\);/);
    expect(css).toMatch(/--tnu-button: var\(--tg-button\);/);
    expect(css).not.toMatch(/var\(--tg-button\) \d+%, #000/);
    expect(tokens).toMatch(/--tg-link: #007AFF; --tg-button: #007AFF;[^\n]*--tg-accent: #007AFF;/);
    expect(tokens).toContain('--tg-button: #0A84FF');
    expect(tokens).toMatch(/--tnu-bubble-out: color-mix\(in srgb, var\(--tg-button\) 80%, #000\)/); /* Web A darkens the dark outgoing bubble */
  });
  it('touch devices get at least 16px in every text-entry control', () => {
    const css = readFileSync('src/styles.css', 'utf8'); const tokens = readFileSync('src/tokens.css', 'utf8');
    expect(tokens).toContain('--tnu-fs-input-min: 16px');
    const block = css.slice(css.indexOf('@media (pointer: coarse)'));
    expect(block).toContain('max(var(--tnu-fs-input-min), var(--tnu-fs-sub))');
    expect(block).toContain('.tnu-hl__mirror');
  });
});

describe('document scrollbar', () => {
  it('resolves its colour outside .tnu-root (var fallback to --tg-hint)', () => {
    const css = readFileSync('src/styles.css', 'utf8');
    const block = css.slice(css.indexOf('/* Scrollbars, mouse only'));
    expect(block).toMatch(/\* \{ scrollbar-width: thin; scrollbar-color: color-mix\(in srgb, var\(--tnu-hint, var\(--tg-hint, gray\)\) 45%/);
    expect(block).not.toMatch(/var\(--tnu-hint\)/);
  });
});

describe('light control fill', () => {
  const css = readFileSync('src/styles.css', 'utf8');
  it('is translucent in light and keeps the opaque surfaces in dark', () => {
    expect(css).toMatch(/--tnu-field-bg: color-mix\(in srgb, var\(--tg-text\) 7%, transparent\)/);
    expect(css).toMatch(/\.tnu-root:where\(\[data-scheme="dark"\]\) \{ --tnu-field-bg: var\(--tnu-surface-2\); --tnu-ctl-fill-hover: var\(--tnu-surface-3\); \}/);
    expect(css).toMatch(/prefers-color-scheme: dark\) \{ \.tnu-root:where\(:not\(\[data-scheme="light"\]\)\) \{ --tnu-field-bg: var\(--tnu-surface-2\)/);
  });
});

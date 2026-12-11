import { readFileSync } from 'node:fs';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppRoot, Modal, Select, Tabs, Textarea } from '../index';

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

import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppRoot, Modal, Select, Tabs } from '../index';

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

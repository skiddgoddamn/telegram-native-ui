import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { AppRoot, Select } from '../index';

const opts = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma' }];
const many = Array.from({ length: 9 }, (_, i) => ({ value: `v${i}`, label: `Item ${i}` }));
const pointer = (fine: boolean) => vi.stubGlobal('matchMedia', (q: string) => ({ matches: fine && q.includes('fine'), media: q, addEventListener() {}, removeEventListener() {} }));
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe('Select picker', () => {
  it('uses the kit list on a fine pointer and keeps onChange, onValueChange and the form value', () => {
    pointer(true); const onChange = vi.fn(); const onValue = vi.fn();
    const { container } = render(<AppRoot><form><Select label="Pick" name="p" required options={opts} onChange={onChange} onValueChange={onValue} /></form></AppRoot>);
    expect(container.querySelector('select')).toBeNull();
    const trigger = screen.getByRole('button', { name: /Pick/ });
    expect(trigger.getAttribute('aria-haspopup')).toBe('listbox'); expect(trigger.getAttribute('aria-required')).toBe('true');
    fireEvent.click(trigger); fireEvent.click(screen.getByRole('option', { name: /Beta/ }));
    expect(onValue).toHaveBeenCalledWith('b'); expect(onChange.mock.calls[0]![0].target.value).toBe('b');
    expect((container.querySelector('input[type="hidden"][name="p"]') as HTMLInputElement).value).toBe('b');
  });
  it('keeps the native select on touch, and picker forces either side', () => {
    pointer(false);
    const { container, rerender } = render(<AppRoot><Select label="Pick" options={opts} /></AppRoot>);
    expect(container.querySelector('select')).not.toBeNull();
    rerender(<AppRoot><Select label="Pick" options={opts} picker="listbox" /></AppRoot>);
    expect(container.querySelector('select')).toBeNull();
    pointer(true);
    rerender(<AppRoot><Select label="Pick" options={opts} picker="native" /></AppRoot>);
    expect(container.querySelector('select')).not.toBeNull();
  });
  it('reads <option> children, filters from 9 options and jumps by typed letters', () => {
    pointer(true);
    const { container } = render(<AppRoot><Select label="Pick" options={many} /></AppRoot>);
    fireEvent.click(screen.getByRole('button', { name: /Pick/ }));
    expect(container.ownerDocument.querySelector('.tnu-lb__search')).not.toBeNull();
    cleanup();
    render(<AppRoot><Select label="Pick"><option value="a">Alpha</option><option value="b">Beta</option></Select></AppRoot>);
    fireEvent.click(screen.getByRole('button', { name: /Pick/ }));
    expect(document.querySelector('.tnu-lb__search')).toBeNull();
    const first = screen.getAllByRole('option')[0]!; first.focus();
    fireEvent.keyDown(first, { key: 'b' });
    expect(document.activeElement?.textContent).toContain('Beta');
  });
});

import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { AppRoot, Select } from '../index';

const opts = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma' }];
const many = Array.from({ length: 9 }, (_, i) => ({ value: `v${i}`, label: `Item ${i}` }));
const pointer = (fine: boolean) => vi.stubGlobal('matchMedia', (q: string) => ({ matches: fine && q.includes('fine'), media: q, addEventListener() {}, removeEventListener() {} }));
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe('Select picker', () => {
  it.each([
    ['list on a fine pointer', true, {}],
    ['searchable list on touch', false, { searchable: true }],
    ['native select', false, {}],
  ] as const)('keeps fieldClassName and fieldStyle on the outer field: %s', (_, fine, extra) => {
    pointer(fine);
    const { container } = render(<AppRoot><Select label="Pick" fieldClassName="outer" fieldStyle={{ maxWidth: 200 }} options={opts} {...extra} /></AppRoot>);
    const field = container.querySelector('.tnu-field') as HTMLElement;
    expect(field.classList.contains('outer')).toBe(true); expect(field.style.maxWidth).toBe('200px');
  });

  it('uses the kit list on a fine pointer and keeps onChange, onValueChange and the form value', () => {
    pointer(true); const onChange = vi.fn(); const onValue = vi.fn();
    const { container } = render(<AppRoot><form><Select label="Pick" name="p" options={opts} onChange={onChange} onValueChange={onValue} /></form></AppRoot>);
    expect(container.querySelector('select')).toBeNull();
    const trigger = screen.getByRole('button', { name: /Pick/ });
    expect(trigger.getAttribute('aria-haspopup')).toBe('listbox');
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

describe('ListboxSelect host labelling', () => {
  it('uses the host label, trigger id and fit class', async () => {
    const { ListboxSelect } = await import('../index');
    render(<AppRoot><label id="host-l" htmlFor="host-t">Role</label><ListboxSelect id="host-t" aria-labelledby="host-l" fit options={opts} value="a" onChange={() => {}} /></AppRoot>);
    const t = document.getElementById('host-t') as HTMLButtonElement;
    expect(t.getAttribute('aria-labelledby')).toBe('host-l host-t');
    expect(t.closest('.tnu-lb--fit')).not.toBeNull();
    expect(screen.getByRole('button', { name: /Role/ })).toBe(t);
    cleanup();
    render(<AppRoot><ListboxSelect aria-label="Sort" options={opts} value="" onChange={() => {}} /></AppRoot>);
    expect(screen.getByRole('button', { name: /Sort/ })).toBeTruthy();
  });
});

describe('PickerTrigger', () => {
  it('draws the closed picker like the list trigger, with placeholder and icon', async () => {
    const { PickerTrigger } = await import('../index');
    const { container, rerender } = render(<AppRoot><PickerTrigger aria-label="Date" placeholder="Pick date" icon="calendar" /></AppRoot>);
    const b = screen.getByRole('button', { name: 'Date' });
    expect(b.className).toContain('tnu-lb__trigger'); expect(b.textContent).toBe('Pick date'); expect(container.querySelector('.tnu-lb__value--empty')).not.toBeNull();
    rerender(<AppRoot><PickerTrigger aria-label="Date" value="01.02.2026" icon="calendar" fit /></AppRoot>);
    expect(screen.getByRole('button', { name: 'Date' }).textContent).toBe('01.02.2026'); expect(container.querySelector('.tnu-lb--fit')).not.toBeNull();
  });
});

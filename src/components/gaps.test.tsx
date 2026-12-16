import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { useState } from 'react';
import { AppRoot, Checkbox, Chip, Select } from '../index';

afterEach(cleanup);

describe('Select placeholder and search', () => {
  const options = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma' }];
  it('shows a disabled placeholder row while empty and picks a value', () => {
    const on = vi.fn();
    render(<AppRoot><Select label="Pick" placeholder="Choose one" options={options} onValueChange={on} /></AppRoot>);
    const sel = screen.getByLabelText('Pick') as HTMLSelectElement;
    expect(sel.value).toBe('');
    expect(sel.selectedOptions[0]!.textContent).toBe('Choose one');
    expect(sel.selectedOptions[0]!.disabled).toBe(true);
    expect(sel.dataset.empty).toBe('true');
    fireEvent.change(sel, { target: { value: 'b' } });
    expect(on).toHaveBeenCalledWith('b');
  });
  it('controlled empty value keeps the placeholder', () => {
    render(<AppRoot><Select label="Pick" placeholder="Choose" value="" onChange={() => {}} options={options} /></AppRoot>);
    expect((screen.getByLabelText('Pick') as HTMLSelectElement).dataset.empty).toBe('true');
  });
  it('forwards searchPlaceholder and emptyText', () => {
    render(<AppRoot><Select searchable label="Pick" searchPlaceholder="Найти" emptyText="Ничего" value="" onValueChange={() => {}} options={options} /></AppRoot>);
    fireEvent.click(document.querySelector('.tnu-lb__trigger') as HTMLElement);
    fireEvent.change(screen.getByPlaceholderText('Найти'), { target: { value: 'zzz' } });
    expect(screen.getByText('Ничего')).toBeInTheDocument();
  });
  it('searchable opens a filterable list and reports the value', () => {
    function App() { const [v, setV] = useState(''); return <AppRoot><Select searchable label="Pick" placeholder="Choose" value={v} onValueChange={setV} options={options} /><output data-testid="v">{v}</output></AppRoot>; }
    render(<App />);
    fireEvent.click(document.querySelector('.tnu-lb__trigger') as HTMLElement);
    const search = screen.getByPlaceholderText('Search');
    fireEvent.change(search, { target: { value: 'gam' } });
    expect(screen.queryByRole('option', { name: /Alpha/ })).toBeNull();
    fireEvent.click(screen.getByRole('option', { name: /Gamma/ }));
    expect(screen.getByTestId('v').textContent).toBe('c');
  });
});

describe('Checkbox indeterminate', () => {
  it('sets the DOM mixed state and the dash icon', () => {
    const { container } = render(<AppRoot><Checkbox label="All" checked={false} indeterminate onChange={() => {}} /></AppRoot>);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.indeterminate).toBe(true);
    expect(container.querySelector('.tnu-check__box svg')).not.toBeNull();
  });
  it('clears when indeterminate goes away', () => {
    const { rerender } = render(<AppRoot><Checkbox label="All" checked indeterminate onChange={() => {}} /></AppRoot>);
    rerender(<AppRoot><Checkbox label="All" checked onChange={() => {}} /></AppRoot>);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.indeterminate).toBe(false);
  });
});

describe('Chip tone', () => {
  it('danger adds the invalid style class', () => {
    render(<AppRoot><Chip tone="danger" onRemove={() => {}}>bad@mail</Chip></AppRoot>);
    expect(screen.getByText('bad@mail').closest('.tnu-chip2')!.className).toContain('tnu-chip2--danger');
  });
});

describe('Chip size', () => {
  it('size="m" adds the toolbar-height class, default adds none', () => {
    render(<AppRoot><Chip size="m">tall</Chip><Chip>plain</Chip></AppRoot>);
    expect(screen.getByText('tall').closest('.tnu-chip2')!.className).toContain('tnu-chip2--m');
    expect(screen.getByText('plain').closest('.tnu-chip2')!.className).not.toContain('tnu-chip2--m');
  });
});

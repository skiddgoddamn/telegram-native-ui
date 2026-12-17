import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { useState } from 'react';
import { AppRoot, DateField, MultiSelect, InlineEdit, Select } from '../index';

describe('DateField', () => {
  it('is a labelled date input and reports ISO values', () => {
    const fn = vi.fn();
    render(<DateField label="Due date" value="2026-12-09" onChange={fn} min="2026-01-01" error="Too late" />);
    const el = screen.getByLabelText('Due date') as HTMLInputElement;
    expect(el.type).toBe('date'); expect(el.value).toBe('2026-12-09'); expect(el).toHaveAttribute('min', '2026-01-01'); expect(el).toHaveAttribute('aria-invalid', 'true');
    fireEvent.change(el, { target: { value: '2026-12-31' } }); expect(fn).toHaveBeenCalledWith('2026-12-31');
    expect(screen.getByRole('alert')).toHaveTextContent('Too late');
  });
});

const opts = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma', disabled: true }];
function Host({ onChange }: { onChange?: (v: string[]) => void }) {
  const [v, setV] = useState<string[]>(['a']);
  return <AppRoot><MultiSelect label="Tags" options={opts} value={v} onChange={(n) => { setV(n); onChange?.(n); }} /></AppRoot>;
}
describe('MultiSelect', () => {
  it('shows chips, toggles options in a listbox and removes via chip button', () => {
    const fn = vi.fn(); render(<Host onChange={fn} />);
    expect(screen.getByText('Alpha')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Tags/ }));
    const lb = screen.getByRole('listbox', { name: 'Tags' });
    expect(lb).toHaveAttribute('aria-multiselectable', 'true');
    expect(screen.getByRole('option', { name: 'Alpha' })).toHaveAttribute('aria-selected', 'true');
    fireEvent.click(screen.getByRole('option', { name: 'Beta' })); expect(fn).toHaveBeenLastCalledWith(['a', 'b']);
    fireEvent.click(screen.getByRole('option', { name: 'Gamma' })); expect(fn).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: 'Remove Alpha' })); expect(fn).toHaveBeenLastCalledWith(['b']);
  });
  it('keyboard: ArrowDown opens, arrows move, Space toggles, Escape closes to the trigger', () => {
    const fn = vi.fn(); render(<Host onChange={fn} />);
    const t = screen.getByRole('button', { name: /Tags/ });
    fireEvent.keyDown(t, { key: 'ArrowDown' });
    expect(screen.getByRole('option', { name: 'Alpha' })).toHaveFocus();
    const lb = screen.getByRole('listbox');
    fireEvent.keyDown(lb, { key: 'ArrowDown' }); expect(screen.getByRole('option', { name: 'Beta' })).toHaveFocus();
    fireEvent.keyDown(screen.getByRole('option', { name: 'Beta' }), { key: ' ' }); expect(fn).toHaveBeenLastCalledWith(['a', 'b']);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('listbox')).toBeNull(); expect(t).toHaveFocus();
  });
});

describe('InlineEdit', () => {
  it('Enter saves a trimmed change and returns focus to the button', () => {
    const fn = vi.fn(); render(<InlineEdit label="Name" value="Old" onSave={fn} />);
    fireEvent.click(screen.getByRole('button', { name: 'Edit Name: Old' }));
    const input = screen.getByRole('textbox', { name: 'Name' }); expect(input).toHaveFocus();
    fireEvent.change(input, { target: { value: '  New  ' } }); fireEvent.keyDown(input, { key: 'Enter' });
    expect(fn).toHaveBeenCalledWith('New'); expect(screen.queryByRole('textbox')).toBeNull(); expect(screen.getByRole('button', { name: /Edit Name/ })).toHaveFocus();
  });
  it('Escape cancels without saving', () => {
    const fn = vi.fn(); render(<InlineEdit label="Name" value="Old" onSave={fn} />);
    fireEvent.click(screen.getByRole('button')); const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'X' } }); fireEvent.keyDown(input, { key: 'Escape' });
    expect(fn).not.toHaveBeenCalled(); expect(screen.getByRole('button', { name: 'Edit Name: Old' })).toBeInTheDocument();
  });
  it('blur saves; invalid input stays open with an alert', () => {
    const fn = vi.fn(); render(<InlineEdit label="Name" value="Old" onSave={fn} validate={(v) => (v ? undefined : 'Required')} />);
    fireEvent.click(screen.getByRole('button')); let input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: '' } }); fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByRole('alert')).toHaveTextContent('Required'); expect(input).toHaveAttribute('aria-invalid', 'true'); expect(fn).not.toHaveBeenCalled();
    input = screen.getByRole('textbox'); fireEvent.change(input, { target: { value: 'Fine' } }); fireEvent.blur(input);
    expect(fn).toHaveBeenCalledWith('Fine'); expect(screen.queryByRole('textbox')).toBeNull();
  });
});

describe('density="compact"', () => {
  it('DateField puts the compact class on its field and not an attribute on the input', () => {
    const { container } = render(<DateField label="D" value="" onChange={() => {}} density="compact" />);
    expect(container.querySelector('.tnu-field--compact')).not.toBeNull();
    expect(container.querySelector('input')).not.toHaveAttribute('density');
  });
  it('Select in list mode forwards compact to the listbox trigger', () => {
    const { container } = render(<AppRoot><Select picker="listbox" density="compact" aria-label="S" value="a" onChange={() => {}} options={[{ value: 'a', label: 'A' }]} /></AppRoot>);
    expect(container.querySelector('.tnu-lb.tnu-field--compact')).not.toBeNull();
  });
});

describe('Input in a Section', () => {
  it('renders the field as a direct Section row with the trailing button in the side slot (flat-row CSS contract)', async () => {
    const { Section, Input, Button } = await import('../index');
    const { container } = render(<Section><Input placeholder="Key" after={<Button size="s">Save</Button>} /></Section>);
    const row = container.querySelector('.tnu-section__body > .tnu-field');
    expect(row).not.toBeNull();
    expect(row!.querySelector('.tnu-field__control > .tnu-input')).not.toBeNull();
    expect(row!.querySelector('.tnu-field__control > .tnu-field__side > .tnu-btn--s')).not.toBeNull();
  });
});

describe('Page flush', () => {
  it('adds tnu-page--flush only when asked', async () => {
    const { Page } = await import('../index');
    const { container } = render(<><Page>a</Page><Page flush>b</Page></>);
    const [a, b] = Array.from(container.querySelectorAll('main'));
    expect(a).not.toHaveClass('tnu-page--flush'); expect(b).toHaveClass('tnu-page--flush');
  });
});

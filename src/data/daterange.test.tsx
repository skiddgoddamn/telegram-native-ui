import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { AppRoot } from '../components/AppRoot';
import { DateRangePicker, defaultDateRangePresets } from './daterange';

const today = defaultDateRangePresets()[0]!.range();
describe('DateRangePicker', () => {
  it('shows the preset name and applies a preset', () => {
    const onChange = vi.fn();
    render(<AppRoot><DateRangePicker value={today} onChange={onChange} /></AppRoot>);
    const trigger = screen.getByRole('button', { name: /Period: Today/ });
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole('button', { name: 'Last 7 days' }));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0]![0].to).toBe(today.to);
  });
  it('applies a custom range and blocks an inverted one', () => {
    const onChange = vi.fn();
    render(<AppRoot><DateRangePicker value={{ from: '2026-01-01', to: '2026-01-05' }} onChange={onChange} /></AppRoot>);
    fireEvent.click(screen.getByRole('button', { name: /Period/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(onChange).toHaveBeenCalledWith({ from: '2026-01-01', to: '2026-01-05' });
    fireEvent.click(screen.getByRole('button', { name: /Period/ }));
    fireEvent.change(screen.getByLabelText('From'), { target: { value: '2026-02-01' } });
    expect(screen.getByRole('button', { name: 'Apply' })).toBeDisabled();
  });
  it('server markup has no style attributes', () => {
    expect(renderToString(<AppRoot><DateRangePicker value={today} onChange={() => {}} /></AppRoot>)).not.toMatch(/\sstyle=/);
  });
});

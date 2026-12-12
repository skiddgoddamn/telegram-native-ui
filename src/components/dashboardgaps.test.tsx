import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AreaChart, DataTable, Funnel, StatCard } from '../data';
import { AppRoot } from '../index';

const W = (n: React.ReactNode) => render(<AppRoot>{n}</AppRoot>);

describe('dashboard gaps', () => {
  it('StatCard renders the info slot in the label row', () => {
    W(<StatCard label="Revenue" value="1" info={<button type="button">?</button>} />);
    expect(screen.getByRole('button', { name: '?' }).closest('.tnu-stat__label')).not.toBeNull();
  });

  it('DataTable marks the active row', () => {
    const { container } = W(<DataTable caption="T" data={[{ id: 1, n: 'a' }, { id: 2, n: 'b' }]} columns={[{ key: 'n', header: 'N' }]} rowKey={(r) => String(r.id)} rowActive={(r) => r.id === 2} onRowClick={() => {}} />);
    const rows = container.querySelectorAll('tbody tr');
    expect(rows[1]?.classList.contains('tnu-table__row--active')).toBe(true);
    expect(rows[1]?.getAttribute('aria-current')).toBe('true');
    expect(rows[0]?.classList.contains('tnu-table__row--active')).toBe(false);
  });

  it('Funnel shows custom conversion and note', () => {
    const { container } = W(<Funnel steps={[{ label: 'A', value: 100 }, { label: 'B', value: 40, conversion: '40% from A', note: '2 d' }]} />);
    expect(container.textContent).toContain('40% from A');
    expect(container.textContent).toContain('2 d');
  });

  it('AreaChart period toggle fires and right axis labels appear', () => {
    const onPeriod = vi.fn();
    const data = [{ d: '1', a: 10, b: 1 }, { d: '2', a: 20, b: 3 }];
    const { container } = W(<AreaChart label="Chart" data={data} xKey="d" series={[{ key: 'a' }, { key: 'b', axis: 'right' }]} formatRight={(v) => `${v}$`} periods={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }]} period="day" onPeriodChange={onPeriod} />);
    fireEvent.click(screen.getByText('Week'));
    expect(onPeriod).toHaveBeenCalledWith('week');
    expect(container.querySelector('svg')?.textContent).toContain('3$');
  });
});

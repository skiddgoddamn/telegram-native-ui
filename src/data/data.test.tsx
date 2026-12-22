import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { AppRoot } from '../components';
import { AreaChart, DataTable, Delta, Funnel, MasterDetail, Sparkline, StatCard, StatGrid } from './index';

const rows = [{ n: 'b', v: 2 }, { n: 'a', v: 3 }, { n: 'c', v: 1 }];
const cols = [{ key: 'n', header: 'Name', sortable: true }, { key: 'v', header: 'Val', sortValue: (r: { v: number }) => r.v }];

describe('data entry', () => {
  it('server markup has no style attributes', () => {
    const html = renderToString(<AppRoot><StatCard label="L" value="1" delta={2} /><Sparkline data={[1, 2, 3]} /><AreaChart label="c" data={[{ x: 'a', y: 1 }, { x: 'b', y: 2 }]} xKey="x" series={[{ key: 'y' }]} /><Funnel steps={[{ label: 'a', value: 5 }, { label: 'b', value: 2 }]} /><DataTable caption="t" columns={cols} data={rows} /></AppRoot>);
    expect(html).not.toMatch(/\sstyle=/);
  });
  it('Delta shows direction in text', () => {
    render(<><Delta value={-3} percent /><Delta value="+5" /></>);
    expect(screen.getByText('3%').parentElement?.textContent).toContain('down');
    expect(screen.getByText('+5').parentElement?.textContent).toContain('up');
  });
  it('DataTable sorts by header and paginates', () => {
    render(<DataTable caption="t" columns={cols} data={rows} pageSize={2} />);
    const first = () => screen.getAllByRole('row')[1]?.textContent;
    expect(first()).toBe('b2');
    fireEvent.click(screen.getByRole('button', { name: /Name/ }));
    expect(first()).toBe('a3');
    expect(screen.getByRole('columnheader', { name: /Name/ })).toHaveAttribute('aria-sort', 'ascending');
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getAllByRole('row')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  });
  it('flush adds the flush modifier', () => {
    const { container } = render(<DataTable flush caption="t" data={[{ a: 'x' }]} columns={[{ key: 'a', header: 'A' }]} />);
    expect(container.querySelector('.tnu-table--flush')).not.toBeNull();
  });
  it('DataTable mobile list layout tags cells and marks the table', () => {
    const { container } = render(<DataTable mobileCards caption="t" data={[{ a: 'x', b: 'y', c: '1' }]} columns={[{ key: 'a', header: 'A', mobile: 'title' }, { key: 'b', header: 'B', mobile: 'subtitle' }, { key: 'c', header: 'C', mobile: 'value' }, { key: 'd', header: 'D' }]} />);
    expect(container.querySelector('.tnu-table--list')).toBeTruthy();
    expect([...container.querySelectorAll('tbody td')].map((td) => td.getAttribute('data-mobile'))).toEqual(['title', 'subtitle', 'value', 'hide']);
  });
  it('DataTable list mode with expandable rows keeps the toggle in its own cell and the CSS gives it a trailing column', () => {
    const { container } = render(<DataTable mobileCards caption="t" data={[{ a: 'x', b: 'y', c: '1' }]} renderExpanded={() => <p>more</p>} columns={[{ key: 'a', header: 'A', mobile: 'title' }, { key: 'b', header: 'B', mobile: 'subtitle' }, { key: 'c', header: 'C', mobile: 'value' }]} />);
    const cells = [...container.querySelectorAll('tbody tr:first-child > td')];
    expect(cells[0]?.classList.contains('tnu-table__exp')).toBe(true);
    expect(cells.slice(1).map((td) => td.getAttribute('data-mobile'))).toEqual(['title', 'subtitle', 'value']);
    const css = readFileSync(resolve(__dirname, '../styles.css'), 'utf8');
    expect(css).toMatch(/\.tnu-table--list tr:has\(> \.tnu-table__exp\)\s*\{[^}]*grid-template-columns:[^;}]*auto auto/);
    expect(css).toMatch(/\.tnu-table--list td\.tnu-table__exp\s*\{[^}]*grid-column: 3/);
  });
  it('DataTable inside a Section body fills it, pager buttons are borderless and sortable end-aligned headers put the arrow before the text', () => {
    const css = readFileSync(resolve(__dirname, '../styles.css'), 'utf8');
    expect(css).toMatch(/\.tnu-section__body > \.tnu-table\s*\{[^}]*margin: 0;[^}]*border-radius: 0/);
    expect(css).toMatch(/\.tnu-table__pager button\s*\{[^}]*border: 0;[^}]*background: transparent/);
    expect(css).toMatch(/\.tnu-table th\.tnu-table--end button\s*\{[^}]*flex-direction: row-reverse/);
  });
  it('scrollable Tabs arrows reset the host button border and background', () => {
    const css = readFileSync(resolve(__dirname, '../styles.css'), 'utf8');
    expect(css).toMatch(/\.tnu-tabswrap__arrow\s*\{[^}]*border: 0;[^}]*background: transparent/);
  });
  it('DataTable row click and empty state', () => {
    let hit = '';
    const { rerender } = render(<DataTable caption="t" columns={cols} data={rows} onRowClick={(r) => { hit = r.n; }} />);
    fireEvent.keyDown(screen.getAllByRole('row')[1] as HTMLElement, { key: 'Enter' });
    expect(hit).toBe('b');
    rerender(<DataTable caption="t" columns={cols} data={[]} empty="Nothing" />);
    expect(screen.getByText('Nothing')).toBeInTheDocument();
  });
  it('MasterDetail shows empty then detail', () => {
    const { rerender } = render(<MasterDetail list="L" empty="pick" />);
    expect(screen.getByText('pick')).toBeInTheDocument();
    rerender(<MasterDetail list="L" detail="D" />);
    expect(screen.getByText('D')).toBeInTheDocument();
  });
  it('AreaChart exposes a text summary', () => {
    render(<AreaChart label="Rev" data={[{ x: 'a', y: 1 }, { x: 'b', y: 5 }]} xKey="x" series={[{ key: 'y', label: 'Y' }]} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', 'Rev. Y: 1 to 5.');
  });
});

describe('DataTable wide layout', () => {
  it('pins the header and sticky columns, and exposes maxHeight as a CSS variable', () => {
    const wide = [{ key: 'n', header: 'Name', sticky: true }, ...Array.from({ length: 10 }, (_, i) => ({ key: `c${i}`, header: `Col ${i}` }))];
    render(<DataTable caption="wide" columns={wide} data={[{ n: 'row', c0: 1 }]} maxHeight="240px" />);
    expect(screen.getByRole('region', { name: 'wide' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveClass('tnu-table--pin');
    expect(screen.getByRole('cell', { name: 'row' })).toHaveClass('tnu-table--pin');
    expect(document.querySelector<HTMLElement>('.tnu-table')!.style.getPropertyValue('--tnu-table-h')).toBe('240px');
  });
  it('AreaChart fills a series unless fill is false', () => {
    const { container } = render(<AreaChart label="c" data={[{ x: 'a', y: 1, z: 2 }, { x: 'b', y: 2, z: 1 }]} xKey="x" series={[{ key: 'y' }, { key: 'z', fill: false }]} />);
    expect(container.querySelectorAll('path[fill^="url("]')).toHaveLength(1);
    expect(container.querySelectorAll('.tnu-chart__line')).toHaveLength(2);
  });
  it('AreaChart draws bars for kind bar and centres columns in their band', () => {
    const data = [{ x: 'a', y: 0 }, { x: 'b', y: 3 }, { x: 'c', y: 5 }];
    const { container } = render(<AreaChart label="c" data={data} xKey="x" series={[{ key: 'y', kind: 'bar' }]} />);
    expect(container.querySelectorAll('rect.tnu-chart__bar')).toHaveLength(2);
    expect(container.querySelectorAll('.tnu-chart__line')).toHaveLength(0);
  });
  it('AreaChart right-aligns the last x label so it is not clipped', () => {
    const { container } = render(<AreaChart label="c" data={[{ x: 'a', y: 1 }, { x: 'b', y: 2 }, { x: '11.', y: 3 }]} xKey="x" series={[{ key: 'y' }]} />);
    const ticks = container.querySelectorAll('text.tnu-chart__tick');
    expect(ticks[ticks.length - 1]).toHaveAttribute('text-anchor', 'end');
  });
  it('AreaChart smooth draws curves', () => {
    const { container } = render(<AreaChart label="c" data={[{ x: 'a', y: 1 }, { x: 'b', y: 4 }, { x: 'c', y: 2 }]} xKey="x" series={[{ key: 'y', smooth: true }]} />);
    expect(container.querySelector('.tnu-chart__line')!.getAttribute('d')).toContain('C');
  });
  it('AreaChart follows its measured width', () => {
    let cb: ResizeObserverCallback = () => {};
    class RO { constructor(c: ResizeObserverCallback) { cb = c; } observe() {} disconnect() {} unobserve() {} }
    vi.stubGlobal('ResizeObserver', RO);
    const { container } = render(<AreaChart label="c" data={[{ x: 'a', y: 1 }, { x: 'b', y: 2 }]} xKey="x" series={[{ key: 'y' }]} height={100} />);
    const svg = container.querySelector('svg')!;
    expect(svg.getAttribute('viewBox')).toBe('0 0 320 100');
    act(() => cb([{ contentRect: { width: 800 } } as ResizeObserverEntry], {} as ResizeObserver));
    expect(svg.getAttribute('viewBox')).toBe('0 0 800 100');
    vi.unstubAllGlobals();
  });
});

it('StatGrid: fit and flush modifiers', () => {
  const html = renderToString(<StatGrid fit flush><StatCard label="a" value="1" /></StatGrid>);
  expect(html).toContain('tnu-statgrid tnu-statgrid--fit tnu-statgrid--flush');
});

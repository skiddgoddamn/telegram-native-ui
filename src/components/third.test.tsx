import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { useState } from 'react';
import { AppRoot, Cell, DateField, InlineEdit, Menu, MultiSelect, Placeholder, SegmentedControl, Skeleton, Switch, Tabs, Tooltip, useContextMenu, IconButton } from '../index';
import { registerWebApp } from '../hooks';

afterEach(() => registerWebApp(undefined));

describe('DateField modes', () => {
  it('renders time and datetime-local inputs with min/max', () => {
    const { rerender } = render(<DateField mode="time" label="At" value="09:30" onChange={() => {}} min="08:00" max="18:00" />);
    let el = screen.getByLabelText('At') as HTMLInputElement; expect(el.type).toBe('time'); expect(el.value).toBe('09:30'); expect(el).toHaveAttribute('max', '18:00');
    rerender(<DateField mode="datetime-local" label="At" value="2026-12-09T09:30" onChange={() => {}} />);
    el = screen.getByLabelText('At') as HTMLInputElement; expect(el.type).toBe('datetime-local'); expect(el.value).toBe('2026-12-09T09:30');
  });
});

describe('InlineEdit extras', () => {
  it('maxLength, allowEmpty=false and the saved message', async () => {
    vi.useFakeTimers();
    const fn = vi.fn(); render(<InlineEdit label="Name" value="Old" onSave={fn} maxLength={5} allowEmpty={false} savedMessage="Saved" />);
    fireEvent.click(screen.getByRole('button')); const input = screen.getByRole('textbox'); expect(input).toHaveAttribute('maxlength', '5');
    fireEvent.change(input, { target: { value: '' } }); fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByRole('alert')).toHaveTextContent('Required'); expect(fn).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: 'New' } }); fireEvent.keyDown(input, { key: 'Enter' });
    expect(fn).toHaveBeenCalledWith('New'); expect(screen.getByRole('status')).toHaveTextContent('Saved');
    act(() => { vi.advanceTimersByTime(2100); }); expect(screen.getByRole('status')).toBeEmptyDOMElement();
    vi.useRealTimers();
  });
  it('controlled editing mode', () => {
    const on = vi.fn();
    function C() { const [e, setE] = useState(false); return <><button onClick={() => setE(true)}>start</button><InlineEdit label="N" value="v" onSave={() => {}} editing={e} onEditingChange={(x) => { on(x); setE(x); }} /></>; }
    render(<C />);
    expect(screen.queryByRole('textbox')).toBeNull(); fireEvent.click(screen.getByText('start')); expect(screen.getByRole('textbox')).toHaveFocus();
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Escape' }); expect(on).toHaveBeenLastCalledWith(false); expect(screen.queryByRole('textbox')).toBeNull();
  });
});

const tree = [
  { value: 'eu', label: 'Europe', children: [{ value: 'de', label: 'Germany', children: [{ value: 'ber', label: 'Berlin' }] }, { value: 'fr', label: 'France' }] },
  { value: 'as', label: 'Asia' }, { value: 'af', label: 'Africa' }, { value: 'oc', label: 'Oceania' }, { value: 'na', label: 'North America' }, { value: 'sa', label: 'South America' },
];
describe('MultiSelect search and tree', () => {
  it('shows nested options with depth and path chips, searches the path, and an empty text', () => {
    const fn = vi.fn();
    render(<AppRoot><MultiSelect label="Regions" options={tree} value={['ber']} onChange={fn} defaultOpen emptyText="No regions" /></AppRoot>);
    expect(screen.getByText('Europe / Germany / Berlin')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Europe / Germany / Berlin' })).toHaveAttribute('data-depth', '2');
    const search = screen.getByRole('searchbox');
    fireEvent.change(search, { target: { value: 'germany' } }); expect(screen.getAllByRole('option').length).toBe(2);
    fireEvent.click(screen.getByRole('option', { name: 'Europe / Germany' })); expect(fn).toHaveBeenLastCalledWith(['ber', 'de']);
    fireEvent.change(search, { target: { value: 'zzz' } }); expect(screen.getByText('No regions')).toBeInTheDocument();
  });
});

describe('Menu extras and context menu', () => {
  it('link items, node icons and shortcut hints', () => {
    const sel = vi.fn();
    render(<AppRoot><Menu label="M" trigger={(p) => <IconButton icon="more" label="Open" {...p} />} defaultOpen items={[
      { label: 'Docs', href: '/docs', target: '_blank', icon: <i data-testid="mi" />, hint: '⌘K' }, { label: 'Run', onSelect: sel },
    ]} /></AppRoot>);
    const link = screen.getByRole('menuitem', { name: /Docs/ });
    expect(link.tagName).toBe('A'); expect(link).toHaveAttribute('href', '/docs'); expect(link).toHaveAttribute('rel', 'noopener noreferrer'); expect(link).toHaveAttribute('aria-keyshortcuts', '⌘K');
    expect(screen.getByTestId('mi')).toBeInTheDocument(); expect(screen.getByText('⌘K').tagName).toBe('KBD');
    fireEvent.click(screen.getByRole('menuitem', { name: 'Run' })); expect(sel).toHaveBeenCalled();
  });
  it('useContextMenu opens on right click and on the Menu key, Escape returns focus', () => {
    const del = vi.fn();
    function Row() { const { bind, menu } = useContextMenu([{ label: 'Delete', onSelect: del, destructive: true }], 'Row'); return <AppRoot><div tabIndex={0} data-testid="row" {...bind}>row</div>{menu}</AppRoot>; }
    render(<Row />);
    const row = screen.getByTestId('row');
    fireEvent.contextMenu(row, { clientX: 20, clientY: 30 });
    expect(screen.getByRole('menu', { name: 'Row' })).toBeInTheDocument(); expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
    fireEvent.keyDown(document, { key: 'Escape' }); expect(screen.queryByRole('menu')).toBeNull(); expect(row).toHaveFocus();
    fireEvent.keyDown(row, { key: 'F10', shiftKey: true }); expect(screen.getByRole('menu')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('menuitem', { name: 'Delete' })); expect(del).toHaveBeenCalled();
  });
});

describe('small components', () => {
  it('Tooltip placement class', () => {
    const { container } = render(<><Tooltip text="a" placement="bottom"><button>x</button></Tooltip><Tooltip text="b"><button>y</button></Tooltip></>);
    expect(container.querySelector('.tnu-tooltip--bottom')).not.toBeNull(); expect(container.querySelectorAll('.tnu-tooltip').length).toBe(2); expect(container.querySelectorAll('[class*="tnu-tooltip--"]').length).toBe(1);
  });
  it('Skeleton width/height/radius become CSS variables', () => {
    const { container } = render(<Skeleton width={120} height="2rem" radius="50%" />);
    const el = container.firstElementChild as HTMLElement;
    expect(el.style.getPropertyValue('--tnu-sk-w')).toBe('120px'); expect(el.style.getPropertyValue('--tnu-sk-h')).toBe('2rem'); expect(el.style.getPropertyValue('--tnu-sk-r')).toBe('50%');
  });
  it('Placeholder art, example line and node icon', () => {
    const { rerender } = render(<Placeholder art={<svg data-testid="art" />} title="Empty" description="d" example="Try: order status" />);
    expect(screen.getByTestId('art')).toBeInTheDocument(); expect(screen.getByText('Try: order status')).toBeInTheDocument();
    rerender(<Placeholder icon={<i data-testid="ico" />} title="Empty" />); expect(screen.getByTestId('ico')).toBeInTheDocument();
  });
  it('Switch can be inline inside a Cell/label, with visible label and hint', () => {
    const fn = vi.fn();
    const { container } = render(<div><Switch inline checked={false} onChange={fn} label="Notify" hint="Sent by email" /></div>);
    expect(container.querySelectorAll('label').length).toBe(0);
    const sw = screen.getByRole('switch', { name: 'Notify' }); expect(sw).toHaveAccessibleDescription('Sent by email');
    fireEvent.click(sw); expect(fn).toHaveBeenCalledWith(true);
    render(<Cell after={<Switch inline checked label="In cell" onChange={() => {}} />}>Row</Cell>);
    expect(screen.getByRole('switch', { name: 'In cell' })).toBeChecked();
  });
  it('Tabs and SegmentedControl carry dots, badges and Tabs links', () => {
    const fn = vi.fn();
    const { container } = render(<><Tabs label="T" value="a" onChange={fn} options={[{ value: 'a', label: 'A', dot: true }, { value: 'b', label: 'B', badge: 5, href: '/b' }]} /><SegmentedControl label="S" value="x" onChange={() => {}} options={[{ value: 'x', label: 'X', badge: 2 }, { value: 'y', label: 'Y', dot: true }]} /></>);
    const b = screen.getByRole('tab', { name: /B/ }); expect(b.tagName).toBe('A'); expect(b).toHaveAttribute('href', '/b'); expect(b).toHaveTextContent('5');
    fireEvent.click(b); expect(fn).toHaveBeenCalledWith('b');
    expect(container.querySelectorAll('.tnu-mark').length).toBe(4);
  });
});

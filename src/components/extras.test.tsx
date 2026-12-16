import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { forwardRef, useState, type AnchorHTMLAttributes } from 'react';
import { Alert, AppRoot, AppShell, Button, Cell, CellIcon, ColorField, ListboxSelect, PageHeader, Sidebar, SidebarUser, TabBar, useToast } from '../index';

const Svg = () => <svg data-testid="mine" />;
const Link = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }>(function Link({ href, children, ...p }, ref) { return <a ref={ref} href={href} data-routed="1" {...p}>{children}</a>; });

describe('node icons, dots, links and panel', () => {
  const sections = [{ items: [{ value: 'a', label: 'Alpha', icon: <Svg /> }, { value: 'b', label: 'Beta', icon: 'chat' as const, dot: true }, { value: 'c', label: 'Gamma', href: '/c', badge: 2 }] }];
  it('SidebarUser renders a link row or a button with name and subtitle', () => {
    const { container, rerender } = render(<SidebarUser name="Ann" subtitle="Admin" href="/me" />);
    const a = container.querySelector('a.tnu-sidebar__user') as HTMLAnchorElement;
    expect(a.getAttribute('href')).toBe('/me'); expect(a.textContent).toContain('Ann'); expect(a.textContent).toContain('Admin');
    rerender(<SidebarUser name="Ann" onClick={() => {}} />);
    expect(container.querySelector('button.tnu-sidebar__user')).not.toBeNull();
  });
  it('Sidebar renders ReactNode icons, a dot-only badge, count badge and a contextual panel', () => {
    const { container } = render(<Sidebar sections={sections} value="a" panel={<ul aria-label="Recent"><li>Chat 1</li></ul>} />);
    expect(screen.getByTestId('mine')).toBeInTheDocument();
    expect(container.querySelector('.tnu-sidebar__badge.tnu-badge--dot')).not.toBeNull();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Recent' })).toBeInTheDocument();
  });
  it('panel is hidden in the collapsed rail', () => {
    render(<Sidebar sections={sections} value="a" defaultCollapsed panel={<p>Recent</p>} />);
    expect(screen.queryByText('Recent')).toBeNull();
  });
  it('href items use the shell linkComponent, and a Sidebar linkComponent overrides it', () => {
    const Other = ({ children, ...p }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => <a data-other="1" {...p}>{children}</a>;
    const { rerender } = render(<AppShell linkComponent={Link} sidebar={<Sidebar sections={sections} value="a" />}>x</AppShell>);
    expect(screen.getByRole('link', { name: /Gamma/ })).toHaveAttribute('data-routed', '1');
    rerender(<AppShell linkComponent={Link} sidebar={<Sidebar sections={sections} value="a" linkComponent={Other} />}>x</AppShell>);
    expect(screen.getByRole('link', { name: /Gamma/ })).toHaveAttribute('data-other', '1');
  });
  it('TabBar, CellIcon and Cell accept nodes / `as`', () => {
    const { container } = render(<><TabBar value="x" onChange={() => {}} options={[{ value: 'x', label: 'X', icon: <Svg /> }]} /><CellIcon name={<i data-testid="ci" />} /><Cell as={Link} href="/cell">Row</Cell></>);
    expect(screen.getAllByTestId('mine').length).toBe(1); expect(screen.getByTestId('ci')).toBeInTheDocument();
    expect(container.querySelector('a[data-routed="1"][href="/cell"]')).not.toBeNull();
  });
  it('TabBar floats as a pill with a capsule that follows the active tab', () => {
    const { container, rerender } = render(<TabBar value="b" onChange={() => {}} options={[{ value: 'a', label: 'A', icon: 'home' }, { value: 'b', label: 'B', icon: 'user' }, { value: 'c', label: 'C', icon: 'chat' }]} />);
    const nav = container.querySelector('nav.tnu-tabbar') as HTMLElement;
    expect(nav.dataset.n).toBe('3'); expect(nav.dataset.i).toBe('1');
    expect(nav.querySelector('.tnu-tabbar__thumb')).not.toBeNull();
    expect(screen.getByRole('button', { name: /B/ })).toHaveAttribute('aria-current', 'page');
    rerender(<TabBar value="c" onChange={() => {}} options={[{ value: 'a', label: 'A', icon: 'home' }, { value: 'b', label: 'B', icon: 'user' }, { value: 'c', label: 'C', icon: 'chat' }]} />);
    expect(nav.dataset.i).toBe('2'); expect(nav.getAttribute('style')).toBeNull();
  });
  it('Button as renders the given component and blocks clicks while disabled', () => {
    const fn = vi.fn();
    render(<><Button as={Link} href="/go" onClick={fn}>Go</Button><Button as={Link} href="/no" disabled onClick={fn}>No</Button></>);
    expect(screen.getByRole('link', { name: 'Go' })).toHaveAttribute('href', '/go');
    fireEvent.click(screen.getByRole('link', { name: 'Go' })); expect(fn).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('link', { name: 'No' })).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(screen.getByRole('link', { name: 'No' })); expect(fn).toHaveBeenCalledTimes(1);
  });
});

describe('Toast action', () => {
  it('shows an action button that runs and dismisses the toast', () => {
    const undo = vi.fn();
    function T() { const t = useToast(); return <button onClick={() => t.show({ text: 'Archived', action: { label: 'Undo', onClick: undo } })}>go</button>; }
    render(<AppRoot><T /></AppRoot>);
    fireEvent.click(screen.getByText('go'));
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(undo).toHaveBeenCalled(); expect(screen.queryByText('Archived')).toBeNull();
  });
});

describe('Alert', () => {
  it('announces errors/warnings as alerts and info/success as status, with action and dismiss', () => {
    const off = vi.fn();
    render(<><Alert tone="error" title="Failed">Could not save</Alert><Alert tone="warning">Careful</Alert><Alert tone="info" onDismiss={off} action={<button>Retry</button>}>FYI</Alert><Alert tone="success">Done</Alert></>);
    expect(screen.getAllByRole('alert').length).toBe(2); expect(screen.getAllByRole('status').length).toBe(2);
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss' })); expect(off).toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
  });
});

describe('PageHeader', () => {
  it('has a heading, a labelled back button and actions', () => {
    const back = vi.fn();
    render(<PageHeader title="Clients" subtitle="14 total" back={{ label: 'Home', onClick: back }} actions={<button>Add</button>} />);
    expect(screen.getByRole('heading', { level: 1, name: 'Clients' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Home' })); expect(back).toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
  });
  it('back can be a link', () => {
    render(<PageHeader title="T" level={2} back={{ href: '/up' }} />);
    expect(screen.getByRole('link', { name: 'Back' })).toHaveAttribute('href', '/up'); expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });
});

const opts = Array.from({ length: 9 }, (_, i) => ({ value: `v${i}`, label: `Option ${i}`, description: i === 3 ? 'with details' : undefined, disabled: i === 8 }));
function Lb({ onChange }: { onChange?: (v: string) => void }) {
  const [v, setV] = useState('v1');
  return <AppRoot><ListboxSelect label="Plan" options={opts} value={v} onChange={(n) => { setV(n); onChange?.(n); }} /></AppRoot>;
}
describe('ListboxSelect', () => {
  it('plain drops the field frame class hook and puts triggerClassName on the trigger', () => {
    const { container } = render(<AppRoot><ListboxSelect plain triggerClassName="host-trigger" label="Plan" options={opts} value="v1" onChange={() => {}} /></AppRoot>);
    expect(container.querySelector('.tnu-lb--plain')).not.toBeNull(); expect(container.querySelector('.tnu-lb--plain .tnu-lb__trigger > svg')).not.toBeNull();
    expect(screen.getByRole('button', { name: /Plan/ })).toHaveClass('tnu-lb__trigger', 'host-trigger');
  });
  it('opens a labelled listbox with a search box (9 options), filters and picks', () => {
    const fn = vi.fn(); render(<Lb onChange={fn} />);
    const t = screen.getByRole('button', { name: /Plan/ }); expect(t).toHaveTextContent('Option 1');
    fireEvent.click(t);
    const lb = screen.getByRole('listbox', { name: 'Plan' });
    expect(screen.getByRole('option', { name: 'Option 1' })).toHaveAttribute('aria-selected', 'true');
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'details' } });
    expect(screen.getAllByRole('option').length).toBe(1);
    fireEvent.click(screen.getByRole('option', { name: /Option 3/ }));
    expect(fn).toHaveBeenCalledWith('v3'); expect(lb).not.toBeInTheDocument(); expect(t).toHaveFocus(); expect(t).toHaveTextContent('Option 3');
  });
  it('shows an empty message, skips disabled options and closes on Escape', () => {
    render(<Lb />);
    const t = screen.getByRole('button', { name: /Plan/ }); fireEvent.keyDown(t, { key: 'ArrowDown' });
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'zzz' } }); expect(screen.getByText('Nothing found')).toBeInTheDocument();
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: '' } });
    fireEvent.click(screen.getByRole('option', { name: 'Option 8' })); expect(screen.getByRole('listbox')).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' }); expect(screen.queryByRole('listbox')).toBeNull(); expect(t).toHaveFocus();
  });
  it('supports custom option rendering and has no search for short lists', () => {
    render(<AppRoot><ListboxSelect label="Mode" options={[{ value: 'a', label: 'A' }]} value="" onChange={() => {}} defaultOpen renderOption={(o) => <b data-testid="row">{o.label}!</b>} /></AppRoot>);
    expect(screen.getByTestId('row')).toHaveTextContent('A!'); expect(screen.queryByRole('searchbox')).toBeNull();
  });
});

describe('ColorField', () => {
  it('validates hex, emits lowercase valid colors only, and has presets', () => {
    const fn = vi.fn();
    render(<ColorField label="Brand" value="#336699" onChange={fn} presets={['#ff0000', '#00ff00']} />);
    const hex = screen.getByLabelText('Brand') as HTMLInputElement; expect(hex.value).toBe('#336699');
    fireEvent.change(hex, { target: { value: '#12' } }); expect(fn).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent('#RRGGBB'); expect(hex).toHaveAttribute('aria-invalid', 'true');
    fireEvent.change(hex, { target: { value: '#ABCDEF' } }); expect(fn).toHaveBeenLastCalledWith('#abcdef');
    fireEvent.click(screen.getByRole('button', { name: '#00ff00' })); expect(fn).toHaveBeenLastCalledWith('#00ff00');
    fireEvent.change(screen.getByLabelText('Brand: Pick color'), { target: { value: '#102030' } }); expect(fn).toHaveBeenLastCalledWith('#102030');
  });
  it('marks the matching preset as pressed', () => {
    render(<ColorField label="Brand" value="#FF0000" onChange={() => {}} presets={['#ff0000', '#00ff00']} />);
    expect(screen.getByRole('button', { name: '#ff0000' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: '#00ff00' })).toHaveAttribute('aria-pressed', 'false');
  });
});


import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act, waitFor } from '@testing-library/react';
import { useState } from 'react';
import {
  AppRoot, Accordion, Badge, Button, Cell, Checkbox, ChatBubble, ChatList, Composer, IconButton, Input, ListboxSelect, ColorField, Modal, PageHeader, Pager, ProgressBar,
  SegmentedControl, Section, Sidebar, AppShell, Slider, Stepper, Switch, Textarea, toast, useToast,
} from '../index';
import { DataTable } from '../data';
import { StatCard } from '../data';
import { registerWebApp } from '../hooks';

afterEach(() => registerWebApp(undefined));

describe('buttons and fields', () => {
  it('Button size s, success/glass variants, link with target gets rel', () => {
    const { container } = render(<><Button size="s" variant="success">a</Button><Button variant="glass" as="a" href="/x" target="_blank">b</Button></>);
    expect(container.querySelector('.tnu-btn--s.tnu-btn--success')).not.toBeNull();
    const a = container.querySelector('a')!; expect(a).toHaveAttribute('rel', 'noopener noreferrer'); expect(a).toHaveClass('tnu-btn--glass');
  });
  it('IconButton accepts a node icon and a danger tone', () => {
    render(<IconButton icon={<i data-testid="ic" />} label="Remove" tone="danger" />);
    expect(screen.getByTestId('ic')).toBeInTheDocument(); expect(screen.getByRole('button', { name: 'Remove' })).toHaveClass('tnu-iconbtn--danger');
  });
  it('Checkbox and Switch take a node label; Checkbox shows it', () => {
    const fn = vi.fn();
    render(<><Checkbox checked={false} onChange={fn} label={<>I accept the <a href="/t">terms</a></>} /><Switch checked={false} onChange={() => {}} label={<b>Rich</b>} /></>);
    fireEvent.click(screen.getByRole('checkbox', { name: /I accept the terms/ })); expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole('switch', { name: 'Rich' })).toBeInTheDocument();
  });
  it('Input/Textarea: fieldClassName on the outer field, compact and mono', () => {
    const { container } = render(<><Input label="A" fieldClassName="outer" density="compact" mono /><Textarea label="B" fieldClassName="o2" /></>);
    const f = container.querySelector('.tnu-field.outer')!; expect(f).toHaveClass('tnu-field--compact', 'tnu-field--mono'); expect(container.querySelector('.tnu-field.o2')).not.toBeNull();
    expect(screen.getByLabelText('A')).not.toHaveClass('outer');
  });
  it('Badge warning, scrollable SegmentedControl, header-only Section', () => {
    const opts = Array.from({ length: 7 }, (_, i) => ({ value: `v${i}`, label: `Opt ${i}` }));
    const { container } = render(<><Badge count={3} tone="warning" /><SegmentedControl label="S" value="v0" onChange={() => {}} options={opts} /><Section header="Only a header" /></>);
    expect(container.querySelector('.tnu-badge--warning')).not.toBeNull(); expect(container.querySelector('.tnu-seg--scroll')).not.toBeNull(); expect(container.querySelector('.tnu-section__body')).toBeNull();
  });
  it('SegmentedControl overflow: wheel scrolls sideways, edge flags, reveals neighbours', () => {
    const opts = Array.from({ length: 8 }, (_, i) => ({ value: `v${i}`, label: `Opt ${i}` }));
    const { container, rerender } = render(<SegmentedControl label="S" value="v0" onChange={() => {}} options={opts} />);
    const g = container.querySelector('.tnu-seg') as HTMLElement;
    const dim = (el: HTMLElement, p: string, v: number) => Object.defineProperty(el, p, { configurable: true, value: v });
    dim(g, 'scrollWidth', 800); dim(g, 'clientWidth', 200);
    g.querySelectorAll<HTMLElement>('[role="radio"]').forEach((b, k) => { dim(b, 'offsetLeft', k * 100); dim(b, 'offsetWidth', 100); });
    g.scrollTo = vi.fn() as never;
    fireEvent.scroll(g);
    expect(g).toHaveAttribute('data-more-r'); expect(g).not.toHaveAttribute('data-more-l');
    const down = new WheelEvent('wheel', { deltaY: 50, cancelable: true, bubbles: true }); g.dispatchEvent(down);
    expect(down.defaultPrevented).toBe(true); expect(g.scrollLeft).toBe(50);
    const up = new WheelEvent('wheel', { deltaY: -500, cancelable: true, bubbles: true }); g.dispatchEvent(up);
    expect(g.scrollLeft).toBe(0);
    const edge = new WheelEvent('wheel', { deltaY: -10, cancelable: true, bubbles: true }); g.dispatchEvent(edge);
    expect(edge.defaultPrevented).toBe(false);
    rerender(<SegmentedControl label="S" value="v3" onChange={() => {}} options={opts} />);
    expect(g.scrollTo).toHaveBeenCalledWith({ left: 250, behavior: 'smooth' });
  });
  it('SegmentedControl without overflow leaves wheel alone', () => {
    const { container } = render(<SegmentedControl label="S" value="a" onChange={() => {}} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} />);
    const g = container.querySelector('.tnu-seg') as HTMLElement;
    const w = new WheelEvent('wheel', { deltaY: 40, cancelable: true, bubbles: true }); g.dispatchEvent(w);
    expect(w.defaultPrevented).toBe(false); expect(g).not.toHaveAttribute('data-more-r');
  });
  it('Cell selected is a radio', () => {
    const fn = vi.fn();
    render(<><Cell selected onClick={fn}>One</Cell><Cell selected={false} onClick={fn}>Two</Cell></>);
    expect(screen.getByRole('radio', { name: 'One' })).toBeChecked(); expect(screen.getByRole('radio', { name: 'Two' })).not.toBeChecked();
  });
});

describe('select fields', () => {
  it('ListboxSelect groups, divider, hint, hidden label and compact', () => {
    const fn = vi.fn();
    const { container } = render(<AppRoot><ListboxSelect label="Status" labelHidden compact value="" onChange={fn} defaultOpen options={[
      { group: 'Open' }, { value: 'a', label: 'New', hint: '12' }, { divider: true }, { group: 'Closed' }, { value: 'b', label: 'Done' },
    ]} /></AppRoot>);
    expect(container.querySelector('.tnu-lb')).toHaveClass('tnu-field--compact'); expect(screen.getByText('Status')).toHaveClass('tnu-sr');
    expect(screen.getAllByRole('group').map((g) => g.getAttribute('aria-label'))).toEqual(['Open', 'Closed']);
    expect(screen.getByText('12')).toHaveClass('tnu-lb__hint');
    fireEvent.click(screen.getByRole('option', { name: /Done/ })); expect(fn).toHaveBeenCalledWith('b');
  });
  it('ColorField hides its label when asked', () => {
    render(<ColorField label="Brand" labelHidden compact value="#112233" onChange={() => {}} />);
    expect(screen.getByText('Brand')).toHaveClass('tnu-sr'); expect(screen.getByLabelText('Brand')).toBeInTheDocument();
  });
});

describe('toasts', () => {
  it('toast works without any provider, with tones, and useToast falls back to it', () => {
    vi.useFakeTimers();
    function C() { const t = useToast(); return <button onClick={() => t.show({ text: 'Hi', tone: 'info', duration: 500 })}>go</button>; }
    render(<C />);
    act(() => { toast.warning('Low balance'); }); expect(screen.getByText('Low balance')).toBeInTheDocument();
    fireEvent.click(screen.getByText('go')); expect(screen.getByText('Hi').parentElement).toHaveClass('tnu-toast--info');
    act(() => { vi.advanceTimersByTime(600); }); expect(screen.queryByText('Hi')).toBeNull();
    act(() => { vi.advanceTimersByTime(3000); }); expect(screen.queryByText('Low balance')).toBeNull();
    vi.useRealTimers();
  });
});

describe('Modal', () => {
  it('size class, dismissible=false and the beforeClose guard', async () => {
    const close = vi.fn();
    function M({ dismissible = true, guard = true }: { dismissible?: boolean; guard?: boolean }) { return <AppRoot><Modal open onClose={close} title="T" size="l" dismissible={dismissible} beforeClose={() => guard} footer={<span>note</span>}>body</Modal></AppRoot>; }
    const { rerender } = render(<M dismissible={false} />);
    await waitFor(() => expect(screen.getByRole('dialog')).toHaveClass('tnu-modal--l'));
    expect(screen.getByText('note')).toBeInTheDocument();
    await new Promise((r) => setTimeout(r, 150));
    fireEvent.keyDown(document, { key: 'Escape' }); expect(close).not.toHaveBeenCalled();
    rerender(<M guard={false} />); fireEvent.keyDown(document, { key: 'Escape' }); await act(async () => {}); expect(close).not.toHaveBeenCalled();
    rerender(<M />); fireEvent.keyDown(document, { key: 'Escape' }); await waitFor(() => expect(close).toHaveBeenCalledTimes(1));
  });
});

describe('chat', () => {
  it('Composer controlled mode, counter, readOnly, sendDisabled and slots', () => {
    const send = vi.fn();
    function C({ ro = false, sd = false }: { ro?: boolean; sd?: boolean }) { const [v, setV] = useState('hello  '); return <Composer value={v} onChange={setV} onSend={(t) => { send(t); setV(''); }} maxLength={50} counter readOnly={ro} sendDisabled={sd} tools={<button>tool</button>} meta="Enter to send" notice="Replying" />; }
    const { rerender } = render(<C />);
    expect(screen.getByText('7/50')).toBeInTheDocument(); expect(screen.getByText('Enter to send')).toBeInTheDocument(); expect(screen.getByText('tool')).toBeInTheDocument(); expect(screen.getByText('Replying')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Send' })); expect(send).toHaveBeenCalledWith('hello'); expect((screen.getByRole('textbox') as HTMLTextAreaElement).value).toBe('');
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'x' } });
    rerender(<C sd />); expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
    rerender(<C ro />); expect(screen.getByRole('textbox')).toHaveAttribute('readonly'); expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
  });
  it('ChatBubble avatar slot and no trailing blank line; meta lives inside the content', () => {
    const { container } = render(<ChatBubble direction="in" text={'Hi there\n\n'} time="10:00" avatar={<i data-testid="av" />} />);
    expect(screen.getByTestId('av')).toBeInTheDocument(); expect(container.querySelector('.tnu-msg')).toHaveClass('tnu-msg--avatar');
    const content = container.querySelector('.tnu-msg__content')!; expect(content.textContent).toBe('Hi there10:00'); expect(content.querySelector('.tnu-msg__meta')).not.toBeNull();
  });
  it('ChatList forwards a scroller ref', () => {
    let el: HTMLDivElement | null = null;
    render(<ChatList scrollerRef={(n) => { el = n; }} aria-label="log">x</ChatList>);
    expect(el).not.toBeNull(); expect((el as unknown as HTMLElement).className).toContain('tnu-chatlist');
  });
});

describe('chrome and shell', () => {
  it('PageHeader sticky/blur/start classes and a custom link component for back', () => {
    const L = ({ href, children, ...p }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => <a data-custom href={href} {...p}>{children}</a>;
    const { container } = render(<PageHeader title="T" sticky blur align="start" back={{ href: '/b' }} linkComponent={L} />);
    expect(container.firstElementChild).toHaveClass('tnu-pagehead--sticky', 'tnu-pagehead--blur', 'tnu-pagehead--start'); expect(container.querySelector('a[data-custom]')).toHaveAttribute('href', '/b');
  });
  it('AppShell without a topbar marks itself notop; Sidebar renders descriptions', () => {
    const { container } = render(<AppRoot><AppShell sidebar={<Sidebar value="a" sections={[{ items: [{ value: 'a', label: 'Home', description: 'Overview' }] }]} />}>x</AppShell></AppRoot>);
    expect(container.querySelector('.tnu-shell')).toHaveClass('tnu-shell--notop'); expect(screen.getByText('Overview')).toHaveClass('tnu-sidebar__desc');
  });
});

describe('data', () => {
  const rows = [{ id: 1, name: 'A' }, { id: 2, name: 'B' }];
  it('expandable rows, tone and rowClassName', () => {
    const { container } = render(<DataTable caption="T" data={rows} columns={[{ key: 'name', header: 'Name' }]} renderExpanded={(r) => <p>details {String(r.name)}</p>} rowTone={(r) => (r.id === 1 ? 'danger' : undefined)} rowClassName={(r) => `r${r.id}`} />);
    const [btn] = screen.getAllByRole('button', { name: 'Expand row' }); expect(btn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(btn!); expect(screen.getByText('details A')).toBeInTheDocument(); expect(screen.getAllByRole('button', { name: 'Collapse row' })[0]).toHaveAttribute('aria-expanded', 'true');
    expect(container.querySelector('tr.tnu-table__row--danger.r1')).not.toBeNull();
  });
  it('server sort and server pagination do not reorder or slice', () => {
    const sort = vi.fn(), page = vi.fn();
    render(<DataTable caption="T" data={[{ id: 2, name: 'B' }, { id: 1, name: 'A' }]} columns={[{ key: 'name', header: 'Name', sortable: true }]} onSortChange={sort} total={95} page={2} pageSize={10} onPage={page} />);
    expect(screen.getAllByRole('row').slice(1).map((r) => r.textContent)).toEqual(['B', 'A']);
    fireEvent.click(screen.getByRole('button', { name: /Name/ })); expect(sort).toHaveBeenCalledWith({ key: 'name', dir: 'asc' });
    expect(screen.getByText('3 / 10')).toBeInTheDocument(); fireEvent.click(screen.getByRole('button', { name: 'Next' })); expect(page).toHaveBeenCalledWith(3);
  });
  it('mobileCards labels each cell; StatCard spark slot and value tone', () => {
    const { container } = render(<><DataTable caption="T" data={rows} columns={[{ key: 'name', header: 'Name' }]} mobileCards /><StatCard label="L" value="5" tone="danger" spark={<svg data-testid="sp" />} /></>);
    expect(container.querySelector('td[data-label="Name"]')).not.toBeNull(); expect(screen.getByTestId('sp')).toBeInTheDocument(); expect(screen.getByText('5')).toHaveClass('tnu-stat__value--danger');
  });
});

describe('new inputs', () => {
  it('Stepper clamps and uses the keyboard', () => {
    const fn = vi.fn();
    render(<Stepper label="Qty" value={1} min={1} max={3} onChange={fn} />);
    expect(screen.getByRole('button', { name: 'Decrease' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Increase' })); expect(fn).toHaveBeenLastCalledWith(2);
    fireEvent.keyDown(screen.getByRole('spinbutton'), { key: 'End' }); expect(fn).toHaveBeenLastCalledWith(3);
  });
  it('Slider and ProgressBar expose their values', () => {
    const fn = vi.fn();
    render(<><Slider label="Volume" value={30} onChange={fn} /><ProgressBar label="Upload" value={40} showValue /><ProgressBar label="Wait" /></>);
    fireEvent.change(screen.getByLabelText('Volume'), { target: { value: '55' } }); expect(fn).toHaveBeenCalledWith(55);
    expect(screen.getByRole('progressbar', { name: 'Upload' })).toHaveAttribute('aria-valuenow', '40'); expect(screen.getByText('40%')).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: 'Wait' })).not.toHaveAttribute('aria-valuenow');
  });
  it('Accordion single and multiple', () => {
    render(<Accordion items={[{ value: 'a', title: 'A', content: 'ca' }, { value: 'b', title: 'B', content: 'cb' }]} />);
    const a = screen.getByRole('button', { name: 'A' }), b = screen.getByRole('button', { name: 'B' });
    fireEvent.click(a); expect(a).toHaveAttribute('aria-expanded', 'true'); fireEvent.click(b); expect(a).toHaveAttribute('aria-expanded', 'false'); expect(b).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('cb')).toBeVisible();
  });
  it('Pager shows ellipses and current page', () => {
    const fn = vi.fn();
    render(<Pager page={5} pageCount={20} onPage={fn} />);
    expect(screen.getByRole('button', { name: 'Page 5' })).toHaveAttribute('aria-current', 'page'); expect(screen.getAllByText('…').length).toBe(2);
    fireEvent.click(screen.getByRole('button', { name: 'Next page' })); expect(fn).toHaveBeenCalledWith(6);
  });
});

import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act, waitFor } from '@testing-library/react';
import { createRef } from 'react';
import { QrCode, encodeQr } from '../qr';
import {
  AppRoot, Badge, Composer, FieldError, InlineEdit, Input, JumpButton, Menu, IconButton, Modal, Pager, SegmentedControl, Select, Tabs, Textarea, Tooltip, dialog,
} from '../index';
import { registerWebApp } from '../hooks';

afterEach(() => registerWebApp(undefined));
const settle = () => new Promise((r) => setTimeout(r, 120));

describe('Modal close button', () => {
  it('shows an X by default, hides it when asked or when not dismissible, and closes', async () => {
    const close = vi.fn();
    const { rerender } = render(<AppRoot><Modal open onClose={close} title="T">b</Modal></AppRoot>);
    await settle();
    fireEvent.click(screen.getByRole('button', { name: 'Close' })); expect(close).toHaveBeenCalledTimes(1);
    rerender(<AppRoot><Modal open onClose={close} title="T" closeButton={false}>b</Modal></AppRoot>); expect(screen.queryByRole('button', { name: 'Close' })).toBeNull();
    rerender(<AppRoot><Modal open onClose={close} title="T" dismissible={false}>b</Modal></AppRoot>); expect(screen.queryByRole('button', { name: 'Close' })).toBeNull();
  });
});

describe('Composer', () => {
  it('exposes the textarea ref, onKeyDown can take over Enter, pinned and glass classes, aria and title', () => {
    const ref = createRef<HTMLTextAreaElement>(), send = vi.fn(), key = vi.fn((e: React.KeyboardEvent) => { if (e.key === 'Enter') e.preventDefault(); });
    const { container } = render(<Composer inputRef={ref} onSend={send} onKeyDown={key} pinned glass inputLabel="Reply to client" title="Reply" />);
    const ta = screen.getByRole('textbox', { name: 'Reply to client' });
    expect(ref.current).toBe(ta); expect(ta).toHaveAttribute('title', 'Reply'); expect(container.querySelector('.tnu-composer')).toHaveClass('tnu-composer--pinned', 'tnu-composer--glass');
    fireEvent.change(ta, { target: { value: 'hi' } }); fireEvent.keyDown(ta, { key: 'Enter' }); expect(key).toHaveBeenCalled(); expect(send).not.toHaveBeenCalled();
  });
});

describe('Menu rich labels', () => {
  it('node labels with text, badge and after content', () => {
    const sel = vi.fn();
    render(<AppRoot><Menu label="M" defaultOpen trigger={(p) => <IconButton icon="more" label="Open" {...p} />} items={[
      { label: <b>Bold</b>, text: 'Bold item', badge: 'new', after: <i data-testid="af" />, onSelect: sel }, { label: 'Plain', badge: 'soon' },
    ]} /></AppRoot>);
    const item = screen.getByRole('menuitem', { name: 'Bold item' }); expect(screen.getByText('new')).toHaveClass('tnu-menu__badge'); expect(screen.getByTestId('af')).toBeInTheDocument();
    fireEvent.click(item); expect(sel).toHaveBeenCalled();
  });
});

describe('Tabs and SegmentedControl marks', () => {
  it('badge accepts text, Tabs takes className and per-link props', () => {
    const L = ({ href, children, ...p }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; replace?: boolean }) => <a href={href} data-replace={String(!!p.replace)} {...({ ...p, replace: undefined } as object)}>{children}</a>;
    const { container } = render(<><Tabs label="T" className="mytabs" value="a" onChange={() => {}} linkComponent={L as never} options={[{ value: 'a', label: 'A', badge: 'new' }, { value: 'b', label: 'B', href: '/b', linkProps: { replace: true } }]} />
      <SegmentedControl label="S" value="x" onChange={() => {}} options={[{ value: 'x', label: 'X', badge: <em>soon</em> }, { value: 'y', label: 'Y' }]} /></>);
    expect(container.querySelector('.tnu-tabs')).toHaveClass('mytabs'); expect(screen.getByText('new')).toHaveClass('tnu-mark'); expect(screen.getByText('soon')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'B' })).toHaveAttribute('data-replace', 'true');
  });
  it('Badge warn is an alias of warning', () => {
    const { container } = render(<Badge count={2} tone="warn" />);
    expect(container.querySelector('.tnu-badge--warning')).not.toBeNull();
  });
});

describe('Pager base', () => {
  it('zero-based pages', () => {
    const fn = vi.fn();
    render(<Pager base={0} page={0} pageCount={5} onPage={fn} />);
    expect(screen.getByRole('button', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page');
    fireEvent.click(screen.getByRole('button', { name: 'Page 5' })); expect(fn).toHaveBeenCalledWith(4);
    fireEvent.click(screen.getByRole('button', { name: 'Next page' })); expect(fn).toHaveBeenLastCalledWith(1);
  });
});

describe('dialog ReactNode message', () => {
  it('renders a node message in the kit modal', async () => {
    const p = dialog.alert(<span data-testid="rich">Rich <b>text</b></span>, { title: 'Notice' });
    await waitFor(() => expect(screen.getByTestId('rich')).toBeInTheDocument());
    expect(screen.queryByRole('button', { name: 'Close' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'OK' })); await p;
  });
});

describe('InlineEdit async and multiline', () => {
  it('rejected save shows the error and stays in edit mode, resolved save leaves it', async () => {
    const save = vi.fn().mockRejectedValueOnce(new Error('Name taken')).mockResolvedValueOnce(undefined);
    render(<InlineEdit label="Name" value="Old" onSave={save} renderValue={(v) => <u data-testid="v">{v}!</u>} />);
    expect(screen.getByTestId('v')).toHaveTextContent('Old!');
    fireEvent.click(screen.getByRole('button')); const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'New' } }); fireEvent.keyDown(input, { key: 'Enter' });
    expect(input).toBeDisabled();
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Name taken'));
    expect(screen.getByRole('textbox')).not.toBeDisabled();
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter' });
    await waitFor(() => expect(screen.queryByRole('textbox')).toBeNull()); expect(save).toHaveBeenCalledTimes(2);
  });
  it('multiline: Enter adds a line, Ctrl+Enter saves', () => {
    const save = vi.fn();
    render(<InlineEdit label="Bio" value="" onSave={save} multiline />);
    fireEvent.click(screen.getByRole('button')); const ta = screen.getByRole('textbox'); expect(ta.tagName).toBe('TEXTAREA');
    fireEvent.change(ta, { target: { value: 'a\nb' } }); fireEvent.keyDown(ta, { key: 'Enter' }); expect(save).not.toHaveBeenCalled();
    fireEvent.keyDown(ta, { key: 'Enter', ctrlKey: true }); expect(save).toHaveBeenCalledWith('a\nb');
  });
});

describe('Tooltip behaviour', () => {
  it('opens on hover after the delay, on focus at once, and closes with Escape', () => {
    vi.useFakeTimers();
    const { container } = render(<Tooltip text="Tip" delay={300}><button>x</button></Tooltip>);
    const tip = container.querySelector('.tnu-tooltip') as HTMLElement;
    fireEvent.mouseEnter(tip); expect(tip).not.toHaveAttribute('data-open'); act(() => { vi.advanceTimersByTime(310); }); expect(tip).toHaveAttribute('data-open');
    fireEvent.keyDown(document, { key: 'Escape' }); expect(tip).not.toHaveAttribute('data-open');
    fireEvent.focus(screen.getByText('x')); expect(tip).toHaveAttribute('data-open');
    fireEvent.blur(screen.getByText('x')); expect(tip).not.toHaveAttribute('data-open');
    vi.useRealTimers();
  });
  it('touch long-press opens it', () => {
    vi.useFakeTimers();
    const { container } = render(<Tooltip text="Tip"><button>x</button></Tooltip>);
    const tip = container.querySelector('.tnu-tooltip') as HTMLElement;
    fireEvent.touchStart(tip); act(() => { vi.advanceTimersByTime(520); }); expect(tip).toHaveAttribute('data-open');
    act(() => { vi.advanceTimersByTime(2600); }); expect(tip).not.toHaveAttribute('data-open');
    vi.useRealTimers();
  });
  it('flips to the bottom when there is no room above', () => {
    const rect = (r: Partial<DOMRect>) => () => ({ top: 0, bottom: 0, left: 0, right: 0, width: 0, height: 0, x: 0, y: 0, toJSON() {}, ...r }) as DOMRect;
    const { container } = render(<Tooltip text="Tip"><button>x</button></Tooltip>);
    const tip = container.querySelector('.tnu-tooltip') as HTMLElement, bubble = container.querySelector('.tnu-tooltip__bubble') as HTMLElement;
    tip.getBoundingClientRect = rect({ top: 4, bottom: 40, left: 100, right: 140, width: 40, height: 36 });
    Object.defineProperty(bubble, 'offsetWidth', { value: 80 }); Object.defineProperty(bubble, 'offsetHeight', { value: 28 });
    fireEvent.focus(screen.getByText('x')); expect(tip).toHaveClass('tnu-tooltip--bottom');
  });
});

describe('JumpButton', () => {
  it('appears once the scroller is far from the end and scrolls it', () => {
    const el = document.createElement('div'); Object.defineProperty(el, 'scrollHeight', { value: 2000 }); Object.defineProperty(el, 'clientHeight', { value: 400 });
    const scrollTo = vi.fn(); el.scrollTo = scrollTo as never; el.scrollTop = 0;
    render(<JumpButton scroller={{ current: el }} count={4} />);
    const btn = screen.getByRole('button', { name: 'Jump to latest (4)' }); fireEvent.click(btn); expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 2000 }));
    el.scrollTop = 1500; fireEvent.scroll(el); expect(screen.queryByRole('button')).toBeNull();
  });
});

describe('QrCode', () => {
  it('encodes into a square matrix with finder patterns and renders an accessible svg', () => {
    const q = encodeQr('https://example.com', 'M');
    expect(q.size).toBe(q.version * 4 + 17); expect(q.modules.length).toBe(q.size);
    expect([q.modules[0]![0], q.modules[0]![6], q.modules[6]![0], q.modules[6]![6], q.modules[3]![3]]).toEqual([true, true, true, true, true]); expect(q.modules[1]![1]).toBe(false);
    const { container } = render(<QrCode value="https://example.com" label="Invite link" size={160} />);
    const svg = container.querySelector('svg')!; expect(svg).toHaveAttribute('role', 'img'); expect(svg).toHaveAttribute('aria-label', 'Invite link'); expect(svg).toHaveAttribute('width', '160');
    expect(svg.querySelector('path')!.getAttribute('d')!.length).toBeGreaterThan(50);
  });
  it('grows the version with the text and refuses text beyond capacity', () => {
    expect(encodeQr('a'.repeat(300), 'M').version).toBeGreaterThan(encodeQr('a', 'M').version);
    expect(() => encodeQr('a'.repeat(3000), 'H')).toThrow();
    const { container } = render(<QrCode value={'a'.repeat(3000)} ecc="H" />); expect(container.querySelector('svg')).toBeNull();
  });
});

describe('form errors', () => {
  it('Input, Textarea and Select link their error through aria-describedby, errorId overrides the id', () => {
    render(<><Input label="A" error="Bad A" /><Textarea label="B" error="Bad B" errorId="b-err" /><Select label="C" error="Bad C"><option>1</option></Select><FieldError id="x">Custom</FieldError></>);
    for (const [name, msg] of [['A', 'Bad A'], ['B', 'Bad B'], ['C', 'Bad C']] as const) {
      const el = screen.getByLabelText(name); expect(el).toHaveAttribute('aria-invalid', 'true'); expect(el).toHaveAccessibleDescription(msg);
    }
    expect(document.getElementById('b-err')).toHaveTextContent('Bad B'); expect(screen.getByText('Custom')).toHaveAttribute('role', 'alert');
  });
});

describe('Badge warning style', () => {
  it('is a soft tint like success and danger, not solid', async () => {
    const { readFileSync } = await import('node:fs');
    const css = readFileSync('src/styles.css', 'utf8');
    const rule = css.match(/\.tnu-badge--warning \{([^}]*)\}/)![1];
    expect(rule).toContain('color-mix');
    expect(rule).not.toMatch(/color:\s*#fff/);
  });
});

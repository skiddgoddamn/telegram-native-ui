import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import { AppRoot, ContextMenu, FolderTabs, ChatList } from '../index';

afterEach(cleanup);

describe('ContextMenu', () => {
  const items = () => [{ label: 'Pin', onSelect: vi.fn() }, { divider: true as const }, { label: 'Delete', destructive: true, onSelect: vi.fn() }];
  it('opens on right click at the pointer, arrows move, Enter selects, Esc closes', () => {
    const pin = vi.fn();
    render(<AppRoot><ContextMenu label="Chat" items={[{ label: 'Pin', onSelect: pin }, { divider: true }, { label: 'Delete', destructive: true }]}><button data-testid="row">row</button></ContextMenu></AppRoot>);
    fireEvent.contextMenu(screen.getByTestId('row'), { clientX: 40, clientY: 50 });
    expect(screen.getByRole('menu', { name: 'Chat' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Pin' })).toHaveFocus();
    expect(document.querySelector('.tnu-menu__sep')).not.toBeNull();
    expect(screen.getByRole('menuitem', { name: 'Delete' }).className).toContain('tnu-menu__item--danger');
    fireEvent.keyDown(screen.getByRole('menuitem', { name: 'Pin' }).parentElement!, { key: 'ArrowDown' });
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
    fireEvent.keyDown(document, { key: 'Escape' }); expect(screen.queryByRole('menu')).toBeNull();
    fireEvent.contextMenu(screen.getByTestId('row'));
    fireEvent.click(screen.getByRole('menuitem', { name: 'Pin' })); expect(pin).toHaveBeenCalled();
  });
  it('evaluates a function items list on open and opens on long press', () => {
    vi.useFakeTimers();
    const fn = vi.fn(items);
    render(<AppRoot><ContextMenu label="Row" items={fn}><span data-testid="r">x</span></ContextMenu></AppRoot>);
    fireEvent.touchStart(screen.getByTestId('r'), { touches: [{ clientX: 5, clientY: 5 }] });
    act(() => { vi.advanceTimersByTime(600); });
    expect(screen.getByRole('menu')).toBeInTheDocument(); expect(fn).toHaveBeenCalled();
    vi.useRealTimers();
  });
  it('disabled leaves the native menu', () => {
    render(<AppRoot><ContextMenu label="x" items={items} disabled><i data-testid="r" /></ContextMenu></AppRoot>);
    fireEvent.contextMenu(screen.getByTestId('r')); expect(screen.queryByRole('menu')).toBeNull();
  });
});

describe('FolderTabs', () => {
  const folders = [{ value: 'all', label: 'All', badge: 0 }, { value: 'unread', label: 'Unread', badge: 12 }, { value: 'work', label: 'Work', badge: 100, mutedBadge: true }];
  it('renders tabs with counters, switches by click and arrows, exposes the context menu', () => {
    const on = vi.fn(), ctx = vi.fn();
    render(<AppRoot><FolderTabs label="Folders" folders={folders} value="all" onChange={on} onTabContextMenu={ctx} /></AppRoot>);
    expect(screen.getAllByRole('tab')).toHaveLength(3);
    expect(screen.getByRole('tab', { name: /All/ })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('12')).toBeInTheDocument(); expect(screen.getByText('99+')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /Unread/ })); expect(on).toHaveBeenCalledWith('unread');
    fireEvent.keyDown(screen.getByRole('tablist'), { key: 'ArrowRight' }); expect(on).toHaveBeenCalledWith('unread');
    fireEvent.contextMenu(screen.getByRole('tab', { name: /Work/ })); expect(ctx).toHaveBeenCalledWith('work', expect.anything());
  });
});

describe('doodle wallpaper', () => {
  it('ChatList wallpaper="doodle" uses the SVG class', () => {
    const { container } = render(<AppRoot><ChatList wallpaper="doodle">x</ChatList></AppRoot>);
    expect(container.querySelector('.tnu-wallpaper-doodle')).not.toBeNull(); expect(container.querySelector('.tnu-chatwrap--wallpaper')).toBeNull();
  });
});

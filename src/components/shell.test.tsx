import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within, act } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { AppRoot, AppShell, Sidebar, Drawer, Menu, Button, IconButton } from '../index';

const sections = [
  { title: 'Work', items: [{ value: 'inbox', label: 'Inbox', icon: 'chat' as const, badge: 3 }, { value: 'tasks', label: 'Tasks', icon: 'check' as const }] },
  { items: [{ value: 'docs', label: 'Docs', href: '#docs' }] },
];

describe('AppShell + Sidebar', () => {
  it('marks the active item and reports selection', () => {
    const fn = vi.fn();
    render(<AppShell sidebar={<Sidebar sections={sections} value="inbox" onChange={fn} />}>content</AppShell>);
    expect(screen.getByRole('button', { name: /Inbox/ })).toHaveAttribute('aria-current', 'page');
    fireEvent.click(screen.getByRole('button', { name: 'Tasks' }));
    expect(fn).toHaveBeenCalledWith('tasks');
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '#docs');
    expect(screen.getByText('3')).toBeInTheDocument();
  });
  it('collapses to an icon rail with accessible names kept', () => {
    const fn = vi.fn();
    render(<Sidebar sections={sections} value="inbox" onCollapsedChange={fn} />);
    fireEvent.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole('button', { name: 'Expand sidebar' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('button', { name: /Tasks/ })).toHaveAttribute('title', 'Tasks');
  });
  it('opens the off-canvas drawer from the menu button, closes on Esc and on selection', () => {
    render(<AppShell sidebar={<Sidebar sections={sections} value="inbox" />} topbar={<span>Top</span>}>x</AppShell>);
    const menu = screen.getByRole('button', { name: 'Menu' });
    const root = document.querySelector('.tnu-shell')!;
    expect(root).not.toHaveAttribute('data-nav-open'); expect(menu).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(menu); expect(root).toHaveAttribute('data-nav-open');
    fireEvent.keyDown(document, { key: 'Escape' }); expect(root).not.toHaveAttribute('data-nav-open');
    fireEvent.click(menu); fireEvent.click(screen.getByRole('button', { name: 'Tasks' })); expect(root).not.toHaveAttribute('data-nav-open');
  });
  it('tabbar mode shows the tab bar slot and no menu button', () => {
    render(<AppShell mobileNav="tabbar" sidebar={<Sidebar sections={sections} value="inbox" />} tabBar={<nav aria-label="Tabs">tabs</nav>}>x</AppShell>);
    expect(screen.getByRole('navigation', { name: 'Tabs' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Menu' })).toBeNull();
  });
  it('server markup has no style attributes', () => {
    expect(renderToString(<AppRoot><AppShell sidebar={<Sidebar sections={sections} value="inbox" />} topbar="t">x</AppShell></AppRoot>)).not.toMatch(/\sstyle=/);
  });
});

describe('Drawer', () => {
  it('is a modal dialog named by its title, closes on Esc, backdrop and close button', async () => {
    const onClose = vi.fn();
    const { rerender } = render(<AppRoot><Drawer open onClose={onClose} title="Details" footer={<Button>Save</Button>}>body</Drawer></AppRoot>);
    const dlg = await screen.findByRole('dialog', { name: 'Details' });
    expect(dlg).toHaveAttribute('aria-modal', 'true');
    await act(async () => { await new Promise((r) => setTimeout(r, 50)); });
    fireEvent.keyDown(document, { key: 'Escape' }); expect(onClose).toHaveBeenCalledTimes(1);
    fireEvent.click(within(dlg).getByRole('button', { name: 'Close' })); expect(onClose).toHaveBeenCalledTimes(2);
    fireEvent.click(document.querySelector('.tnu-backdrop')!); expect(onClose).toHaveBeenCalledTimes(3);
    rerender(<AppRoot><Drawer open={false} onClose={onClose} title="Details">body</Drawer></AppRoot>);
  });
});

describe('Menu', () => {
  const setup = () => {
    const a = vi.fn(), b = vi.fn();
    render(<AppRoot><Menu label="Row actions" trigger={(p) => <IconButton icon="more" label="Actions" {...p} />} items={[
      { label: 'Rename', onSelect: a }, { label: 'Archive', onSelect: vi.fn(), disabled: true }, { divider: true }, { label: 'Delete', onSelect: b, destructive: true },
    ]} /></AppRoot>);
    return { a, b, trigger: screen.getByRole('button', { name: 'Actions' }) };
  };
  it('opens on click, focuses the first item and selects with Enter-click', () => {
    const { a, trigger } = setup();
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu'); expect(trigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(trigger);
    expect(screen.getByRole('menu', { name: 'Row actions' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Rename' })).toHaveFocus();
    fireEvent.click(screen.getByRole('menuitem', { name: 'Rename' }));
    expect(a).toHaveBeenCalled(); expect(screen.queryByRole('menu')).toBeNull(); expect(trigger).toHaveFocus();
  });
  it('arrow keys skip disabled items and wrap; Home/End jump; type-ahead works', () => {
    const { trigger } = setup();
    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    const key = (k: string) => fireEvent.keyDown(document.activeElement!, { key: k });
    key('ArrowDown'); expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
    key('ArrowDown'); expect(screen.getByRole('menuitem', { name: 'Rename' })).toHaveFocus();
    key('End'); expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
    key('Home'); expect(screen.getByRole('menuitem', { name: 'Rename' })).toHaveFocus();
    key('d'); expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
  });
  it('Escape closes and restores focus; disabled items do not fire; outside press closes', () => {
    const { trigger } = setup();
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole('menuitem', { name: 'Archive' })); expect(screen.getByRole('menu')).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('menu')).toBeNull(); expect(trigger).toHaveFocus();
    fireEvent.click(trigger); fireEvent.pointerDown(document.body); expect(screen.queryByRole('menu')).toBeNull();
  });
});

import { readFileSync } from 'node:fs';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within, act } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { AppRoot, AppShell, Sidebar, SidebarUser, VerifiedBadge, Tabs, TabBar, Drawer, Menu, Button, IconButton } from '../index';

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
  it('can keep the top bar for narrow screens only', () => {
    const { container, rerender } = render(<AppShell topbar="Brand" topbarOnDesktop={false}>content</AppShell>);
    expect(container.querySelector('.tnu-shell')).toHaveClass('tnu-shell--topnarrow');
    rerender(<AppShell topbar="Brand">content</AppShell>);
    expect(container.querySelector('.tnu-shell')).not.toHaveClass('tnu-shell--topnarrow');
  });
  it('puts pages into one content column and renders headers as cards on request', () => {
    const { container, rerender } = render(<AppShell contained cardHeader>page</AppShell>);
    expect(container.querySelector('.tnu-shell')).toHaveClass('tnu-shell--contained', 'tnu-shell--cardhead');
    expect(container.querySelector('.tnu-shell__main > .tnu-shell__content')).toHaveTextContent('page');
    rerender(<AppShell>page</AppShell>);
    expect(container.querySelector('.tnu-shell__content')).toBeNull();
  });
  it('adds a trailing action next to the account row', () => {
    const { container } = render(<SidebarUser name="Ann" action={<button type="button">Log out</button>} />);
    expect(container.querySelector('.tnu-sidebar__account > .tnu-sidebar__user')).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Log out' })).toBeInTheDocument();
  });
  it('keeps the cabinet top bar opaque, it is sticky over content', () => {
    expect(readFileSync('src/cabinet.css', 'utf8')).toMatch(/\[data-appearance="cabinet"\] \.tnu-shell__top \{ background: var\(--tg-secondary-bg\)/);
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

describe('Sidebar expandable groups', () => {
  const kids = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }];
  const groups = [{ value: 'g1', label: 'Work', icon: 'chat' as const, items: [{ value: 'top', label: 'Top' }, { value: 'more', label: 'More', icon: 'check' as const, children: kids }] }];

  it('toggles a group inline with aria-expanded and does not fire onChange', () => {
    const fn = vi.fn();
    render(<Sidebar sections={[{ items: [{ value: 'x', label: 'X' }, { value: 'more', label: 'More', children: kids }] }]} value="x" onChange={fn} />);
    const btn = screen.getByRole('button', { name: 'More' });
    expect(btn.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByText('Alpha')).toBeNull();
    fireEvent.click(btn);
    expect(btn.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText('Alpha')).toBeTruthy();
    expect(fn).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Beta' }));
    expect(fn).toHaveBeenCalledWith('b');
    fireEvent.click(btn);
    expect(screen.queryByText('Alpha')).toBeNull();
  });

  it('auto-expands the parent of the active item and honours defaultExpanded', () => {
    render(<Sidebar sections={[{ items: [{ value: 'more', label: 'More', children: kids }, { value: 'o', label: 'O', children: [{ value: 'c', label: 'Gamma' }] }] }]} value="b" defaultExpanded={['o']} />);
    expect(screen.getByRole('button', { name: 'Beta' }).getAttribute('aria-current')).toBe('page');
    expect(screen.getByText('Gamma')).toBeTruthy();
  });

  it('controlled expanded reports changes', () => {
    const fn = vi.fn();
    render(<Sidebar sections={[{ items: [{ value: 'more', label: 'More', children: kids }] }]} value="" expanded={[]} onExpandedChange={fn} />);
    fireEvent.click(screen.getByRole('button', { name: 'More' }));
    expect(fn).toHaveBeenCalledWith(['more']);
  });

  it('icon-only list sidebar expands itself when a group is clicked', () => {
    const fn = vi.fn();
    render(<Sidebar sections={[{ items: [{ value: 'more', label: 'More', icon: 'check', children: kids }] }]} value="" defaultCollapsed onCollapsedChange={fn} />);
    fireEvent.click(screen.getByRole('button', { name: 'More' }));
    expect(fn).toHaveBeenCalledWith(false);
    expect(screen.getByText('Alpha')).toBeTruthy();
  });

  it('collapsed rail: flyout holds the group, leaf click navigates and closes the flyout', () => {
    const fn = vi.fn();
    render(<Sidebar variant="rail" groups={groups} value="top" defaultCollapsed onChange={fn} />);
    expect(screen.queryByText('Top')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Work' }));
    fireEvent.click(screen.getByRole('button', { name: 'More' }));
    expect(screen.getByText('Alpha')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Alpha' }));
    expect(fn).toHaveBeenCalledWith('a');
    expect(screen.queryByText('Alpha')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Work' }));
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByText('Top')).toBeNull();
  });
});

describe('soft variant and VerifiedBadge', () => {
  it('AppRoot variant="soft" is a deprecated no-op that warns in dev', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = render(<AppRoot variant="soft">x</AppRoot>);
    expect(container.querySelector('.tnu-root')?.hasAttribute('data-variant')).toBe(false);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('deprecated')); warn.mockRestore();
  });
  it('VerifiedBadge is an img with a label, size and decorative mode', () => {
    render(<><VerifiedBadge size={20} /><VerifiedBadge label="Checked" /><VerifiedBadge label="" className="x" /></>);
    const svgs = document.querySelectorAll('svg.tnu-verified');
    expect(svgs[0]!.getAttribute('width')).toBe('20');
    expect(screen.getByRole('img', { name: 'Verified' })).toBeTruthy();
    expect(screen.getByRole('img', { name: 'Checked' })).toBeTruthy();
    expect(svgs[2]!.getAttribute('aria-hidden')).toBe('true');
    expect(svgs[2]!.hasAttribute('role')).toBe(false);
  });
});

describe('VerifiedBadge icon', () => {
  it('renders a custom icon with the label, default sizing in CSS, explicit size as a var', () => {
    const r = render(<VerifiedBadge icon={<svg data-testid="heart" />} />);
    const b = r.getByRole('img', { name: 'Verified' });
    expect(b).toHaveClass('tnu-verified--icon'); expect(b.querySelector('[data-testid="heart"]')).not.toBeNull();
    expect(b.style.getPropertyValue('--tnu-verified-size')).toBe('');
    r.rerender(<VerifiedBadge icon={<svg />} size={20} label="" />);
    expect(r.container.querySelector('.tnu-verified--icon')).toHaveAttribute('aria-hidden', 'true');
    expect((r.container.querySelector('.tnu-verified--icon') as HTMLElement).style.getPropertyValue('--tnu-verified-size')).toBe('20px');
  });
});

describe('Tabs glass', () => {
  it('variant="glass" scrollable: glass class on the tablist and wrapper, number badge shown, 0 hidden', () => {
    const r = render(<AppRoot><Tabs variant="glass" scrollable label="Topics" value="a" onChange={() => {}} options={[{ value: 'a', label: 'All', badge: 3 }, { value: 'b', label: 'Love', badge: 0 }]} /></AppRoot>);
    expect(r.getByRole('tablist')).toHaveClass('tnu-tabs--glass'); expect(r.container.querySelector('.tnu-tabswrap--glass')).not.toBeNull();
    expect(r.getAllByRole('tab')[0]!.textContent).toContain('3'); expect(r.getAllByRole('tab')[1]!.textContent).toBe('Love');
  });
});

describe('TabBar avatar', () => {
  it('avatar tab: initials fallback, label stays the accessible name with hideLabel, ring only on the active tab', () => {
    const r = render(<AppRoot><TabBar value="me" onChange={() => {}} options={[{ value: 'feed', label: 'Feed', icon: 'home' }, { value: 'me', label: 'Profile', hideLabel: true, avatar: { name: 'Anna Lee' } }]} /></AppRoot>);
    const me = r.getByRole('button', { name: 'Profile' });
    expect(me).toHaveAttribute('aria-current', 'page'); expect(me).toHaveClass('tnu-tabbar__item--icon-only');
    expect(me.querySelector('.tnu-tabbar__avatar')!.textContent).toBe('AL');
    expect(me.querySelector('.tnu-tabbar__avatar')).toHaveAttribute('aria-hidden', 'true');
    expect(me.querySelector('.tnu-sr')!.textContent).toBe('Profile');
    expect(readFileSync('src/styles.css', 'utf8')).toMatch(/\[aria-current="page"\] \.tnu-tabbar__avatar \{ box-shadow:[^}]*var\(--tg-accent\)/);
  });
  it('a broken avatar image falls back to initials', () => {
    const r = render(<AppRoot><TabBar value="feed" onChange={() => {}} options={[{ value: 'me', label: 'Me', avatar: { src: '/x.png', name: 'Bo' } }]} /></AppRoot>);
    fireEvent.error(r.container.querySelector('.tnu-tabbar__avatar img')!);
    expect(r.container.querySelector('.tnu-tabbar__avatar')!.textContent).toBe('B');
  });
});

describe('TabBar bare + 32px avatar', () => {
  it('bare active tab hides the pill (data-bare), aria-current unchanged; sizes 30/32', () => {
    const opts = [{ value: 'feed', label: 'Feed', icon: 'home' as const }, { value: 'me', label: 'Me', hideLabel: true, bare: true, avatar: { name: 'Anna', size: 32 as const } }];
    const r = render(<AppRoot><TabBar value="me" onChange={() => {}} options={opts} /></AppRoot>);
    expect(r.getByRole('navigation')).toHaveAttribute('data-bare', 'true');
    expect(r.getByRole('button', { name: 'Me' })).toHaveAttribute('aria-current', 'page');
    expect(r.container.querySelector('.tnu-tabbar__avatar--32')).not.toBeNull();
    r.rerender(<AppRoot><TabBar value="feed" onChange={() => {}} options={opts} /></AppRoot>);
    expect(r.getByRole('navigation')).not.toHaveAttribute('data-bare');
    expect(readFileSync('src/styles.css', 'utf8')).toMatch(/\.tnu-tabbar\[data-bare\] > \.tnu-tabbar__thumb \{ opacity: 0/);
  });
});

describe('TabBar animatedIcon', () => {
  it('plays on activation only (class on the icon slot), static otherwise', () => {
    const opts = [{ value: 'a', label: 'A', animatedIcon: <svg data-testid="ia" /> }, { value: 'b', label: 'B', animatedIcon: <svg data-testid="ib" /> }];
    const r = render(<AppRoot><TabBar value="a" onChange={() => {}} options={opts} /></AppRoot>);
    expect(r.container.querySelector('.tnu-tabbar__icon--play')).toBeNull();
    r.rerender(<AppRoot><TabBar value="b" onChange={() => {}} options={opts} /></AppRoot>);
    const playing = r.container.querySelector('.tnu-tabbar__icon--play')!;
    expect(playing.querySelector('[data-testid="ib"]')).not.toBeNull();
  });
});

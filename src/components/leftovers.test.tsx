import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { AppRoot, Sidebar, Menu, Button, DateField, MultiSelect, Drawer, Input, ToastList, dialog } from '../index';

const groups = [
  { value: 'a', label: 'Work', icon: 'chat' as const, items: [{ value: 'inbox', label: 'Inbox' }, { value: 'tasks', label: 'Tasks' }] },
  { value: 'b', label: 'Admin', icon: 'check' as const, items: [{ value: 'users', label: 'Users' }] },
];

describe('Sidebar variant="rail"', () => {
  it('shows the selected group items, search and footer slots, and switches groups', () => {
    const fn = vi.fn();
    render(<Sidebar variant="rail" groups={groups} value="inbox" onChange={fn} search={<input aria-label="Find" />} footer={<p>Promo</p>} />);
    expect(screen.getByRole('button', { name: /Work/ })).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('button', { name: 'Inbox' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByLabelText('Find')).toBeInTheDocument(); expect(screen.getByText('Promo')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Admin/ }));
    expect(screen.queryByRole('button', { name: 'Inbox' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Users' })); expect(fn).toHaveBeenCalledWith('users');
  });
  it('collapses to the rail and opens the panel as a flyout', () => {
    const { container } = render(<Sidebar variant="rail" groups={groups} value="inbox" defaultCollapsed />);
    expect(container.querySelector('.tnu-sidebar__pane')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Work/ }));
    expect(container.querySelector('.tnu-sidebar__pane--fly')).not.toBeNull();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(container.querySelector('.tnu-sidebar__pane')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Expand sidebar' }));
    expect(container.querySelector('.tnu-sidebar__pane--fly')).toBeNull(); expect(container.querySelector('.tnu-sidebar__pane')).not.toBeNull();
  });
});

describe('Button loading', () => {
  it('keeps aria-busy and disables the button', () => {
    render(<Button loading>Save</Button>);
    const b = screen.getByRole('button', { name: /Save/ }); expect(b).toHaveAttribute('aria-busy', 'true'); expect(b).toBeDisabled();
  });
});

describe('dialog icon and close', () => {
  afterEach(() => { delete document.documentElement.dataset.tnuAppearance; });
  it('shows a badge for an explicit icon and none by default', async () => {
    const c = dialog.confirm('Sure?', { icon: 'warning', closeButton: true });
    const dlg = await screen.findByRole('dialog');
    expect(dlg.querySelector('.tnu-dialog__badge--warning')).not.toBeNull();
    fireEvent.click(within(dlg).getByRole('button', { name: 'Close' })); expect(await c).toBe(false);
    const c2 = dialog.confirm('Plain?', { destructive: true });
    const d2 = await screen.findByRole('dialog');
    expect(d2.querySelector('.tnu-dialog__badge')).toBeNull(); expect(within(d2).queryByRole('button', { name: 'Close' })).toBeNull();
    fireEvent.click(within(d2).getByRole('button', { name: 'Cancel' })); await c2;
  });
  it('destructive confirm gets a danger badge and X in cabinet appearance', async () => {
    document.documentElement.dataset.tnuAppearance = 'cabinet';
    const c = dialog.confirm('Delete?', { destructive: true, okLabel: 'Delete' });
    const dlg = await screen.findByRole('dialog');
    expect(dlg.querySelector('.tnu-dialog__badge--danger')).not.toBeNull(); expect(within(dlg).getByRole('button', { name: 'Close' })).toBeInTheDocument();
    fireEvent.click(within(dlg).getByRole('button', { name: 'Delete' })); expect(await c).toBe(true);
  });
});

describe('Menu kbd', () => {
  it('renders the kbd field right-aligned and as aria-keyshortcuts', () => {
    render(<Menu label="m" defaultOpen trigger={(p) => <button {...p}>open</button>} items={[{ label: 'Edit', kbd: 'E' }]} />);
    const it = screen.getByRole('menuitem'); expect(it.querySelector('kbd')?.textContent).toBe('E'); expect(it).toHaveAttribute('aria-keyshortcuts', 'E');
  });
});

describe('DateField locale', () => {
  it('shows the value formatted for the locale and keeps the labelled native input', () => {
    const { container } = render(<DateField label="Due" value="2026-12-09" onChange={() => {}} locale="ru" />);
    expect(container.querySelector('.tnu-date__shown')?.textContent).toBe('09.12.2026');
    expect(screen.getByLabelText('Due')).toHaveValue('2026-12-09');
  });
  it('defaults to ru in cabinet appearance and to the browser text otherwise', () => {
    const { container, unmount } = render(<DateField label="Due" value="2026-12-09" onChange={() => {}} />);
    expect(container.querySelector('.tnu-date__shown')).toBeNull(); unmount();
    const r = render(<AppRoot appearance="cabinet"><DateField label="Due" value="2026-12-09" onChange={() => {}} /></AppRoot>);
    expect(r.container.querySelector('.tnu-date__shown')?.textContent).toBe('09.12.2026');
  });
});

describe('MultiSelect layout="chips-above"', () => {
  const opts = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }];
  it('lists chips above a separate Add (n) trigger', () => {
    const { container } = render(<MultiSelect label="Tags" options={opts} value={['a', 'b']} onChange={() => {}} layout="chips-above" addLabel="Add" />);
    expect(screen.getByRole('button', { name: /Add \(2\)/ })).toBeInTheDocument();
    const ul = container.querySelector('.tnu-ms__chips')!;
    expect(ul.closest('.tnu-ms__control')).toBeNull();
  });
  it('shows the total option count, not the selected count', () => {
    render(<MultiSelect label="Tags" options={[...opts, { value: 'c', label: 'Gamma' }]} value={['a']} onChange={() => {}} layout="chips-above" />);
    expect(screen.getByRole('button', { name: /Add \(3\)/ })).toBeInTheDocument();
  });
  it('keeps chips inside the field by default', () => {
    const { container } = render(<MultiSelect label="Tags" options={opts} value={['a']} onChange={() => {}} />);
    expect(container.querySelector('.tnu-ms__control .tnu-ms__chips')).not.toBeNull();
  });
});

describe('cabinet leftovers', () => {
  it('Sidebar rail renders a searchHint kbd in the search slot', () => {
    const { container } = render(<AppRoot><Sidebar variant="rail" value="inbox" groups={groups} search={<input aria-label="Find" />} searchHint="Ctrl K" /></AppRoot>);
    expect(container.querySelector('.tnu-sidebar__search .tnu-sidebar__kbd')?.textContent).toBe('Ctrl K');
  });
  it('Drawer focuses the first field of the content, not the close button', async () => {
    render(<AppRoot><Drawer open onClose={() => {}} title="T"><Input aria-label="Name" /></Drawer></AppRoot>);
    await vi.waitFor(() => expect(screen.getByLabelText('Name')).toHaveFocus());
  });
  it('Drawer honours data-autofocus and keeps Esc', async () => {
    const close = vi.fn();
    render(<AppRoot><Drawer open onClose={close} title="T"><Input aria-label="A" /><Input aria-label="B" data-autofocus /></Drawer></AppRoot>);
    await vi.waitFor(() => expect(screen.getByLabelText('B')).toHaveFocus());
    fireEvent.keyDown(document, { key: 'Escape' }); expect(close).toHaveBeenCalled();
  });
  it('Toast shows a close button when dismissible and dismisses it', () => {
    const dismiss = vi.fn();
    render(<ToastList items={[{ id: 1, text: 'Saved', dismissible: true, dismissLabel: 'Close it' }, { id: 2, text: 'Plain' }]} dismiss={dismiss} />);
    fireEvent.click(screen.getByRole('button', { name: 'Close it' })); expect(dismiss).toHaveBeenCalledWith(1);
    expect(screen.getAllByRole('button')).toHaveLength(1);
  });
});

describe('button reset against a host global `button` rule', () => {
  it('sits first in the sheet with specificity (0,1,0) so kit class rules still win', async () => {
    const { readFileSync } = await import('node:fs');
    const css = readFileSync('src/styles.css', 'utf8');
    const reset = css.indexOf(':where(button)[class*="tnu-"], .tnu-table__pager button {');
    expect(reset).toBeGreaterThan(-1);
    expect(reset).toBeLessThan(css.indexOf('.tnu-iconbtn {'));
    expect(css.slice(reset, reset + 400)).toMatch(/border: 0/);
  });
});

describe('soft-variant leftovers (css)', () => {
  it('keeps selected chip fill, switch row padding, tabbar bottom stick and capped profile photo', async () => {
    const { readFileSync } = await import('node:fs');
    const soft = readFileSync('src/soft.css', 'utf8'), css = readFileSync('src/styles.css', 'utf8');
    expect(soft).toContain('[data-variant="soft"] .tnu-chip2.tnu-chip2--on { background:');
    expect(soft).toContain('.tnu-section__body > .tnu-switchrow { padding:');
    expect(soft).toContain('.tnu-onb__skip');
    expect(css).toMatch(/\.tnu-page > \.tnu-tabbar \{ margin-top: auto;/);
    expect(css).toMatch(/\.tnu-profile__photo \.tnu-carousel \{[^}]*max-height: var\(--tnu-profile-photo-max, 62dvh\)/);
  });
});

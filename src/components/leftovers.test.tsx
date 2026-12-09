import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { AppRoot, Sidebar, Menu, Button, DateField, MultiSelect, dialog } from '../index';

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
  it('keeps chips inside the field by default', () => {
    const { container } = render(<MultiSelect label="Tags" options={opts} value={['a']} onChange={() => {}} />);
    expect(container.querySelector('.tnu-ms__control .tnu-ms__chips')).not.toBeNull();
  });
});

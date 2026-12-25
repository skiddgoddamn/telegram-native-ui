import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { useState } from 'react';
import { AppRoot, Drawer, InlineEdit, ListboxSelect, Menu, Modal, SkeletonCards, SkeletonList, SkeletonTable, ToastProvider, useToast } from '../index';

const W = (n: React.ReactNode) => render(<AppRoot>{n}</AppRoot>);

describe('Modal sheetOnPhone', () => {
  it('marks the overlay so the stylesheet can dock it to the bottom on phones', () => {
    W(<Modal open onClose={() => {}} title="Form" sheetOnPhone>x</Modal>);
    expect(document.querySelector('.tnu-overlay')).toHaveClass('tnu-overlay--phonesheet');
  });
  it('does not mark it by default', () => {
    W(<Modal open onClose={() => {}} title="Form">x</Modal>);
    expect(document.querySelector('.tnu-overlay')).not.toHaveClass('tnu-overlay--phonesheet');
  });
});

describe('Modal sheetOnPhone with the on-screen keyboard', () => {
  it('fits the overlay to the visual viewport and releases it afterwards', () => {
    const vv = Object.assign(new EventTarget(), { height: window.innerHeight, offsetTop: 0, scale: 1 });
    vi.stubGlobal('visualViewport', vv);
    W(<Modal open onClose={() => {}} title="Form" sheetOnPhone>x</Modal>);
    const overlay = document.querySelector<HTMLElement>('.tnu-overlay')!;
    expect(overlay).not.toHaveClass('tnu-overlay--kb');
    act(() => { vv.height = window.innerHeight - 300; vv.offsetTop = 12; vv.dispatchEvent(new Event('resize')); });
    expect(overlay).toHaveClass('tnu-overlay--kb');
    expect(overlay.style.height).toBe(`${window.innerHeight - 300}px`);
    expect(overlay.style.top).toBe('12px');
    act(() => { vv.height = window.innerHeight; vv.offsetTop = 0; vv.dispatchEvent(new Event('resize')); });
    expect(overlay).not.toHaveClass('tnu-overlay--kb');
    expect(overlay.style.height).toBe('');
    vi.unstubAllGlobals();
  });
});

describe('Modal dismissOutside', () => {
  it('ignores Escape and backdrop but the X closes', () => {
    const onClose = vi.fn();
    const { container } = W(<Modal open onClose={onClose} title="Secret" dismissOutside={false}>x</Modal>);
    fireEvent.keyDown(document, { key: 'Escape' });
    fireEvent.click(document.querySelector('.tnu-backdrop')!);
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.click(screen.getByLabelText('Close'));
    expect(onClose).toHaveBeenCalledTimes(1);
    void container;
  });
});

describe('Menu controlled', () => {
  it('follows open and reports changes', () => {
    const onOpenChange = vi.fn();
    const Host = () => { const [o, setO] = useState(false); return <Menu open={o} onOpenChange={(v) => { onOpenChange(v); setO(v); }} label="m" items={[{ label: 'One' }]} trigger={(p) => <button {...p}>t</button>} />; };
    W(<Host />);
    expect(screen.queryByRole('menu')).toBeNull();
    fireEvent.click(screen.getByText('t'));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole('menu')).toBeTruthy();
  });
});

describe('Toast dedupe', () => {
  it('replaces an identical toast instead of stacking', () => {
    const Btn = () => { const t = useToast(); return <button onClick={() => t.show({ text: 'Saved', tone: 'success' })}>go</button>; };
    W(<ToastProvider><Btn /></ToastProvider>);
    act(() => { fireEvent.click(screen.getByText('go')); fireEvent.click(screen.getByText('go')); });
    expect(screen.getAllByText('Saved')).toHaveLength(1);
  });
});

describe('ListboxSelect disabled/name', () => {
  it('disables the trigger and posts a hidden input', () => {
    const { container } = W(<ListboxSelect label="L" value="a" name="f" disabled onChange={() => {}} options={[{ value: 'a', label: 'A' }]} />);
    expect((container.querySelector('.tnu-lb__trigger') as HTMLButtonElement).disabled).toBe(true);
    expect((container.querySelector('input[type=hidden][name=f]') as HTMLInputElement).value).toBe('a');
  });
});

describe('InlineEdit clickToEdit=false', () => {
  it('renders plain text and edits only when controlled', () => {
    const { rerender } = W(<InlineEdit label="Name" value="Bot" onSave={() => {}} clickToEdit={false} />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('Bot')).toBeTruthy();
    rerender(<AppRoot><InlineEdit label="Name" value="Bot" onSave={() => {}} clickToEdit={false} editing /></AppRoot>);
    expect(screen.getByLabelText('Name')).toBeTruthy();
  });
  it('edit-mode clicks do not bubble to a parent link', () => {
    const parent = vi.fn();
    W(<div role="presentation" onClick={parent} onKeyDown={() => {}}><InlineEdit label="Name" value="Bot" onSave={() => {}} defaultEditing /></div>);
    fireEvent.click(screen.getByLabelText('Name'));
    expect(parent).not.toHaveBeenCalled();
  });
});

describe('Skeleton presets', () => {
  it('renders rows, cells and cards', () => {
    const { container } = W(<><SkeletonList rows={3} /><SkeletonTable rows={2} cols={3} /><SkeletonCards count={4} /></>);
    expect(container.querySelectorAll('.tnu-sk-row')).toHaveLength(3);
    expect(container.querySelectorAll('.tnu-sk-tr')).toHaveLength(3);
    expect(container.querySelectorAll('.tnu-sk-card')).toHaveLength(4);
  });
  it('insets rows and table like real cells (stylesheet)', async () => {
    const { readFileSync } = await import('node:fs');
    const css = readFileSync('src/styles.css', 'utf8');
    expect(css).toMatch(/\.tnu-sk-row \{[^}]*padding: 10px var\(--tnu-cell-px/);
    expect(css).toMatch(/\.tnu-sk-table \{[^}]*padding: 0 var\(--tnu-cell-px/);
    expect(css).toMatch(/\.tnu-sk-tr \+ \.tnu-sk-tr \{[^}]*border-top/);
  });
});

describe('Drawer sheetOnPhone', () => {
  it('marks the overlay so the stylesheet can dock it to the bottom on phones', () => {
    W(<Drawer open onClose={() => {}} title="Panel" sheetOnPhone>x</Drawer>);
    expect(document.querySelector('.tnu-overlay')).toHaveClass('tnu-overlay--drawersheet');
  });
  it('does not mark it by default', () => {
    W(<Drawer open onClose={() => {}} title="Panel">x</Drawer>);
    expect(document.querySelector('.tnu-overlay')).not.toHaveClass('tnu-overlay--drawersheet');
  });
});

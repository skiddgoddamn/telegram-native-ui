import { fireEvent, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { AddTile, SortControl, Tabs, useHScroll } from '.';

describe('AddTile', () => {
  it('is a button, or a link with href', () => {
    const click = vi.fn();
    render(<><AddTile title="Add bot" hint="from BotFather" onClick={click} /><AddTile title="New agent" href="/a" /></>);
    fireEvent.click(screen.getByRole('button', { name: /Add bot/ }));
    expect(click).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('link', { name: /New agent/ }).getAttribute('href')).toBe('/a');
  });
  it('takes dropped and chosen files, filtered by accept', () => {
    const onFiles = vi.fn(), onReject = vi.fn();
    const { container } = render(<AddTile title="Add file" dropTitle="Drop" accept="image/*" multiple onFiles={onFiles} onReject={onReject} />);
    const tile = screen.getByRole('button', { name: 'Add file' });
    const png = new File(['x'], 'a.png', { type: 'image/png' }), txt = new File(['x'], 'a.txt', { type: 'text/plain' });
    fireEvent.dragEnter(tile);
    expect(tile.textContent).toContain('Drop');
    fireEvent.drop(tile, { dataTransfer: { files: [png, txt] } });
    expect(onFiles).toHaveBeenLastCalledWith([png]);
    expect(onReject).toHaveBeenLastCalledWith(txt, 'type');
    fireEvent.change(container.querySelector('input')!, { target: { files: [png] } });
    expect(onFiles).toHaveBeenCalledTimes(2);
  });
  it('does nothing when disabled', () => {
    const click = vi.fn();
    render(<AddTile title="Add" href="/x" disabled onClick={click} />);
    fireEvent.click(screen.getByText('Add'));
    expect(click).not.toHaveBeenCalled();
  });
});

describe('SortControl', () => {
  it('shows the field and direction and reports both picks', () => {
    const change = vi.fn();
    render(<SortControl options={[{ value: 'date', label: 'Date' }, { value: 'name', label: 'Name' }]} value="date" dir="desc" onChange={change} />);
    const btn = screen.getByRole('button', { name: 'Sort: Date, Descending' });
    fireEvent.click(btn);
    expect(screen.getByRole('menuitemradio', { name: 'Date' }).getAttribute('aria-checked')).toBe('true');
    fireEvent.click(screen.getByRole('menuitemradio', { name: 'Name' }));
    expect(change).toHaveBeenLastCalledWith('name', 'desc');
    fireEvent.click(btn);
    fireEvent.click(screen.getByRole('menuitemradio', { name: 'Ascending' }));
    expect(change).toHaveBeenLastCalledWith('date', 'asc');
  });
});

describe('useHScroll', () => {
  function Strip({ onPick }: { onPick: () => void }) {
    const ref = useRef<HTMLDivElement>(null);
    useHScroll(ref);
    return <div ref={ref} data-testid="strip"><button onClick={onPick}>one</button></div>;
  }
  const setup = () => {
    const pick = vi.fn();
    render(<Strip onPick={pick} />);
    const el = screen.getByTestId('strip');
    Object.defineProperty(el, 'scrollWidth', { value: 500 }); Object.defineProperty(el, 'clientWidth', { value: 200 });
    return { el, pick, btn: screen.getByRole('button') };
  };
  // jsdom has no PointerEvent: a MouseEvent with pointerType is what the handler reads
  const pointer = (target: EventTarget, type: string, clientX: number, pointerType = 'mouse') => {
    const e = new MouseEvent(type, { bubbles: true, clientX, button: 0 });
    Object.defineProperty(e, 'pointerType', { value: pointerType });
    target.dispatchEvent(e);
  };
  it('turns the wheel into sideways scroll and lets the page scroll at the edges', () => {
    const { el } = setup();
    expect(fireEvent.wheel(el, { deltaY: 100 })).toBe(false);
    expect(el.scrollLeft).toBe(100);
    el.scrollLeft = 0;
    expect(fireEvent.wheel(el, { deltaY: -100 })).toBe(true);
  });
  it('drags with the mouse without clicking, and a plain click still works', () => {
    const { el, pick, btn } = setup();
    pointer(btn, 'pointerdown', 150); pointer(window, 'pointermove', 90); pointer(window, 'pointerup', 90);
    fireEvent.click(btn);
    expect(el.scrollLeft).toBe(60);
    expect(pick).not.toHaveBeenCalled();
    pointer(btn, 'pointerdown', 150); pointer(window, 'pointerup', 150);
    fireEvent.click(btn);
    expect(pick).toHaveBeenCalledTimes(1);
  });
  it('leaves touch to the browser', () => {
    const { el, btn } = setup();
    pointer(btn, 'pointerdown', 150, 'touch'); pointer(window, 'pointermove', 50, 'touch');
    expect(el.scrollLeft).toBe(0);
  });
  it('scrollable Tabs still selects on click and arrow keys', () => {
    const change = vi.fn();
    render(<Tabs scrollable variant="glass" label="Cats" value="a" onChange={change} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} />);
    fireEvent.click(screen.getByRole('tab', { name: 'B' }));
    fireEvent.keyDown(screen.getByRole('tablist'), { key: 'ArrowRight' });
    expect(change.mock.calls).toEqual([['b'], ['b']]);
  });
});

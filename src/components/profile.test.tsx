import { readFileSync } from 'node:fs';
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, screen, fireEvent, cleanup, waitFor, act } from '@testing-library/react';
import { useState } from 'react';
import { AppRoot, IconButton, PhotoCarousel, ProfileCard, ProfileDeck, PhotoGridEditor, CardGrid, ProfileCardSkeleton, ProfileDeckSkeleton, CellSkeleton, CardSkeleton, SkeletonList, Skeleton, Section, sheenPlacement } from '../index';

const W = (n: React.ReactNode) => render(<AppRoot>{n}</AppRoot>);
const P = (n: number) => Array.from({ length: n }, (_, i) => ({ src: `data:image/gif;base64,${i}`, alt: `p${i}` }));
afterEach(cleanup);

describe('PhotoCarousel', () => {
  it('renders bars and switches on tap zones', () => {
    const onIndexChange = vi.fn();
    const { container } = W(<PhotoCarousel photos={P(3)} onIndexChange={onIndexChange} />);
    expect(container.querySelectorAll('.tnu-carousel__bar')).toHaveLength(3);
    fireEvent.click(screen.getByRole('button', { name: 'Next photo' }));
    expect(onIndexChange).toHaveBeenCalledWith(1);
    const imgs = container.querySelectorAll('img');
    expect(imgs[1]!.hasAttribute('aria-hidden')).toBe(false);
    expect(imgs[0]!.getAttribute('aria-hidden')).toBe('true');
  });
  it('one photo: no bars, no nav buttons', () => {
    const { container } = W(<PhotoCarousel photos={P(1)} />);
    expect(screen.queryByRole('button', { name: 'Next photo' })).toBeNull();
    expect(container.querySelectorAll('.tnu-carousel__bar')).toHaveLength(0);
  });
  it('empty: renders placeholder', () => {
    const { container } = W(<PhotoCarousel photos={[]} placeholder={<span>no</span>} />);
    expect(screen.getByText('no')).toBeTruthy();
    expect(container.querySelector('img')).toBeNull();
  });
  it('clamps at ends', () => {
    const onIndexChange = vi.fn();
    W(<PhotoCarousel photos={P(2)} index={1} onIndexChange={onIndexChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Next photo' }));
    expect(onIndexChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Previous photo' }));
    expect(onIndexChange).toHaveBeenCalledWith(0);
  });
});

describe('ProfileCard', () => {
  it('ProfileCard shows name, age and chips', () => {
    const { container } = W(<ProfileCard photos={P(1)} name="Anna" age={24} chips={['Hiking', 'Jazz']} />);
    expect(screen.getByText('Anna, 24')).toBeTruthy();
    expect(container.querySelectorAll('.tnu-chip2')).toHaveLength(2);
  });
});

describe('ProfileDeck', () => {
  const setup = (items = ['a', 'b'], extra: Partial<React.ComponentProps<typeof ProfileDeck<string>>> = {}) => {
    const onSwipe = vi.fn(); const onEmpty = vi.fn();
    const r = W(<ProfileDeck items={items} getKey={(x) => x} renderCard={(x) => <div>card-{x}</div>} onSwipe={onSwipe} onEmpty={onEmpty} empty={<span>nobody</span>} {...extra} />);
    const top = () => r.container.querySelector('.tnu-deck__card--top') as HTMLElement;
    return { onSwipe, onEmpty, top, ...r };
  };
  const drag = (el: HTMLElement, x: number, y: number, release = true) => {
    fireEvent.pointerDown(el, { pointerId: 1, clientX: 0, clientY: 0 });
    fireEvent.pointerMove(el, { pointerId: 1, clientX: x, clientY: y });
    if (release) fireEvent.pointerUp(el, { pointerId: 1, clientX: x, clientY: y });
  };
  it('deck swipeOnly: buttons stay in the DOM and work, deck announces arrow shortcuts', async () => {
    const { onSwipe, container } = setup(['a', 'b'], { swipeOnly: true });
    const deck = container.querySelector('.tnu-deck')!;
    expect(deck).toHaveClass('tnu-deck--swipe-only'); expect(deck).toHaveAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight');
    const like = screen.getByRole('button', { name: 'Like' }); expect(screen.getByRole('button', { name: 'Skip' })).toBeInTheDocument();
    fireEvent.click(like); await new Promise((r) => setTimeout(r, 300));
    expect(onSwipe).toHaveBeenCalledWith('a', 'right');
  });
  it('deck: Like button swipes right and advances', async () => {
    const { onSwipe, top } = setup();
    fireEvent.click(screen.getByRole('button', { name: 'Like' }));
    await waitFor(() => expect(onSwipe).toHaveBeenCalledWith('a', 'right'));
    await waitFor(() => expect(top().textContent).toContain('card-b'));
  });
  it('deck: ArrowLeft = skip', async () => {
    const { onSwipe } = setup();
    fireEvent.keyDown(screen.getByRole('group', { name: 'Profiles' }), { key: 'ArrowLeft' });
    await waitFor(() => expect(onSwipe).toHaveBeenCalledWith('a', 'left'));
  });
  it('deck: pointer drag past threshold swipes, short drag returns', async () => {
    const { onSwipe, top } = setup();
    drag(top(), 40, 0);
    await waitFor(() => expect(top().style.transform).toBe(''));
    await new Promise((r) => setTimeout(r, 300));
    expect(onSwipe).not.toHaveBeenCalled();
    drag(top(), 150, 10);
    await waitFor(() => expect(onSwipe).toHaveBeenCalledWith('a', 'right'));
  });
  it('deck: vertical drag is ignored', async () => {
    const { onSwipe, top } = setup();
    drag(top(), 30, 120);
    expect(top().style.transform).toBe('');
    await new Promise((r) => setTimeout(r, 300));
    expect(onSwipe).not.toHaveBeenCalled();
  });
  it('deck: calls onEmpty and renders empty', async () => {
    const { onEmpty } = setup(['a']);
    fireEvent.click(screen.getByRole('button', { name: 'Skip' }));
    await waitFor(() => expect(screen.getByText('nobody')).toBeTruthy());
    expect(onEmpty).toHaveBeenCalledTimes(1);
  });
  it('deck: card name is a neutral label or getLabel, never the key', () => {
    const { top } = setup(['k1', 'k2']);
    expect(top().getAttribute('aria-label')).toBe('Profile 1 of 2');
    cleanup();
    const r = setup(['k1'], { getLabel: (x) => `Name ${x}` });
    expect(r.top().getAttribute('aria-label')).toBe('Name k1');
  });
  it('deck: a swiped key that is removed and re-added shows again', async () => {
    const props = { getKey: (x: string) => x, renderCard: (x: string) => <div>card-{x}</div>, onSwipe: vi.fn() };
    const r = W(<ProfileDeck items={['a', 'b']} {...props} />);
    fireEvent.click(screen.getByRole('button', { name: 'Like' }));
    await waitFor(() => expect(props.onSwipe).toHaveBeenCalled());
    r.rerender(<AppRoot><ProfileDeck items={['b']} {...props} /></AppRoot>);
    r.rerender(<AppRoot><ProfileDeck items={['a', 'b']} {...props} /></AppRoot>);
    expect(r.container.querySelector('.tnu-deck__card--top')!.textContent).toContain('card-a');
  });
  it('deck: a card removed in onSwipe and re-added after a failed like shows again', async () => {
    let returned = false;
    const Host = () => {
      const [items, setItems] = useState(['a', 'b']);
      return <ProfileDeck items={items} getKey={(x) => x} renderCard={(x) => <div>card-{x}</div>}
        onSwipe={(x) => { setItems((l) => l.filter((y) => y !== x)); setTimeout(() => { returned = true; setItems((l) => [x, ...l]); }, 0); }} />;
    };
    const r = W(<Host />);
    fireEvent.click(screen.getByRole('button', { name: 'Like' }));
    await waitFor(() => expect(returned).toBe(true), { timeout: 3000 });
    await waitFor(() => expect(r.container.querySelector('.tnu-deck__card--top')!.textContent).toContain('card-a'), { timeout: 3000 });
  });
  it('deck: no onSwipe if the card left items mid-fly', async () => {
    const props = { getKey: (x: string) => x, renderCard: (x: string) => <div>card-{x}</div>, onSwipe: vi.fn() };
    const r = W(<ProfileDeck items={['a', 'b']} {...props} />);
    fireEvent.click(screen.getByRole('button', { name: 'Like' }));
    r.rerender(<AppRoot><ProfileDeck items={['b']} {...props} /></AppRoot>);
    await new Promise((x) => setTimeout(x, 300));
    expect(props.onSwipe).not.toHaveBeenCalled();
  });
  it('deck: reduced motion still follows the finger and throws a gesture (direct manipulation)', async () => {
    const mm = vi.fn().mockReturnValue({ matches: true });
    vi.stubGlobal('matchMedia', mm);
    try {
      const { top, onSwipe } = setup();
      const el = top();
      drag(el, 150, 10);
      expect(el).not.toHaveClass('tnu-deck__card--fly');
      await waitFor(() => expect(onSwipe).toHaveBeenCalledWith('a', 'right'));
    } finally { vi.unstubAllGlobals(); }
  });
});

describe('PhotoGridEditor', () => {
  const G = (ids: string[]) => ids.map((id) => ({ id, src: `data:image/gif;base64,${id}` }));
  const noop = () => {};
  const file = (n: string, type = 'image/png') => new File(['x'], n, { type });
  const pick = (c: HTMLElement, files: File[]) => fireEvent.change(c.querySelector('input[type=file]')!, { target: { files } });
  it('marks first as main and hides add at max', () => {
    const { container } = W(<PhotoGridEditor photos={G(['a', 'b', 'c', 'd', 'e', 'f'])} onAdd={noop} onRemove={noop} onReorder={noop} />);
    expect(container.querySelector('[data-tnu-cell="0"]')!.textContent).toContain('Main');
    expect(screen.queryByRole('button', { name: 'Add photo' })).toBeNull();
  });
  it('make main reorders', () => {
    const onReorder = vi.fn();
    W(<PhotoGridEditor photos={G(['a', 'b', 'c'])} onAdd={noop} onRemove={noop} onReorder={onReorder} />);
    fireEvent.click(screen.getAllByRole('button', { name: 'Photo actions' })[2]!);
    fireEvent.click(screen.getByRole('menuitem', { name: 'Make main' }));
    expect(onReorder).toHaveBeenCalledWith(['c', 'a', 'b']);
  });
  it('move right swaps neighbours', () => {
    const onReorder = vi.fn();
    W(<PhotoGridEditor photos={G(['a', 'b', 'c'])} onAdd={noop} onRemove={noop} onReorder={onReorder} />);
    fireEvent.click(screen.getAllByRole('button', { name: 'Photo actions' })[0]!);
    fireEvent.click(screen.getByRole('menuitem', { name: 'Move right' }));
    expect(onReorder).toHaveBeenCalledWith(['b', 'a', 'c']);
  });
  it('menu omits inapplicable actions', () => {
    W(<PhotoGridEditor photos={G(['a', 'b', 'c'])} onAdd={noop} onRemove={noop} onReorder={noop} />);
    fireEvent.click(screen.getAllByRole('button', { name: 'Photo actions' })[1]!);
    expect(screen.getByRole('menuitem', { name: 'Make main' })).toBeTruthy();
    expect(screen.queryByRole('menuitem', { name: 'Move left' })).toBeNull();
    expect(screen.getByRole('menuitem', { name: 'Move right' })).toBeTruthy();
  });
  it('photo label is overridable', () => {
    W(<PhotoGridEditor photos={G(['a', 'b'])} onAdd={noop} onRemove={noop} onReorder={noop} labels={{ photo: (i) => `Фото ${i + 1}` }} />);
    expect(screen.getAllByRole('button', { name: 'Remove photo' })[0]).toHaveAccessibleDescription('Фото 1');
  });
  it('remove disabled at min', () => {
    W(<PhotoGridEditor photos={G(['a'])} onAdd={noop} onRemove={noop} onReorder={noop} />);
    expect((screen.getByRole('button', { name: 'Remove photo' }) as HTMLButtonElement).disabled).toBe(true);
  });
  it('extra files over max are rejected', () => {
    const onAdd = vi.fn(), onReject = vi.fn();
    const { container } = W(<PhotoGridEditor photos={G(['a', 'b', 'c', 'd', 'e'])} onAdd={onAdd} onRemove={noop} onReorder={noop} onReject={onReject} />);
    const [f1, f2, f3] = [file('1.png'), file('2.png'), file('3.png')];
    pick(container, [f1, f2, f3]);
    expect(onAdd).toHaveBeenCalledWith([f1]);
    expect(onReject).toHaveBeenCalledWith([f2, f3], 'limit');
  });
  it('wrong type rejected', () => {
    const onAdd = vi.fn(), onReject = vi.fn();
    const { container } = W(<PhotoGridEditor photos={G(['a'])} onAdd={onAdd} onRemove={noop} onReorder={noop} onReject={onReject} />);
    const f = file('a.txt', 'text/plain');
    pick(container, [f]);
    expect(onReject).toHaveBeenCalledWith([f], 'type');
    expect(onAdd).not.toHaveBeenCalled();
  });
  it('gives each cell button a distinguishable description', () => {
    W(<PhotoGridEditor photos={G(['a', 'b'])} onAdd={noop} onRemove={noop} onReorder={noop} />);
    const [r0, r1] = screen.getAllByRole('button', { name: 'Remove photo' });
    expect(r0).toHaveAccessibleDescription('Photo 1');
    expect(r1).toHaveAccessibleDescription('Photo 2');
  });
  describe('long-press drag', () => {
    beforeEach(() => { vi.useFakeTimers(); });
    afterEach(() => { vi.useRealTimers(); });
    const cell = (c: HTMLElement, i: number) => c.querySelector<HTMLElement>(`[data-tnu-cell="${i}"]`)!;
    it('lost capture after long-press ends the drag without reordering', () => {
      const onReorder = vi.fn();
      const { container } = W(<PhotoGridEditor photos={G(['a', 'b', 'c'])} onAdd={noop} onRemove={noop} onReorder={onReorder} />);
      fireEvent.pointerDown(cell(container, 0), { pointerId: 1, clientX: 5, clientY: 5 });
      act(() => { vi.advanceTimersByTime(400); });
      expect(cell(container, 0).className).toContain('tnu-pgrid__cell--drag');
      expect(container.querySelector('.tnu-pgrid')!.className).toContain('tnu-pgrid--dragging');
      fireEvent.lostPointerCapture(cell(container, 0), { pointerId: 1 });
      expect(cell(container, 0).className).not.toContain('tnu-pgrid__cell--drag');
      fireEvent.pointerUp(cell(container, 2), { pointerId: 1 });
      expect(onReorder).not.toHaveBeenCalled();
    });
    it('cancel during drag does not reorder; early move keeps scrolling', () => {
      const onReorder = vi.fn();
      const { container } = W(<PhotoGridEditor photos={G(['a', 'b', 'c'])} onAdd={noop} onRemove={noop} onReorder={onReorder} />);
      fireEvent.pointerDown(cell(container, 0), { pointerId: 1, clientX: 5, clientY: 5 });
      fireEvent.pointerMove(cell(container, 0), { pointerId: 1, clientX: 40, clientY: 5 });
      act(() => { vi.advanceTimersByTime(400); });
      expect(cell(container, 0).className).not.toContain('tnu-pgrid__cell--drag');
      fireEvent.pointerDown(cell(container, 1), { pointerId: 2, clientX: 5, clientY: 5 });
      act(() => { vi.advanceTimersByTime(400); });
      fireEvent.pointerCancel(cell(container, 1), { pointerId: 2 });
      expect(onReorder).not.toHaveBeenCalled();
      expect(cell(container, 1).className).not.toContain('tnu-pgrid__cell--drag');
    });
  });
});

describe('CardGrid', () => {
  it('renders children and sets size variables via CSSOM', () => {
    const { container } = W(<CardGrid minItemWidth={200} gap={8}><i>1</i><i>2</i></CardGrid>);
    const g = container.querySelector('.tnu-cardgrid') as HTMLElement;
    expect(g.children.length).toBe(2);
    expect(g.style.getPropertyValue('--tnu-grid-min')).toBe('200px');
    expect(g.style.getPropertyValue('--tnu-grid-gap')).toBe('8px');
  });
});

describe('ProfileDeck 0.55.3', () => {
  const mk = (extra: Partial<React.ComponentProps<typeof ProfileDeck<string>>> = {}) => {
    const onSwipe = vi.fn();
    const r = render(<AppRoot><ProfileDeck items={['a', 'b']} getKey={(x) => x} renderCard={(x) => <div>card-{x}</div>} onSwipe={onSwipe} {...extra} /></AppRoot>);
    const top = () => r.container.querySelector('.tnu-deck__card--top') as HTMLElement;
    return { onSwipe, top, ...r };
  };
  const touch = (el: HTMLElement, type: 'touchStart' | 'touchMove', x: number, y: number) => fireEvent[type](el, { touches: [{ clientX: x, clientY: y }] });
  it('axis lock: a horizontal touch move is cancelled (page does not scroll), a vertical one is left to the browser', () => {
    const { top } = mk();
    touch(top(), 'touchStart', 100, 100);
    expect(touch(top(), 'touchMove', 140, 104)).toBe(false); // horizontal: preventDefault called
    touch(top(), 'touchStart', 100, 100);
    expect(touch(top(), 'touchMove', 104, 150)).toBe(true); // vertical: untouched
  });
  it('the card allows only vertical panning natively', () => {
    expect(readFileSync('src/styles.css', 'utf8')).toMatch(/\.tnu-deck__card--top \{[^}]*touch-action: pan-y/);
  });
  it('threshold: a short drag springs back and does not swipe, a long one swipes', async () => {
    const { top, onSwipe } = mk();
    fireEvent.pointerDown(top(), { pointerId: 1, clientX: 0, clientY: 0 }); fireEvent.pointerMove(top(), { pointerId: 1, clientX: 50, clientY: 0 });
    await waitFor(() => expect(top().dataset.dir).toBe('like')); expect(top().style.transform).toMatch(/rotate\((?!0\.00deg)/);
    fireEvent.pointerUp(top(), { pointerId: 1, clientX: 50, clientY: 0 });
    await waitFor(() => { expect(top().style.transform).toBe(''); });
    expect(onSwipe).not.toHaveBeenCalled();
    fireEvent.pointerDown(top(), { pointerId: 2, clientX: 0, clientY: 0 }); fireEvent.pointerMove(top(), { pointerId: 2, clientX: 140, clientY: 0 }); fireEvent.pointerUp(top(), { pointerId: 2, clientX: 140, clientY: 0 });
    await waitFor(() => expect(onSwipe).toHaveBeenCalledWith('a', 'right'));
  });
  it('the next card rises by a stack class, not per-frame writes; the card follows the finger in 2D', async () => {
    const { top, container } = mk();
    fireEvent.pointerDown(top(), { pointerId: 1, clientX: 0, clientY: 0 }); fireEvent.pointerMove(top(), { pointerId: 1, clientX: 48, clientY: 20 });
    await waitFor(() => expect(top().style.transform).toMatch(/translate3d\(48(\.0)?px, 20(\.0)?px, 0(px)?\)/));
    const stack = container.querySelector<HTMLElement>('.tnu-deck__stack')!;
    expect(stack).toHaveClass('tnu-deck__stack--moving');
    const next = container.querySelector<HTMLElement>('.tnu-deck__card--next')!;
    expect(next.style.transform).toBe(''); expect(next.style.opacity).toBe('');
    /* perf guard: no custom properties on the cards or the stack per frame (they restyle the whole subtree); the sheen is not touched */
    for (const el of container.querySelectorAll<HTMLElement>('.tnu-deck__card, .tnu-deck__stack, .tnu-sheen')) expect([...el.style].filter((k) => k.startsWith('--'))).toEqual([]);
  });
  it('a committed drag flies off diagonally along the release direction with extra spin', async () => {
    const { top, onSwipe } = mk();
    const el = top(); const seen: string[] = [];
    const obs = new MutationObserver(() => seen.push(el.style.transform)); obs.observe(el, { attributes: true, attributeFilter: ['style'] });
    fireEvent.pointerDown(el, { pointerId: 1, clientX: 0, clientY: 0 });
    for (let i = 1; i <= 6; i++) fireEvent.pointerMove(el, { pointerId: 1, clientX: 24 * i, clientY: 12 * i });
    fireEvent.pointerUp(el, { pointerId: 1, clientX: 144, clientY: 72 });
    await waitFor(() => expect(onSwipe).toHaveBeenCalledWith('a', 'right')); obs.disconnect();
    const last = seen.filter(Boolean).at(-1)!;
    const m = /translate3d\((-?[\d.]+)px, (-?[\d.]+)px, 0(?:px)?\) rotate\((-?[\d.]+)deg\)/.exec(last)!;
    expect(Number(m[1])).toBeGreaterThan(300); expect(Number(m[2])).toBeGreaterThan(60); expect(Number(m[3])).toBeGreaterThan(20);
  });
  it('reduced motion: no fly-out transform, a cross-fade with the like cue', async () => {
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('reduce'), media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, onchange: null, dispatchEvent: () => false }));
    const { top, onSwipe } = mk();
    fireEvent.click(screen.getByRole('button', { name: 'Like' }));
    expect(top().style.transform).toBe(''); expect(top().dataset.dir).toBe('like'); expect(top()).toHaveClass('tnu-deck__card--fly');
    await waitFor(() => expect(onSwipe).toHaveBeenCalledWith('a', 'right')); vi.unstubAllGlobals();
    expect(readFileSync('src/styles.css', 'utf8')).toMatch(/reduced motion: a plain cross-fade/);
  });
  it('likeDirection="left" mirrors drag, arrow keys, stamps and button order; onSwipe keeps right = like', async () => {
    const { top, onSwipe, container } = mk({ likeDirection: 'left', extraAction: <button type="button">Write</button> });
    const names = [...container.querySelectorAll('.tnu-deck__actions button')].map((b) => b.getAttribute('aria-label') ?? b.textContent);
    expect(names).toEqual(['Like', 'Write', 'Skip']);
    expect(container.querySelector('.tnu-deck')).toHaveAttribute('data-like', 'left');
    fireEvent.pointerDown(top(), { pointerId: 1, clientX: 0, clientY: 0 }); fireEvent.pointerMove(top(), { pointerId: 1, clientX: -50, clientY: 0 });
    await waitFor(() => expect(top().dataset.dir).toBe('like')); fireEvent.pointerUp(top(), { pointerId: 1, clientX: -50, clientY: 0 });
    fireEvent.keyDown(screen.getByRole('group', { name: 'Profiles' }), { key: 'ArrowLeft' });
    await waitFor(() => expect(onSwipe).toHaveBeenCalledWith('a', 'right'));
  });
  it('default order is skip, extra, like; fill adds the modifier; swipeOnly keeps the buttons', () => {
    const { container } = mk({ fill: true, swipeOnly: true, extraAction: <button type="button">Write</button> });
    expect([...container.querySelectorAll('.tnu-deck__actions button')].map((b) => b.getAttribute('aria-label') ?? b.textContent)).toEqual(['Skip', 'Write', 'Like']);
    expect(container.querySelector('.tnu-deck')).toHaveClass('tnu-deck--fill', 'tnu-deck--swipe-only');
  });
});

describe('ProfileDeck 0.56: tap and sheen', () => {
  const mk = (extra: Partial<React.ComponentProps<typeof ProfileDeck<string>>> = {}) => {
    const onSwipe = vi.fn(); const onCardTap = vi.fn();
    const r = render(<AppRoot><ProfileDeck items={['a', 'b']} getKey={(x) => x} renderCard={(x) => <div>card-{x}<button type="button">inner</button></div>} onSwipe={onSwipe} onCardTap={onCardTap} {...extra} /></AppRoot>);
    const top = () => r.container.querySelector('.tnu-deck__card--top') as HTMLElement;
    return { onSwipe, onCardTap, top, ...r };
  };
  it('a short still press is a tap: onCardTap(item), no swipe', () => {
    const { top, onCardTap, onSwipe } = mk();
    fireEvent.pointerDown(top(), { pointerId: 1, clientX: 10, clientY: 10 }); fireEvent.pointerMove(top(), { pointerId: 1, clientX: 13, clientY: 12 }); fireEvent.pointerUp(top(), { pointerId: 1, clientX: 13, clientY: 12 });
    expect(onCardTap).toHaveBeenCalledWith('a'); expect(onSwipe).not.toHaveBeenCalled();
  });
  it('no tap after movement or on a button inside the card', () => {
    const { top, onCardTap } = mk();
    fireEvent.pointerDown(top(), { pointerId: 1, clientX: 0, clientY: 0 }); fireEvent.pointerMove(top(), { pointerId: 1, clientX: 0, clientY: 30 }); fireEvent.pointerUp(top(), { pointerId: 1, clientX: 0, clientY: 30 });
    const inner = screen.getAllByRole('button', { name: 'inner' }).find((b) => top().contains(b))!;
    fireEvent.pointerDown(inner, { pointerId: 2, clientX: 0, clientY: 0 }); fireEvent.pointerUp(inner, { pointerId: 2, clientX: 0, clientY: 0 });
    expect(onCardTap).not.toHaveBeenCalled();
  });
  it('sheen is opt-in and never takes pointer events', () => {
    const off = mk(); expect(off.container.querySelector('.tnu-sheen')).toBeNull(); cleanup();
    const on = mk({ sheen: true }); expect(on.top().querySelector(':scope > .tnu-sheen')).toBeNull(); cleanup();
    const card = W(<ProfileDeck items={['a', 'b']} getKey={(x) => x} sheen renderCard={(x) => <ProfileCard photos={[{ src: `${x}.jpg` }]} name={x} />} onSwipe={() => {}} />);
    const tops = card.container.querySelectorAll('.tnu-deck__card--top .tnu-profile__photo > .tnu-sheen');
    expect(tops).toHaveLength(1); expect(tops[0]).toHaveAttribute('aria-hidden', 'true');
    expect(readFileSync('src/styles.css', 'utf8')).toMatch(/\.tnu-sheen \{[^}]*pointer-events: none/);
  });
  it('sheen placement is seeded: stable per seed, different across seeds, inside the photo', () => {
    expect(sheenPlacement('a.jpg')).toEqual(sheenPlacement('a.jpg'));
    const ps = ['a.jpg', 'b.jpg', 'c.jpg'].map(sheenPlacement);
    expect(new Set(ps.map((p) => `${p.x}/${p.y}/${p.angle}`)).size).toBe(3);
    for (const p of ps) { expect(p.x).toBeGreaterThanOrEqual(15); expect(p.x).toBeLessThan(85); expect(p.y).toBeLessThan(40); }
    expect(readFileSync('src/styles.css', 'utf8')).not.toMatch(/\.tnu-sheen[^{]*\{[^}]*linear-gradient/);
  });
  it('ProfileCard sheen prop renders the overlay on the photo', () => {
    const r = W(<ProfileCard photos={P(1)} name="A" sheen />);
    expect(r.container.querySelector('.tnu-profile__photo .tnu-sheen')).not.toBeNull();
  });
});

describe('ProfileDeck likeButtonSide', () => {
  it('renderStamp replaces the text stamps', () => {
    const r = W(<ProfileDeck items={['a']} getKey={(x) => x} renderCard={(x) => <div>{x}</div>} renderStamp={(k) => <i>{k === 'like' ? 'L!' : 'S!'}</i>} onSwipe={() => {}} />);
    expect(r.container.querySelector('.tnu-deck__stamp--like.tnu-deck__stamp--custom')).toHaveTextContent('L!');
    expect(r.container.querySelector('.tnu-deck__stamp--skip')).toHaveTextContent('S!');
  });
  it('puts like on the right while swipe-left likes', () => {
    const r = W(<ProfileDeck items={['a']} getKey={(x) => x} renderCard={(x) => <div>{x}</div>} likeDirection="left" likeButtonSide="right" onSwipe={() => {}} />);
    const btns = [...r.container.querySelectorAll('.tnu-deck__actions .tnu-deck__btn')];
    expect(btns[0]).toHaveClass('tnu-deck__btn--skip'); expect(btns[1]).toHaveClass('tnu-deck__btn--like');
  });
});

describe('ProfileDeck 0.56: details and fixed actions', () => {
  it('renderDetails wraps card + details in a vertical scroller; actionsPlacement fixed adds the modifier', () => {
    const r = W(<ProfileDeck items={['a', 'b']} getKey={(x) => x} renderCard={(x) => <div>card-{x}</div>} renderDetails={(x) => <p>about-{x}</p>} actionsPlacement="fixed" onSwipe={() => {}} />);
    const top = r.container.querySelector('.tnu-deck__card--top')!;
    expect(top.querySelector('.tnu-deck__scroll .tnu-deck__details')!.textContent).toBe('about-a');
    expect(r.container.querySelector('.tnu-deck')).toHaveClass('tnu-deck--details', 'tnu-deck--actions-fixed');
    const css = readFileSync('src/styles.css', 'utf8');
    expect(css).toMatch(/\.tnu-deck__scroll \{[^}]*overflow-y: auto/);
    expect(css).toMatch(/actions-fixed[^{]*> \.tnu-deck__actions \{[^}]*position: fixed; [^}]*--tnu-tabbar-space/);
  });
  it('default stays inline without a scroller', () => {
    const r = W(<ProfileDeck items={['a']} getKey={(x) => x} renderCard={(x) => <div>card-{x}</div>} onSwipe={() => {}} />);
    expect(r.container.querySelector('.tnu-deck__scroll')).toBeNull(); expect(r.container.querySelector('.tnu-deck--actions-fixed')).toBeNull();
  });
});

describe('ProfileDeck 0.57.1: fixed bar on a scrolling page', () => {
  it('page padding clears the bar outside fill; the stack gap is fill-only', () => {
    const css = readFileSync('src/styles.css', 'utf8');
    expect(css).toMatch(/\.tnu-page:has\(> \.tnu-deck--actions-fixed:not\(\.tnu-deck--fill\)[^{]*\{ padding-bottom: calc\([^}]*76px/);
    expect(css).toMatch(/\.tnu-deck--fill\.tnu-deck--actions-fixed:not\(\.tnu-deck--details\)/);
  });
});

describe('ProfileCard aspect', () => {
  it('passes the aspect to the carousel; default stays 3/4', () => {
    const sq = W(<ProfileCard photos={P(1)} name="A" aspect="1/1" />);
    expect(sq.container.querySelector('.tnu-profile__photo .tnu-carousel')).toHaveClass('tnu-carousel--1x1'); cleanup();
    const df = W(<ProfileCard photos={P(1)} name="A" />);
    expect(df.container.querySelector('.tnu-carousel')).toHaveClass('tnu-carousel--3x4');
    expect(readFileSync('src/styles.css', 'utf8')).toMatch(/\.tnu-carousel__img \{[^}]*object-fit: cover/);
  });
});

describe('skeletons 0.58', () => {
  it('ProfileCardSkeleton uses the real ProfileCard/carousel classes, aspect, chips and the like circle', () => {
    const r = W(<CardGrid><ProfileCardSkeleton aspect="1/1" like chips={3} /></CardGrid>);
    const a = r.container.querySelector('article.tnu-profile.tnu-profile--sk')!;
    expect(a).toHaveAttribute('aria-hidden', 'true');
    expect(a.querySelector('.tnu-profile__photo > .tnu-carousel.tnu-carousel--1x1')).not.toBeNull();
    expect(a.querySelectorAll('.tnu-profile__chips .tnu-chip2')).toHaveLength(3);
    expect(a.querySelector('.tnu-profile__photo > .tnu-sk-like')).not.toBeNull();
    expect(a.querySelector('.tnu-profile__title .tnu-sk-inline')).not.toBeNull();
  });
  it('ProfileDeckSkeleton mirrors the deck modifiers', () => {
    const r = W(<ProfileDeckSkeleton fill details actionsPlacement="fixed" extra />);
    expect(r.container.querySelector('.tnu-deck')).toHaveClass('tnu-deck--sk', 'tnu-deck--fill', 'tnu-deck--details', 'tnu-deck--actions-fixed');
    expect(r.container.querySelector('.tnu-deck__card--top .tnu-deck__scroll .tnu-profile--sk')).not.toBeNull();
    expect(r.container.querySelectorAll('.tnu-deck__actions .tnu-deck__btn')).toHaveLength(2);
  });
  it('CellSkeleton and SkeletonList rows are real Cell boxes with the asked slots', () => {
    const r = W(<Section><SkeletonList rows={3} avatar={56} subtitle /></Section>);
    const rows = r.container.querySelectorAll('.tnu-cell.tnu-cell--sk');
    expect(rows).toHaveLength(3);
    expect(rows[0]!.querySelector('.tnu-cell__before .tnu-skeleton--circle')).not.toBeNull();
    expect(rows[0]!.querySelector('.tnu-cell__subtitle')).not.toBeNull();
    cleanup();
    const c = W(<CellSkeleton after />);
    expect(c.container.querySelector('.tnu-cell__after')).not.toBeNull(); expect(c.container.querySelector('.tnu-cell__before')).toBeNull();
    cleanup();
    const old = W(<SkeletonList rows={2} />); expect(old.container.querySelector('.tnu-sk-list')).not.toBeNull();
  });
  it('CardSkeleton: real Card box, media child height', () => {
    const r = W(<CardSkeleton media={112} />);
    expect(r.container.querySelector('.tnu-card.tnu-card--sk .tnu-card__media .tnu-skeleton--block')!.getAttribute('style')).toContain('--tnu-sk-h: 112px');
  });
  it('delay: per skeleton or inherited from a container; CSS keeps the box and fades in after the delay', () => {
    const r = W(<><Skeleton delay={300} /><ProfileCardSkeleton delay={0} /></>);
    expect(r.container.querySelector('.tnu-skeleton')!.getAttribute('style')).toContain('--tnu-sk-delay: 300ms');
    expect((r.container.querySelector('.tnu-profile--sk') as HTMLElement).style.getPropertyValue('--tnu-sk-delay')).toBe('0ms');
    expect(readFileSync('src/styles.css', 'utf8')).toMatch(/\.tnu-skeleton \{ animation: tnu-sk-in [^}]*var\(--tnu-sk-delay, 150ms\)/);
  });
});

describe('ProfileCard compact + IconButton glass badge', () => {
  it('compact: one 1:1 photo, no carousel nav, badge in the title line, overlay top-right, no chips', () => {
    const { container } = W(<ProfileCard variant="compact" photos={P(3)} name="Anastasia-Very-Long-Name" age={24} subtitle="Moscow, 2 km" chips={['Jazz']} highlights="x" badge={<span>new</span>} overlay={<button type="button">like</button>} />);
    expect(container.querySelector('.tnu-profile--compact')).not.toBeNull();
    expect(container.querySelectorAll('img')).toHaveLength(1);
    expect(container.querySelector('.tnu-carousel__bar')).toBeNull();
    expect(container.querySelector('.tnu-profile__title .tnu-profile__tbadge')?.textContent).toBe('new');
    expect(container.querySelector('.tnu-profile__overlay button')).not.toBeNull();
    expect(container.querySelector('.tnu-chip')).toBeNull();
    expect(container.querySelector('.tnu-profile__hl')).toBeNull();
  });
  it('compact css: min info height, two-line clamp on the title, ellipsis on subtitle', () => {
    const css = readFileSync('src/styles.css', 'utf8');
    expect(css).toMatch(/\.tnu-profile--compact \.tnu-profile__info \{[^}]*min-height: var\(--tnu-profile-compact-info-h/);
    expect(css).toMatch(/\.tnu-profile--compact \.tnu-profile__title \{[^}]*-webkit-line-clamp: 2/);
    expect(css).toMatch(/\.tnu-tabswrap--end \.tnu-tabs \{[^}]*mask-image/);
    expect(css).toMatch(/\.tnu-profile--compact \.tnu-profile__sub \{[^}]*text-overflow: ellipsis/);
  });
});

describe('IconButton badge', () => {
  it('glass variant with a count badge, capped and in the accessible name', () => {
    const { container, rerender } = W(<IconButton variant="glass" icon="filter" label="Filters" badge={3} />);
    const b = screen.getByRole('button', { name: 'Filters (3)' });
    expect(b.className).toContain('tnu-iconbtn--glass');
    expect(container.querySelector('.tnu-iconbtn__badge')?.textContent).toBe('3');
    rerender(<AppRoot><IconButton variant="glass" icon="filter" label="Filters" badge={120} /></AppRoot>);
    expect(container.querySelector('.tnu-iconbtn__badge')?.textContent).toBe('99+');
    rerender(<AppRoot><IconButton variant="glass" icon="filter" label="Filters" badge={0} /></AppRoot>);
    expect(container.querySelector('.tnu-iconbtn__badge')).toBeNull();
    expect(screen.getByRole('button', { name: 'Filters' })).toBeTruthy();
  });
});

describe('ProfileDeck stamp variants and pop', () => {
  it('picks a random variant per card and pops the same pick on a button swipe', async () => {
    const rnd = vi.spyOn(Math, 'random').mockReturnValue(0.7); // -> variant 2 of 3 (like), 3 of 5 (skip)
    const onSwipe = vi.fn();
    const r = W(<ProfileDeck items={['a', 'b']} getKey={(x) => x} renderCard={(x) => <div>{x}</div>} stampVariants={{ like: 3, skip: 5 }} stampPop renderStamp={(k, c) => <i>{`${k}${c.variant}${c.phase}`}</i>} onSwipe={onSwipe} />);
    expect(r.container.querySelector('.tnu-deck__stamp--like')).toHaveTextContent('like2drag');
    expect(r.container.querySelector('.tnu-deck__stamp--skip')).toHaveTextContent('skip3drag');
    fireEvent.click(screen.getByRole('button', { name: 'Like' }));
    const pop = r.container.querySelector('.tnu-deck__pop')!;
    expect(pop).toHaveTextContent('like2pop'); expect(pop).toHaveClass('tnu-deck__pop--like');
    await waitFor(() => expect(onSwipe).toHaveBeenCalledWith('a', 'right'));
    await waitFor(() => expect(r.container.querySelector('.tnu-deck__pop')).toBeNull(), { timeout: 1500 });
    rnd.mockRestore();
  });
  it('no pop without stampPop; renderStamp keeps working with one-arg callbacks', () => {
    const r = W(<ProfileDeck items={['a']} getKey={(x) => x} renderCard={(x) => <div>{x}</div>} renderStamp={(k) => <i>{k}</i>} onSwipe={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: 'Skip' }));
    expect(r.container.querySelector('.tnu-deck__pop')).toBeNull();
  });
  it('css: drag stamp is static (opacity only, no filter), pop keyframes, reduced-motion fade', () => {
    const css = readFileSync('src/styles.css', 'utf8');
    expect(css).toMatch(/\.tnu-deck__stamp--custom \{[^}]*transform: none; \}/);
    expect(css).not.toMatch(/\.tnu-deck__stamp--custom \{[^}]*filter/);
    expect(css).toMatch(/@keyframes tnu-stamp-pop/);
    expect(css).toMatch(/prefers-reduced-motion[\s\S]*\.tnu-deck__pop \{ animation: tnu-stamp-fade/);
  });
});

describe('ProfileDeck pageCurl', () => {
  it('renders the curl layer, a button curl completes the swipe and clears the clip', async () => {
    const onSwipe = vi.fn();
    const r = W(<ProfileDeck transition="pageCurl" items={['a', 'b']} getKey={(x) => x} renderCard={(x) => <div>{x}</div>} onSwipe={onSwipe} />);
    expect(r.container.querySelector('.tnu-deck')).toHaveClass('tnu-deck--curl');
    expect(r.container.querySelector('.tnu-deck__curl .tnu-deck__flap')).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Skip' }));
    await waitFor(() => expect(onSwipe).toHaveBeenCalledWith('a', 'left'), { timeout: 2000 });
    expect((r.container.querySelector('.tnu-deck__card--top') as HTMLElement).style.clipPath).toBe('');
  });
  it('reduced motion: no curl layer (default transition)', () => {
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('reduce'), media: q, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList);
    const r = W(<ProfileDeck transition="pageCurl" items={['a']} getKey={(x) => x} renderCard={(x) => <div>{x}</div>} onSwipe={() => {}} />);
    expect(r.container.querySelector('.tnu-deck__curl')).toBeNull();
    vi.unstubAllGlobals();
  });
});

describe('ProfileCard highlight', () => {
  it('is opt-in: no ring class or inline style by default', () => {
    const { container } = render(<AppRoot><ProfileCard photos={[{ src: 'a.jpg' }]} name="A" /></AppRoot>);
    const el = container.querySelector('.tnu-profile') as HTMLElement;
    expect(el.classList.contains('tnu-profile--hl')).toBe(false);
    expect(el.getAttribute('style')).toBeNull();
  });
  it('draws a static gradient ring, sanitizes colors, glow only on request', () => {
    const { container } = render(<AppRoot><ProfileCard photos={[{ src: 'a.jpg' }]} name="A" highlight={{ stops: ['#ff0000', 'red', '#00ff00'], width: 99, glow: true }} /></AppRoot>);
    const el = container.querySelector('.tnu-profile') as HTMLElement;
    expect(el.classList.contains('tnu-profile--hl')).toBe(true);
    expect(el.style.border).toContain('6px');
    expect(el.style.background).toContain('#ff0000');
    expect(el.style.background).not.toContain('red,');
    expect(el.style.boxShadow).toContain('rgba(255, 0, 0, 0.4)');
    expect(el.style.animation).toBe('');
    expect(el.style.filter).toBe('');
  });
  it('renders no ring without a valid color, and on the compact card too', () => {
    const { container } = render(<AppRoot><ProfileCard variant="compact" photos={[{ src: 'a.jpg' }]} name="A" highlight={{ stops: ['nope'] }} /><ProfileCard variant="compact" photos={[{ src: 'a.jpg' }]} name="B" highlight={{ stops: ['#3366ff'] }} /></AppRoot>);
    const [a, b] = [...container.querySelectorAll('.tnu-profile')] as HTMLElement[];
    expect(a!.classList.contains('tnu-profile--hl')).toBe(false);
    expect(b!.classList.contains('tnu-profile--hl')).toBe(true);
    expect(b!.style.boxShadow).toBe('');
  });
});

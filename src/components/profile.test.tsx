import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react';
import { AppRoot, PhotoCarousel, ProfileCard, ProfileDeck } from '../index';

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
    expect(top().style.getPropertyValue('--tnu-deck-x')).toBe('0px');
    await new Promise((r) => setTimeout(r, 300));
    expect(onSwipe).not.toHaveBeenCalled();
    drag(top(), 150, 10);
    await waitFor(() => expect(onSwipe).toHaveBeenCalledWith('a', 'right'));
  });
  it('deck: vertical drag is ignored', async () => {
    const { onSwipe, top } = setup();
    drag(top(), 30, 120);
    expect(top().style.getPropertyValue('--tnu-deck-x')).toBe('0px');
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
  it('deck: no onSwipe if the card left items mid-fly', async () => {
    const props = { getKey: (x: string) => x, renderCard: (x: string) => <div>card-{x}</div>, onSwipe: vi.fn() };
    const r = W(<ProfileDeck items={['a', 'b']} {...props} />);
    fireEvent.click(screen.getByRole('button', { name: 'Like' }));
    r.rerender(<AppRoot><ProfileDeck items={['b']} {...props} /></AppRoot>);
    await new Promise((x) => setTimeout(x, 300));
    expect(props.onSwipe).not.toHaveBeenCalled();
  });
  it('deck: reduced motion resets offset and rotation, only fades', async () => {
    const mm = vi.fn().mockReturnValue({ matches: true });
    vi.stubGlobal('matchMedia', mm);
    try {
      const { top, onSwipe } = setup();
      const el = top();
      drag(el, 150, 10);
      expect(el.style.getPropertyValue('--tnu-deck-x')).toBe('0px');
      expect(el.style.getPropertyValue('--tnu-deck-r')).toBe('0.00deg');
      await waitFor(() => expect(onSwipe).toHaveBeenCalledWith('a', 'right'));
    } finally { vi.unstubAllGlobals(); }
  });
});

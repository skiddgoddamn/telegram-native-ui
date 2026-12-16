import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { AppRoot, PhotoCarousel } from '../index';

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

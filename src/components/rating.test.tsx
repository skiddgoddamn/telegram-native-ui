import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Rating } from '../index';

describe('Rating', () => {
  it('read-only: one image with the score, fractional fill and caption', () => {
    const { container } = render(<Rating label="Score" value={4.5} caption="4.5 (12)" />);
    expect(screen.getByRole('img', { name: 'Score: 4.5 / 5' })).toBeInTheDocument();
    expect(screen.queryByRole('radio')).toBeNull(); expect(screen.getByText('4.5 (12)')).toBeInTheDocument();
    expect((container.querySelector('.tnu-rating') as HTMLElement).style.getPropertyValue('--tnu-pct')).toBe('90%');
  });
  it('input: click and keyboard pick a value within 1..max', () => {
    const fn = vi.fn();
    render(<Rating label="Score" value={4} onChange={fn} />);
    expect(screen.getByRole('radio', { name: '4 / 5' })).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(screen.getByRole('radio', { name: '2 / 5' })); expect(fn).toHaveBeenLastCalledWith(2);
    const group = screen.getByRole('radiogroup', { name: 'Score' });
    fireEvent.keyDown(group, { key: 'ArrowRight' }); expect(fn).toHaveBeenLastCalledWith(5);
    fireEvent.keyDown(group, { key: 'Home' }); expect(fn).toHaveBeenLastCalledWith(1);
  });
  it('input: an empty score keeps one tab stop, disabled ignores input', () => {
    const fn = vi.fn();
    const { rerender } = render(<Rating label="Score" value={0} onChange={fn} />);
    expect(screen.getAllByRole('radio').filter((r) => r.tabIndex === 0)).toHaveLength(1);
    rerender(<Rating label="Score" value={0} onChange={fn} disabled />);
    fireEvent.keyDown(screen.getByRole('radiogroup'), { key: 'End' }); fireEvent.click(screen.getByRole('radio', { name: '3 / 5' }));
    expect(fn).not.toHaveBeenCalled();
  });
});

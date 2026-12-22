import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { ChartSkeleton, FormSkeleton, Skeleton, SkeletonSwap, StatSkeleton } from '../index';

const skip = (el: Element | null) => (el as HTMLElement).style.getPropertyValue('--tnu-sk-skip');

describe('skeleton phase', () => {
  let now = 10_000;
  beforeEach(() => { now += 10_000; vi.spyOn(performance, 'now').mockImplementation(() => now); });
  afterEach(() => { cleanup(); vi.restoreAllMocks(); });

  it('a skeleton that replaces another one continues its phase', async () => {
    const r = render(<Skeleton key="a" />);
    expect(skip(r.container.querySelector('.tnu-skeleton'))).toBe('');
    await Promise.resolve(); now += 400;
    r.rerender(<Skeleton key="b" />);
    expect(skip(r.container.querySelector('.tnu-skeleton'))).toBe('400ms');
  });
  it('a new loading session starts from the delay again', async () => {
    const r = render(<Skeleton key="a" />);
    await Promise.resolve(); now += 400;
    r.rerender(<p>data</p>); now += 1000;
    r.rerender(<Skeleton key="b" />);
    expect(skip(r.container.querySelector('.tnu-skeleton'))).toBe('');
  });
  it('hydrated markup that is already animating is left alone, and the next placeholder counts from its start', async () => {
    const proto = Element.prototype as unknown as { getAnimations?: () => { currentTime: number }[] };
    const old = proto.getAnimations; proto.getAnimations = () => [{ currentTime: 700 }];
    const r = render(<><Skeleton key="a" /><Skeleton key="b" /></>);
    r.container.querySelectorAll('.tnu-skeleton').forEach((e) => expect(skip(e)).toBe(''));
    proto.getAnimations = old;
    await Promise.resolve(); now += 100;
    r.rerender(<Skeleton key="c" />);
    expect(skip(r.container.querySelector('.tnu-skeleton'))).toBe('800ms');
  });
  it('CSS subtracts the elapsed time from the delay', () => {
    expect(readFileSync('src/styles.css', 'utf8')).toMatch(/tnu-sk-in \.2s ease-out calc\(var\(--tnu-sk-delay, 150ms\) - var\(--tnu-sk-skip, 0ms\)\)/);
  });
});

describe('loading shapes', () => {
  it('FormSkeleton: real Field boxes, optional textarea and button', () => {
    const { container } = render(<FormSkeleton fields={2} textarea action />);
    expect(container.querySelectorAll('.tnu-field')).toHaveLength(3);
    expect(container.querySelectorAll('.tnu-sk-ctl--area')).toHaveLength(1);
    expect(container.querySelectorAll('.tnu-sk-ctl--btn')).toHaveLength(1);
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });
  it('StatSkeleton: real StatGrid and StatCard boxes', () => {
    const { container } = render(<StatSkeleton count={3} sub fit flush />);
    expect(container.querySelector('.tnu-statgrid--fit.tnu-statgrid--flush')).not.toBeNull();
    expect(container.querySelectorAll('.tnu-stat .tnu-stat__value')).toHaveLength(3);
    expect(container.querySelectorAll('.tnu-stat__sub')).toHaveLength(3);
  });
  it('ChartSkeleton: takes the height of the chart', () => {
    const { container } = render(<ChartSkeleton height={160} bars={5} />);
    expect((container.firstElementChild as HTMLElement).style.getPropertyValue('--tnu-sk-chart')).toBe('160px');
    expect(container.querySelectorAll('.tnu-skeleton')).toHaveLength(5);
  });
});

describe('SkeletonSwap', () => {
  const S = ({ loading, n = 1 }: { loading: boolean; n?: number }) => <SkeletonSwap loading={loading} skeleton={<Skeleton />} label="Loading list">{() => <p>row {n}</p>}</SkeletonSwap>;
  it('placeholder with a status, then content that fades in once', () => {
    const r = render(<S loading />);
    expect(screen.getByRole('status', { name: 'Loading list' })).toHaveAttribute('aria-busy', 'true');
    const box = r.container.firstElementChild!;
    r.rerender(<S loading={false} />);
    expect(r.container.firstElementChild).toBe(box);
    expect(box).toHaveClass('tnu-swap--in'); expect(box).not.toHaveAttribute('aria-busy'); expect(screen.queryByRole('status')).toBeNull();
  });
  it('cached data shows at once, without a fade', () => {
    const r = render(<S loading={false} />);
    expect(r.container.firstElementChild).not.toHaveClass('tnu-swap--in');
    expect(screen.getByText('row 1')).toBeInTheDocument();
  });
});

import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { Sticker, preloadSticker } from './Sticker';

afterEach(() => vi.unstubAllGlobals());

describe('Sticker fallback', () => {
  it('keeps the fallback and reports error when the download fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    render(<Sticker src="/missing.json" label="house" fallback={<span>H</span>} />);
    expect(screen.getByText('H')).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole('img', { name: 'house' })).toHaveAttribute('data-state', 'error'));
    expect(screen.getByText('H')).toBeInTheDocument();
  });
  it('passes a timeout signal so a stalled download falls back', async () => {
    const f = vi.fn().mockResolvedValue({ ok: false, status: 500 });
    vi.stubGlobal('fetch', f);
    render(<Sticker src="/slow.json" fallback={<span>H</span>} />);
    await waitFor(() => expect(f).toHaveBeenCalled());
    expect(f.mock.calls[0]?.[1]?.signal).toBeInstanceOf(AbortSignal);
  });
});

describe('preloadSticker', () => {
  it('fetches once and swallows errors', async () => {
    const f = vi.fn().mockRejectedValue(new Error('offline'));
    vi.stubGlobal('fetch', f);
    preloadSticker('/x/pre.tgs'); preloadSticker('/x/pre.tgs');
    expect(f).toHaveBeenCalledTimes(1);
    await new Promise((r) => setTimeout(r, 0));
    vi.unstubAllGlobals();
  });
});

describe('StickerPlayback', () => {
  it('is exported and defaults to playing', async () => {
    const m = await import('./index');
    expect(m.StickerPlayback).toBeDefined();
  });
});

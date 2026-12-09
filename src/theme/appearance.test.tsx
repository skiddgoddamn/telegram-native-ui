import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { AppRoot, Button } from '../index';
import { mockTelegramEnv } from '../hooks/mock';

afterEach(() => { delete (window as unknown as { Telegram?: unknown }).Telegram; delete document.documentElement.dataset.tnuAppearance; });

describe('appearance="cabinet"', () => {
  it('is off by default', () => {
    const { container } = render(<AppRoot platform="ios"><Button>Go</Button></AppRoot>);
    const root = container.querySelector('.tnu-root')!;
    expect(root).not.toHaveAttribute('data-appearance');
    expect(root).toHaveAttribute('data-platform', 'ios');
  });
  it('outside Telegram it renders the cabinet look and forces the web platform', () => {
    const { container } = render(<AppRoot platform="ios" appearance="cabinet"><Button>Go</Button></AppRoot>);
    const root = container.querySelector('.tnu-root')!;
    expect(root).toHaveAttribute('data-appearance', 'cabinet');
    expect(root).toHaveAttribute('data-platform', 'web');
    expect(document.documentElement.dataset.tnuAppearance).toBe('cabinet');
    expect(screen.getByRole('button', { name: 'Go' })).toBeInTheDocument();
  });
  it('inside a Mini App (initData present) it keeps the native Telegram style', async () => {
    mockTelegramEnv({ platform: 'ios', initData: 'query_id=1' });
    const { container } = render(<AppRoot appearance="cabinet"><Button>Go</Button></AppRoot>);
    await act(async () => {});
    const root = container.querySelector('.tnu-root')!;
    expect(root).not.toHaveAttribute('data-appearance');
    expect(root).toHaveAttribute('data-platform', 'ios');
    expect(document.documentElement.dataset.tnuAppearance).toBeUndefined();
  });
});

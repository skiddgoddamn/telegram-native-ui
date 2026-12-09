import { describe, it, expect, vi, afterEach } from 'vitest';
import { screen, fireEvent, act, waitFor } from '@testing-library/react';
import { dialog } from '../index';
import { mockTelegramEnv } from '../hooks/mock';
import { registerWebApp } from '../hooks';

afterEach(() => registerWebApp(undefined));

describe('imperative dialogs (no provider)', () => {
  it('alert, confirm, prompt and choice resolve from non-React code', async () => {
    const a = dialog.alert('Heads up', { title: 'Note' });
    fireEvent.click(await screen.findByRole('button', { name: 'OK' })); await a;
    const c = dialog.confirm('Delete it?', { destructive: true, okLabel: 'Delete' });
    fireEvent.click(await screen.findByRole('button', { name: 'Delete' })); expect(await c).toBe(true);
    const c2 = dialog.confirm('Sure?'); fireEvent.click(await screen.findByRole('button', { name: 'Cancel' })); expect(await c2).toBe(false);
    const p = dialog.prompt('Name?', { defaultValue: 'Ann', inputLabel: 'Name', validate: (v) => (v ? undefined : 'Required') });
    const input = (await screen.findByLabelText('Name')) as HTMLInputElement; expect(input.value).toBe('Ann');
    fireEvent.change(input, { target: { value: '' } }); fireEvent.click(screen.getByRole('button', { name: 'OK' }));
    expect(await screen.findByText('Required')).toBeInTheDocument();
    fireEvent.change(input, { target: { value: ' Bob ' } }); fireEvent.click(screen.getByRole('button', { name: 'OK' })); expect(await p).toBe('Bob');
    const ch = dialog.choice('Pick', [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma' }]);
    fireEvent.click(await screen.findByRole('button', { name: 'Beta' })); expect(await ch).toBe('b');
    const ch2 = dialog.choice('Pick', [{ value: 1, label: 'One' }]); await screen.findByRole('dialog');
    await act(async () => { await new Promise((r) => setTimeout(r, 60)); }); fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull()); expect(await ch2).toBeNull();
  });
  it('queues dialogs one after another', async () => {
    const first = dialog.confirm('First?'); const second = dialog.confirm('Second?');
    expect(await screen.findByText('First?')).toBeInTheDocument(); expect(screen.queryByText('Second?')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'OK' })); expect(await first).toBe(true);
    expect(await screen.findByText('Second?')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' })); expect(await second).toBe(false);
  });
  it('uses Telegram native popups when available (alert, confirm, 2-choice)', async () => {
    const app = mockTelegramEnv({ version: '8.0' });
    const show = vi.fn((p: { buttons?: { id?: string }[] }, cb?: (id?: string) => void) => cb?.([...(p.buttons ?? [])].reverse().find((b) => b.id !== 'cancel')?.id ?? 'ok'));
    (app as unknown as { showPopup: unknown }).showPopup = show;
    await dialog.alert('hi'); expect(show).toHaveBeenCalledTimes(1);
    expect(await dialog.confirm('ok?')).toBe(true);
    expect(await dialog.choice('x', [{ value: 'A', label: 'A' }, { value: 'B', label: 'B' }])).toBe('B');
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

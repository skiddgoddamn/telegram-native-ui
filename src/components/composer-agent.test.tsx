import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { createRef } from 'react';
import { Composer, type ComposerHandle } from '../index';

afterEach(() => vi.useRealTimers());
const type = (v: string) => fireEvent.change(screen.getByLabelText('Message'), { target: { value: v } });

describe('Composer: attachments, stop and recording limits', () => {
  it('defaults are unchanged without the new props', () => {
    const { container } = render(<Composer onSend={() => {}} onVoice={() => {}} />);
    expect(screen.getByRole('button', { name: 'Record voice message' })).toBeInTheDocument();
    expect(container.querySelector('.tnu-composer__send')).toBeNull();
    const send = render(<Composer onSend={() => {}} />);
    expect(send.getAllByRole('button', { name: 'Send' }).at(-1)).toBeDisabled();
  });

  it('hasAttachments turns the mic into Send and sends an empty string', () => {
    const fn = vi.fn(); render(<Composer onSend={fn} onVoice={() => {}} hasAttachments />);
    const b = screen.getByRole('button', { name: 'Send' }); expect(b).toBeEnabled();
    fireEvent.click(b); expect(fn).toHaveBeenCalledWith('');
  });
  it('hasAttachments still sends text and respects blocked', () => {
    const fn = vi.fn(); const { rerender } = render(<Composer onSend={fn} hasAttachments />);
    type('hi'); fireEvent.click(screen.getByRole('button', { name: 'Send' })); expect(fn).toHaveBeenLastCalledWith('hi');
    rerender(<Composer onSend={fn} hasAttachments sendDisabled />);
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
    fn.mockClear(); rerender(<Composer onSend={fn} hasAttachments readOnly />);
    fireEvent.click(screen.getByRole('button', { name: 'Send' })); expect(fn).not.toHaveBeenCalled();
  });

  it('running with an empty field shows Stop and calls onStop with a medium haptic', () => {
    const stop = vi.fn(); const hp = vi.fn(); const send = vi.fn();
    render(<Composer onSend={send} onVoice={() => {}} running onStop={stop} onHaptic={hp} />);
    expect(screen.queryByRole('button', { name: 'Record voice message' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Stop' }));
    expect(stop).toHaveBeenCalledTimes(1); expect(hp).toHaveBeenCalledWith('medium'); expect(send).not.toHaveBeenCalled();
  });
  it('Stop label is configurable and typing or attachments bring Send back', () => {
    const { rerender } = render(<Composer onSend={() => {}} running onStop={() => {}} labels={{ stopRun: 'Halt' }} />);
    expect(screen.getByRole('button', { name: 'Halt' })).toBeInTheDocument();
    type('more'); expect(screen.getByRole('button', { name: 'Send' })).toBeEnabled();
    type(''); rerender(<Composer onSend={() => {}} running onStop={() => {}} hasAttachments />);
    expect(screen.getByRole('button', { name: 'Send' })).toBeEnabled();
  });
  it('running without onStop changes nothing', () => {
    render(<Composer onSend={() => {}} onVoice={() => {}} running />);
    expect(screen.getByRole('button', { name: 'Record voice message' })).toBeInTheDocument();
  });

  it('maxVoiceMs auto-finishes a locked recording', async () => {
    vi.useFakeTimers();
    const onVoice = vi.fn(); render(<Composer onSend={() => {}} onVoice={onVoice} maxVoiceMs={1000} />);
    fireEvent.keyDown(screen.getByRole('button', { name: 'Record voice message' }), { key: 'Enter' });
    await act(async () => { await vi.advanceTimersByTimeAsync(600); });
    expect(onVoice).not.toHaveBeenCalled();
    await act(async () => { await vi.advanceTimersByTimeAsync(1000); });
    expect(onVoice).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('button', { name: 'Cancel' })).toBeNull();
  });
  it('maxVoiceMs auto-finishes a held recording', async () => {
    vi.useFakeTimers();
    const onVoice = vi.fn(); render(<Composer onSend={() => {}} onVoice={onVoice} maxVoiceMs={800} />);
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Record voice message' }), { clientX: 0, clientY: 0 });
    await act(async () => { await vi.advanceTimersByTimeAsync(1500); });
    expect(onVoice).toHaveBeenCalledTimes(1);
  });
  it('maxVoiceMs auto-finishes a dictation', async () => {
    vi.useFakeTimers();
    const onDictate = vi.fn(); const onVoice = vi.fn();
    render(<Composer onSend={() => {}} onVoice={onVoice} onDictate={onDictate} maxVoiceMs={500} />);
    type('hello');
    fireEvent.keyDown(screen.getByLabelText('Message'), { key: 'Enter', altKey: true });
    await act(async () => { await vi.advanceTimersByTimeAsync(1200); });
    expect(onDictate).toHaveBeenCalledTimes(1); expect(onVoice).not.toHaveBeenCalled();
  });

  it('handle.stopRecording finishes like send and is a no-op when idle', async () => {
    const h = createRef<ComposerHandle>(); const onVoice = vi.fn();
    render(<Composer onSend={() => {}} onVoice={onVoice} handle={h} />);
    act(() => h.current!.stopRecording()); expect(onVoice).not.toHaveBeenCalled(); expect(h.current!.recording).toBe(false);
    fireEvent.keyDown(screen.getByRole('button', { name: 'Record voice message' }), { key: 'Enter' });
    await screen.findByRole('button', { name: 'Cancel' }); expect(h.current!.recording).toBe(true);
    await act(async () => { h.current!.stopRecording(); });
    expect(onVoice).toHaveBeenCalledTimes(1); expect(h.current!.recording).toBe(false);
  });
});

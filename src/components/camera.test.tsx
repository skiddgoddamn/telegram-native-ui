import { readFileSync } from 'node:fs';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BarcodeScanner } from './barcode';
import { ImageViewer } from './attachments';
import { CameraCapture, downscaleImage } from './camera';
import { Cell } from './primitives';
import { BeforeAfter, Thumb } from './photo';

const stop = vi.fn();
const stream = () => ({ getTracks: () => [{ stop, readyState: 'live' }] }) as unknown as MediaStream;
const setMedia = (getUserMedia: unknown) => Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: getUserMedia ? { getUserMedia } : undefined });
const videoReady = (v: HTMLVideoElement) => { Object.defineProperty(v, 'videoWidth', { configurable: true, value: 640 }); Object.defineProperty(v, 'videoHeight', { configurable: true, value: 480 }); };

beforeEach(() => {
  stop.mockClear();
  Object.defineProperty(HTMLMediaElement.prototype, 'srcObject', { configurable: true, writable: true, value: null });
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({ drawImage: vi.fn() } as never);
  vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation((cb) => cb(new Blob(['x'], { type: 'image/jpeg' })));
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); setMedia(undefined); });

describe('CameraCapture', () => {
  it('takes a JPEG from the live video and releases the camera on close', async () => {
    const gum = vi.fn().mockResolvedValue(stream());
    setMedia(gum);
    const onCapture = vi.fn();
    const { rerender } = render(<CameraCapture open onClose={() => {}} onCapture={onCapture} />);
    const shutter = await screen.findByRole('button', { name: 'Take photo' });
    const video = document.querySelector('video')!;
    await waitFor(() => expect(video.muted).toBe(true));
    expect(video.hasAttribute('playsinline')).toBe(true);
    // the stream is there but has no picture yet: a tap would be lost, so the shutter waits
    expect((shutter as HTMLButtonElement).disabled).toBe(true);
    videoReady(video);
    fireEvent.loadedMetadata(video);
    await waitFor(() => expect((shutter as HTMLButtonElement).disabled).toBe(false));
    await act(async () => { fireEvent.click(shutter); });
    expect(onCapture).toHaveBeenCalledTimes(1);
    expect(onCapture.mock.calls[0]![1]).toBe('camera');
    rerender(<CameraCapture open={false} onClose={() => {}} onCapture={onCapture} />);
    expect(stop).toHaveBeenCalled();
  });
  it('stops a stream that arrives after closing', async () => {
    let give!: (s: MediaStream) => void;
    setMedia(vi.fn(() => new Promise<MediaStream>((r) => { give = r; })));
    const { unmount } = render(<CameraCapture open onClose={() => {}} onCapture={() => {}} />);
    await screen.findByRole('dialog');
    unmount();
    await act(async () => { give(stream()); });
    expect(stop).toHaveBeenCalled();
  });
  it('offers the phone camera when access is denied and marks the source', async () => {
    setMedia(vi.fn().mockRejectedValue(new DOMException('no', 'NotAllowedError')));
    const onCapture = vi.fn();
    render(<CameraCapture open onClose={() => {}} onCapture={onCapture} labels={{ denied: 'Denied' }} />);
    expect(await screen.findByText('Denied')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Take photo' })).toBeNull();
    const input = document.querySelector<HTMLInputElement>('input[type="file"]')!;
    expect(input.getAttribute('capture')).toBe('environment');
    await act(async () => { fireEvent.change(input, { target: { files: [new File(['a'], 'a.jpg', { type: 'image/jpeg' })] } }); });
    expect(onCapture.mock.calls[0]![1]).toBe('file');
  });
  it('says the camera is unavailable without mediaDevices and closes on Escape', async () => {
    const onClose = vi.fn();
    render(<CameraCapture open onClose={onClose} onCapture={() => {}} />);
    expect(await screen.findByText('The camera does not start here')).toBeTruthy();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });
  it('downscaleImage keeps the file when it cannot be decoded', async () => {
    const f = new Blob(['a']);
    vi.stubGlobal('createImageBitmap', vi.fn().mockRejectedValue(new Error('bad')));
    expect(await downscaleImage(f)).toBe(f);
  });
});

describe('BarcodeScanner', () => {
  it('reports a code once, after two equal reads of the native detector', async () => {
    setMedia(vi.fn().mockResolvedValue(stream()));
    const reads = ['111', '4600000000000', '4600000000000', '4600000000000'];
    const detect = vi.fn(async () => (reads.length ? [{ rawValue: reads.shift()! }] : []));
    vi.stubGlobal('BarcodeDetector', class { static getSupportedFormats = async () => ['ean_13']; detect = detect; });
    const onDetect = vi.fn();
    render(<BarcodeScanner open onClose={() => {}} onDetect={onDetect} />);
    await waitFor(() => expect(onDetect).toHaveBeenCalledWith('4600000000000'), { timeout: 3000 });
    await new Promise((r) => setTimeout(r, 300));
    expect(onDetect).toHaveBeenCalledTimes(1);
  });
  it('offers to type the code when the camera is denied', async () => {
    setMedia(vi.fn().mockRejectedValue(new DOMException('no', 'NotAllowedError')));
    const onClose = vi.fn();
    render(<BarcodeScanner open onClose={onClose} onDetect={() => {}} />);
    fireEvent.click(await screen.findByRole('button', { name: 'Type the code' }));
    expect(onClose).toHaveBeenCalled();
  });
});

describe('Thumb and BeforeAfter', () => {
  it('draws the status and works as a button when clickable', () => {
    const onClick = vi.fn();
    const { container } = render(<><Thumb src="a.png" status="queued" alt="waiting" /><Thumb status="error" alt="failed" onClick={onClick} /></>);
    expect(container.querySelector('.tnu-thumb--queued .tnu-thumb__badge--queued')).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'failed' }));
    expect(onClick).toHaveBeenCalled();
  });
  it('shows pending without a result and opens a picture full screen', () => {
    render(<BeforeAfter before="a.png" beforeLabel="Was" afterLabel="Now" pending="Processing" />);
    expect(screen.getByText('Processing')).toBeTruthy();
    expect((screen.getByRole('button', { name: 'Now' }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Was' }));
    expect(screen.getByRole('dialog')).toBeTruthy();
  });
});

describe('CameraCapture crosshair', () => {
  it('draws the centre lines on the guide frame only when asked', async () => {
    setMedia(vi.fn().mockResolvedValue(stream()));
    const { rerender } = render(<CameraCapture open onClose={() => {}} onCapture={() => {}} />);
    await waitFor(() => expect(document.querySelector('.tnu-camera__frame')).toBeTruthy());
    expect(document.querySelector('.tnu-camera__frame--cross')).toBeNull();
    rerender(<CameraCapture open crosshair onClose={() => {}} onCapture={() => {}} />);
    expect(document.querySelector('.tnu-camera__frame--cross')?.getAttribute('aria-hidden')).toBe('true');
    expect(readFileSync('src/styles.css', 'utf8')).toMatch(/\.tnu-camera__frame \{[^}]*pointer-events: none/);
  });
});

describe('ImageViewer', () => {
  it('shows actions, keeps a stray tap from closing and returns focus', () => {
    const close = vi.fn(), keep = vi.fn();
    const opener = document.body.appendChild(document.createElement('button'));
    opener.focus();
    const { rerender } = render(<ImageViewer src="a.jpg" alt="Shot 1" closeLabel="Close" dismissOutside={false} onClose={close} actions={<button onClick={keep}>Keep</button>} />);
    const dialog = screen.getByRole('dialog', { name: 'Shot 1' });
    expect(document.activeElement).toBe(dialog);
    fireEvent.click(document.querySelector('.tnu-viewer__backdrop')!);
    expect(close).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Keep' }));
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(keep).toHaveBeenCalled();
    expect(close).toHaveBeenCalledTimes(1);
    rerender(<ImageViewer src={null} onClose={close} />);
    expect(document.activeElement).toBe(opener);
    opener.remove();
  });
  it('closes by a tap outside by default', () => {
    const close = vi.fn();
    render(<ImageViewer src="a.jpg" onClose={close} />);
    fireEvent.click(document.querySelector('.tnu-viewer__backdrop')!);
    expect(close).toHaveBeenCalled();
  });
});

describe('Cell beforeAction', () => {
  it('keeps the leading control outside the row button', () => {
    const open = vi.fn(), row = vi.fn();
    render(<Cell beforeAction before={<Thumb alt="Open shot" onClick={open} />} onClick={row}>Bottle</Cell>);
    const thumb = screen.getByRole('button', { name: 'Open shot' });
    expect(thumb.closest('.tnu-cell__hit')).toBeNull();
    fireEvent.click(thumb);
    expect(open).toHaveBeenCalled();
    expect(row).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Bottle' }));
    expect(row).toHaveBeenCalled();
  });
});

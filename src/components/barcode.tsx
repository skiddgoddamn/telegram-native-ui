'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { haptic } from '../hooks/webapp';
import { useCameraStream } from './camera-stream';
import { lockScroll, useOverlayLayer } from './overlay-stack';
import { usePortalTarget } from './overlays';
import { Button, IconButton, Placeholder, Spinner } from './primitives';
import { cx } from './util';

export interface BarcodeLabels { title: string; close: string; denied: string; deniedHint: string; unavailable: string; unavailableHint: string; back: string }
export const BARCODE_LABELS: BarcodeLabels = {
  title: 'Barcode scanner', close: 'Close',
  denied: 'No access to the camera', deniedHint: 'Allow the camera in the browser settings or type the code by hand.',
  unavailable: 'The scanner does not work here', unavailableHint: 'Type the code by hand.',
  back: 'Type the code',
};

/** 1D formats of goods and warehouse labels (the Telegram scanner reads QR only). */
export const BARCODE_FORMATS = ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'code_39', 'itf'] as const;

type Read = (video: HTMLVideoElement) => Promise<string | null>;
interface Detector { detect(source: CanvasImageSource): Promise<{ rawValue: string }[]> }
interface DetectorClass { new (o: { formats: string[] }): Detector; getSupportedFormats(): Promise<string[]> }

async function nativeReader(): Promise<Read | null> {
  const Native = (globalThis as { BarcodeDetector?: DetectorClass }).BarcodeDetector;
  if (!Native) return null;
  try {
    const supported = await Native.getSupportedFormats();
    if (!supported.includes('ean_13')) return null; // some desktop builds read QR only
    const detector = new Native({ formats: BARCODE_FORMATS.filter((f) => supported.includes(f)) });
    return async (video) => (await detector.detect(video))[0]?.rawValue ?? null;
  } catch { return null; }
}

/** `@zxing/library` is an optional peer dependency, loaded only where the browser has no `BarcodeDetector` (iOS Safari, Telegram on iOS). */
async function zxingReader(): Promise<Read> {
  const z = await import('@zxing/library');
  const reader = new z.MultiFormatReader();
  const F = z.BarcodeFormat;
  reader.setHints(new Map<unknown, unknown>([
    [z.DecodeHintType.POSSIBLE_FORMATS, [F.EAN_13, F.EAN_8, F.UPC_A, F.UPC_E, F.CODE_128, F.CODE_39, F.ITF]],
    [z.DecodeHintType.TRY_HARDER, true],
  ]) as never);
  const canvas = document.createElement('canvas');
  return async (video) => {
    const vw = video.videoWidth, vh = video.videoHeight;
    if (!vw) return null;
    // only the middle band (the aiming frame): faster, and a neighbouring label does not win
    const sw = Math.round(vw * 0.9), sh = Math.round(vh * 0.5), k = Math.min(1, 900 / sw);
    canvas.width = Math.round(sw * k); canvas.height = Math.round(sh * k);
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(video, (vw - sw) / 2, (vh - sh) / 2, sw, sh, 0, 0, canvas.width, canvas.height);
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const gray = new Uint8ClampedArray(canvas.width * canvas.height);
    for (let i = 0; i < gray.length; i++) gray[i] = (data[i * 4]! + data[i * 4 + 1]! * 2 + data[i * 4 + 2]!) >> 2;
    try {
      return reader.decodeWithState(new z.BinaryBitmap(new z.HybridBinarizer(new z.RGBLuminanceSource(gray, canvas.width, canvas.height)))).getText();
    } catch { return null; } // nothing in this frame
  };
}

export interface BarcodeScannerProps {
  open: boolean; onClose: () => void;
  /** Called once per opening with the digits or text of the code. Close the scanner or reopen it for the next one. */ onDetect: (code: string) => void;
  hint?: ReactNode; labels?: Partial<BarcodeLabels>; className?: string;
}

/** Full-screen 1D barcode scanner on the back camera. A code counts after two equal reads in a row. */
export function BarcodeScanner(props: BarcodeScannerProps) {
  const target = usePortalTarget(props.open);
  if (!props.open || !target) return null;
  return createPortal(<ScannerScreen {...props} />, target);
}

function ScannerScreen({ onClose, onDetect, hint, labels, className }: BarcodeScannerProps) {
  const l = { ...BARCODE_LABELS, ...labels };
  const { videoRef, video, status } = useCameraStream(true, { width: 1920, height: 1080 });
  const root = useRef<HTMLDivElement>(null);
  const found = useRef(onDetect);
  found.current = onDetect;
  useOverlayLayer(true, onClose);
  useEffect(() => lockScroll(), []);
  useEffect(() => { root.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => {
    if (status !== 'live' || !video) return;
    let stopped = false, timer: ReturnType<typeof setTimeout> | undefined, last = '';
    void (async () => {
      const read = (await nativeReader()) ?? (await zxingReader());
      const tick = async () => {
        if (stopped) return;
        let code: string | null = null;
        try { code = await read(video); } catch { /* a bad frame: try the next one */ }
        if (stopped) return;
        if (code && code === last) { haptic('success'); found.current(code); return; }
        last = code ?? last;
        timer = setTimeout(tick, 120);
      };
      void tick();
    })().catch(() => {});
    return () => { stopped = true; clearTimeout(timer); };
  }, [status, video]);
  const failed = status === 'denied' || status === 'unavailable';
  return (
    <div ref={root} className={cx('tnu-camera', 'tnu-camera--scan', failed && 'tnu-camera--failed', className)} role="dialog" aria-modal="true" aria-label={l.title} tabIndex={-1}>
      <IconButton icon="close" variant="glass" label={l.close} className="tnu-camera__close" onClick={onClose} />
      <div className="tnu-camera__stage">
        {failed ? (
          <Placeholder icon="barcode" title={status === 'denied' ? l.denied : l.unavailable} description={status === 'denied' ? l.deniedHint : l.unavailableHint}
            action={<Button stretched onClick={onClose}>{l.back}</Button>} />
        ) : (
          <>
            <video ref={videoRef} className="tnu-camera__video" autoPlay playsInline muted />
            {status === 'live' ? <span className="tnu-camera__frame tnu-camera__frame--code" aria-hidden="true" /> : <span className="tnu-camera__wait"><Spinner size={32} /></span>}
          </>
        )}
      </div>
      {hint && <div className="tnu-camera__bar"><p className="tnu-camera__hint">{hint}</p></div>}
    </div>
  );
}

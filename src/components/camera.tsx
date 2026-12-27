'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { haptic } from '../hooks/webapp';
import { useCameraStream } from './camera-stream';
import { lockScroll, useOverlayLayer } from './overlay-stack';
import { usePortalTarget } from './overlays';
import { FilePicker } from './pickers';
import { Button, IconButton, Placeholder, Spinner } from './primitives';
import { cx, useCssVars } from './util';

export { useCameraStream, type CameraStatus } from './camera-stream';

export interface CameraLabels { title: string; close: string; shutter: string; denied: string; deniedHint: string; unavailable: string; unavailableHint: string; pickFile: string; retry: string }
export const CAMERA_LABELS: CameraLabels = {
  title: 'Camera', close: 'Close', shutter: 'Take photo',
  denied: 'No access to the camera', deniedHint: 'Allow the camera in the browser settings, or take the photo with the phone camera.',
  unavailable: 'The camera does not start here', unavailableHint: 'Take the photo with the phone camera.',
  pickFile: 'Open phone camera', retry: 'Try again',
};

/** Where a picture came from: the live viewfinder, or the fallback file picker (which also lets the user pick from the gallery). */
export type CaptureSource = 'camera' | 'file';

function toJpeg(src: CanvasImageSource, w: number, h: number, maxEdge: number, quality: number): Promise<Blob | null> {
  const k = Math.min(1, maxEdge / Math.max(w, h));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * k); canvas.height = Math.round(h * k);
  const ctx = canvas.getContext('2d');
  if (!ctx) return Promise.resolve(null);
  ctx.drawImage(src, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
}

/** Re-encodes a picture as JPEG with the longest side at most `maxEdge` (EXIF rotation applied). Returns the file unchanged when the browser cannot decode it. */
export async function downscaleImage(file: Blob, maxEdge = 2400, quality = 0.9): Promise<Blob> {
  if (typeof createImageBitmap !== 'function') return file;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const out = await toJpeg(bitmap, bitmap.width, bitmap.height, maxEdge, quality);
    bitmap.close();
    return out ?? file;
  } catch { return file; }
}

export interface CameraCaptureProps {
  open: boolean; onClose: () => void;
  /** A JPEG of the whole frame the user sees. */ onCapture: (photo: Blob, source: CaptureSource) => void;
  /** Guide frame, width / height: 1 (default) or 0.75 for 3:4. The picture itself is not cropped. */ aspect?: number;
  /** One line above the shutter. */ hint?: ReactNode;
  /** Blocks the shutter, for example when enough pictures are taken. */ disabled?: boolean;
  /** Under the shutter: thumbnails, a "done" button. */ children?: ReactNode;
  /** Thin vertical and horizontal lines through the centre of the guide frame. Not part of the picture. */ crosshair?: boolean;
  /** Longest side of the picture in px. */ maxEdge?: number; quality?: number;
  labels?: Partial<CameraLabels>; className?: string;
}

/** Full-screen camera: viewfinder, guide frame, shutter and a hint. Without camera access it offers the phone camera through a file picker. */
export function CameraCapture(props: CameraCaptureProps) {
  const target = usePortalTarget(props.open);
  if (!props.open || !target) return null;
  return createPortal(<CameraScreen {...props} />, target);
}

function CameraScreen({ onClose, onCapture, aspect = 1, hint, disabled, children, maxEdge = 2400, quality = 0.9, labels, className, crosshair }: CameraCaptureProps) {
  const l = { ...CAMERA_LABELS, ...labels };
  const { videoRef, video, status, retry } = useCameraStream(true);
  const [busy, setBusy] = useState(false);
  const [flash, setFlash] = useState(0);
  const lock = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  useOverlayLayer(true, onClose);
  useEffect(() => lockScroll(), []);
  useEffect(() => { root.current?.focus({ preventScroll: true }); }, []);
  const [videoAspect, setVideoAspect] = useState<number>();
  useCssVars(root, { '--tnu-camera-aspect': String(aspect), '--tnu-camera-video': videoAspect });
  // the frame must stay inside the visible picture, which is letterboxed in the stage
  const measure = (v: HTMLVideoElement) => { if (v.videoWidth && v.videoHeight) setVideoAspect(v.videoWidth / v.videoHeight); };

  const run = async (make: () => Promise<Blob | null>, source: CaptureSource) => {
    if (lock.current) return; // a double tap must not take two pictures
    lock.current = true; setBusy(true);
    try { const blob = await make(); if (blob) onCapture(blob, source); } finally { lock.current = false; setBusy(false); }
  };
  const shoot = () => {
    if (!video?.videoWidth) return;
    haptic('medium'); setFlash((n) => n + 1);
    void run(() => toJpeg(video, video.videoWidth, video.videoHeight, maxEdge, quality), 'camera');
  };
  const failed = status === 'denied' || status === 'unavailable';
  return (
    <div ref={root} className={cx('tnu-camera', failed && 'tnu-camera--failed', className)} role="dialog" aria-modal="true" aria-label={l.title} tabIndex={-1}>
      <IconButton icon="close" variant="glass" label={l.close} className="tnu-camera__close" onClick={onClose} />
      <div className="tnu-camera__stage">
        {failed ? (
          <Placeholder icon="camera" title={status === 'denied' ? l.denied : l.unavailable} description={status === 'denied' ? l.deniedHint : l.unavailableHint}
            action={<>
              <FilePicker accept="image/*" capture="environment" icon="camera" buttonVariant="filled" stretched disabled={disabled || busy} onFiles={([f]) => { void run(() => downscaleImage(f!, maxEdge, quality), 'file'); }}>{l.pickFile}</FilePicker>
              <Button variant="plain" stretched onClick={retry}>{l.retry}</Button>
            </>} />
        ) : (
          <>
            <video ref={videoRef} className="tnu-camera__video" autoPlay playsInline muted onLoadedMetadata={(e) => measure(e.currentTarget)} onResize={(e) => measure(e.currentTarget)} />
            {status === 'live' ? <span className={cx('tnu-camera__frame', crosshair && 'tnu-camera__frame--cross')} aria-hidden="true" /> : <span className="tnu-camera__wait"><Spinner size={32} /></span>}
            {flash > 0 && <span key={flash} className="tnu-camera__flash" aria-hidden="true" />}
          </>
        )}
      </div>
      <div className="tnu-camera__bar">
        {hint && !failed && <p className="tnu-camera__hint">{hint}</p>}
        {!failed && <button type="button" className="tnu-camera__shutter" aria-label={l.shutter} disabled={disabled || busy || status !== 'live' || !videoAspect} onClick={shoot} />}
        {children && <div className="tnu-camera__extra">{children}</div>}
      </div>
    </div>
  );
}

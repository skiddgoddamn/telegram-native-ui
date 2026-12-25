'use client';
import { useCallback, useEffect, useState } from 'react';

export type CameraStatus = 'starting' | 'live' | 'denied' | 'unavailable';

/**
 * Back camera bound to a `<video>`: asks for access while `active`, releases the camera when it turns false or the component goes away,
 * and restarts after the system took the camera (iOS does that when the app goes to the background).
 */
export function useCameraStream(active: boolean, size: { width: number; height: number } = { width: 2560, height: 1920 }) {
  const [video, setVideo] = useState<HTMLVideoElement | null>(null);
  const [status, setStatus] = useState<CameraStatus>('starting');
  const [attempt, setAttempt] = useState(0);
  const { width, height } = size;
  useEffect(() => {
    if (!active || !video) return;
    let stopped = false;
    let stream: MediaStream | null = null;
    const release = () => { stream?.getTracks().forEach((t) => t.stop()); stream = null; video.srcObject = null; };
    setStatus('starting');
    const media = typeof navigator === 'undefined' ? undefined : navigator.mediaDevices;
    if (!media?.getUserMedia) { setStatus('unavailable'); return; }
    media.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: width }, height: { ideal: height } } }).then(
      (s) => {
        if (stopped) { s.getTracks().forEach((t) => t.stop()); return; } // closed while the permission dialog was open
        stream = s;
        // React does not reflect `muted` to the attribute; iOS only autoplays a muted inline video.
        video.muted = true; video.setAttribute('playsinline', ''); video.srcObject = s;
        void video.play()?.catch(() => {});
        setStatus('live');
      },
      (e: unknown) => {
        if (stopped) return;
        const name = (e as { name?: string } | null)?.name;
        setStatus(name === 'NotAllowedError' || name === 'SecurityError' ? 'denied' : 'unavailable');
      },
    );
    const resume = () => {
      if (document.visibilityState !== 'visible' || !stream) return;
      if (stream.getTracks().some((t) => t.readyState === 'ended')) setAttempt((n) => n + 1);
      else void video.play()?.catch(() => {});
    };
    document.addEventListener('visibilitychange', resume);
    return () => { stopped = true; document.removeEventListener('visibilitychange', resume); release(); };
  }, [active, video, attempt, width, height]);
  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { videoRef: setVideo, video, status, retry };
}

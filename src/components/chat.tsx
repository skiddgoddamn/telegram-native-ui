'use client';
import { Children, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { haptic } from '../hooks/webapp';
import { Icon } from './icons';
import { Badge, fit, IconButton } from './primitives';
import { cx } from './util';

export type MessageStatus = 'sending' | 'sent' | 'read' | 'failed';

export interface ChatBubbleProps {
  direction: 'in' | 'out'; children?: ReactNode;
  /** Plain text; rendered through `renderText` when provided (plug Markdown here). */
  text?: string; renderText?: (text: string) => ReactNode;
  time?: string; status?: MessageStatus;
  /** Last bubble of a same-sender group: square corner on the sender side plus a curved tail. Others get a small corner. Default true. */
  tail?: boolean;
  /** Continues the previous bubble of the same sender (small top corner on the sender side). */
  joined?: boolean; reactions?: ReactNode; className?: string;
  /** Sender avatar beside the bubble (left for incoming, right for outgoing), aligned with the bottom. Usually on the last bubble of a group. */ avatar?: ReactNode;
  /** Reserve the avatar column without showing one, so grouped bubbles line up. */ avatarSpace?: boolean;
}
/** Own curved tail, drawn for an incoming (left) bubble and mirrored by CSS for outgoing ones. Fill comes from the bubble color tokens. */
function Tail() { return <svg className="tnu-msg__tail" viewBox="0 0 9 13" aria-hidden="true" focusable="false"><path d="M9 0v13H2.4C.9 13 .3 11.6 1.4 10.6 5.4 7.4 8.4 4.6 9 0Z" /></svg>; }

export function ChatBubble({ direction, children, text, renderText, time, status, tail = true, joined, reactions, avatar, avatarSpace, className }: ChatBubbleProps) {
  const plain = text !== undefined ? text.replace(/\s+$/, '') : undefined;
  return (
    <div className={cx('tnu-msg', `tnu-msg--${direction}`, tail && 'tnu-msg--tail', joined && 'tnu-msg--joined', (avatar || avatarSpace) && 'tnu-msg--avatar', className)} data-status={status}>
      {(avatar || avatarSpace) && <span className="tnu-msg__avatar">{avatar}</span>}
      <div className="tnu-msg__bubble">
        {tail && <Tail />}
        <div className="tnu-msg__content">{plain !== undefined ? (renderText ? renderText(plain) : plain) : children}
        {(time || status) && (
          <span className="tnu-msg__meta">
            {time && <time>{time}</time>}
            {direction === 'out' && status && <span className={cx('tnu-msg__status', `tnu-msg__status--${status}`)} role="img" aria-label={status}>{status === 'failed' ? <Icon name="warning" size={13} /> : status === 'sending' ? <Icon name="info" size={13} /> : <><Icon name="check" size={13} strokeWidth={2.6} />{status === 'read' && <Icon name="check" size={13} strokeWidth={2.6} className="tnu-msg__check2" />}</>}</span>}
          </span>
        )}
        </div>
      </div>
      {reactions && <div className="tnu-msg__reactions">{reactions}</div>}
    </div>
  );
}

export function DateDivider({ children }: { children: ReactNode }) { return <div className="tnu-datedivider"><span>{children}</span></div>; }

export function TypingIndicator({ label = 'Typing' }: { label?: string }) {
  return <div className="tnu-msg tnu-msg--in tnu-msg--tail" role="status" aria-label={label}><div className="tnu-msg__bubble tnu-typing"><Tail /><i /><i /><i /></div></div>;
}

export interface ChatListProps {
  children: ReactNode; onLoadOlder?: () => void; hasOlder?: boolean; loadingOlder?: boolean; jumpLabel?: string; className?: string; 'aria-label'?: string;
  /** New messages below the viewport: shown as a count on the jump button (and in its accessible name). */ unread?: number;
  /** Ref to the scrolling element, e.g. to scroll programmatically or restore position. */ scrollerRef?: React.Ref<HTMLDivElement>;
  /** Chat wallpaper behind the bubbles: the kit's own gradient and ring/dot pattern (pure CSS, no image assets). Default off. */
  wallpaper?: boolean;
}
/**
 * Tail-first message list: opens at the bottom, sticks to the bottom while you are near it,
 * shows a "jump to latest" button otherwise, and loads older pages at the top keeping scroll position.
 * Render only the tail you have; use `onLoadOlder` to prepend.
 */
export function ChatList({ children, onLoadOlder, hasOlder, loadingOlder, jumpLabel = 'Jump to latest', className, wallpaper, unread, scrollerRef, ...a }: ChatListProps) {
  const ref = useRef<HTMLDivElement>(null);
  useImperativeHandle(scrollerRef, () => ref.current as HTMLDivElement, []);
  const near = useRef(true);
  const prevH = useRef(0);
  const [away, setAway] = useState(false);
  const count = Children.count(children);

  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    if (prevH.current && el.scrollTop < 40 && el.scrollHeight > prevH.current && !near.current) el.scrollTop += el.scrollHeight - prevH.current; // prepend: keep position
    else if (near.current) el.scrollTop = el.scrollHeight;
    prevH.current = el.scrollHeight;
  }, [count, loadingOlder]);

  const onScroll = useCallback(() => {
    const el = ref.current; if (!el) return;
    const dist = el.scrollHeight - el.scrollTop - el.clientHeight;
    near.current = dist < 80; setAway(dist > 240);
    if (el.scrollTop < 60 && hasOlder && !loadingOlder) { prevH.current = el.scrollHeight; onLoadOlder?.(); }
  }, [hasOlder, loadingOlder, onLoadOlder]);

  const jump = () => { const el = ref.current; if (el) { el.scrollTo({ top: el.scrollHeight, behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); haptic('light'); } };
  return (
    <div className={cx('tnu-chatwrap', wallpaper && 'tnu-chatwrap--wallpaper', className)}>
      <div ref={ref} className="tnu-chatlist" onScroll={onScroll} role="log" aria-live="polite" aria-relevant="additions" tabIndex={0} {...a}>
        {loadingOlder && <div className="tnu-chatlist__older">…</div>}
        {children}
      </div>
      {away && <button type="button" className="tnu-chatjump" onClick={jump} aria-label={unread ? `${jumpLabel} (${unread})` : jumpLabel}><Icon name="chevron-down" size={22} />{!!unread && <Badge count={unread} className="tnu-chatjump__badge" />}</button>}
    </div>
  );
}

/* ---------- Voice recording ---------- */
export type RecState = 'idle' | 'recording' | 'locked';
export interface VoiceResult { blob: Blob | null; durationMs: number }

function useVoiceRecorder(onDone: (r: VoiceResult) => void) {
  const [state, setState] = useState<RecState>('idle');
  const [ms, setMs] = useState(0);
  const t0 = useRef(0); const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const rec = useRef<MediaRecorder | null>(null); const chunks = useRef<Blob[]>([]); const stream = useRef<MediaStream | null>(null);
  const cancelled = useRef(false);

  const cleanup = useCallback(() => { clearInterval(timer.current); stream.current?.getTracks().forEach((t) => t.stop()); stream.current = null; rec.current = null; setState('idle'); setMs(0); }, []);
  const start = useCallback(async () => {
    cancelled.current = false; chunks.current = []; t0.current = Date.now(); setState('recording'); setMs(0);
    timer.current = setInterval(() => setMs(Date.now() - t0.current), 200);
    haptic('medium');
    try {
      if (typeof MediaRecorder !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true }); stream.current = s;
        const r = new MediaRecorder(s); rec.current = r;
        r.ondataavailable = (e) => chunks.current.push(e.data);
        r.onstop = () => { const d = Date.now() - t0.current; const blob = cancelled.current ? null : new Blob(chunks.current, { type: r.mimeType || 'audio/webm' }); if (!cancelled.current) onDone({ blob, durationMs: d }); cleanup(); };
        r.start();
      }
    } catch { /* mic denied: keep UI timer, report null blob on finish */ }
  }, [cleanup, onDone]);
  const finish = useCallback(() => {
    if (rec.current && rec.current.state !== 'inactive') { rec.current.stop(); return; }
    const d = Date.now() - t0.current; if (!cancelled.current) onDone({ blob: null, durationMs: d }); cleanup();
  }, [cleanup, onDone]);
  const cancel = useCallback(() => { cancelled.current = true; haptic('warning'); if (rec.current && rec.current.state !== 'inactive') rec.current.stop(); else cleanup(); }, [cleanup]);
  useEffect(() => () => { clearInterval(timer.current); stream.current?.getTracks().forEach((t) => t.stop()); }, []);
  return { state, setState, ms, start, finish, cancel };
}
const fmt = (ms: number) => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

export interface ComposerProps {
  onSend: (text: string) => void; onAttach?: () => void; onVoice?: (r: VoiceResult) => void;
  /** Shows an emoji button in the field (inside left on Android, inside right on iOS). Not shown when omitted. */
  onEmoji?: () => void;
  /** Controlled text. Pair with `onChange`; clear it yourself in `onSend`. Omit for an uncontrolled field. */ value?: string; onChange?: (value: string) => void;
  /** Extra buttons after the attach button (formatting, templates, AI). */ tools?: ReactNode;
  /** Line under the bar (a hint, "Enter to send"). */ meta?: ReactNode;
  /** Banner above the bar (reply preview, an offline notice). */ notice?: ReactNode;
  /** Disable only the send button (e.g. while the text is invalid). */ sendDisabled?: boolean;
  /** Typing and sending are blocked but the field looks normal (use while a message is being sent). */ readOnly?: boolean;
  /** Ref to the textarea (focus it after a reply is chosen, read the selection, ...). */ inputRef?: React.Ref<HTMLTextAreaElement>;
  /** Called before the built-in Enter-to-send handling; call `preventDefault()` to take over the key. */ onKeyDown?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  /** Accessible name of the field (default: the placeholder) and a tooltip. */ inputLabel?: string; title?: string;
  /** Stick to the bottom of the scroll container, above the safe area (replaces a hand-made pinned panel). */ pinned?: boolean;
  /** Translucent blurred bar (best with `pinned`, over scrolling content). */ glass?: boolean;
  /** Show a `length/maxLength` counter in the field (needs `maxLength`). */ counter?: boolean;
  placeholder?: string; disabled?: boolean; maxLength?: number; labels?: { send?: string; attach?: string; emoji?: string; voice?: string; cancel?: string; slideToCancel?: string; stop?: string; recording?: string; lockedHint?: string };
}
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
/** Auto-growing input + attach + send; with `onVoice`, an empty field shows a hold-to-record mic (slide left cancels, slide up locks). */
export function Composer({ onSend, onAttach, onVoice, onEmoji, value, onChange, tools, meta, notice, sendDisabled, readOnly, counter, inputRef, onKeyDown, inputLabel, title, pinned, glass, placeholder = 'Message', disabled, maxLength, labels = {} }: ComposerProps) {
  const [inner, setInner] = useState('');
  const text = value ?? inner;
  const setText = (v: string) => { setInner(v); onChange?.(v); };
  const ta = useRef<HTMLTextAreaElement>(null);
  useImperativeHandle(inputRef, () => ta.current as HTMLTextAreaElement, []);
  const bar = useRef<HTMLDivElement>(null);
  const [hint, setHint] = useState<'none' | 'cancel'>('none');
  const origin = useRef<{ x: number; y: number } | null>(null);
  const recorder = useVoiceRecorder((r) => onVoice?.(r));
  const has = text.trim().length > 0;
  const blocked = disabled || readOnly || sendDisabled;
  const L = { send: 'Send', attach: 'Attach', emoji: 'Emoji', voice: 'Record voice message', cancel: 'Cancel', slideToCancel: 'Slide to cancel', stop: 'Send voice message', recording: 'Recording', lockedHint: 'Recording. Press send to finish or cancel to discard.', ...labels };

  const send = () => { if (!has || blocked) return; onSend(text.trim()); if (value === undefined) setInner(''); requestAnimationFrame(() => { if (ta.current) fit(ta.current); }); haptic('light'); };

  /** Finger offset -> CSS variables on the bar (CSSOM, no re-render): the live mic follows the finger, the padlock closes with --p. */
  const track = (dx: number, dy: number) => {
    const s = bar.current?.style; if (!s) return;
    s.setProperty('--dx', `${clamp(dx, -120, 0)}px`); s.setProperty('--dy', `${clamp(dy, -90, 0)}px`); s.setProperty('--p', String(clamp(-dy / 70, 0, 1)));
  };
  const untrack = () => { const s = bar.current?.style; if (s) for (const k of ['--dx', '--dy', '--p']) s.removeProperty(k); };

  const down = (e: React.PointerEvent) => { if (recorder.state !== 'idle') return; origin.current = { x: e.clientX, y: e.clientY }; (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId); void recorder.start(); };
  const move = (e: React.PointerEvent) => {
    const o = origin.current; if (!o || recorder.state !== 'recording') return;
    const dx = e.clientX - o.x, dy = e.clientY - o.y;
    setHint(dx < -40 ? 'cancel' : 'none'); track(dx, dy);
    if (dx < -90) { origin.current = null; setHint('none'); untrack(); recorder.cancel(); }
    else if (dy < -70) { origin.current = null; setHint('none'); untrack(); recorder.setState('locked'); haptic('heavy'); }
  };
  const up = () => { if (!origin.current) return; origin.current = null; setHint('none'); untrack(); if (recorder.state === 'recording') recorder.finish(); };

  const rec = recorder.state !== 'idle';
  const cancelRec = recorder.cancel;
  // Keyboard / screen-reader alternative to hold-and-swipe: Enter, Space or a virtual click starts a locked recording.
  const lockStart = () => { if (recorder.state !== 'idle') return; origin.current = null; void recorder.start(); recorder.setState('locked'); };
  const micProps = {
    onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up, onContextMenu: (e: React.SyntheticEvent) => e.preventDefault(),
    onKeyDown: (e: React.KeyboardEvent) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); lockStart(); } },
    onClick: (e: React.MouseEvent) => { if (e.detail === 0) lockStart(); },
  };
  useEffect(() => {
    if (!rec) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') cancelRec(); };
    document.addEventListener('keydown', esc); return () => document.removeEventListener('keydown', esc);
  }, [rec, cancelRec]);
  /** Paper plane everywhere except iOS, which sends with an up arrow in a circle (the icon is picked by CSS from the platform). */
  const sendIcon = <><Icon name="paper-plane" size={24} className="tnu-ico-and" /><Icon name="arrow-up" size={22} strokeWidth={2.4} className="tnu-ico-ios" /></>;
  return (
    <>
    {notice && <div className="tnu-composer__notice">{notice}</div>}
    <div ref={bar} className={cx('tnu-composer', rec && 'tnu-composer--rec', pinned && 'tnu-composer--pinned', glass && 'tnu-composer--glass')}>
      {onAttach && <IconButton icon="paperclip" label={L.attach} onClick={onAttach} disabled={disabled} className="tnu-composer__attach" />}
      {tools}
      <div className="tnu-composer__field">
        <textarea ref={ta} className="tnu-composer__input" rows={1} value={text} placeholder={placeholder} aria-label={inputLabel ?? placeholder} title={title} disabled={disabled} readOnly={readOnly} maxLength={maxLength}
          onChange={(e) => { setText(e.target.value); fit(e.target); }}
          onKeyDown={(e) => { onKeyDown?.(e); if (e.defaultPrevented) return; if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && matchMedia('(pointer: fine)').matches) { e.preventDefault(); send(); } }} />
        {onEmoji && <button type="button" className="tnu-composer__emoji" aria-label={L.emoji} disabled={disabled} onClick={() => { haptic('light'); onEmoji(); }}><Icon name="emoji" size={24} /></button>}
        {counter && maxLength && <span className="tnu-composer__count" aria-hidden="true" data-near={text.length >= maxLength * 0.9 || undefined}>{text.length}/{maxLength}</span>}
      </div>
      {rec && (
        <div className="tnu-rec" role="group" aria-label={L.recording}>
          <span className="tnu-sr" role="status">{recorder.state === 'locked' ? L.lockedHint : L.recording}</span>
          <span className="tnu-rec__dot" aria-hidden="true" /><span className="tnu-rec__time">{fmt(recorder.ms)}</span>
          {recorder.state === 'recording'
            ? <span className={cx('tnu-rec__hint', hint === 'cancel' && 'tnu-rec__hint--active')}><Icon name="chevron-left" size={16} />{L.slideToCancel}</span>
            : <button type="button" className="tnu-rec__cancel" onClick={recorder.cancel}>{L.cancel}</button>}
        </div>
      )}
      {recorder.state === 'recording' && (
        <div className="tnu-reclock" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5.5" y="11" width="13" height="9.5" rx="2.2" /><path className="tnu-reclock__shackle" d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" /></svg>
          <Icon name="chevron-up" size={16} className="tnu-reclock__arrow" />
        </div>
      )}
      {recorder.state === 'locked'
        ? <button type="button" className="tnu-composer__send" aria-label={L.stop} onClick={recorder.finish}>{sendIcon}</button>
        : has || !onVoice
          ? <button type="button" className="tnu-composer__send" aria-label={L.send} disabled={!has || blocked} onClick={send}>{sendIcon}</button>
          : <button type="button" className={cx('tnu-composer__mic', rec && 'tnu-composer__mic--live')} aria-label={L.voice} disabled={disabled} {...micProps}><Icon name="mic" size={24} /></button>}
    </div>
    {meta && <div className="tnu-composer__meta">{meta}</div>}
    </>
  );
}

/* ---------- VoiceMessage ---------- */
const DEFAULT_WAVE = [3, 5, 8, 6, 10, 14, 9, 5, 11, 16, 12, 7, 4, 9, 13, 17, 11, 6, 8, 12, 15, 9, 5, 7, 10, 13, 8, 4, 6, 9, 5, 3];
export interface VoiceMessageProps { src?: string; durationMs?: number; waveform?: number[]; direction?: 'in' | 'out'; className?: string; /** Show Telegram's dot for a not yet listened incoming voice message. */ unread?: boolean }
/** Waveform + playback. Uses an `<audio>` element when `src` is given; otherwise purely presentational via `playing`/`onToggle`. */
export function VoiceMessage({ src, durationMs = 0, waveform = DEFAULT_WAVE, direction = 'in', className, unread }: VoiceMessageProps) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dur, setDur] = useState(durationMs);
  const toggle = () => { const a = audio.current; if (!a) return; if (a.paused) void a.play(); else a.pause(); };
  const max = Math.max(...waveform, 1);
  const played = Math.round(progress * waveform.length);
  return (
    <div className={cx('tnu-voice', `tnu-voice--${direction}`, className)}>
      {src && <audio ref={audio} src={src} preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => { setPlaying(false); setProgress(0); }}
        onLoadedMetadata={(e) => { if (!durationMs && isFinite(e.currentTarget.duration)) setDur(e.currentTarget.duration * 1000); }}
        onTimeUpdate={(e) => setProgress(e.currentTarget.duration ? e.currentTarget.currentTime / e.currentTarget.duration : 0)} />}
      <button type="button" className="tnu-voice__btn" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}><Icon name={playing ? 'pause' : 'play'} size={20} fill="currentColor" strokeWidth={playing ? 3 : 1.5} /></button>
      <svg className="tnu-voice__wave" viewBox={`0 0 ${waveform.length * 4} 24`} preserveAspectRatio="none" role="img" aria-label="Waveform">
        {waveform.map((v, i) => { const h = Math.max(3, (v / max) * 22); return <rect key={i} x={i * 4} y={12 - h / 2} width={2.4} height={h} rx={1.2} className={i < played ? 'tnu-voice__bar tnu-voice__bar--played' : 'tnu-voice__bar'} />; })}
      </svg>
      <span className="tnu-voice__time">{fmt(playing ? progress * dur : dur)}{unread && direction === 'in' && progress === 0 && <i className="tnu-voice__dot" aria-label="Unlistened" role="img" />}</span>
    </div>
  );
}

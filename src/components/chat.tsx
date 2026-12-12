'use client';
import { Children, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type ReactNode, type ElementType, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type HTMLAttributes } from 'react';
import { haptic, type HapticKind } from '../hooks/webapp';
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
  wallpaper?: boolean | 'doodle';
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
    <div className={cx('tnu-chatwrap', wallpaper === 'doodle' ? 'tnu-wallpaper-doodle' : wallpaper && 'tnu-chatwrap--wallpaper', className)}>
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

function useVoiceRecorder(onDone: (r: VoiceResult) => void, hp: (k: HapticKind) => void = haptic, onStream?: (s: MediaStream) => void) {
  const [state, setState] = useState<RecState>('idle');
  const [ms, setMs] = useState(0);
  const t0 = useRef(0); const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const rec = useRef<MediaRecorder | null>(null); const chunks = useRef<Blob[]>([]); const stream = useRef<MediaStream | null>(null);
  const cancelled = useRef(false);

  const cleanup = useCallback(() => { clearInterval(timer.current); stream.current?.getTracks().forEach((t) => t.stop()); stream.current = null; rec.current = null; setState('idle'); setMs(0); }, []);
  const start = useCallback(async () => {
    cancelled.current = false; chunks.current = []; t0.current = Date.now(); setState('recording'); setMs(0);
    timer.current = setInterval(() => setMs(Date.now() - t0.current), 200);
    hp('medium');
    try {
      if (typeof MediaRecorder !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true }); stream.current = s; onStream?.(s);
        const r = new MediaRecorder(s); rec.current = r;
        r.ondataavailable = (e) => chunks.current.push(e.data);
        r.onstop = () => { const d = Date.now() - t0.current; const blob = cancelled.current ? null : new Blob(chunks.current, { type: r.mimeType || 'audio/webm' }); if (!cancelled.current) onDone({ blob, durationMs: d }); cleanup(); };
        r.start();
      }
    } catch { /* mic denied: keep UI timer, report null blob on finish */ }
  }, [cleanup, onDone, hp, onStream]);
  const finish = useCallback(() => {
    if (rec.current && rec.current.state !== 'inactive') { rec.current.stop(); return; }
    const d = Date.now() - t0.current; if (!cancelled.current) onDone({ blob: null, durationMs: d }); cleanup();
  }, [cleanup, onDone]);
  const cancel = useCallback(() => { cancelled.current = true; hp('warning'); if (rec.current && rec.current.state !== 'inactive') rec.current.stop(); else cleanup(); }, [cleanup, hp]);
  useEffect(() => () => { clearInterval(timer.current); stream.current?.getTracks().forEach((t) => t.stop()); }, []);
  return { state, setState, ms, start, finish, cancel };
}
const fmt = (ms: number) => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

export interface ComposerHandle {
  /** Appends dictated text to the field (a space is inserted when needed) and moves focus there. Call it from `onDictate` once your speech-to-text returns. */
  appendTranscript: (text: string) => void;
  focus: () => void;
  /** Finishes the current recording like pressing send (voice or dictation). No-op when idle. */
  stopRecording: () => void;
  /** `true` while a recording (hold, locked or dictation) is in progress. */
  readonly recording: boolean;
}
export type VoiceEvent = { type: 'start' | 'lock' | 'cancel' | 'finish'; /** `true` when started by long-pressing the send button (text dictation), not the mic. */ dictation: boolean; ms: number };

export interface ComposerProps {
  onSend: (text: string) => void; onAttach?: () => void;
  /** Hold the mic (empty field) to record a voice message: release sends, slide left cancels, slide up locks. */ onVoice?: (r: VoiceResult) => void;
  /** Long-press the send button (field has text) to dictate: recording runs like a voice message, but the result comes here instead of `onVoice`. Transcribe it, then call `handle.appendTranscript(text)`. */ onDictate?: (r: VoiceResult) => void;
  /** Lifecycle of every recording (start, lock, cancel, finish), e.g. to pause audio playback or drive a live indicator. */ onVoiceEvent?: (e: VoiceEvent) => void;
  /** The live microphone stream, for streaming speech-to-text or a level meter. Not called when the mic is denied or unavailable. */ onVoiceStream?: (stream: MediaStream) => void;
  /** Replaces the built-in haptic feedback (Telegram HapticFeedback, `navigator.vibrate` fallback). */ onHaptic?: (kind: HapticKind) => void;
  /** Imperative API: `appendTranscript(text)`, `focus()`. */ handle?: React.Ref<ComposerHandle>;
  /** Shows an emoji button in the field (inside left on Android, inside right on iOS). Not shown when omitted. */
  onEmoji?: () => void;
  /** Controlled text. Pair with `onChange`; clear it yourself in `onSend`. Omit for an uncontrolled field. */ value?: string; onChange?: (value: string) => void;
  /** Initial text of an uncontrolled field. */ defaultValue?: string;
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
  /** Files are attached outside the field: with an empty field the action button is Send (not the mic) and calls `onSend('')`. */ hasAttachments?: boolean;
  /** An agent run is in progress. With `onStop` and an empty field (no text, no `hasAttachments`) the action button becomes Stop and calls `onStop`; typing text brings Send back. */ running?: boolean; onStop?: () => void;
  /** Auto-finish any recording (hold, locked, dictation) at this length in ms. */ maxVoiceMs?: number;
  placeholder?: string; disabled?: boolean; maxLength?: number; labels?: { stopRun?: string; send?: string; attach?: string; emoji?: string; voice?: string; cancel?: string; slideToCancel?: string; stop?: string; recording?: string; lockedHint?: string; dictate?: string; dictating?: string };
}
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const LONG_PRESS_MS = 450;
/**
 * Auto-growing input + attach + one action button that morphs like Telegram's: empty field = mic (hold to record, release sends, slide left cancels,
 * slide up locks), text = send. With `onDictate`, long-pressing send records speech to append to the text instead of sending a voice message.
 * Keyboard: Enter/Space on the mic starts a locked recording, Alt+Enter (field or button) starts a locked dictation, Escape cancels.
 */
export function Composer({ onSend, onAttach, onVoice, onDictate, onVoiceEvent, onVoiceStream, onHaptic, handle, onEmoji, value, onChange, defaultValue, tools, meta, notice, sendDisabled, readOnly, counter, inputRef, onKeyDown, inputLabel, title, pinned, glass, hasAttachments, running, onStop, maxVoiceMs, placeholder = 'Message', disabled, maxLength, labels = {} }: ComposerProps) {
  const [inner, setInner] = useState(defaultValue ?? '');
  const text = value ?? inner;
  const setText = (v: string) => { setInner(v); onChange?.(v); };
  const ta = useRef<HTMLTextAreaElement>(null);
  useImperativeHandle(inputRef, () => ta.current as HTMLTextAreaElement, []);
  const bar = useRef<HTMLDivElement>(null);
  const fieldEl = useRef<HTMLDivElement>(null);
  const hp = onHaptic ?? haptic;
  const [hint, setHint] = useState<'none' | 'cancel'>('none');
  const origin = useRef<{ x: number; y: number } | null>(null);
  const press = useRef<{ x: number; y: number; timer: ReturnType<typeof setTimeout> } | null>(null);
  const swallow = useRef(false); // the click that follows a long press must not send
  const dictating = useRef(false);
  const textRef = useRef(text); textRef.current = text;
  const emit = (type: VoiceEvent['type'], ms: number) => onVoiceEvent?.({ type, dictation: dictating.current, ms });
  const recorder = useVoiceRecorder((r) => { emit('finish', r.durationMs); if (dictating.current) onDictate?.(r); else onVoice?.(r); }, hp, onVoiceStream);
  const has = text.trim().length > 0;
  const hasAny = has || !!hasAttachments;
  const blocked = disabled || readOnly || sendDisabled;
  const canDictate = !!onDictate && has && !blocked;
  const L = { send: 'Send', attach: 'Attach', emoji: 'Emoji', voice: 'Record voice message', cancel: 'Cancel', slideToCancel: 'Slide to cancel', stop: 'Send voice message', recording: 'Recording', lockedHint: 'Recording. Press send to finish or cancel to discard.', dictate: 'Send. Long press or Alt+Enter to dictate.', dictating: 'Finish dictation', stopRun: 'Stop', ...labels };

  const stateRef = useRef<RecState>('idle'); stateRef.current = recorder.state;
  const recFinish = useRef(recorder.finish); recFinish.current = recorder.finish;
  const autoDone = useRef(false);
  const apply = (v: string) => { setText(v); requestAnimationFrame(() => { if (ta.current) fit(ta.current); }); };
  useImperativeHandle(handle, () => ({
    appendTranscript: (t: string) => { const add = t.trim(); if (!add) return; const cur = textRef.current; apply(cur && !/\s$/.test(cur) ? `${cur} ${add}` : cur + add); ta.current?.focus(); },
    focus: () => ta.current?.focus(),
    stopRecording: () => { if (stateRef.current !== 'idle') recFinish.current(); },
    get recording() { return stateRef.current !== 'idle'; },
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), []);

  const send = () => { if (!hasAny || blocked) return; onSend(text.trim()); if (value === undefined) setInner(''); requestAnimationFrame(() => { if (ta.current) fit(ta.current); }); hp('light'); };

  /** Finger offset -> CSS variables on the bar (CSSOM, no re-render): the live mic follows the finger, the padlock closes with --p. */
  const track = (dx: number, dy: number) => {
    const s = bar.current?.style; if (!s) return;
    s.setProperty('--dx', `${clamp(dx, -120, 0)}px`); s.setProperty('--dy', `${clamp(dy, -90, 0)}px`); s.setProperty('--p', String(clamp(-dy / 70, 0, 1)));
  };
  const untrack = () => { const s = bar.current?.style; if (s) for (const k of ['--dx', '--dy', '--p']) s.removeProperty(k); };
  const begin = (dictation: boolean, lock: boolean) => {
    dictating.current = dictation; void recorder.start(); emit('start', 0);
    if (lock) { recorder.setState('locked'); emit('lock', 0); }
  };
  const cancelRec = () => { emit('cancel', recorder.ms); recorder.cancel(); };
  const clearPress = () => { if (press.current) { clearTimeout(press.current.timer); press.current = null; } };

  const rec = recorder.state !== 'idle';
  const stopMode = !!running && !!onStop && !hasAny && !rec;
  const mode: 'mic' | 'send' = rec ? (recorder.state === 'locked' ? 'send' : 'mic') : hasAny || !onVoice || stopMode ? 'send' : 'mic';
  useEffect(() => {
    if (!rec) { autoDone.current = false; return; }
    if (maxVoiceMs && recorder.ms >= maxVoiceMs && !autoDone.current) { autoDone.current = true; origin.current = null; setHint('none'); untrack(); recorder.finish(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rec, recorder.ms, maxVoiceMs]);
  const down = (e: React.PointerEvent) => {
    swallow.current = false;
    if (recorder.state !== 'idle' || e.button > 0) return;
    if (mode === 'mic') { origin.current = { x: e.clientX, y: e.clientY }; (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId); begin(false, false); return; }
    if (!canDictate) return;
    const { clientX: x, clientY: y, pointerId } = e; const el = e.currentTarget as HTMLElement;
    press.current = { x, y, timer: setTimeout(() => {
      press.current = null; swallow.current = true; origin.current = { x, y }; el.setPointerCapture?.(pointerId); hp('medium'); begin(true, false);
    }, LONG_PRESS_MS) };
  };
  const move = (e: React.PointerEvent) => {
    if (press.current && Math.hypot(e.clientX - press.current.x, e.clientY - press.current.y) > 10) clearPress();
    const o = origin.current; if (!o || recorder.state !== 'recording') return;
    const dx = e.clientX - o.x, dy = e.clientY - o.y;
    setHint(dx < -40 ? 'cancel' : 'none'); track(dx, dy);
    if (dx < -90) { origin.current = null; setHint('none'); untrack(); cancelRec(); }
    else if (dy < -70) { origin.current = null; setHint('none'); untrack(); recorder.setState('locked'); emit('lock', recorder.ms); hp('heavy'); }
  };
  const up = () => { clearPress(); if (!origin.current) return; origin.current = null; setHint('none'); untrack(); if (recorder.state === 'recording') recorder.finish(); };
  useEffect(() => clearPress, []);
  useEffect(() => {
    if (!rec) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { emit('cancel', recorder.ms); recorder.cancel(); } };
    document.addEventListener('keydown', esc); return () => document.removeEventListener('keydown', esc);
  });
  const lockStart = (dictation: boolean) => { if (recorder.state !== 'idle') return; origin.current = null; begin(dictation, true); };
  const onActKey = (e: React.KeyboardEvent) => {
    if (e.altKey && e.key === 'Enter' && !e.repeat && canDictate) { e.preventDefault(); lockStart(true); return; }
    if (mode === 'mic' && !rec && (e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); lockStart(false); }
  };
  const onActClick = (e: React.MouseEvent) => {
    if (swallow.current) { swallow.current = false; return; }
    if (recorder.state === 'locked') return recorder.finish();
    if (stopMode) { hp('medium'); onStop?.(); return; }
    if (mode === 'mic') { if (e.detail === 0) lockStart(false); return; } // a virtual click (screen reader, switch control) starts a locked recording
    send();
  };
  const live = recorder.state === 'recording';
  // The line under the bar (chips, hints) starts at the field's left edge, whatever the attach/tools buttons take.
  useLayoutEffect(() => { const f = fieldEl.current; if (f && f.offsetParent) { const b = bar.current; if (b) b.style.setProperty('--tnu-cmp-fl', Math.max(0, f.offsetLeft - (parseFloat(getComputedStyle(b).paddingLeft) || 0)) + 'px'); } });
  const label = recorder.state === 'locked' ? (dictating.current ? L.dictating : L.stop) : mode === 'mic' ? L.voice : stopMode ? L.stopRun : canDictate ? L.dictate : L.send;
  return (
    <>
    {notice && <div className="tnu-composer__notice">{notice}</div>}
    <div ref={bar} className={cx('tnu-composer', rec && 'tnu-composer--rec', pinned && 'tnu-composer--pinned', glass && 'tnu-composer--glass')}>
      {onAttach && <IconButton icon="paperclip" label={L.attach} onClick={onAttach} disabled={disabled} className="tnu-composer__attach" />}
      {tools}
      <div ref={fieldEl} className="tnu-composer__field">
        <textarea ref={ta} className="tnu-composer__input" rows={1} value={text} placeholder={placeholder} aria-label={inputLabel ?? placeholder} title={title} disabled={disabled} readOnly={readOnly} maxLength={maxLength}
          onChange={(e) => { setText(e.target.value); fit(e.target); }}
          onKeyDown={(e) => { onKeyDown?.(e); if (e.defaultPrevented) return; if (e.altKey && e.key === 'Enter' && canDictate) { e.preventDefault(); lockStart(true); return; } if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && matchMedia('(pointer: fine)').matches) { e.preventDefault(); send(); } }} />
        {onEmoji && <button type="button" className="tnu-composer__emoji" aria-label={L.emoji} disabled={disabled} onClick={() => { hp('light'); onEmoji(); }}><Icon name="emoji" size={24} /></button>}
        {counter && maxLength && <span className="tnu-composer__count" aria-hidden="true" data-near={text.length >= maxLength * 0.9 || undefined}>{text.length}/{maxLength}</span>}
      </div>
      {rec && (
        <div className="tnu-rec" role="group" aria-label={L.recording}>
          <span className="tnu-sr" role="status">{recorder.state === 'locked' ? L.lockedHint : L.recording}</span>
          <span className="tnu-rec__dot" aria-hidden="true" /><span className="tnu-rec__time">{fmt(recorder.ms)}</span>
          {recorder.state === 'recording'
            ? <span className={cx('tnu-rec__hint', hint === 'cancel' && 'tnu-rec__hint--active')}><Icon name="chevron-left" size={16} />{L.slideToCancel}</span>
            : <button type="button" className="tnu-rec__cancel" onClick={cancelRec}>{L.cancel}</button>}
        </div>
      )}
      {live && (
        <div className="tnu-reclock" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5.5" y="11" width="13" height="9.5" rx="2.2" /><path className="tnu-reclock__shackle" d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" /></svg>
          <Icon name="chevron-up" size={16} className="tnu-reclock__arrow" />
        </div>
      )}
      {/* One button for both jobs: the icons cross-fade (CSS, data-mode) and the element stays mounted, so a held pointer survives the morph. */}
      <button type="button" className={cx('tnu-composer__act', mode === 'mic' ? 'tnu-composer__mic' : 'tnu-composer__send', live && 'tnu-composer__mic--live')} data-mode={live ? 'mic' : mode} aria-label={label}
        disabled={mode === 'mic' ? disabled : recorder.state === 'locked' ? false : stopMode ? !!disabled : !hasAny || blocked}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onContextMenu={(e) => e.preventDefault()} onKeyDown={onActKey} onClick={onActClick}>
        {stopMode
          ? <span className="tnu-act__ico tnu-act__ico--send" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" focusable="false"><rect x="6.5" y="6.5" width="11" height="11" rx="2.5" /></svg></span>
          : <span className="tnu-act__ico tnu-act__ico--send" aria-hidden="true"><Icon name="paper-plane" size={24} className="tnu-ico-and" /><svg className="tnu-ico-desk" width="26" height="26" viewBox="0 0 24 24" fill="currentColor" focusable="false"><path d="M3.4 20.4 21.4 12.7a.8.8 0 0 0 0-1.4L3.4 3.6a.8.8 0 0 0-1.1.9l1.6 5.6 9.6 1.9-9.6 1.9-1.6 5.6a.8.8 0 0 0 1.1.9Z" /></svg><Icon name="arrow-up" size={22} strokeWidth={2.4} className="tnu-ico-ios" /></span>}
        <span className="tnu-act__ico tnu-act__ico--mic" aria-hidden="true"><Icon name="mic" size={24} /></span>
      </button>
      {meta && <div className="tnu-composer__meta">{meta}</div>}
    </div>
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

/* ---------- ChatRow ---------- */
export interface ChatRowProps {
  /** Avatar node (kit `Avatar` or any image), shown in a 52px column. */ avatar: ReactNode;
  title: ReactNode; /** Small icon before the title (group icon). */ titleBefore?: ReactNode; /** Badge, crown or muted icon after the title. */ titleAfter?: ReactNode;
  preview?: ReactNode; /** Text before the preview in the text colour, e.g. "You:". */ previewPrefix?: ReactNode;
  time?: string; /** Delivery ticks left of the time; `read` is accent coloured. */ status?: 'sent' | 'read';
  unread?: number; /** Muted chat: the unread badge turns grey. */ muted?: boolean; /** Pin icon in the bottom-right slot while there is no unread badge. */ pinned?: boolean;
  /** Selected row (solid accent look, `aria-current`). */ active?: boolean; /** Green dot on the avatar. */ online?: boolean;
  as?: ElementType; href?: string; onClick?: HTMLAttributes<HTMLElement>['onClick']; className?: string;
}
const PinIcon = () => <svg className="tnu-chatrow__pin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m9 3 6 0-1 6 4 4H6l4-4-1-6ZM12 13v8" /></svg>;
/** Telegram chat-list row: avatar, title + time, preview + unread badge. Renders `a`, `button`, `div` or `as`. */
export function ChatRow({ avatar, title, titleBefore, titleAfter, preview, previewPrefix, time, status, unread, muted, pinned, active, online, as: As, href, onClick, className, ...p }: ChatRowProps) {
  const body = (
    <>
      <span className="tnu-chatrow__avatar">{avatar}{online && <span className="tnu-chatrow__online" role="img" aria-label="online" />}</span>
      <span className="tnu-chatrow__main">
        <span className="tnu-chatrow__line">
          {titleBefore && <span className="tnu-chatrow__tb">{titleBefore}</span>}
          <span className="tnu-chatrow__title">{title}</span>
          {titleAfter && <span className="tnu-chatrow__ta">{titleAfter}</span>}
          <span className="tnu-chatrow__meta">
            {status && <span className={cx('tnu-chatrow__status', `tnu-chatrow__status--${status}`)} role="img" aria-label={status}><Icon name="check" size={14} strokeWidth={2.6} />{status === 'read' && <Icon name="check" size={14} strokeWidth={2.6} className="tnu-msg__check2" />}</span>}
            {time && <span className="tnu-chatrow__time">{time}</span>}
          </span>
        </span>
        <span className="tnu-chatrow__line">
          <span className="tnu-chatrow__preview">{previewPrefix && <span className="tnu-chatrow__prefix">{previewPrefix} </span>}{preview}</span>
          {!!unread && <Badge count={unread} tone={muted ? 'muted' : 'accent'} className="tnu-chatrow__badge" />}
          {!unread && pinned && <PinIcon />}
        </span>
      </span>
    </>
  );
  const cls = cx('tnu-chatrow', (onClick || href || As) && 'tnu-chatrow--interactive', active && 'tnu-chatrow--active', muted && 'tnu-chatrow--muted', className);
  const cur = active ? { 'aria-current': 'true' as const } : {};
  if (As) return <As className={cls} href={href} onClick={onClick} {...cur} {...p}>{body}</As>;
  if (href) return <a className={cls} href={href} onClick={onClick as AnchorHTMLAttributes<HTMLAnchorElement>['onClick']} {...cur} {...p}>{body}</a>;
  if (onClick) return <button type="button" className={cls} onClick={onClick as ButtonHTMLAttributes<HTMLButtonElement>['onClick']} {...cur} {...p}>{body}</button>;
  return <div className={cls} {...cur} {...p}>{body}</div>;
}

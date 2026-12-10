import { readFileSync } from 'node:fs';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, within, act, cleanup } from '@testing-library/react';
import { createRef, useState } from 'react';
import { AppRoot, Composer, SessionList, formatSessionTime, projectLabels, type ComposerHandle, type SessionItem, type SessionProject } from '../index';

const W = (n: React.ReactNode) => render(<AppRoot>{n}</AppRoot>);
const NOW = new Date(2026, 11, 9, 15, 0).getTime();
const d = (daysAgo: number, h = 10, m = 5) => new Date(2026, 11, 9 - daysAgo, h, m).getTime();
afterEach(cleanup);

describe('formatSessionTime', () => {
  it('uses time today, weekday this week, short date this year, numeric date before', () => {
    expect(formatSessionTime(d(0, 14, 7), NOW, 'en-US')).toBe('2:07 PM');
    expect(formatSessionTime(d(2), NOW, 'en-US')).toBe('Mon');
    expect(formatSessionTime(d(6), NOW, 'en-US')).toBe('Thu');
    expect(formatSessionTime(d(7), NOW, 'en-US')).toBe('Dec 2');
    expect(formatSessionTime(new Date(2025, 10, 20).getTime(), NOW, 'en-US')).toBe('11/20/25');
  });
  it('accepts Date and ISO strings, returns empty for missing or bad input', () => {
    expect(formatSessionTime(new Date(d(0, 9, 30)), NOW, 'en-US')).toBe('9:30 AM');
    expect(formatSessionTime(undefined, NOW)).toBe('');
    expect(formatSessionTime('nope', NOW)).toBe('');
  });
});

describe('projectLabels', () => {
  it('leaves unique names alone and suffixes duplicates with the shortest distinguishing parent', () => {
    const m = projectLabels([{ id: 'a', name: 'api', path: 'D:/work/shop/api' }, { id: 'b', name: 'api', path: 'D:\\work\\billing\\api' }, { id: 'c', name: 'web', path: '/x/web' }]);
    expect(m.get('a')).toEqual({ name: 'api', hint: 'shop' });
    expect(m.get('b')).toEqual({ name: 'api', hint: 'billing' });
    expect(m.get('c')).toEqual({ name: 'web' });
  });
  it('extends the suffix when parents collide too', () => {
    const m = projectLabels([{ id: 'a', name: 'app', path: '/a/team/client/app' }, { id: 'b', name: 'app', path: '/b/team/client/app' }]);
    expect(m.get('a')!.hint).toBe('a/team/client'.split('/').slice(-3).join('/'));
    expect(m.get('a')!.hint).not.toBe(m.get('b')!.hint);
  });
  it('falls back to the id when duplicates have no path', () => {
    const m = projectLabels([{ id: 'x1', name: 'app' }, { id: 'x2', name: 'app' }]);
    expect(m.get('x1')!.hint).toBe('x1');
  });
});

const projects: SessionProject[] = [{ id: 'p1', name: 'api', path: '/w/shop/api' }, { id: 'p2', name: 'api', path: '/w/billing/api' }, { id: 'p3', name: 'web', path: '/w/web' }];
const sessions: SessionItem[] = [
  { id: '1', projectId: 'p1', title: 'Refund webhook', preview: 'Waiting', state: 'attention', at: d(0, 14) },
  { id: '2', projectId: 'p2', title: 'Invoice numbering', preview: 'Which prefix?', at: d(1) },
  { id: '3', projectId: 'p3', title: 'Cart layout', state: 'running', unread: 3, at: d(0, 9) },
];

function Host({ onNew = () => {}, onSel = () => {} }: { onNew?: (p: string | null) => void; onSel?: (s: SessionItem) => void }) {
  const [p, setP] = useState<string | null>(null);
  const [q, setQ] = useState('');
  return <SessionList sessions={sessions} projects={projects} projectId={p} onProjectChange={setP} query={q} onQueryChange={setQ} onNewSession={onNew} onSelect={onSel} selectedId="2" now={NOW} locale="en-US" />;
}

describe('SessionList', () => {
  it('renders rows with one-line title, time, badge and the selected row marked', () => {
    W(<Host />);
    const rows = screen.getAllByRole('listitem');
    expect(rows).toHaveLength(3);
    expect(within(rows[0]!).getByText('2:05 PM')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Invoice numbering/ }).getAttribute('aria-current')).toBe('true');
    expect(within(rows[2]!).getByText('3')).toBeTruthy();
    expect(within(rows[2]!).getByText('Working')).toBeTruthy(); // running replaces the preview
    expect(within(rows[0]!).getByText('Needs your decision')).toBeTruthy(); // state is announced, not only colored
  });
  it('filters by project through the sheet and tells duplicate folder names apart', () => {
    W(<Host />);
    fireEvent.click(screen.getByRole('button', { name: /All projects/ }));
    const radios = screen.getAllByRole('radio');
    expect(radios.map((r) => r.textContent)).toEqual(['All projects', 'apishop', 'apibilling', 'web']);
    fireEvent.click(radios[2]!);
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByRole('button', { name: /apibilling/ })).toBeTruthy();
  });
  it('new session asks for a project when several exist and none is chosen', () => {
    const onNew = vi.fn(); W(<Host onNew={onNew} />);
    fireEvent.click(screen.getByRole('button', { name: 'New session' }));
    expect(onNew).not.toHaveBeenCalled();
    const radios = screen.getAllByRole('radio');
    expect(radios.map((r) => r.textContent)).toEqual(['apishop', 'apibilling', 'web']);
    fireEvent.click(radios[2]!);
    expect(onNew).toHaveBeenLastCalledWith('p3');
  });
  it('new session uses the filtered project directly', () => {
    const onNew = vi.fn(); W(<Host onNew={onNew} />);
    fireEvent.click(screen.getByRole('button', { name: /All projects/ }));
    fireEvent.click(screen.getAllByRole('radio')[3]!);
    fireEvent.click(screen.getByRole('button', { name: 'New session' }));
    expect(onNew).toHaveBeenLastCalledWith('p3');
  });
  it('searches titles, shows an empty state and a clear button', () => {
    W(<Host />);
    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: 'cart' } });
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    fireEvent.change(input, { target: { value: 'zzz' } });
    expect(screen.getByText('Nothing found')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });
  it('selecting a row calls onSelect', () => {
    const onSel = vi.fn(); W(<Host onSel={onSel} />);
    fireEvent.click(screen.getByRole('button', { name: /Cart layout/ }));
    expect(onSel).toHaveBeenCalledWith(sessions[2]);
  });
  it('loading renders aria-hidden skeleton rows that match the row structure', () => {
    const { container } = W(<SessionList sessions={[]} loading skeletonRows={3} />);
    expect(container.querySelectorAll('.tnu-sess--skeleton')).toHaveLength(3);
    expect(container.querySelector('.tnu-sl__list')!.getAttribute('aria-busy')).toBe('true');
    expect(screen.queryByText('No sessions yet')).toBeNull();
  });
  it('long press on touch opens the more handler and swallows the click; a mouse does not', () => {
    vi.useFakeTimers();
    const onMore = vi.fn(), onSel = vi.fn();
    W(<SessionList sessions={sessions} onMore={onMore} onSelect={onSel} now={NOW} />);
    const btn = screen.getByRole('button', { name: /Refund webhook/ });
    fireEvent.pointerDown(btn, { pointerType: 'touch', clientX: 5, clientY: 5 });
    act(() => { vi.advanceTimersByTime(520); });
    expect(onMore).toHaveBeenCalledTimes(1);
    fireEvent.pointerUp(btn); fireEvent.click(btn);
    expect(onSel).not.toHaveBeenCalled();
    fireEvent.pointerDown(btn, { pointerType: 'mouse' }); act(() => { vi.advanceTimersByTime(700); });
    expect(onMore).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
  it('hover color lives only under @media (hover: hover)', async () => {
    const css = (await import('node:fs')).readFileSync('src/styles.css', 'utf8').slice(((await import('node:fs')).readFileSync('src/styles.css', 'utf8')).indexOf('SessionList ('));
    const unguarded = css.split('\n').filter((l) => /:hover/.test(l) && !/@media \(hover: hover\)/.test(l));
    expect(unguarded).toEqual([]);
  });
});

describe('Composer unified action button', () => {
  const act1 = () => document.querySelector('.tnu-composer__act') as HTMLButtonElement;
  it('is a mic with an empty field and morphs into send when text appears (one element)', () => {
    W(<Composer onSend={() => {}} onVoice={() => {}} />);
    const el = act1();
    expect(el.dataset.mode).toBe('mic'); expect(el.getAttribute('aria-label')).toBe('Record voice message');
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'hi' } });
    expect(act1()).toBe(el); expect(el.dataset.mode).toBe('send'); expect(el.getAttribute('aria-label')).toBe('Send');
    expect(el.className).toContain('tnu-composer__send');
  });
  it('send click sends trimmed text', () => {
    const onSend = vi.fn(); W(<Composer onSend={onSend} onVoice={() => {}} defaultValue="  hello " />);
    fireEvent.click(act1()); expect(onSend).toHaveBeenCalledWith('hello');
  });
  it('without onVoice it stays a (disabled when empty) send button', () => {
    W(<Composer onSend={() => {}} />);
    expect(act1().dataset.mode).toBe('send'); expect(act1().disabled).toBe(true);
  });
  it('long press on send starts dictation; release hands the result to onDictate, not onVoice; the click does not send', async () => {
    vi.useFakeTimers();
    const onSend = vi.fn(), onVoice = vi.fn(), onDictate = vi.fn(), ev = vi.fn(), hap = vi.fn();
    W(<Composer onSend={onSend} onVoice={onVoice} onDictate={onDictate} onVoiceEvent={ev} onHaptic={hap} defaultValue="so far" />);
    expect(act1().getAttribute('aria-label')).toContain('Long press');
    fireEvent.pointerDown(act1(), { pointerType: 'touch', clientX: 10, clientY: 10, button: 0 });
    expect(document.querySelector('.tnu-rec')).toBeNull();
    act(() => { vi.advanceTimersByTime(470); });
    expect(document.querySelector('.tnu-rec')).not.toBeNull();
    expect(ev).toHaveBeenCalledWith(expect.objectContaining({ type: 'start', dictation: true }));
    expect(hap).toHaveBeenCalledWith('medium');
    act(() => { fireEvent.pointerUp(act1()); fireEvent.click(act1()); });
    await act(async () => { await vi.advanceTimersByTimeAsync(10); });
    expect(onDictate).toHaveBeenCalledTimes(1); expect(onVoice).not.toHaveBeenCalled(); expect(onSend).not.toHaveBeenCalled();
    expect((screen.getByRole('textbox') as HTMLTextAreaElement).value).toBe('so far'); // text survives
    vi.useRealTimers();
  });
  it('a short tap or a drag before the delay does not start dictation', () => {
    vi.useFakeTimers();
    const onDictate = vi.fn(), onSend = vi.fn(); W(<Composer onSend={onSend} onVoice={() => {}} onDictate={onDictate} value="x" onChange={() => {}} />);
    fireEvent.pointerDown(act1(), { clientX: 10, clientY: 10, button: 0 }); fireEvent.pointerUp(act1()); fireEvent.click(act1());
    act(() => { vi.advanceTimersByTime(600); });
    expect(document.querySelector('.tnu-rec')).toBeNull(); expect(onSend).toHaveBeenCalledWith('x');
    fireEvent.pointerDown(act1(), { clientX: 10, clientY: 10, button: 0 }); fireEvent.pointerMove(act1(), { clientX: 10, clientY: 40 });
    act(() => { vi.advanceTimersByTime(600); });
    expect(document.querySelector('.tnu-rec')).toBeNull();
    vi.useRealTimers();
  });
  it('no dictation without onDictate', () => {
    vi.useFakeTimers();
    W(<Composer onSend={() => {}} onVoice={() => {}} defaultValue="x" />);
    fireEvent.pointerDown(act1(), { clientX: 1, clientY: 1, button: 0 }); act(() => { vi.advanceTimersByTime(700); });
    expect(document.querySelector('.tnu-rec')).toBeNull(); vi.useRealTimers();
  });
  it('Alt+Enter starts a locked dictation from the keyboard, Escape cancels and keeps the text', () => {
    const ev = vi.fn(); W(<Composer onSend={() => {}} onVoice={() => {}} onDictate={() => {}} onVoiceEvent={ev} defaultValue="draft" />);
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter', altKey: true });
    expect(ev).toHaveBeenCalledWith(expect.objectContaining({ type: 'lock', dictation: true }));
    expect(screen.getByRole('button', { name: 'Finish dictation' })).toBeTruthy();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(document.querySelector('.tnu-rec')).toBeNull();
    expect((screen.getByRole('textbox') as HTMLTextAreaElement).value).toBe('draft');
  });
  it('appendTranscript adds spaced text, works controlled and uncontrolled', () => {
    const h = createRef<ComposerHandle>(); const onChange = vi.fn();
    W(<Composer onSend={() => {}} handle={h} value="one" onChange={onChange} />);
    act(() => h.current!.appendTranscript('  two '));
    expect(onChange).toHaveBeenLastCalledWith('one two');
    cleanup();
    const h2 = createRef<ComposerHandle>(); W(<Composer onSend={() => {}} handle={h2} />);
    act(() => h2.current!.appendTranscript('hello')); act(() => h2.current!.appendTranscript('world')); act(() => h2.current!.appendTranscript('   '));
    expect((screen.getByRole('textbox') as HTMLTextAreaElement).value).toBe('hello world');
  });
  it('mic: Enter starts a locked recording (keyboard alternative) and reports events', () => {
    const ev = vi.fn(); W(<Composer onSend={() => {}} onVoice={() => {}} onVoiceEvent={ev} />);
    fireEvent.keyDown(act1(), { key: 'Enter' });
    expect(ev.mock.calls.map((c) => c[0].type)).toEqual(['start', 'lock']);
  });
});

describe('Composer desktop layout', () => {
  it('renders meta inside the bar, after the controls, and ships the filled desktop plane', () => {
    render(<Composer onSend={() => {}} onAttach={() => {}} tools={<button>t</button>} meta={<span data-testid="m">chips</span>} defaultValue="hi" />);
    const bar = document.querySelector('.tnu-composer') as HTMLElement, meta = bar.querySelector('.tnu-composer__meta') as HTMLElement;
    expect(meta).toBeTruthy(); expect(bar.lastElementChild).toBe(meta); expect(meta.textContent).toBe('chips');
    expect(bar.querySelector('.tnu-composer__send .tnu-ico-desk')).toBeTruthy();
  });
  it('css: plane without a circle only for pointer: fine outside iOS/Android; meta aligns to the field', () => {
    const css = readFileSync('src/styles.css', 'utf8');
    const i = css.indexOf('@media (pointer: fine)'); expect(i).toBeGreaterThan(0); expect(css.slice(i)).toContain('.tnu-composer__send { background: transparent; color: var(--tg-button); }');
    expect(css).toContain('--tnu-cmp-fl'); expect(css).toContain('--tnu-composer-max');
  });
});

describe('SessionList onPickPath', () => {
  it('adds a folder cell to the project sheet that closes it and calls back', () => {
    const pick = vi.fn();
    W(<SessionList sessions={[]} projects={[{ id: 'a', name: 'a', path: '/a' }]} onPickPath={pick} labels={{ pickPath: 'Set path' }} />);
    fireEvent.click(document.querySelector('.tnu-slh__proj') as HTMLElement);
    fireEvent.click(screen.getByText('Set path'));
    expect(pick).toHaveBeenCalledTimes(1);
  });
  it('shows no folder cell without the prop', () => {
    W(<SessionList sessions={[]} projects={[{ id: 'a', name: 'a', path: '/a' }, { id: 'b', name: 'b', path: '/b' }]} />);
    fireEvent.click(document.querySelector('.tnu-slh__proj') as HTMLElement);
    expect(screen.queryByText('Choose a folder...')).toBeNull();
  });
});

describe('SessionRow time label and density', () => {
  const rows: SessionItem[] = [
    { id: 'r', title: 'Running one', preview: 'p1', state: 'running', at: d(0, 14, 59), timeLabel: 'now' },
    { id: 'o', title: 'Older one', preview: 'p2', state: 'done', at: d(2) },
  ];
  it('timeLabel replaces the computed date text and keeps the machine-readable dateTime', () => {
    const { container } = W(<SessionList sessions={rows} now={NOW} locale="en-US" />);
    const times = container.querySelectorAll('time.tnu-sess__time');
    expect(times[0]!.textContent).toBe('now');
    expect(times[0]!.getAttribute('datetime')).toBe(new Date(d(0, 14, 59)).toISOString());
    expect(times[1]!.textContent).toBe('Mon');
  });
  it('a timeLabel without `at` still renders and has no dateTime', () => {
    const { container } = W(<SessionList sessions={[{ id: 'x', title: 'No date', timeLabel: 'now' }]} />);
    const t = container.querySelector('time.tnu-sess__time')!;
    expect(t.textContent).toBe('now'); expect(t.hasAttribute('datetime')).toBe(false);
  });
  it('compact density is one line: state dot, title, time; no avatar, no preview', () => {
    const onSel = vi.fn();
    const { container } = W(<SessionList sessions={rows} density="compact" selectedId="o" onSelect={onSel} now={NOW} locale="en-US" />);
    expect(container.querySelector('.tnu-sl--compact')).toBeTruthy();
    expect(container.querySelectorAll('.tnu-sess--compact')).toHaveLength(2);
    expect(container.querySelector('.tnu-sess__av')).toBeNull();
    expect(container.querySelector('.tnu-sess__preview')).toBeNull();
    expect(container.querySelector('.tnu-sess__cdot--running')).toBeTruthy();
    expect(container.querySelector('.tnu-sess__cdot--done')).toBeTruthy();
    expect(container.querySelector('.tnu-sess--compact')!.getAttribute('title')).toBe('Running one');
    expect(container.querySelector('[data-selected] .tnu-sess__title')!.textContent).toBe('Older one');
    fireEvent.click(screen.getByRole('button', { name: /Older one/ }));
    expect(onSel).toHaveBeenCalledWith(rows[1]);
  });
  it('comfortable stays the default with avatars and previews', () => {
    const { container } = W(<SessionList sessions={rows} now={NOW} />);
    expect(container.querySelector('.tnu-sl--compact')).toBeNull();
    expect(container.querySelectorAll('.tnu-sess__av')).toHaveLength(2);
  });
});

'use client';
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { haptic } from '../hooks/webapp';
import { Icon } from './icons';
import { BottomSheet } from './overlays';
import { Avatar, Badge, Cell, IconButton, Skeleton } from './primitives';
import { cx } from './util';

export interface SessionProject {
  id: string; name: string;
  /** Folder path. Used only to tell apart projects that share a name (the parent folder is shown as a suffix). */ path?: string;
}
export type SessionState = 'running' | 'attention' | 'done' | 'error';
export interface SessionItem {
  id: string; title: string;
  /** Second line: last message, status text. Replaced by the "working" label while `state` is `running`. */ preview?: ReactNode;
  /** Last activity: Date, epoch milliseconds or ISO string. Shown the way Telegram's chat list shows it. */ at?: Date | number | string;
  projectId?: string;
  /** `running` pulses a green dot on the avatar, `attention` waits for the user, `done` and `error` mark an unseen result. */ state?: SessionState;
  /** Unread counter (blue badge). */ unread?: number;
  /** Replaces the date text computed from `at` (e.g. a localized "now" while the session runs). `at` still fills the `<time dateTime>`. */ timeLabel?: string;
}
/** `comfortable`: avatar and two lines (title, preview). `compact`: one dense line like a desktop IDE list (state dot, title, time), for wide side panes. */
export type SessionDensity = 'comfortable' | 'compact';
export interface SessionListLabels {
  project?: string; pickPath?: string; allProjects?: string; newSession?: string; search?: string; clear?: string; empty?: string; emptySearch?: string;
  running?: string; attention?: string; done?: string; error?: string; more?: string; list?: string; close?: string;
}
const LABELS: Required<SessionListLabels> = {
  project: 'Project', pickPath: 'Choose a folder...', allProjects: 'All projects', newSession: 'New session', search: 'Search', clear: 'Clear', empty: 'No sessions yet', emptySearch: 'Nothing found',
  running: 'Working', attention: 'Needs your decision', done: 'Done', error: 'Failed', more: 'Actions', list: 'Sessions', close: 'Close',
};

/* ---------- helpers ---------- */
const toMs = (at: SessionItem['at']) => (at === undefined ? NaN : at instanceof Date ? at.getTime() : typeof at === 'number' ? at : Date.parse(at));
const DAY = 86_400_000;
/**
 * Date text like Telegram's chat list: time today, short weekday within the last 6 days, otherwise a short date
 * (day and month this year, numeric with the year before that). `now` is injectable for tests and SSR.
 */
export function formatSessionTime(at: SessionItem['at'], now: number | Date = Date.now(), locale?: string): string {
  const t = toMs(at); if (Number.isNaN(t)) return '';
  const n = typeof now === 'number' ? now : now.getTime();
  const d = new Date(t), today = new Date(n); today.setHours(0, 0, 0, 0);
  const diffDays = Math.floor((today.getTime() - new Date(t).setHours(0, 0, 0, 0)) / DAY);
  if (diffDays <= 0) return d.toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' });
  if (diffDays < 7) return d.toLocaleDateString(locale, { weekday: 'short' });
  if (d.getFullYear() === today.getFullYear()) return d.toLocaleDateString(locale, { day: 'numeric', month: 'short' });
  return d.toLocaleDateString(locale, { day: '2-digit', month: '2-digit', year: '2-digit' });
}

const segs = (p?: string) => (p ?? '').split(/[\\/]+/).filter(Boolean);
/**
 * Display names for a project list. Projects that share a folder name get the shortest parent path that tells them apart
 * as `hint` (`app` + `client`, or `app` + `team/client` when parents collide too).
 */
export function projectLabels(projects: SessionProject[]): Map<string, { name: string; hint?: string }> {
  const out = new Map<string, { name: string; hint?: string }>();
  const byName = new Map<string, SessionProject[]>();
  for (const p of projects) byName.set(p.name, [...(byName.get(p.name) ?? []), p]);
  for (const group of byName.values()) {
    if (group.length === 1) { out.set(group[0]!.id, { name: group[0]!.name }); continue; }
    const parents = group.map((p) => segs(p.path).slice(0, -1));
    for (let depth = 1; depth <= Math.max(1, ...parents.map((x) => x.length)); depth++) {
      const hints = parents.map((x) => x.slice(-depth).join('/'));
      if (new Set(hints).size === group.length || depth === Math.max(1, ...parents.map((x) => x.length))) {
        group.forEach((p, i) => out.set(p.id, { name: p.name, hint: hints[i] || p.id }));
        break;
      }
    }
  }
  return out;
}

/* ---------- row ---------- */
export interface SessionRowProps {
  session: SessionItem; selected?: boolean; onSelect?: (s: SessionItem) => void;
  /** Long press (touch), right click or the hover-only "more" button. Open your menu here. */ onMore?: (s: SessionItem) => void;
  /** Project name shown before the preview (used when the list shows all projects). */ projectName?: string;
  now?: number | Date; locale?: string; labels?: SessionListLabels; className?: string;
  density?: SessionDensity;
}
export function SessionRow({ session: s, selected, onSelect, onMore, projectName, now, locale, labels, className, density = 'comfortable' }: SessionRowProps) {
  const L = { ...LABELS, ...labels };
  const lp = useRef<{ timer: ReturnType<typeof setTimeout>; x: number; y: number } | null>(null);
  const swallow = useRef(false);
  const stop = () => { if (lp.current) { clearTimeout(lp.current.timer); lp.current = null; } };
  useEffect(() => stop, []);
  const state = s.state;
  const stateText = state && state !== 'running' ? L[state] : undefined;
  const time = s.timeLabel || formatSessionTime(s.at, now, locale);
  const compact = density === 'compact';
  const preview = state === 'running' ? <span className="tnu-sess__live">{L.running}<i aria-hidden="true">...</i></span> : s.preview;
  return (
    <li className={cx('tnu-sess', compact && 'tnu-sess--compact', className)} title={compact ? s.title : undefined} data-state={state} data-selected={selected || undefined}>
      <button type="button" className="tnu-sess__btn" aria-current={selected ? 'true' : undefined}
        onClick={() => { if (swallow.current) { swallow.current = false; return; } haptic('selection'); onSelect?.(s); }}
        onContextMenu={onMore ? (e) => { e.preventDefault(); onMore(s); } : undefined}
        onPointerDown={onMore ? (e) => {
          swallow.current = false;
          if (e.pointerType === 'mouse') return;
          const x = e.clientX, y = e.clientY;
          lp.current = { x, y, timer: setTimeout(() => { lp.current = null; swallow.current = true; haptic('medium'); onMore(s); }, 500) };
        } : undefined}
        onPointerMove={(e) => { if (lp.current && Math.hypot(e.clientX - lp.current.x, e.clientY - lp.current.y) > 10) stop(); }}
        onPointerUp={stop} onPointerCancel={stop} onPointerLeave={stop}>
        {compact ? <i className={cx('tnu-sess__cdot', state && `tnu-sess__cdot--${state}`)} aria-hidden="true" />
        : <span className="tnu-sess__av">
          <Avatar name={s.title} size={34} />
          {(state === 'running' || state === 'attention' || state === 'error') && <i className={cx('tnu-sess__dot', `tnu-sess__dot--${state}`)} aria-hidden="true" />}
        </span>}
        <span className="tnu-sess__main">
          <span className="tnu-sess__row">
            <span className="tnu-sess__title">{s.title}</span>
            {time && <time className="tnu-sess__time" dateTime={Number.isNaN(toMs(s.at)) ? undefined : new Date(toMs(s.at)).toISOString()}>{time}</time>}
          </span>
          {!compact && <span className="tnu-sess__row">
            <span className="tnu-sess__preview">{projectName && <span className="tnu-sess__proj">{projectName}</span>}{preview}</span>
            {state === 'attention' ? <Badge tone="warning" className="tnu-sess__badge">!</Badge> : !!s.unread && <Badge count={s.unread} className="tnu-sess__badge" />}
            {state === 'done' && !s.unread && <span className="tnu-sess__done" aria-hidden="true" />}
          </span>}
        </span>
        {stateText && <span className="tnu-sr">{stateText}</span>}
      </button>
      {onMore && <IconButton icon="more" label={L.more} className="tnu-sess__more" onClick={() => onMore(s)} />}
    </li>
  );
}
export function SessionRowSkeleton({ i = 0 }: { i?: number }) {
  return (
    <li className="tnu-sess tnu-sess--skeleton" aria-hidden="true">
      <span className="tnu-sess__btn"><Skeleton variant="circle" width={34} height={34} />
        <span className="tnu-sess__main"><Skeleton width={`${46 + ((i * 37) % 34)}%`} height={15} /><Skeleton width={`${28 + ((i * 23) % 40)}%`} height={13} /></span>
      </span>
    </li>
  );
}

/* ---------- header: project selector + search ---------- */
const NO_PROJECTS: SessionProject[] = [];
export interface SessionListHeaderProps {
  projects?: SessionProject[];
  /** Selected project id, `null` for all projects. */ projectId?: string | null;
  onProjectChange?: (id: string | null) => void;
  /** Adds the "New session" cell at the top. It receives the project: the filtered one, or, with several projects and no filter, the one picked in a sheet first. */ onNewSession?: (projectId: string | null) => void;
  query?: string; onQueryChange?: (q: string) => void;
  /** Hide the "All projects" choice (every new session needs a project). */ requireProject?: boolean;
  /** Adds a "Choose a folder..." cell at the bottom of the project sheet (a project that is not in the list yet). The sheet then opens even with a single project. */ onPickPath?: () => void;
  labels?: SessionListLabels; className?: string;
}
export function SessionListHeader({ projects = NO_PROJECTS, projectId = null, onProjectChange, onNewSession, query, onQueryChange, requireProject, onPickPath, labels, className }: SessionListHeaderProps) {
  const L = { ...LABELS, ...labels };
  const [sheet, setSheet] = useState<null | 'filter' | 'new'>(null);
  const names = useMemo(() => projectLabels(projects), [projects]);
  const cur = projectId ? names.get(projectId) : undefined;
  const sid = useId();
  const field = useRef<HTMLInputElement>(null);
  const pick = (id: string | null) => {
    haptic('selection');
    const mode = sheet; setSheet(null);
    if (mode === 'new' && id) { onProjectChange?.(id); onNewSession?.(id); } else onProjectChange?.(id);
  };
  // Like BotFather's "Create a bot" row: the action is the first cell of the list. Several projects and none chosen: ask which one first.
  const startNew = () => { haptic('light'); if (!projectId && projects.length > 1) setSheet('new'); else onNewSession?.(projectId ?? projects[0]?.id ?? null); };
  return (
    <div className={cx('tnu-slh', className)}>
      {onNewSession && (
        <button type="button" className="tnu-slh__new" onClick={startNew}>
          <span className="tnu-slh__newico" aria-hidden="true"><Icon name="plus" size={22} strokeWidth={2.4} /></span>
          <span className="tnu-slh__newtxt">{L.newSession}</span>
        </button>
      )}
      {onQueryChange && (
        <div className="tnu-slh__search" role="search">
          <Icon name="search" size={18} className="tnu-slh__sicon" />
          <input ref={field} id={sid} className="tnu-slh__input" type="search" enterKeyHint="search" autoComplete="off" spellCheck={false} aria-label={L.search} placeholder={L.search} value={query ?? ''} onChange={(e) => onQueryChange(e.target.value)} />
          {!!query && <button type="button" className="tnu-slh__clear" aria-label={L.clear} onClick={() => { onQueryChange(''); field.current?.focus(); }}><Icon name="close" size={14} strokeWidth={2.6} /></button>}
        </div>
      )}
      {(projects.length > 1 || (!!onPickPath && projects.length > 0)) && (
        <button type="button" className="tnu-slh__proj" aria-haspopup="dialog" aria-expanded={!!sheet} onClick={() => setSheet('filter')}>
          <Icon name="folder" size={16} />
          <span className="tnu-slh__name">{cur ? <>{cur.name}{cur.hint && <small>{cur.hint}</small>}</> : L.allProjects}</span>
          <Icon name="chevron-down" size={14} className="tnu-slh__chev" />
        </button>
      )}
      <BottomSheet open={!!sheet} onClose={() => setSheet(null)} title={sheet === 'new' ? L.newSession : L.project} labels={{ close: L.close }}>
        <div role="radiogroup" aria-label={L.project} className="tnu-slh__sheet">
          {!requireProject && sheet !== 'new' && <Cell selected={projectId === null} onClick={() => pick(null)} before={<Icon name="folder" size={22} />}>{L.allProjects}</Cell>}
          {projects.map((p) => { const n = names.get(p.id)!; return <Cell key={p.id} selected={sheet !== 'new' && projectId === p.id} subtitle={n.hint} onClick={() => pick(p.id)} before={<Icon name="folder" size={22} />}>{n.name}</Cell>; })}
        </div>
      {onPickPath && <Cell onClick={() => { haptic('light'); setSheet(null); onPickPath(); }} before={<Icon name="plus" size={22} />}>{L.pickPath}</Cell>}
      </BottomSheet>
    </div>
  );
}

/* ---------- list ---------- */
export interface SessionListProps extends Omit<SessionListHeaderProps, 'className'> {
  sessions: SessionItem[]; selectedId?: string | null; onSelect?: (s: SessionItem) => void; onMore?: (s: SessionItem) => void;
  /** Show placeholder rows instead of sessions. */ loading?: boolean; skeletonRows?: number;
  /** Set to `false` when you filter by project and query yourself (e.g. on the server). Default: the list filters by `projectId` and `query`. */ filter?: boolean;
  /** Shown when there is nothing to list; a default is used otherwise. */ empty?: ReactNode;
  now?: number | Date; locale?: string; className?: string;
  /** Row layout; `compact` drops avatars and previews for wide desktop panes. Default `comfortable`. */ density?: SessionDensity;
}
export function SessionList({ sessions, selectedId, onSelect, onMore, loading, skeletonRows = 8, filter = true, empty, now, locale, className, density = 'comfortable', ...head }: SessionListProps) {
  const L = { ...LABELS, ...head.labels };
  const { projectId = null, query = '' } = head;
  const projects = head.projects ?? NO_PROJECTS;
  const names = projectLabels(projects);
  const q = query.trim().toLowerCase();
  const rows = filter ? sessions.filter((s) => (!projectId || s.projectId === projectId) && (!q || s.title.toLowerCase().includes(q) || (typeof s.preview === 'string' && s.preview.toLowerCase().includes(q)))) : sessions;
  const hasHead = projects.length > 0 || !!head.onNewSession || !!head.onQueryChange;
  return (
    <div className={cx('tnu-sl', density === 'compact' && 'tnu-sl--compact', className)}>
      {hasHead && <SessionListHeader {...head} />}
      <ul className="tnu-sl__list" aria-label={L.list} aria-busy={loading || undefined}>
        {loading ? Array.from({ length: skeletonRows }, (_, i) => <SessionRowSkeleton key={i} i={i} />)
          : rows.map((s) => <SessionRow key={s.id} session={s} selected={s.id === selectedId} onSelect={onSelect} onMore={onMore} now={now} locale={locale} labels={head.labels} density={density}
              projectName={!projectId && projects.length > 1 && s.projectId ? names.get(s.projectId) && [names.get(s.projectId)!.name, names.get(s.projectId)!.hint].filter(Boolean).join(' \u00b7 ') : undefined} />)}
      </ul>
      {!loading && rows.length === 0 && <div className="tnu-sl__empty" role="status">{empty ?? (q ? L.emptySearch : L.empty)}</div>}
    </div>
  );
}

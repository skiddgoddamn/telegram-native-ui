'use client';
import { Fragment, createContext, useCallback, useContext, useEffect, useId, useRef, useState, type AnchorHTMLAttributes, type ComponentType, type ReactNode } from 'react';
import { haptic } from '../hooks/webapp';
import { Icon } from './icons';
import { Avatar, Badge, IconButton, renderIcon, useEscape, type IconLike } from './primitives';
import { cx } from './util';

/** Anchor-like component for client-side routing, e.g. `next/link`. It receives `href`, `className`, `aria-current`, `title`, `onClick` and children. */
export type LinkComponent = ComponentType<AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }>;
interface ShellCtx { closeNav: () => void; linkComponent?: LinkComponent }
const Ctx = createContext<ShellCtx | null>(null);

/* ---------- AppShell ---------- */
export interface AppShellProps {
  /** Usually a `<Sidebar>`. */ sidebar?: ReactNode;
  /** Top bar content (title, search, actions); the menu button for the drawer is added automatically on narrow screens. */ topbar?: ReactNode;
  /** Show the top bar above 840px too. Default true; `false` when the sidebar already carries the brand, so the bar is a phone-only header. */
  topbarOnDesktop?: boolean;
  /** One content column for every page: same max width (`--tnu-content-max`, default 1120px) and side padding, a stable scrollbar gutter, and surfaces (tables, stat grids, charts) flush with the column edges. */
  contained?: boolean;
  /** Render every non-sticky `PageHeader` as a floating card with the same radius and fill as the other surfaces. */
  cardHeader?: boolean;
  /** Bottom navigation for narrow screens when `mobileNav="tabbar"` (usually a `<TabBar>`). */ tabBar?: ReactNode;
  /** What the sidebar becomes below 840px: an off-canvas drawer opened from the top bar, or hidden in favour of `tabBar`. Default `drawer`. */
  mobileNav?: 'drawer' | 'tabbar';
  /** Controlled/initial state of the off-canvas drawer. */ navOpen?: boolean; defaultNavOpen?: boolean; onNavOpenChange?: (open: boolean) => void;
  menuLabel?: string; className?: string; children: ReactNode;
  /** Used for every `href` item in the sidebar unless the `Sidebar` sets its own (plug in `next/link` here). */
  linkComponent?: LinkComponent;
}
/** Responsive app layout: sidebar + top bar + scrolling content on desktop; on narrow widths the sidebar turns into an off-canvas drawer (or a tab bar). Place inside `AppRoot`. */
export function AppShell({ sidebar, topbar, topbarOnDesktop = true, tabBar, mobileNav = 'drawer', navOpen, defaultNavOpen = false, onNavOpenChange, menuLabel = 'Menu', linkComponent, contained, cardHeader, className, children }: AppShellProps) {
  const [inner, setInner] = useState(defaultNavOpen);
  const open = navOpen ?? inner;
  const setOpen = useCallback((v: boolean) => { setInner(v); onNavOpenChange?.(v); }, [onNavOpenChange]);
  const closeNav = useCallback(() => setOpen(false), [setOpen]);
  const navId = useId();
  useEscape(open, closeNav);
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia?.('(min-width: 840px)'); if (!mq) return;
    const h = () => { if (mq.matches) setOpen(false); };
    mq.addEventListener('change', h); return () => mq.removeEventListener('change', h);
  }, [open, setOpen]);
  const drawer = !!sidebar && mobileNav === 'drawer';
  return (
    <Ctx.Provider value={{ closeNav, linkComponent }}>
      <div className={cx('tnu-shell', `tnu-shell--${mobileNav}`, !topbar && 'tnu-shell--notop', !topbarOnDesktop && 'tnu-shell--topnarrow', contained && 'tnu-shell--contained', cardHeader && 'tnu-shell--cardhead', className)} data-nav-open={open || undefined}>
        {sidebar && (
          <>
            <div className="tnu-shell__scrim" onClick={closeNav} aria-hidden="true" />
            <aside id={navId} className="tnu-shell__side">{sidebar}</aside>
          </>
        )}
        <div className="tnu-shell__col">
          {(topbar || drawer) && (
            <header className="tnu-shell__top">
              {drawer && <IconButton icon="menu" label={menuLabel} className="tnu-shell__menu" aria-expanded={open} aria-controls={navId} onClick={() => setOpen(!open)} />}
              {topbar}
            </header>
          )}
          <main className="tnu-shell__main">{contained ? <div className="tnu-shell__content">{children}</div> : children}</main>
          {tabBar && mobileNav === 'tabbar' && <div className="tnu-shell__tabs">{tabBar}</div>}
        </div>
      </div>
    </Ctx.Provider>
  );
}

/* ---------- Sidebar ---------- */
export interface SidebarItem {
  value: string; label: string;
  /** Second line under the label (hidden in the collapsed rail). */ description?: string;
  /** Built-in icon name or any node (your own SVG/component). */ icon?: IconLike;
  /** Count badge. */ badge?: number;
  /** Dot-only badge ("something new" without a number). Ignored when `badge` is set. */ dot?: boolean;
  href?: string; disabled?: boolean;
  /** Nested items. The item becomes an expandable group (a button with `aria-expanded`); it is not a link and does not trigger `onChange`. In an icon-only list sidebar, clicking it expands the sidebar. */ children?: SidebarItem[];
}
export interface SidebarSection { title?: string; items: SidebarItem[] }
/** A group in the `variant="rail"` sidebar: one icon + label button in the rail; its `items` fill the second panel when it is selected. */
export interface SidebarGroup { value: string; label: string; icon?: IconLike; items: SidebarItem[]; /** Dot on the rail button ("something new" inside). */ dot?: boolean }
export interface SidebarProps {
  /** Flat list layout (default). Not used by `variant="rail"`. */ sections?: SidebarSection[]; value: string;
  /** `list` (default): one column. `rail`: icon + label rail of `groups` and a second panel with the selected group's items. */ variant?: 'list' | 'rail';
  /** Groups for `variant="rail"`. The group that contains `value` is selected at first. */ groups?: SidebarGroup[];
  /** `variant="rail"`: slot at the top of the panel (a search field or command-palette button). */ search?: ReactNode;
  /** `variant="rail"`: keyboard hint (e.g. `Ctrl K`) shown at the end of the search slot. */ searchHint?: ReactNode;
  /** `variant="rail"`: actions at the bottom of the rail, above the collapse toggle (help, theme switch). */ railFooter?: ReactNode;
  /** `variant="rail"`: group that is shown in the panel (controlled) and its change handler. */ group?: string; onGroupChange?: (group: string) => void; onChange?: (value: string) => void;
  /** Brand/workspace block above the navigation. */ header?: ReactNode; /** Account block pinned to the bottom. */ footer?: ReactNode;
  /** Contextual panel under the navigation (recent chats, history, filters). Scrolls with the sidebar; hidden when collapsed to the rail. */ panel?: ReactNode;
  /** Values of the expanded items that have `children` (controlled) and its change handler. Ancestors of `value` are expanded automatically. */ expanded?: string[]; /** Initially expanded groups (uncontrolled). */ defaultExpanded?: string[]; onExpandedChange?: (expanded: string[]) => void;
  /** Overrides the shell's `linkComponent` for `href` items. */ linkComponent?: LinkComponent;
  /** Icon-only rail (desktop). Controlled with `collapsed`, or uncontrolled with `defaultCollapsed`. Set `collapsible={false}` to hide the toggle. */
  collapsed?: boolean; defaultCollapsed?: boolean; onCollapsedChange?: (collapsed: boolean) => void; collapsible?: boolean;
  label?: string; labels?: { collapse?: string; expand?: string }; className?: string;
}
/** Navigation list with sections, icons and badges. Items are links when `href` is set, otherwise buttons; the active one carries `aria-current="page"`. */
/** Account row for the Sidebar `footer`: avatar, name and a hint line; hides the text in the icon-only rail. Pass `href` (+ the shell link component) or `onClick`. */
export function SidebarUser({ name, subtitle, src, href, onClick, action, className }: { name: string; subtitle?: ReactNode; src?: string; href?: string; onClick?: () => void; /** A quiet trailing control next to the row, e.g. a log-out `IconButton`. */ action?: ReactNode; className?: string }) {
  const Link = useContext(Ctx)?.linkComponent;
  const body = (
    <>
      <Avatar src={src} name={name} size={36} />
      <span className="tnu-sidebar__user-text"><span className="tnu-sidebar__user-name">{name}</span>{subtitle && <span className="tnu-sidebar__user-sub">{subtitle}</span>}</span>
    </>
  );
  const cls = cx('tnu-sidebar__user', className);
  const row = !href ? <button type="button" className={cls} title={name} onClick={onClick}>{body}</button>
    : Link ? <Link href={href} className={cls} title={name}>{body}</Link> : <a href={href} className={cls} title={name}>{body}</a>;
  return action ? <div className="tnu-sidebar__account">{row}{action}</div> : row;
}

export function Sidebar(props: SidebarProps) { return props.variant === 'rail' ? <RailSidebar {...props} /> : <ListSidebar {...props} />; }

interface Expand { open: string[]; toggle: (v: string) => void }
function hasValue(it: SidebarItem, value: string): boolean { return it.value === value || !!it.children?.some((c) => hasValue(c, value)); }
function ancestors(items: SidebarItem[], value: string): string[] { return items.filter((i) => i.children?.length && hasValue(i, value)).flatMap((i) => [i.value, ...ancestors(i.children!, value)]); }
/** Expanded-groups state shared by both layouts; parents of the active item open on mount and whenever `value` changes. */
function useExpanded(all: SidebarItem[], value: string, { expanded, defaultExpanded, onExpandedChange }: SidebarProps): Expand & { add: (v: string) => void } {
  const [inner, setInner] = useState(() => [...new Set([...(defaultExpanded ?? []), ...ancestors(all, value)])]);
  const open = expanded ?? inner;
  const openRef = useRef(open); openRef.current = open;
  const set = (n: string[]) => { setInner(n); onExpandedChange?.(n); };
  const add = (v: string) => { if (!openRef.current.includes(v)) set([...openRef.current, v]); };
  const toggle = (v: string) => set(openRef.current.includes(v) ? openRef.current.filter((x) => x !== v) : [...openRef.current, v]);
  const key = ancestors(all, value).join('\0');
  useEffect(() => { const a = key ? key.split('\0') : []; const missing = a.filter((x) => !openRef.current.includes(x)); if (missing.length) set([...openRef.current, ...missing]); }, [key]); // eslint-disable-line
  return { open, toggle, add };
}

function SidebarItems({ items, value, rail, Link, pick, ex, onGroup, depth = 0 }: { items: SidebarItem[]; value: string; rail: boolean; Link?: LinkComponent; pick: (v: string) => void; ex: Expand; onGroup?: (v: string) => void; depth?: number }) {
  const uid = useId();
  return (
    <>
      {items.map((it) => {
        const kids = it.children?.length ? it.children : undefined;
        const isOpen = !!kids && ex.open.includes(it.value) && !rail;
        const cls = cx('tnu-sidebar__item', it.description && 'tnu-sidebar__item--desc', kids && 'tnu-sidebar__item--group', depth > 0 && 'tnu-sidebar__item--sub', kids && hasValue(it, value) && 'tnu-sidebar__item--has-active');
        const body = (
          <>
            {it.icon && <span className="tnu-sidebar__icon">{renderIcon(it.icon, 22)}{rail && (!!it.badge || it.dot) && <Badge dot tone="accent" className="tnu-sidebar__dot" />}</span>}
            {it.description
              ? <span className="tnu-sidebar__text"><span className="tnu-sidebar__label">{it.label}</span><small className="tnu-sidebar__desc">{it.description}</small></span>
              : <span className="tnu-sidebar__label">{it.label}</span>}
            {!rail && (it.badge ? <Badge count={it.badge} className="tnu-sidebar__badge" /> : it.dot ? <Badge dot tone="accent" className="tnu-sidebar__badge" /> : null)}
            {kids && !rail && <Icon name="chevron-down" size={16} className={cx('tnu-sidebar__chev', isOpen && 'tnu-sidebar__chev--open')} />}
          </>
        );
        if (kids) {
          const sid = `${uid}-${it.value}`;
          return (
            <Fragment key={it.value}>
              <button type="button" className={cls} aria-expanded={isOpen} aria-controls={isOpen ? sid : undefined} disabled={it.disabled} title={rail ? it.label : undefined}
                onClick={() => { haptic('selection'); if (rail) onGroup?.(it.value); else ex.toggle(it.value); }}>{body}</button>
              {isOpen && <div id={sid} role="group" aria-label={it.label} className="tnu-sidebar__sub"><SidebarItems items={kids} value={value} rail={rail} Link={Link} pick={pick} ex={ex} onGroup={onGroup} depth={depth + 1} /></div>}
            </Fragment>
          );
        }
        const cur = it.value === value ? 'page' as const : undefined;
        const A = Link ?? 'a';
        return it.href
          ? <A key={it.value} className={cls} href={it.href} aria-current={cur} aria-disabled={it.disabled || undefined} title={rail ? it.label : undefined} onClick={() => pick(it.value)}>{body}</A>
          : <button key={it.value} type="button" className={cls} aria-current={cur} disabled={it.disabled} title={rail ? it.label : undefined} onClick={() => pick(it.value)}>{body}</button>;
      })}
    </>
  );
}

/** Two-column sidebar: an icon + label rail of groups and a panel with the selected group's items; collapses to the rail, the panel then opens as a flyout. */
function RailSidebar(props: SidebarProps) {
  const { groups = [], value, onChange, header, footer, search, searchHint, railFooter, group, onGroupChange, linkComponent, collapsed, defaultCollapsed = false, onCollapsedChange, collapsible = true, label = 'Main navigation', labels, className } = props;
  const ex = useExpanded(groups.flatMap((g) => g.items), value, props);
  const [inner, setInner] = useState(defaultCollapsed);
  const compact = collapsible && (collapsed ?? inner);
  const activeGroup = groups.find((g) => g.items.some((i) => i.value === value))?.value;
  const [innerGroup, setInnerGroup] = useState(activeGroup ?? groups[0]?.value);
  const sel = group ?? innerGroup;
  const [fly, setFly] = useState(false);
  const ctx = useContext(Ctx);
  const Link = linkComponent ?? ctx?.linkComponent;
  const panelId = useId();
  const root = useRef<HTMLDivElement>(null);
  const showPanel = !compact || fly;
  const selected = groups.find((g) => g.value === sel) ?? groups[0];
  const pickGroup = (v: string) => {
    haptic('selection');
    if (compact) { setFly(sel === v ? !fly : true); }
    setInnerGroup(v); onGroupChange?.(v);
  };
  const pick = (v: string) => { haptic('selection'); setFly(false); onChange?.(v); ctx?.closeNav(); };
  useEffect(() => {
    if (!compact || !fly) return;
    const down = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setFly(false); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setFly(false); };
    document.addEventListener('pointerdown', down); document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', down); document.removeEventListener('keydown', key); };
  }, [compact, fly]);
  const onRailKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const all = [...(e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('.tnu-sidebar__rbtn[data-group]') ?? [])]; const i = all.indexOf(e.currentTarget);
    all[(i + (e.key === 'ArrowDown' ? 1 : -1) + all.length) % all.length]?.focus();
  };
  return (
    <div ref={root} className={cx('tnu-sidebar', 'tnu-sidebar--2col', compact && 'tnu-sidebar--compact', className)}>
      <div className="tnu-sidebar__rail">
        {header && <div className="tnu-sidebar__rhead">{header}</div>}
        {groups.map((g) => {
          const on = g.value === selected?.value && showPanel;
          return (
            <button key={g.value} type="button" data-group={g.value} className={cx('tnu-sidebar__rbtn', g.value === activeGroup && 'tnu-sidebar__rbtn--active', on && 'tnu-sidebar__rbtn--selected')}
              aria-current={g.value === activeGroup ? 'true' : undefined} aria-expanded={on} aria-controls={on ? panelId : undefined} aria-haspopup={compact ? 'true' : undefined} onClick={() => pickGroup(g.value)} onKeyDown={onRailKey}>
              {g.icon && <span className="tnu-sidebar__icon">{renderIcon(g.icon, 22)}{g.dot && <Badge dot tone="accent" className="tnu-sidebar__dot" />}</span>}
              <span className="tnu-sidebar__rlabel">{g.label}</span>
            </button>
          );
        })}
        <div className="tnu-sidebar__rfoot">
          {railFooter}
          {collapsible && (
            <button type="button" className="tnu-sidebar__rbtn tnu-sidebar__rbtn--toggle" aria-expanded={!compact} aria-label={compact ? (labels?.expand ?? 'Expand sidebar') : (labels?.collapse ?? 'Collapse sidebar')}
              onClick={() => { const n = !compact; setInner(n); setFly(false); onCollapsedChange?.(n); }}>
              <Icon name={compact ? 'chevron-right' : 'chevron-left'} size={18} />
            </button>
          )}
        </div>
      </div>
      {showPanel && selected && (
        <div id={panelId} className={cx('tnu-sidebar__pane', compact && 'tnu-sidebar__pane--fly')} role="region" aria-label={selected.label}>
          {search && <div className="tnu-sidebar__search">{search}{searchHint && <kbd className="tnu-sidebar__kbd" aria-hidden="true">{searchHint}</kbd>}</div>}
          <div className="tnu-sidebar__ptitle">{selected.label}</div>
          <nav className="tnu-sidebar__plist" aria-label={`${label}: ${selected.label}`}>
            <SidebarItems items={selected.items} value={value} rail={false} Link={Link} pick={pick} ex={ex} />
          </nav>
          {footer && <div className="tnu-sidebar__pfoot">{footer}</div>}
        </div>
      )}
    </div>
  );
}

function ListSidebar(props: SidebarProps) {
  const { sections = [], value, onChange, header, footer, panel, linkComponent, collapsed, defaultCollapsed = false, onCollapsedChange, collapsible = true, label = 'Main navigation', labels, className } = props;
  const ex = useExpanded(sections.flatMap((s) => s.items), value, props);
  const [inner, setInner] = useState(defaultCollapsed);
  const rail = collapsible && (collapsed ?? inner);
  const ctx = useContext(Ctx);
  const Link = linkComponent ?? ctx?.linkComponent;
  const pick = (v: string) => { haptic('selection'); onChange?.(v); ctx?.closeNav(); };
  return (
    <div className={cx('tnu-sidebar', rail && 'tnu-sidebar--rail', className)}>
      {header && <div className="tnu-sidebar__header">{header}</div>}
      <nav className="tnu-sidebar__nav" aria-label={label}>
        {sections.map((s, i) => (
          <div key={s.title ?? i} className="tnu-sidebar__section" role="group" aria-label={s.title}>
            {s.title && <div className="tnu-sidebar__title" aria-hidden="true">{s.title}</div>}
            <SidebarItems items={s.items} value={value} rail={rail} Link={Link} pick={pick} ex={ex} onGroup={(v) => { ex.add(v); setInner(false); onCollapsedChange?.(false); }} />
          </div>
        ))}
      </nav>
      {panel && !rail && <div className="tnu-sidebar__panel">{panel}</div>}
      {(footer || collapsible) && (
        <div className="tnu-sidebar__footer" data-sticky>
          {footer}
          {collapsible && (
            <button type="button" className="tnu-sidebar__toggle" aria-expanded={!rail} aria-label={rail ? (labels?.expand ?? 'Expand sidebar') : (labels?.collapse ?? 'Collapse sidebar')}
              onClick={() => { const n = !rail; setInner(n); onCollapsedChange?.(n); }}>
              <Icon name={rail ? 'chevron-right' : 'chevron-left'} size={18} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

'use client';
import { createContext, useCallback, useContext, useEffect, useId, useState, type ReactNode } from 'react';
import { haptic } from '../hooks/webapp';
import { Icon, type IconName } from './icons';
import { Badge, IconButton, useEscape } from './primitives';
import { cx } from './util';

interface ShellCtx { closeNav: () => void }
const Ctx = createContext<ShellCtx | null>(null);

/* ---------- AppShell ---------- */
export interface AppShellProps {
  /** Usually a `<Sidebar>`. */ sidebar?: ReactNode;
  /** Top bar content (title, search, actions); the menu button for the drawer is added automatically on narrow screens. */ topbar?: ReactNode;
  /** Bottom navigation for narrow screens when `mobileNav="tabbar"` (usually a `<TabBar>`). */ tabBar?: ReactNode;
  /** What the sidebar becomes below 840px: an off-canvas drawer opened from the top bar, or hidden in favour of `tabBar`. Default `drawer`. */
  mobileNav?: 'drawer' | 'tabbar';
  /** Controlled/initial state of the off-canvas drawer. */ navOpen?: boolean; defaultNavOpen?: boolean; onNavOpenChange?: (open: boolean) => void;
  menuLabel?: string; className?: string; children: ReactNode;
}
/** Responsive app layout: sidebar + top bar + scrolling content on desktop; on narrow widths the sidebar turns into an off-canvas drawer (or a tab bar). Place inside `AppRoot`. */
export function AppShell({ sidebar, topbar, tabBar, mobileNav = 'drawer', navOpen, defaultNavOpen = false, onNavOpenChange, menuLabel = 'Menu', className, children }: AppShellProps) {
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
    <Ctx.Provider value={{ closeNav }}>
      <div className={cx('tnu-shell', `tnu-shell--${mobileNav}`, !topbar && 'tnu-shell--notop', className)} data-nav-open={open || undefined}>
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
          <main className="tnu-shell__main">{children}</main>
          {tabBar && mobileNav === 'tabbar' && <div className="tnu-shell__tabs">{tabBar}</div>}
        </div>
      </div>
    </Ctx.Provider>
  );
}

/* ---------- Sidebar ---------- */
export interface SidebarItem { value: string; label: string; icon?: IconName; badge?: number; href?: string; disabled?: boolean }
export interface SidebarSection { title?: string; items: SidebarItem[] }
export interface SidebarProps {
  sections: SidebarSection[]; value: string; onChange?: (value: string) => void;
  /** Brand/workspace block above the navigation. */ header?: ReactNode; /** Account block pinned to the bottom. */ footer?: ReactNode;
  /** Icon-only rail (desktop). Controlled with `collapsed`, or uncontrolled with `defaultCollapsed`. Set `collapsible={false}` to hide the toggle. */
  collapsed?: boolean; defaultCollapsed?: boolean; onCollapsedChange?: (collapsed: boolean) => void; collapsible?: boolean;
  label?: string; labels?: { collapse?: string; expand?: string }; className?: string;
}
/** Navigation list with sections, icons and badges. Items are links when `href` is set, otherwise buttons; the active one carries `aria-current="page"`. */
export function Sidebar({ sections, value, onChange, header, footer, collapsed, defaultCollapsed = false, onCollapsedChange, collapsible = true, label = 'Main navigation', labels, className }: SidebarProps) {
  const [inner, setInner] = useState(defaultCollapsed);
  const rail = collapsible && (collapsed ?? inner);
  const ctx = useContext(Ctx);
  const pick = (v: string) => { haptic('selection'); onChange?.(v); ctx?.closeNav(); };
  return (
    <div className={cx('tnu-sidebar', rail && 'tnu-sidebar--rail', className)}>
      {header && <div className="tnu-sidebar__header">{header}</div>}
      <nav className="tnu-sidebar__nav" aria-label={label}>
        {sections.map((s, i) => (
          <div key={s.title ?? i} className="tnu-sidebar__section" role="group" aria-label={s.title}>
            {s.title && <div className="tnu-sidebar__title" aria-hidden="true">{s.title}</div>}
            {s.items.map((it) => {
              const cls = cx('tnu-sidebar__item');
              const body = (
                <>
                  {it.icon && <span className="tnu-sidebar__icon"><Icon name={it.icon} size={22} />{rail && !!it.badge && <Badge dot tone="accent" className="tnu-sidebar__dot" />}</span>}
                  <span className="tnu-sidebar__label">{it.label}</span>
                  {!rail && !!it.badge && <Badge count={it.badge} className="tnu-sidebar__badge" />}
                </>
              );
              const cur = it.value === value ? 'page' as const : undefined;
              return it.href
                ? <a key={it.value} className={cls} href={it.href} aria-current={cur} aria-disabled={it.disabled || undefined} title={rail ? it.label : undefined} onClick={() => pick(it.value)}>{body}</a>
                : <button key={it.value} type="button" className={cls} aria-current={cur} disabled={it.disabled} title={rail ? it.label : undefined} onClick={() => pick(it.value)}>{body}</button>;
            })}
          </div>
        ))}
      </nav>
      {(footer || collapsible) && (
        <div className="tnu-sidebar__footer">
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

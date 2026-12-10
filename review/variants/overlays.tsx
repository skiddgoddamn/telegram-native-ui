import { Avatar, Badge, Button, EmptyState, Cell, Section, PageHeader, IconButton, Icon, ToastList } from '../../src';

const Behind = () => <div style={{ padding: 16, color: 'var(--tg-hint)' }}>Screen content behind…<br />Chat list, settings, etc.</div>;
const dim = { position: 'absolute', inset: 0, background: 'rgba(0,0,0,.4)' } as const;

export function SheetA() {
  return <div className="v"><Behind /><div className="tnu-overlay tnu-overlay--shown" style={{ position: 'absolute' }}><div className="tnu-backdrop" /><div className="tnu-sheet"><span className="tnu-sheet__grab"><span className="tnu-sheet__handle" /></span><h2 className="tnu-sheet__title">Delete chat?</h2><div className="tnu-sheet__body"><p style={{ margin: '0 0 16px', color: 'var(--tg-hint)' }}>This removes the chat from all your devices.</p><Button variant="danger" stretched>Delete</Button><div style={{ height: 8 }} /><Button variant="tinted" stretched>Cancel</Button></div></div></div></div>;
}
export function SheetB() {
  const B = ({ children, c = 'var(--tg-accent)', b }: { children: string; c?: string; b?: boolean }) => <button style={{ width: '100%', height: 56, border: 0, background: 'none', color: c, fontSize: 20, fontWeight: b ? 600 : 400, borderTop: '.5px solid var(--tg-separator)' }}>{children}</button>;
  return <div className="v"><Behind /><div style={dim} /><div style={{ position: 'absolute', left: 8, right: 8, bottom: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
    <div style={{ background: 'var(--tg-section-bg)', borderRadius: 14, overflow: 'hidden' }}><div style={{ padding: 14, textAlign: 'center', fontSize: 13, color: 'var(--tg-hint)' }}>Delete chat? This cannot be undone.</div><B c="var(--tg-destructive)">Delete for me</B><B c="var(--tg-destructive)">Delete for everyone</B></div>
    <div style={{ background: 'var(--tg-section-bg)', borderRadius: 14 }}><B b>Cancel</B></div></div></div>;
}
export function SheetC() {
  return <div className="v"><Behind /><div style={{ ...dim, display: 'grid', placeItems: 'center' }}><div style={{ width: 270, background: 'var(--tg-section-bg)', borderRadius: 14, textAlign: 'center', overflow: 'hidden' }}>
    <div style={{ padding: '20px 16px' }}><b style={{ fontSize: 17 }}>Delete chat?</b><div style={{ fontSize: 13, marginTop: 4 }}>This removes the chat from all your devices.</div></div>
    <div style={{ display: 'flex', borderTop: '.5px solid var(--tg-separator)' }}><button style={{ flex: 1, height: 44, border: 0, background: 'none', color: 'var(--tg-accent)', fontSize: 17 }}>Cancel</button><button style={{ flex: 1, height: 44, border: 0, background: 'none', color: 'var(--tg-destructive)', fontSize: 17, fontWeight: 600, borderLeft: '.5px solid var(--tg-separator)' }}>Delete</button></div></div></div></div>;
}

export function ToastA() {
  return <div className="v"><Behind /><ToastList dismiss={() => {}} items={[{ id: 1, text: 'Link copied', tone: 'success' }, { id: 2, text: 'Message deleted', action: { label: 'Undo', onClick: () => {} } }, { id: 3, text: 'No connection', tone: 'error' }]} /></div>;
}
export function ToastB() {
  const T = ({ i, t, c }: { i: string; t: string; c: string }) => <div style={{ display: 'flex', gap: 10, alignItems: 'center', background: 'var(--tg-section-bg)', boxShadow: '0 4px 20px #0003', borderRadius: 16, padding: '12px 16px', margin: '0 12px 10px' }}><span style={{ color: c, fontSize: 20 }}>{i}</span>{t}</div>;
  return <div className="v" style={{ paddingTop: 36 }}><T i="✓" t="Link copied" c="#34c759" /><T i="↶" t="Message deleted · Undo" c="var(--tg-accent)" /><T i="!" t="No connection" c="var(--tg-destructive)" /></div>;
}
export function ToastC() {
  const S = ({ t, a }: { t: string; a?: string }) => <div style={{ display: 'flex', alignItems: 'center', background: '#323232', color: '#fff', borderRadius: 4, margin: '0 8px 8px', padding: '0 16px', minHeight: 48 }}><span style={{ flex: 1 }}>{t}</span>{a && <button style={{ border: 0, background: 'none', color: '#8ab4f8', fontWeight: 600, textTransform: 'uppercase' }}>{a}</button>}</div>;
  return <div className="v"><Behind /><div style={{ position: 'absolute', bottom: 8, left: 0, right: 0 }}><S t="Link copied" /><S t="Message deleted" a="Undo" /><S t="No connection" a="Retry" /></div></div>;
}

const NAMES = ['Anna Ivanova', 'Max', 'Design team', 'Bot Helper'];
export function AvatarA() {
  return <div className="v"><div className="v-card" style={{ padding: 16, display: 'flex', gap: 16, alignItems: 'center' }}>{[28, 44, 56, 72].map((s, i) => <Avatar key={s} size={s as 28} name={NAMES[i]} />)}</div>
    <div className="v-card"><Cell before={<Avatar name="Anna Ivanova" />} after={<Badge count={5} />} subtitle="See you tomorrow">Anna Ivanova</Cell><Cell before={<Avatar name="Max" />} after={<Badge count={120} tone="muted" />} subtitle="ok">Max</Cell><Cell before={<Avatar name="Design team" />} after={<Badge dot />} subtitle="New file">Design team</Cell></div></div>;
}
export function AvatarB() {
  const g = ['#ff885e,#ff516a', '#ffcd6a,#ffa85c', '#82b1ff,#665fff', '#a0de7e,#54cb68'];
  const A = ({ n, i, on }: { n: string; i: number; on?: boolean }) => <span style={{ position: 'relative', width: 52, height: 52 }}><span style={{ width: 52, height: 52, borderRadius: '50%', background: `linear-gradient(${g[i]})`, color: '#fff', fontWeight: 600, display: 'grid', placeItems: 'center', fontSize: 20 }}>{n[0]}</span>{on && <i style={{ position: 'absolute', right: 0, bottom: 0, width: 14, height: 14, borderRadius: '50%', background: '#34c759', border: '2.5px solid var(--tg-section-bg)' }} />}</span>;
  return <div className="v"><div className="v-card">{NAMES.map((n, i) => <div className="v-row" key={n} style={{ minHeight: 68 }}><A n={n} i={i} on={i < 2} /><span className="t"><b>{n}</b><div style={{ fontSize: 14, color: 'var(--tg-hint)' }}>Last message…</div></span>{i % 2 === 0 ? <span style={{ background: 'var(--tg-accent)', color: '#fff', minWidth: 22, height: 22, borderRadius: 11, display: 'grid', placeItems: 'center', fontSize: 13, padding: '0 6px' }}>{i + 3}</span> : <span className="val" style={{ fontSize: 12 }}>12:40</span>}</div>)}</div></div>;
}
export function AvatarC() {
  const g = ['#ff885e,#ff516a', '#ffcd6a,#ffa85c', '#82b1ff,#665fff', '#a0de7e,#54cb68'];
  return <div className="v"><div className="v-card">{NAMES.map((n, i) => <div className="v-row" key={n} style={{ minHeight: 68 }}>
    <span style={{ width: 52, height: 52, borderRadius: 16, background: `linear-gradient(${g[i]})`, color: '#fff', fontWeight: 600, display: 'grid', placeItems: 'center', fontSize: 20, position: 'relative' }}>{n[0]}{i === 2 && <b style={{ position: 'absolute', top: -6, right: -6, background: 'var(--tg-destructive)', color: '#fff', fontSize: 11, borderRadius: 9, padding: '1px 6px' }}>9+</b>}</span>
    <span className="t"><b>{n}</b><div style={{ fontSize: 14, color: 'var(--tg-hint)' }}>Last message…</div></span>{i === 0 && <span style={{ background: 'color-mix(in srgb,var(--tg-accent) 18%,transparent)', color: 'var(--tg-accent)', borderRadius: 11, padding: '2px 10px', fontSize: 13, fontWeight: 600 }}>3 new</span>}</div>)}</div></div>;
}

export function EmptyA() {
  return <div className="v" style={{ display: 'grid', placeItems: 'center' }}><EmptyState icon="chat" title="No chats yet" description="Start a conversation and it will show up here." action={<Button>New chat</Button>} /></div>;
}
export function EmptyB() {
  return <div className="v" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 8, padding: 32, boxSizing: 'border-box' }}><div style={{ fontSize: 96, lineHeight: 1 }}>🪁</div><h2 style={{ margin: '12px 0 0', fontSize: 22 }}>No chats yet</h2><p style={{ margin: 0, color: 'var(--tg-hint)', maxWidth: 260 }}>Start a conversation and it will show up here.</p>
    <button style={{ marginTop: 20, width: '100%', height: 50, border: 0, borderRadius: 12, background: 'var(--tg-button)', color: 'var(--tg-button-text)', fontSize: 17, fontWeight: 600 }}>Start messaging</button></div>;
}
export function EmptyC() {
  return <div className="v"><div className="v-cap">Recent</div><div className="v-card" style={{ padding: '28px 16px', textAlign: 'center' }}><div style={{ color: 'var(--tg-hint)' }}>Nothing here yet</div><button style={{ border: 0, background: 'none', color: 'var(--tg-accent)', marginTop: 8, fontSize: 15 }}>Start a chat</button></div></div>;
}

export function NavA() {
  return <div className="v" style={{ padding: 0 }}><PageHeader title="Notifications" back={{ label: 'Settings', onClick: () => {} }} actions={<IconButton icon="more" label="More" />} /><div style={{ paddingTop: 16 }}><Section header="Alerts"><Cell after="On">Sound</Cell><Cell after="Default">Vibration</Cell></Section></div></div>;
}
export function NavB() {
  return <div className="v" style={{ padding: 0 }}><div style={{ height: 44, display: 'flex', alignItems: 'center', padding: '0 8px', color: 'var(--tg-accent)', fontSize: 17 }}>‹ Settings<span style={{ flex: 1 }} /><span style={{ padding: '0 8px' }}>Edit</span></div><h1 style={{ margin: 0, padding: '4px 16px 12px', fontSize: 34, fontWeight: 700 }}>Notifications</h1><div className="v-card"><div className="v-row"><span className="t">Sound</span><span className="val">On</span></div><div className="v-row"><span className="t">Vibration</span><span className="val">Default</span></div></div></div>;
}
export function NavC() {
  return <div className="v" style={{ padding: 0 }}><div style={{ height: 56, display: 'flex', alignItems: 'center', gap: 20, padding: '0 16px', background: 'var(--tg-button)', color: 'var(--tg-button-text)', fontSize: 20, fontWeight: 500 }}><Icon name="chevron-left" size={24} /><span style={{ flex: 1 }}>Notifications</span><Icon name="search" size={22} /><Icon name="more" size={22} /></div><div style={{ background: 'var(--tg-section-bg)', marginTop: 8 }}><div className="v-row" style={{ minHeight: 56, padding: '0 20px' }}><span className="t">Sound</span><span className="val">On</span></div><div className="v-row" style={{ minHeight: 56, padding: '0 20px' }}><span className="t">Vibration</span><span className="val">Default</span></div></div></div>;
}

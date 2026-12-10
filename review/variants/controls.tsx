import { useState } from 'react';
import { Tabs, SegmentedControl, Button, Switch, Input, Select, Section, Cell } from '../../src';

const TABS = [{ value: 'all', label: 'All' }, { value: 'unread', label: 'Unread' }, { value: 'groups', label: 'Groups' }];
const Fill = () => <div className="v-pad" style={{ paddingTop: 20, color: 'var(--tg-hint)' }}>Content of the selected tab</div>;

export function TabsA() { const [v, s] = useState('all'); return <div className="v"><Tabs options={TABS} value={v} onChange={s} label="Chats" /><Fill /></div>; }
export function TabsB() { const [v, s] = useState('all'); return <div className="v"><div className="v-pad"><SegmentedControl options={TABS} value={v} onChange={s} label="Chats" /></div><Fill /></div>; }
export function TabsC() {
  const [v, s] = useState(0);
  const items = [['All', 12], ['Personal', 3], ['Work', 7], ['Bots', 0], ['Channels', 24]] as const;
  return <div className="v"><style>{`.tc{display:flex;gap:8px;overflow-x:auto;padding:0 16px 12px}.tc button{border:0;border-radius:17px;padding:7px 14px;white-space:nowrap;background:var(--tg-section-bg);color:var(--tg-hint);font-weight:500}.tc .on{background:var(--tg-button);color:var(--tg-button-text)}.tc small{margin-left:6px;opacity:.75}`}</style>
    <div className="tc">{items.map(([l, n], k) => <button key={l} className={k === v ? 'on' : ''} onClick={() => s(k)}>{l}{n > 0 && <small>{n}</small>}</button>)}</div><Fill /></div>;
}

export function ButtonA() {
  return <div className="v v-pad" style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingTop: 16 }}>
    <Button size="l" stretched>Primary large</Button><Button size="m" variant="tinted" stretched>Secondary medium</Button><Button size="s" variant="plain">Plain small</Button>
    <div style={{ display: 'flex', gap: 8 }}><Button size="s">Small</Button><Button size="m">Medium</Button><Button size="l">Large</Button></div>
    <Button variant="danger" stretched>Delete</Button><Button loading stretched>Loading</Button><Button disabled stretched>Disabled</Button></div>;
}
export function ButtonB() {
  return <div className="v v-pad" style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 16 }}><style>{`.bb{height:50px;border:0;border-radius:12px;font-size:17px;font-weight:600;width:100%}.bb.p{background:var(--tg-button);color:var(--tg-button-text)}.bb.s{background:color-mix(in srgb,var(--tg-button) 15%,transparent);color:var(--tg-accent)}.bb.t{background:none;color:var(--tg-accent);font-weight:500}.bb.m{height:44px;font-size:16px}.bb.k{height:36px;font-size:15px;width:auto;padding:0 16px}.bb.d{background:var(--tg-section-bg);color:var(--tg-destructive)}`}</style>
    <button className="bb p">Continue</button><button className="bb s">Add to favorites</button><button className="bb t">Skip for now</button>
    <button className="bb p m">Medium primary</button><div style={{ display: 'flex', gap: 8 }}><button className="bb p k">Small</button><button className="bb s k">Small</button></div><button className="bb d">Delete chat</button></div>;
}
export function ButtonC() {
  return <div className="v v-pad" style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 16, alignItems: 'flex-start' }}><style>{`.bp{display:inline-flex;align-items:center;gap:8px;border:0;border-radius:999px;font-weight:600}.bp.l{height:52px;padding:0 28px;font-size:17px}.bp.m{height:42px;padding:0 20px;font-size:15px}.bp.s{height:32px;padding:0 14px;font-size:13px}.bp.p{background:var(--tg-button);color:var(--tg-button-text)}.bp.s2{background:var(--tg-section-bg);color:var(--tg-accent);box-shadow:inset 0 0 0 1.5px var(--tg-accent)}.bp.t{background:none;color:var(--tg-accent)}`}</style>
    <button className="bp p l">＋ Create chat</button><button className="bp s2 m">Share link</button><button className="bp t m">Learn more ›</button>
    <div style={{ display: 'flex', gap: 8 }}><button className="bp p s">Small</button><button className="bp s2 s">Small</button><button className="bp t s">Small</button></div>
    <button className="bp p m" style={{ background: 'var(--tg-destructive)' }}>Delete</button></div>;
}

export function SwitchA() {
  const [a, sa] = useState(true), [b, sb] = useState(false), [c, sc] = useState(true);
  return <div className="v"><Section header="Notifications" footer="Muted chats never notify you."><Cell after={<Switch inline label="Sound" checked={a} onChange={sa} />}>Sound</Cell><Cell subtitle="Show text in banners" after={<Switch inline label="Preview" checked={b} onChange={sb} />}>Message preview</Cell><Cell after={<Switch inline label="Badge" checked={c} onChange={sc} />}>Badge counter</Cell></Section></div>;
}
function Rows({ render }: { render: (on: boolean, set: (v: boolean) => void, label: string, sub?: string) => React.ReactNode }) {
  const [s, set] = useState([true, false, true]);
  const items: [string, string?][] = [['Sound'], ['Message preview', 'Show text in banners'], ['Badge counter']];
  return <div className="v"><div className="v-cap">Notifications</div><div className="v-card">{items.map(([l, sub], i) => <div className="v-row" key={l} style={{ minHeight: sub ? 60 : 44 }}><span className="t">{l}{sub && <div style={{ fontSize: 13, color: 'var(--tg-hint)' }}>{sub}</div>}</span>{render(s[i], (x) => set(s.map((y, j) => j === i ? x : y)), l)}</div>)}</div></div>;
}
export function SwitchB() {
  return <><style>{`.sw{width:51px;height:31px;border-radius:16px;border:0;padding:2px;background:#78788052;position:relative;transition:.25s}.sw::after{content:"";position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 2px 4px #0004;transition:.25s}.sw.on{background:#34c759}.sw.on::after{transform:translateX(20px)}`}</style>
    <Rows render={(on: boolean, set: (v: boolean) => void, l: string) => <button aria-label={l} className={'sw' + (on ? ' on' : '')} onClick={() => set(!on)} />} /></>;
}
export function SwitchC() {
  return <><style>{`.m3{width:52px;height:32px;border-radius:16px;border:2px solid var(--tg-hint);background:transparent;position:relative;transition:.2s}.m3::after{content:"";position:absolute;top:6px;left:6px;width:16px;height:16px;border-radius:50%;background:var(--tg-hint);transition:.2s;display:grid;place-items:center;color:var(--tg-button);font-size:14px;line-height:24px;text-align:center}.m3.on{background:var(--tg-button);border-color:var(--tg-button)}.m3.on::after{content:"✓";width:24px;height:24px;top:2px;left:22px;background:var(--tg-button-text)}`}</style>
    <Rows render={(on: boolean, set: (v: boolean) => void, l: string) => <button aria-label={l} className={'m3' + (on ? ' on' : '')} onClick={() => set(!on)} />} /></>;
}

export function InputA() {
  const [v, s] = useState('ab');
  return <div className="v v-pad" style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingTop: 16 }}><Input label="Username" placeholder="@username" /><Input label="Phone" value={v} onChange={(e) => s(e.target.value)} error="Enter at least 5 digits" /><Input label="Display name" hint="Visible to contacts" defaultValue="Anna" /></div>;
}
export function InputB() {
  const [v, s] = useState('ab');
  return <div className="v"><style>{`.ib{flex:1;border:0;background:none;font:inherit;color:var(--tg-text);text-align:right;outline:none}.ib::placeholder{color:var(--tg-hint)}.ib.bad{color:var(--tg-destructive)}.ft{padding:6px 32px 12px;font-size:13px;color:var(--tg-hint)}.ft.bad{color:var(--tg-destructive)}`}</style>
    <div className="v-card"><label className="v-row"><span style={{ width: 110 }}>Username</span><input className="ib" placeholder="@username" /></label><label className="v-row"><span style={{ width: 110 }}>Display name</span><input className="ib" defaultValue="Anna" /></label></div><div className="ft">Visible to contacts.</div>
    <div className="v-card"><label className="v-row"><span style={{ width: 110 }}>Phone</span><input className="ib bad" value={v} onChange={(e) => s(e.target.value)} /></label></div><div className="ft bad">Enter at least 5 digits.</div></div>;
}
export function InputC() {
  const [v, s] = useState('ab');
  return <div className="v v-pad" style={{ display: 'flex', flexDirection: 'column', gap: 18, paddingTop: 20 }}><style>{`.of{position:relative}.of input{width:100%;box-sizing:border-box;height:56px;border-radius:4px;border:1px solid var(--tg-hint);background:transparent;color:var(--tg-text);padding:16px 14px 0;font:inherit;font-size:16px;outline:none}.of input:focus{border:2px solid var(--tg-accent)}.of label{position:absolute;left:14px;top:18px;font-size:16px;color:var(--tg-hint);transition:.15s;pointer-events:none}.of input:focus+label,.of input:not(:placeholder-shown)+label{top:7px;font-size:12px;color:var(--tg-accent)}.of.bad input{border:2px solid var(--tg-destructive)}.of.bad label{color:var(--tg-destructive)!important}.of small{display:block;padding:4px 14px 0;font-size:12px;color:var(--tg-hint)}.of.bad small{color:var(--tg-destructive)}`}</style>
    <div className="of"><input placeholder=" " /><label>Username</label></div><div className="of bad"><input placeholder=" " value={v} onChange={(e) => s(e.target.value)} /><label>Phone</label><small>Enter at least 5 digits</small></div><div className="of"><input placeholder=" " defaultValue="Anna" /><label>Display name</label><small>Visible to contacts</small></div></div>;
}

const OPTS = ['English', 'Русский', 'Deutsch', 'Español'];
export function SelectA() {
  const [v, s] = useState('English');
  return <div className="v v-pad" style={{ paddingTop: 16 }}><Select label="Language" value={v} onChange={(e) => s(e.target.value)}>{OPTS.map((o) => <option key={o}>{o}</option>)}</Select></div>;
}
export function SelectB() {
  const [v, s] = useState('English'); const [o, so] = useState(false);
  return <div className="v"><style>{`.pop{position:absolute;right:12px;top:48px;z-index:3;min-width:190px;background:var(--tg-section-bg);border-radius:14px;box-shadow:0 8px 30px #0004;overflow:hidden}.pop button{display:flex;justify-content:space-between;width:100%;border:0;background:none;color:var(--tg-text);padding:12px 16px;font-size:16px}.pop button+button{border-top:.5px solid var(--tg-separator)}`}</style>
    <div className="v-card" style={{ overflow: 'visible' }}><button className="v-row" style={{ width: '100%', border: 0, background: 'none', color: 'inherit' }} onClick={() => so(!o)}><span className="t" style={{ textAlign: 'left' }}>Language</span><span className="val">{v} ⌃⌄</span></button>
      {o && <div className="pop">{OPTS.map((x) => <button key={x} onClick={() => { s(x); so(false); }}>{x}{x === v && <span className="v-blue">✓</span>}</button>)}</div>}</div></div>;
}
export function SelectC() {
  const [v, s] = useState('English');
  return <div className="v"><style>{`.rd{width:20px;height:20px;border-radius:50%;border:2px solid var(--tg-hint);flex:none;display:grid;place-items:center}.rd.on{border-color:var(--tg-accent)}.rd.on::after{content:"";width:10px;height:10px;border-radius:50%;background:var(--tg-accent)}`}</style>
    <div style={{ padding: '4px 20px 8px', color: 'var(--tg-accent)', fontWeight: 600 }}>Language</div><div style={{ background: 'var(--tg-section-bg)' }}>{OPTS.map((x) => <button key={x} className="v-row" style={{ width: '100%', border: 0, background: 'none', color: 'inherit', minHeight: 52, padding: '0 20px' }} onClick={() => s(x)}><span className={'rd' + (v === x ? ' on' : '')} /><span className="t" style={{ textAlign: 'left' }}>{x}</span></button>)}</div></div>;
}

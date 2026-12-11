import { useState, type ReactNode } from 'react';
import { Textarea, Badge, Accordion, ChoiceCard, Pager, FilePicker, Section, Cell, Avatar, Icon } from '../../src';

/* Batch 4: A = kit as is, B = idea re-skinned in kit tokens, C = light hint. */
const W = ({ children, cls = '' }: { children: ReactNode; cls?: string }) => <div className={'v ' + cls} style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>{children}</div>;

/* textarea */
export const TxtA = () => <W><Textarea label="Message" placeholder="Write something" hint="Visible to all members" /><Textarea label="Bio" defaultValue="Too long" error="Keep it under 70 characters" /></W>;
export function TxtB() {
  const [t, setT] = useState('Hello');
  return <W cls="b4-txt-b"><div><Textarea label="Message" placeholder="Write something" value={t} onChange={(e) => setT(e.target.value)} /><div className="b4-count">{t.length} / 200</div></div><Textarea label="Bio" defaultValue="Too long" error="Keep it under 70 characters" /></W>;
}
export const TxtC = () => <W cls="b4-txt-c"><Textarea label="Message" placeholder="Write something" hint="Visible to all members. Up to 200 characters." /><Textarea label="Bio" defaultValue="Too long" error="Keep it under 70 characters" /></W>;

/* badge */
const Row = ({ children }: { children: ReactNode }) => <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>{children}</div>;
const BadBody = () => <><Row><Badge count={3} /><Badge count={128} /><Badge count={5} tone="muted" /><Badge count={2} tone="danger" /><Badge dot /><Badge tone="success">New</Badge></Row>
  <Section><Cell after={<Badge count={4} />} chevron>Chats</Cell><Cell after={<Badge count={12} tone="muted" />} chevron>Archive</Cell></Section></>;
export const BadA = () => <W><BadBody /></W>;
export const BadB = () => <W cls="b4-bad-b"><BadBody /></W>;
export const BadC = () => <W><Row>{(['accent', 'muted', 'danger'] as const).map((t) => <span key={t} style={{ position: 'relative', display: 'inline-flex' }}><Avatar name="Anna K" size={44} /><Badge count={7} tone={t} className="b4-corner" /></span>)}</Row>
  <Section><Cell before={<Avatar name="Max P" size={36} />} subtitle="See you tomorrow" after={<Badge count={2} />}>Max</Cell></Section></W>;

/* accordion */
const ITEMS = [{ value: 'a', title: 'How do I change my number?', content: 'Open Settings, tap your number and confirm with a code.' }, { value: 'b', title: 'Can I hide my last seen?', content: 'Yes, under Privacy choose who can see it.' }, { value: 'c', title: 'Where is my data stored?', content: 'On encrypted servers, with local cache on the device.' }];
export const AccA = () => <W><Accordion items={ITEMS} defaultValue={['a']} /></W>;
export const AccB = () => <W cls="b4-acc-b"><Accordion items={ITEMS} defaultValue={['a']} /></W>;
export const AccC = () => <W cls="b4-acc-c"><Accordion items={ITEMS} multiple defaultValue={['a', 'b']} /></W>;

/* choice card */
const PLANS = [['free', 'Free', 'Basic features', '0'], ['pro', 'Pro', 'Everything unlocked', '5/mo'], ['team', 'Team', 'Up to 10 members', '20/mo']] as const;
function Plans({ cls, icon }: { cls?: string; icon?: boolean }) {
  const [v, setV] = useState('pro');
  return <W cls={cls}>{PLANS.map(([k, t, d, p]) => <ChoiceCard key={k} name={'plan' + (cls ?? '')} checked={v === k} onChange={() => setV(k)} title={t} description={d} aside={p} media={icon ? <Icon name="star" size={20} /> : undefined} />)}</W>;
}
export const ChoA = () => <Plans />;
export const ChoB = () => <Plans cls="b4-cho-b" icon />;
export const ChoC = () => <Plans cls="b4-cho-c" />;

/* action sheet (static mock of the kit markup) */
const Acts = ({ cls }: { cls?: string }) => <div className={'v b4-as ' + (cls ?? '')} style={{ display: 'flex', alignItems: 'flex-end', minHeight: 360 }}>
  <div className="b4-as__sheet"><div className="b4-as__title">Chat options</div><div className="tnu-actions"><button type="button" className="tnu-actions__item"><Icon name="edit" size={22} /><span>Pin</span></button><button type="button" className="tnu-actions__item"><Icon name="bell" size={22} /><span>Mute</span></button><button type="button" className="tnu-actions__item tnu-actions__item--danger"><Icon name="trash" size={22} /><span>Delete chat</span></button></div><button type="button" className="tnu-actions__cancel">Cancel</button></div></div>;
export const ActA = () => <Acts />;
export const ActB = () => <Acts cls="b4-as-b" />;
export const ActC = () => <Acts cls="b4-as-c" />;

/* pager */
function Pg({ cls, sib }: { cls?: string; sib?: number }) {
  const [p, setP] = useState(6);
  return <W cls={cls}><Pager page={p} pageCount={20} onPage={setP} totalLabel="Total 392" siblings={sib} /></W>;
}
export const PagA = () => <Pg />;
export const PagB = () => <Pg cls="b4-pg-b" />;
export const PagC = () => <Pg cls="b4-pg-c" sib={0} />;

/* file picker */
const Fil = ({ cls }: { cls?: string }) => <W cls={cls}><FilePicker onFiles={() => {}}>Attach file</FilePicker><FilePicker variant="dropzone" hint="PNG or PDF, up to 10 MB" onFiles={() => {}}>Drop files here</FilePicker></W>;
export const FilA = () => <Fil />;
export const FilB = () => <Fil cls="b4-fil-b" />;
export const FilC = () => <Fil cls="b4-fil-c" />;

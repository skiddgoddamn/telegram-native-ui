import { useState, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppRoot, Badge, BottomSheet, Button, ButtonCell, Card, Cell, CellIcon, Checkbox, IconButton, Input, List, Modal, Page, PageHeader, SegmentedControl, Section, Select, Switch, Textarea } from '../../src';

/** Composition cases that consumers hit most: stacked sections, trailing actions in rows, forms in dialogs and sheets, one segmented control on every surface, kit islands inside a host page. tests/layout.spec.ts measures these stories. */
const meta: Meta = { title: 'Patterns/Layout', parameters: { layout: 'fullscreen' } };
export default meta;
type S = StoryObj;

const long = 'A very long row title that does not fit on one line of a phone screen and has to wrap or truncate';
const longWord = 'Supercalifragilisticexpialidocious_unbreakable_identifier_0123456789';
const seg = [{ value: 'a', label: 'Month' }, { value: 'b', label: 'Quarter' }, { value: 'c', label: 'Year' }];
function Seg({ fit }: { fit?: boolean }) { const [v, setV] = useState('a'); return <SegmentedControl label="Period" value={v} onChange={setV} options={seg} fit={fit} />; }

/** Sections put straight into a Page (no `List`): the kit spaces them itself, the same as inside a `List`. */
export const StackedSections: S = { render: () => (
  <Page data-testid="stack">
    <Section><Cell>No header, first</Cell><Cell after="Value">Second row</Cell></Section>
    <Section header="With a header"><Cell>Row</Cell></Section>
    <Section header="Header and footer" footer="A footer explains the group above it."><Cell>Row</Cell><Cell>Row</Cell></Section>
    <Section><Cell>No header after a footer</Cell></Section>
    <Section footer="Footer only"><Cell>Row</Cell></Section>
    <Section header="Last"><Cell>Row</Cell></Section>
  </Page>
) };

/** The same groups inside a `List`: identical rhythm, no doubled gap. */
export const SectionsInList: S = { render: () => (
  <Page data-testid="stack">
    <List>
      <Section><Cell>No header, first</Cell><Cell after="Value">Second row</Cell></Section>
      <Section header="With a header"><Cell>Row</Cell></Section>
      <Section header="Header and footer" footer="A footer explains the group above it."><Cell>Row</Cell><Cell>Row</Cell></Section>
      <Section><Cell>No header after a footer</Cell></Section>
      <Section footer="Footer only"><Cell>Row</Cell></Section>
      <Section header="Last"><Cell>Row</Cell></Section>
    </List>
  </Page>
) };

/** Every trailing control is centred on the row and aligned to the same right edge. */
export const CellTrailing: S = { render: () => (
  <Page>
    <List>
      <Section header="Trailing actions" data-testid="trailing">
        <Cell action={<IconButton icon="trash" tone="danger" label="Delete" compact />}>Compact icon button</Cell>
        <Cell action={<IconButton icon="trash" tone="danger" label="Delete" />}>Full-size icon button</Cell>
        <Cell subtitle="Two lines" action={<><IconButton icon="pin" label="Pin" compact /><IconButton icon="trash" tone="danger" label="Delete" compact /></>}>Two compact buttons</Cell>
        <Cell subtitle="Balance" action={<Button>Top up</Button>}>1 250.00</Cell>
        <Cell description="Could not load" action={<Button variant="plain" size="s">Retry</Button>}>Small plain button</Cell>
        <Cell after={<IconButton icon="more" label="More" />}>Icon button in `after`</Cell>
        <Cell after={<Switch checked onChange={() => {}} label="On" />}>Switch</Cell>
        <Cell after={<Badge tone="success">Default</Badge>}>Badge</Cell>
        <Cell after="Value" chevron onClick={() => {}}>Value and chevron</Cell>
        <Cell before={<CellIcon name="star" />} subtitle={long} action={<IconButton icon="more" label="More" compact />}>{long}</Cell>
        <Cell action={<Button size="s">{long}</Button>}>{longWord}</Cell>
      </Section>
    </List>
  </Page>
) };

/** Status pills: `Badge` with text, in a row title, in `after`, next to a heading. */
export const Badges: S = { render: () => (
  <Page>
    <List>
      <div data-testid="badges" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        <Badge>Accent</Badge><Badge variant="soft">Accent soft</Badge><Badge tone="success">Active</Badge><Badge tone="success" variant="solid">Paid</Badge><Badge tone="warning">Pending</Badge><Badge tone="danger">Failed</Badge><Badge tone="muted">Off</Badge>
        <Badge count={3} /><Badge count={128} /><Badge dot />
      </div>
      <Section header="In rows">
        <Cell subtitle="•••• 4242">Bank card <Badge tone="success">Default</Badge></Cell>
        <Cell subtitle="•••• 1111">Bank card <Badge tone="muted">Deactivated</Badge></Cell>
        <Cell after={<Badge tone="warning">{long}</Badge>}>Long badge</Cell>
      </Section>
    </List>
  </Page>
) };

/** One segmented control on every surface: page, section, card. Same height, radius and track everywhere. */
export const SegmentedSurfaces: S = { render: () => (
  <Page>
    <List>
      <div data-testid="seg-page"><Seg /></div>
      <Section header="In a section" data-testid="seg-section"><Seg /><Cell>Row under it</Cell></Section>
      <Card title="In a card" data-testid="seg-card"><Seg /></Card>
      <div data-testid="seg-fit"><Seg fit /></div>
    </List>
  </Page>
) };

function FormBody() {
  const [a, setA] = useState('price');
  return (
    <>
      <p>Tell us why you did not finish the payment.</p>
      <Section>
        <Cell selected={a === 'price'} onClick={() => setA('price')}>Too expensive</Cell>
        <Cell selected={a === 'later'} onClick={() => setA('later')}>I will pay later</Cell>
        <Cell selected={a === 'other'} onClick={() => setA('other')}>Other</Cell>
      </Section>
      <Seg />
      <Input label="Email" placeholder="you@example.com" />
      <Select label="Plan" defaultValue="a"><option value="a">Start</option><option value="b">Pro</option></Select>
      <Textarea label="Comment" rows={2} placeholder="Anything else" />
      <Checkbox checked onChange={() => {}} label="Send me a receipt" showLabel />
    </>
  );
}
const formActions = <><Button>Send</Button><Button variant="plain">Not now</Button></>;

/** Fields, a choice group and a segmented control inside a Modal: one outline per field, even gaps, filled primary button. */
export const FormInModal: S = { render: () => <Page><Modal open title="Payment not finished" onClose={() => {}} actions={formActions}><FormBody /></Modal></Page> };
/** The same dialog docked as a sheet on phones. */
export const FormInModalSheet: S = { render: () => <Page><Modal open sheetOnPhone title="Payment not finished" onClose={() => {}} actions={formActions}><FormBody /></Modal></Page> };
/** The same form in a BottomSheet. */
export const FormInSheet: S = { render: () => <Page><BottomSheet open title="Payment not finished" onClose={() => {}}><FormBody /><Button stretched>Send</Button></BottomSheet></Page> };

/** Page header with a description under the title; the content below starts at the same inset. */
export const HeaderWithDescription: S = { render: () => (
  <Page>
    <PageHeader align="start" title="Billing" description="Plan, payment methods and invoices of the workspace. The description wraps instead of being cut." actions={<Button size="s">Upgrade</Button>} />
    <List>
      <Section header="Plan"><Cell after="Pro">Current plan</Cell></Section>
    </List>
  </Page>
) };

/** Nothing escapes its container: long words, long buttons, wide fields. */
export const OverflowSafe: S = { render: () => (
  <Page>
    <List>
      <Section header={long + ' ' + longWord} footer={longWord + longWord} data-testid="ovf">
        <Cell subtitle={longWord} after={longWord}>{longWord}</Cell>
        <Cell after={long}>{long}</Cell>
        <ButtonCell>{longWord + longWord}</ButtonCell>
      </Section>
      <Section padded header="Padded content" data-testid="ovf-padded">
        <div>{longWord + longWord}</div>
        <Input label={longWord} defaultValue={longWord + longWord} />
        <Button stretched>{long}</Button>
      </Section>
      <Card title={longWord + longWord} subtitle={long} footer={<><Button size="s">{long}</Button><Button size="s" variant="tinted">{longWord}</Button></>} data-testid="ovf-card">{longWord + longWord}</Card>
    </List>
  </Page>
) };

/* ---- kit islands inside a host page ---- */
const HOST = `.host { font: 14px/1.5 Inter, system-ui, sans-serif; color: #111827; background: #f3f4f6; min-height: 100dvh; padding: 24px; }
.host h1 { font-size: 24px; margin: 0 0 4px; } .host h2 { font-size: 18px; margin: 0 0 12px; } .host p { margin: 0 0 16px; color: #6b7280; }
.host-card { background: #fff; border-radius: 16px; padding: 20px; margin-bottom: 16px; }
@media (max-width: 600px) { .host { padding: 12px; } }`;
function Island({ children }: { children: ReactNode }) { return <AppRoot embedded appearance="cabinet" scheme="light" syncBars={false}>{children}</AppRoot>; }

/** A host page with its own typography and cards; the kit is used as islands (`AppRoot embedded`). Groups keep their surface, spacing and bottom edge without host CSS. */
export const EmbeddedIslands: S = { parameters: { ownRoot: true }, render: () => (
  <div className="host">
    <style>{HOST}</style>
    <h1>Billing</h1>
    <p>Host heading and text, kit groups below.</p>
    <h2>Wallet</h2>
    <Island>
      <Section data-testid="island-a"><Cell subtitle="Balance" action={<Button>Top up</Button>}>1 250.00</Cell></Section>
    </Island>
    <Island>
      <Section header="Payment methods" footer="We notify you a day before each charge." data-testid="island-b">
        <Cell subtitle="•••• 4242" action={<><IconButton icon="pin" label="Make default" compact /><IconButton icon="trash" tone="danger" label="Delete" compact /></>}>Bank card <Badge tone="success">Default</Badge></Cell>
        <Cell subtitle="•••• 1111" action={<IconButton icon="trash" tone="danger" label="Delete" compact />}>Bank card</Cell>
      </Section>
    </Island>
    <div className="host-card" data-testid="host-card">
      <h2>Inside a host card</h2>
      <Island>
        <Section variant="plain" header="Notifications" data-testid="island-plain"><Cell after={<Switch checked onChange={() => {}} label="Email" />}>Email</Cell><Cell after={<Switch checked={false} onChange={() => {}} label="Push" />}>Push</Cell></Section>
        <Section variant="fill" header="Period" data-testid="island-fill"><Seg /><Cell after="Pro">Plan</Cell></Section>
      </Island>
    </div>
  </div>
) };

function IslandDialog() {
  const [open, setOpen] = useState(true);
  return <Island><Button onClick={() => setOpen(true)}>Open</Button><Modal open={open} title="From an island" onClose={() => setOpen(false)} actions={<Button onClick={() => setOpen(false)}>Done</Button>}><p>The dialog renders in a body-level host, so a clipped or transformed host container cannot cut it.</p><Input label="Name" /></Modal></Island>;
}
/** A dialog opened from an island that sits inside a clipped, transformed host container: it still covers the viewport. */
export const IslandOverlay: S = { parameters: { ownRoot: true }, render: () => (
  <div className="host">
    <style>{HOST}</style>
    <div className="host-card" data-testid="clip" style={{ overflow: 'hidden', transform: 'translateZ(0)', height: 120 }}><IslandDialog /></div>
  </div>
) };

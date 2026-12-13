import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Chip, Input, Select, Textarea, IconButton, Modal, Page, SegmentedControl } from '../src';
import { DataTable } from '../src/data';

const meta: Meta = { title: 'Patterns/Hostile host', parameters: { layout: 'fullscreen' } };
export default meta;
type S = StoryObj;

/** What a host app's global stylesheet can look like: every `button` framed, padded and filled. The kit must not pick any of it up. */
const HOSTILE = `button, .button { border: 2px solid red; padding: 8px 16px; background: pink; box-shadow: 0 0 0 3px lime; border-radius: 4px; display: inline-block; transition: box-shadow 1s; }
button:active:not(:disabled) { transform: none; }
input, textarea, select { border: 2px solid red; padding: 9px 13px; background: pink; box-shadow: 0 0 0 3px lime; border-radius: 4px; }`;

const rows = [{ id: 1, name: 'Alpha' }, { id: 2, name: 'Beta' }];

export const KitButtonsIgnoreGlobalButtonRule: S = {
  render: () => (
    <>
      <style>{HOSTILE}</style>
      <Page>
        <div data-testid="bench" style={{ display: 'grid', gap: 12 }}>
          <IconButton icon="close" label="Close" />
          <Chip>Chip</Chip>
          <Input label="Name" defaultValue="x" />
          <Textarea label="Note" defaultValue="y" />
          <Select label="Kind" defaultValue="a"><option value="a">A</option></Select>
          <SegmentedControl label="Seg" value="a" onChange={() => {}} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} />
          <DataTable caption="Rows" columns={[{ key: 'name', header: 'Name' }]} data={rows} rowKey={(r: { id: number; name: string }) => String(r.id)} renderExpanded={(r: { name: string }) => <span>{r.name}</span>} />
        </div>
        <Modal open onClose={() => {}} title="Window" size="l" actions={<Button>Save</Button>}>Body</Modal>
      </Page>
    </>
  ),
};

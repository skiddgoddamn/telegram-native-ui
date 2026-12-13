import type { Meta, StoryObj } from '@storybook/react-vite';
import { Page, Section } from '../../src';
import { DataTable } from '../../src/data';
import { CLIENT_ROWS, ORDER_ROWS, WIDE_COLS, WIDE_ROWS } from '../fixtures';

const meta = {
  title: 'Components/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Sortable, paginated table with a sticky first column, expandable rows, row tones and a card/list layout on phones.' } } },
  args: { caption: 'Clients', columns: WIDE_COLS as never, data: WIDE_ROWS, pageSize: 8, maxHeight: '360px', mobileCards: false },
  argTypes: {
    caption: { control: 'text' },
    pageSize: { control: 'number' },
    maxHeight: { control: 'text' },
    mobileCards: { control: 'boolean' },
  },
} satisfies Meta<typeof DataTable>;
export default meta;
type S = StoryObj<typeof meta>;

export const InSection: S = {
  render: () => <Page><Section header="Why deals are lost"><DataTable caption="Reasons" data={WIDE_ROWS} pageSize={5} columns={[{ key: 'name', header: 'Client', sticky: true }, { key: 'plan', header: 'Plan', sortable: true }, { key: 'msgs', header: 'Messages', align: 'end' as const, sortable: true }, { key: 'ltv', header: 'LTV', align: 'end' as const, sortable: true }]} /></Section></Page>,
};

export const Wide: S = { render: (args) => <Page><DataTable {...args} /></Page> };

export const ExpandableRows: S = {
  render: () => (
    <Page>
      <div className="sb-pad">
        <DataTable caption="Orders" data={ORDER_ROWS} mobileCards pageSize={10} total={42} page={0} onPage={() => {}} onSortChange={() => {}}
          columns={[{ key: 'client', header: 'Client', sortable: true }, { key: 'plan', header: 'Plan' }, { key: 'total', header: 'Total', align: 'end' }]}
          renderExpanded={(r) => <p>Order history for {String(r.client)}</p>} rowTone={(r) => (r.id === 2 ? 'danger' : r.id === 1 ? 'success' : undefined)} />
      </div>
    </Page>
  ),
};

export const MobileList: S = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <Page>
      <div className="sb-pad">
        <DataTable caption="Orders" data={ORDER_ROWS} mobileCards pageSize={10}
          columns={[{ key: 'client', header: 'Client', mobile: 'title' }, { key: 'plan', header: 'Plan', mobile: 'subtitle' }, { key: 'total', header: 'Total', align: 'end', mobile: 'value' }]} />
      </div>
    </Page>
  ),
};

export const MobileExpandable: S = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <Page>
      <div className="sb-pad">
        <DataTable caption="Clients" data={CLIENT_ROWS} mobileCards pageSize={10} rowKey={(r) => r.id}
          renderExpanded={(r) => <p>Details for {String(r.name)}</p>}
          columns={[{ key: 'name', header: 'Client', mobile: 'title' }, { key: 'email', header: 'Email', mobile: 'subtitle' }, { key: 'total', header: 'Total', align: 'end', mobile: 'value' }]} />
      </div>
    </Page>
  ),
};

import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, CellSkeleton, ChartSkeleton, FormSkeleton, Input, Cell, Section, SkeletonList, SkeletonSwap, SkeletonTable, StatSkeleton } from '../../src';
import { StatCard, StatGrid } from '../../src/data';

const meta = {
  title: 'Components/Loading',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Placeholders with the box of the real component: row, table, form, stat tiles, chart. They appear after 150 ms; a placeholder that replaces another one continues its phase, so chained loading states never blink. `SkeletonSwap` fades the content in once.' } } },
} satisfies Meta;
export default meta;
type S = StoryObj<typeof meta>;

export const Shapes: S = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, padding: 16, maxWidth: 560 }}>
      <StatSkeleton count={4} flush sub />
      <Section header="Rows"><SkeletonList rows={3} avatar={44} subtitle after /></Section>
      <Section header="Table"><SkeletonTable rows={3} cols={4} /></Section>
      <Section header="Chart" padded><ChartSkeleton height={160} /></Section>
      <FormSkeleton fields={2} textarea action />
    </div>
  ),
};

/** Placeholder on the left, the real component on the right: the boxes match. */
export const SameBox: S = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, padding: 16, maxWidth: 720, alignItems: 'start' }}>
      <FormSkeleton fields={2} />
      <div className="tnu-sk-form"><Input label="Name" defaultValue="Anna" /><Input label="Email" defaultValue="anna@example.test" /></div>
      <StatSkeleton count={2} flush sub />
      <StatGrid flush><StatCard label="Sent" value="120" hint="today" /><StatCard label="Read" value="64" hint="today" /></StatGrid>
    </div>
  ),
};

function Demo() {
  const [step, setStep] = useState(0);
  useEffect(() => { if (step > 1) return; const t = setTimeout(() => setStep(step + 1), 900); return () => clearTimeout(t); }, [step]);
  return (
    <div style={{ display: 'grid', gap: 12, padding: 16, maxWidth: 420 }}>
      <Section>
        <SkeletonSwap loading={step < 2} skeleton={<div key={step}><CellSkeleton avatar={44} subtitle /><CellSkeleton avatar={44} subtitle /></div>}>
          <Cell subtitle="Order 1042 is on its way">Anna</Cell><Cell subtitle="Thanks!">Ivan</Cell>
        </SkeletonSwap>
      </Section>
      <Button variant="tinted" onClick={() => setStep(0)}>Load again</Button>
    </div>
  );
}
/** Two placeholders in a row, then the content. */
export const Swap: S = { render: () => <Demo /> };

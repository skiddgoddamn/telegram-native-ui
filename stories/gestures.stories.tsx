import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { BottomSheet, Button, Composer, Page } from '../src';

const meta: Meta = { title: 'Patterns/Gestures', parameters: { layout: 'fullscreen' } };
export default meta;
type S = StoryObj;

/** Test bench for pointer gestures: results are written to data-testid nodes. */
function Voice() {
  const [log, setLog] = useState<string[]>([]);
  return (
    <div className="sb-chat">
      <div data-testid="log" style={{ flex: 1 }}>{log.join('|')}</div>
      <Composer onSend={() => {}} onVoice={(r) => setLog((l) => [...l, `done:${r.durationMs > 0 ? 'ok' : 'zero'}`])} />
    </div>
  );
}
export const VoiceRecord: S = { render: () => <Voice /> };

function Sheet() {
  const [open, setOpen] = useState(true);
  return (
    <Page>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <p data-testid="state">{open ? 'open' : 'closed'}</p>
      <BottomSheet open={open} onClose={() => setOpen(false)} title="Snap" snapPoints={[0.4, 0.8]}><p>Body</p></BottomSheet>
    </Page>
  );
}
export const SheetSnap: S = { render: () => <Sheet /> };

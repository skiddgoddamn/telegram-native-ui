import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { BeforeAfter, Button, Cell, ImageViewer, List, Section, Thumb } from '../src';
import { BarcodeScanner } from '../src/barcode';
import { CameraCapture } from '../src/camera';

const meta: Meta = { title: 'Patterns/Photo capture', parameters: { layout: 'padded' } };
export default meta;
type S = StoryObj;

const pic = (body: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">${body}</svg>`)}`;
const before = pic('<rect width="400" height="400" fill="#b8a58c"/><rect x="130" y="90" width="150" height="240" rx="30" fill="#2e6f9e"/>');
const after = pic('<rect x="125" y="60" width="150" height="290" rx="30" fill="#2e6f9e"/>');

export const SendingStatus: S = {
  render: () => (
    <List>
      <Section header="Shots">
        {(['queued', 'uploading', 'done', 'error'] as const).map((s) => <Cell key={s} before={<Thumb src={before} status={s} alt={s} />} subtitle={s}>Blue bottle</Cell>)}
        <Cell before={<Thumb size="l" alt="No photo" />}>No photo yet</Cell>
      </Section>
    </List>
  ),
};
export const SourceAndResult: S = { render: () => <BeforeAfter before={before} after={after} /> };
export const ResultPending: S = { render: () => <BeforeAfter before={before} pending="Processing" /> };
export const TransparentPreview: S = { render: () => <BeforeAfter after={after} aspect={0.75} afterLabel="Cut out" /> };

function Camera() {
  const [open, setOpen] = useState(false);
  const [shots, setShots] = useState<string[]>([]);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open camera</Button>
      <CameraCapture crosshair open={open} onClose={() => setOpen(false)} hint="Put the item inside the frame" disabled={shots.length >= 3} onCapture={(b) => setShots((l) => [...l, URL.createObjectURL(b)])}>
        {shots.map((s) => <Thumb key={s} src={s} />)}
        {shots.length > 0 && <Button onClick={() => setOpen(false)}>Done</Button>}
      </CameraCapture>
    </>
  );
}
export const CameraScreen: S = { render: () => <Camera /> };

function Review() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Review shot</Button>
      <ImageViewer src={open ? before : null} alt="Shot 1" dismissOutside={false} onClose={() => setOpen(false)}
        actions={<><Button variant="glass" onClick={() => setOpen(false)}>Retake</Button><Button onClick={() => setOpen(false)}>Keep</Button></>} />
    </>
  );
}
export const ShotReview: S = { render: () => <Review /> };

export const ThumbOpensPicture: S = {
  render: () => (
    <List>
      <Section header="The thumbnail and the row are separate controls">
        <Cell beforeAction before={<Thumb src={before} alt="Open the picture" onClick={() => {}} />} subtitle="Tap the row to retake" chevron onClick={() => {}}>Blue bottle</Cell>
      </Section>
    </List>
  ),
};

function Scanner() {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  return (
    <>
      <Button onClick={() => setOpen(true)}>Scan</Button>
      <p>{code}</p>
      <BarcodeScanner open={open} onClose={() => setOpen(false)} onDetect={(c) => { setCode(c); setOpen(false); }} hint="Point at the barcode" />
    </>
  );
}
export const Barcode: S = { render: () => <Scanner /> };

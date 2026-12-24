import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { AttachmentStrip, Composer, ImageGrid, type Attachment } from '../src';

const meta: Meta = { title: 'Patterns/Chat attachments', parameters: { layout: 'padded' } };
export default meta;

const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="${c}"/></svg>`)}`;

function Draft() {
  const [items, setItems] = useState<Attachment[]>([
    { key: 'a', src: pic('#4a90d9'), status: 'done' },
    { key: 'b', src: pic('#7bc86c'), status: 'uploading' },
    { key: 'c', src: pic('#e17076'), status: 'error' },
  ]);
  return <Composer onSend={() => {}} onAttach={() => {}} hasAttachments={items.length > 0} notice={items.length ? <AttachmentStrip items={items} onRemove={(k) => setItems((l) => l.filter((a) => a.key !== k))} /> : undefined} />;
}

export const DraftStrip: StoryObj = { render: () => <Draft /> };
export const OneImage: StoryObj = { render: () => <ImageGrid images={[{ key: '1', src: pic('#4a90d9') }]} /> };
export const SeveralImages: StoryObj = { render: () => <ImageGrid images={[{ key: '1', src: pic('#4a90d9') }, { key: '2', src: pic('#7bc86c') }, { key: '3' }]} /> };

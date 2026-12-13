import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, Badge, ChatRow } from '../src';

const meta: Meta = { title: 'Components/ChatRow', parameters: { layout: 'padded' } };
export default meta;

export const List: StoryObj = {
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <ChatRow avatar={<Avatar name="Anna Lee" size={56} />} title="Anna Lee" preview="See you tomorrow at ten" previewPrefix="You:" time="12:30" status="read" online />
      <ChatRow avatar={<Avatar name="Design Team" size={56} />} title="Design Team" titleAfter={<Badge count={1} tone="muted">muted</Badge>} preview="Maria: new mockups are in the folder" time="11:02" unread={128} muted />
      <ChatRow avatar={<Avatar name="Bob" size={56} />} title="Bob" preview="Ok" time="Mon" status="sent" pinned />
      <ChatRow avatar={<Avatar name="Selected Chat" size={56} />} title="Selected chat" preview="Telegram Desktop active look" time="Sun" unread={3} active onClick={() => {}} />
      <ChatRow avatar={<Avatar name="A Very Long Name Indeed" size={56} />} title="A very long chat title that has to be cut with an ellipsis" preview="A very long last message that also has to be cut on a single line" time="Dec 2" unread={5} href="#" />
    </div>
  ),
};

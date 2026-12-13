import type { Meta, StoryObj } from '@storybook/react-vite';
import { TelegramScript } from '../../src';

const meta = {
  title: 'Components/TelegramScript',
  component: TelegramScript,
  tags: ['autodocs'],
  argTypes: { nonce: { control: false }, src: { control: false } },
  parameters: {
    docs: { description: { component: 'Server-safe `<script>` tag that loads telegram-web-app.js with the request CSP nonce. Docs only: the story does not inject the real script.\n\n```tsx\n// app/layout.tsx\nimport { TelegramScript } from \'telegram-native-ui\';\nexport default async function Layout({ children }) {\n  const nonce = (await headers()).get(\'x-nonce\') ?? undefined;\n  return <html><body><TelegramScript nonce={nonce} />{children}</body></html>;\n}\n```' } },
  },
} satisfies Meta<typeof TelegramScript>;
export default meta;
type S = StoryObj<typeof meta>;

export const Usage: S = { render: () => <p style={{ padding: 16 }}>Renders a script tag only; see the docs tab for the snippet. Not mounted here.</p> };

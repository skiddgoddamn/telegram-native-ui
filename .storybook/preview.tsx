import type { Preview } from '@storybook/react-vite';
import '../src/styles.css';
import { AppRoot } from '../src';

const preview: Preview = {
  globalTypes: {
    platform: { description: 'Telegram platform', toolbar: { icon: 'mobile', items: ['ios', 'android', 'tdesktop', 'web'], dynamicTitle: true } },
    scheme: { description: 'Color scheme', toolbar: { icon: 'contrast', items: ['light', 'dark'], dynamicTitle: true } },
  },
  initialGlobals: { platform: 'ios', scheme: 'light' },
  parameters: { layout: 'fullscreen', a11y: { test: 'todo' } },
  decorators: [
    (Story, ctx) => (
      <AppRoot platform={ctx.globals.platform} scheme={ctx.globals.scheme} syncBars={false}>
        <div className="sb-frame"><Story /></div>
      </AppRoot>
    ),
  ],
};
export default preview;

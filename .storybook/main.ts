import fs from 'node:fs';
import type { StorybookConfig } from '@storybook/react-vite';
/* Dev/CI-only third-party emoji fetched by scripts/fetch-emoji.mjs into .fetched (git-ignored, never committed: the art belongs to its author). */
const hasEmoji = fs.existsSync('.fetched/RestrictedEmoji');
/* Sidebar order is read from the `storySorts` preset (not preview parameters) when the story index is built. */
const config: StorybookConfig & { storySorts: unknown[] } = {
  storySorts: [{ order: ['Foundations', 'Components', 'Patterns', 'Screens'] }],
  stories: ['../stories/**/*.stories.tsx'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  /* ./public holds the kit's own MIT sample animations served on the CustomEmoji route shape; ../.fetched the optional third-party set. */
  staticDirs: hasEmoji ? ['./public', '../.fetched'] : ['./public'],
  framework: '@storybook/react-vite',
  core: { disableTelemetry: true },
  viteFinal: (c) => ({ ...c, define: { ...c.define, __EMOJI_FETCHED__: JSON.stringify(hasEmoji) } }),
};
export default config;

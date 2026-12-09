# telegram-native-ui

Native-feeling Telegram Mini App UI kit for **React 19** and **Next 16**: components, Telegram hooks and a theme that follows `themeParams`, built to run under a **strict CSP** (no inline styles, no eval).

[Русская версия](README.ru.md)

| Wallet | Chat | Settings | Paywall |
|---|---|---|---|
| ![wallet](docs/screenshots/wallet-home-ios-light.png) | ![chat](docs/screenshots/chat-screen-ios-dark.png) | ![settings](docs/screenshots/settings-screen-android-light.png) | ![paywall](docs/screenshots/paywall-screen-android-dark.png) |

Light/dark and iOS/Android variants of every screen live in `tests/__screenshots__` and are enforced by Playwright.

## Why

`@telegram-apps/telegram-ui` targets React 18 and is not maintained; nothing else covers React 19 + Next 16 SSR + strict CSP + Wallet-style screens + chat/composer. This kit does, with one static stylesheet and no runtime CSS-in-JS.

## Quick start

```bash
npm create telegram-native-ui@latest my-app   # Next 16 starter (nonce CSP, initData validation)
cd my-app && npm install && cp .env.example .env.local   # set BOT_TOKEN
npm run dev
```

Or add to an existing app:

```bash
npm i telegram-native-ui
```

```tsx
// app/layout.tsx (Next 16)
import { headers } from 'next/headers';
import { TelegramScript } from 'telegram-native-ui';
import 'telegram-native-ui/styles.css';
import { Providers } from './providers'; // 'use client' wrapper around <AppRoot>

export default async function Layout({ children }) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  return <html><head><TelegramScript nonce={nonce} /></head><body><Providers>{children}</Providers></body></html>;
}
```

```tsx
'use client';
import { AppRoot, Page, BalanceHeader, ActionButtonsRow } from 'telegram-native-ui';
import { useBackButton, useHaptics } from 'telegram-native-ui/hooks';
```

## Entry points

| Import | Contents |
|---|---|
| `telegram-native-ui` | components, theme utils (`toHexColor`, `applyTheme`) |
| `telegram-native-ui/hooks` | Telegram hooks, `MainButton`, `mockTelegramEnv` |
| `telegram-native-ui/data` | `StatCard`, `StatGrid`, `Delta`, `Sparkline`, `AreaChart`, `Funnel`, `DataTable`, `MasterDetail` (own SVG charts and table, zero extra deps, CSP-safe) |
| `telegram-native-ui/sticker` | `Sticker`, `CustomEmoji` (Lottie/TGS, lazy `lottie-web`, optional peer) |
| `telegram-native-ui/server` | `validateInitData`, `buildCsp`, `generateNonce`, `getCustomEmojiPack` |
| `telegram-native-ui/styles.css` | the one stylesheet |

## Components

Primitives: `AppRoot Page List Section Cell Button IconButton Input Textarea Select Switch Checkbox SegmentedControl Tabs TabBar Avatar Badge Divider Spinner Skeleton Placeholder EmptyState ErrorState`
Wallet: `BalanceHeader ActionButtonsRow AssetRow TransactionRow AmountInput ConfirmScreen ResultScreen`
Sessions: `SessionList SessionRow SessionListHeader` (project selector, search, running/unread states, skeleton)

Chat: `ChatBubble ChatList DateDivider TypingIndicator Composer (hold-to-record, slide left cancels, slide up locks) VoiceMessage`
- `Composer` agent-chat props: `hasAttachments` (Send with an empty field), `running` + `onStop` (Stop button), `maxVoiceMs` (auto-finish recording), `handle.stopRecording()`.
Overlays: `BottomSheet (drag, snap points, focus trap) Modal ActionSheet Toast/useToast Tooltip`
Flows: `Paywall (Stars) Onboarding PermissionPrompt`

All components are `'use client'` where they use hooks and emit **no `style=""` attributes** in server HTML (covered by a test). Dynamic values go through CSS variables set with the CSSOM.

## Hooks

`useTelegram useInitData useThemeParams useColorScheme useViewport useSafeArea useFullscreen useBackButton useMainButton useSecondaryButton useSettingsButton useHaptics useCloudStorage useBiometrics useStarsPayment useClosingConfirmation useSwipeBehavior usePopup useQrScanner useShare useHomeScreen`

Every hook feature-detects by Bot API version and returns `supported: false` (or a no-op) instead of throwing. `useCloudStorage` falls back to `localStorage`. Outside Telegram, call `mockTelegramEnv()` for preview and tests.

`@tma.js/sdk` users: the kit reads `window.Telegram.WebApp`; to use a different bridge, pass a WebApp-shaped object to `registerWebApp()`.

## Theming

`themeParams` become `--tg-*` variables (no other variable layer; the kit is not tied to telegram-ui or tgui-dashboard). `data-platform="ios|android|tdesktop|web"` switches radii and fonts; safe areas are `--tg-safe-*` / `--tg-content-safe-*`. Header/background bar colors are always converted to `#RRGGBB` (`toHexColor` handles rgb, hsl, oklch). `themeContrastWarnings` flags combos under 4.5:1.

## Security

- `validateInitData(initData, botToken)` - HMAC with timing-safe compare and `auth_date` TTL. Never trust `initDataUnsafe`.
- `buildCsp({ nonce })` - `script-src 'self' 'nonce-X' 'strict-dynamic' https://telegram.org`, `style-src 'self'`, Telegram `frame-ancestors`.
- The starter proves it: a Playwright test runs the production build and fails on any CSP violation.

## Animated stickers and custom emoji

`<Sticker src="/x.tgs" />` decodes `.tgs` (gzip Lottie) in the browser and renders with `lottie-web` light canvas (no eval), pauses off-screen, and respects `prefers-reduced-motion`. Install the optional peer: `npm i lottie-web`.

`<CustomEmoji index={3} />` loads from your server route (`/api/emoji/RestrictedEmoji/3` in the starter). The server fetches the set with **your own bot token** via `getCustomEmojiPack`. The kit never ships third-party emoji artwork; the repo contains only own sample animations. For local development run `node scripts/fetch-emoji.mjs` (output is git-ignored).

## Development

```bash
npm test                 # Vitest + Testing Library (hooks, components, server, CSP-safe SSR)
npm run build && npm run size   # size budget: core < 25 kB gz, hooks < 6 kB gz, data < 5 kB gz
npm run build-storybook && npm run test:visual   # Playwright screenshots, light/dark x ios/android
npm run test:starter     # builds the starter with strict CSP and fails on violations
```

Bot API support: hooks target Bot API 6.1 - 9.x and degrade on older clients.

## License

MIT. Third-party emoji/sticker sets keep their authors' rights and are never bundled.

## Native look per platform

Fallback palettes (outside Telegram: SSR first paint, browser, Storybook) are Telegram's real defaults, separate for iOS light/dark, Android light/dark and Web/Desktop, with sources in [docs/AUDIT-telegram-style.md](docs/AUDIT-telegram-style.md). Inside Telegram `themeParams` take over. Layout follows the platform: iOS inset-grouped lists (radius 11, 44pt rows, colored `CellIcon` tiles, hairline separators, round checkboxes, trailing-checkmark radios); Android full-width sections with blue sentence-case headers, plain icons, no chevrons, 50dp rows, a Material switch, tabs instead of the segmented control, a flat composer with the emoji button inside left and a paper-plane send. Chat bubbles use Telegram's bubble colors, a real tail and grouped corners; `<ChatList wallpaper>` adds the kit's own pattern.

Popups: use Telegram's native ones first, `usePopup().confirm / alert / show` (UIAlertController or AlertDialog drawn by the client). `Modal` and `ActionSheet` are fallbacks for custom content and are styled per platform. Bottom CTAs belong to the native `MainButton`.

## Accessibility

Every story is checked with axe (WCAG 2.1 AA) in light and dark on iOS and Android (`npm run test:a11y`). Telegram's own colors are applied unchanged by default, even where Telegram's defaults miss 4.5:1 (white on the accent fill, grey hints, bubble time stamps). Those exact elements are listed as Telegram-default exceptions in `tests/a11y.spec.ts` (color-contrast only; every other rule still runs on them). Opt into AA with `<AppRoot ensureContrast>` (or `applyTheme(app, el, { ensureContrast: true })`), which nudges text-like colors and the button fill just far enough to pass. Swipe gestures have keyboard and screen-reader alternatives: the voice button starts a locked recording on Enter/Space (Escape cancels), `BottomSheet` snap points resize with arrow keys on the handle and close via an off-screen button, `Tabs` and `SegmentedControl` use roving arrow/Home/End navigation.

## Development

`npm run verify` (lint, types, unit tests, build), `npm run test:a11y` (axe + touch gestures against Storybook), `npm run test:visual`, `npm run test:starter`, `npm run test:cli` (packs both packages, scaffolds an app from the tarballs, builds it and runs its strict-CSP e2e). Releases go through changesets (`npm run changeset`); the release workflow publishes with provenance and needs the `NPM_TOKEN` repository secret.

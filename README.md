<p align="center"><img src=".github/assets/banner.png" alt="telegram-native-ui: Wallet, chat, settings, sessions, paywall and dashboard screens in light and dark" width="100%"></p>

<h1 align="center">telegram-native-ui</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/telegram-native-ui"><img src="https://img.shields.io/npm/v/telegram-native-ui?color=2481cc" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/telegram-native-ui"><img src="https://img.shields.io/npm/dm/telegram-native-ui" alt="npm downloads"></a>
  <a href="https://bundlephobia.com/package/telegram-native-ui"><img src="https://img.shields.io/bundlephobia/minzip/telegram-native-ui" alt="bundle size"></a>
  <a href="https://github.com/skiddgoddamn/telegram-native-ui/actions/workflows/ci.yml"><img src="https://github.com/skiddgoddamn/telegram-native-ui/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/npm/l/telegram-native-ui" alt="license"></a>
</p>

<p align="center"><a href="https://skiddgoddamn.github.io/telegram-native-ui/">Storybook</a> | <a href="https://www.npmjs.com/package/telegram-native-ui">npm</a> | <a href="README.ru.md">Русская версия</a></p>

Native-feeling Telegram Mini App UI kit for **React 19** and **Next 16**: components, Telegram hooks and a theme that follows `themeParams`, built to run under a **strict CSP** (no inline styles, no eval). One static stylesheet, no runtime CSS-in-JS, iOS and Android looks, light and dark.

`@telegram-apps/telegram-ui` targets React 18 and is not maintained; nothing else covers React 19 + Next 16 SSR + strict CSP + Wallet-style screens + chat/composer. This kit does.

## Features

- 80+ components: primitives, wallet, chat and composer, sessions, overlays, fields, data views, flows (Stars paywall, onboarding).
- Telegram hooks for the Bot API 6.1 - 9.x, feature-detected, no throwing on older clients.
- Real Telegram palettes and per-platform layout (iOS inset lists, Android Material sections), `themeParams` take over inside Telegram.
- Strict-CSP safe: no `style=""` in server HTML (covered by a test), nonce helpers and `buildCsp`.
- Server helpers: `validateInitData`, `buildCsp`, `generateNonce`.
- Accessibility: every story checked with axe (WCAG 2.1 AA), keyboard alternatives for gestures.
- Visual regression: light/dark x iOS/Android baselines enforced in CI.
- Tiny: core < 25 kB gz, hooks < 6 kB gz, data < 5 kB gz (size budget in CI).

## Quick start

```bash
npm create telegram-native-ui@latest my-app   # Next 16 starter (nonce CSP, initData validation)
cd my-app && npm install && cp .env.example .env.local   # set BOT_TOKEN
npm run dev
```

Or add it to an existing app:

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

Wrap your screens in `<AppRoot>` (it applies the theme and syncs the header/background bars), then compose `Page`, `Section`, `Cell`, `Button` and the rest.

## Components

| Group | Components |
|---|---|
| Primitives | `AppRoot Page List Section Cell CellIcon Button IconButton Input Textarea Select DateField Switch Checkbox SegmentedControl Tabs TabBar Avatar Badge VerifiedBadge ChatRow Divider Spinner Skeleton FormSkeleton StatSkeleton ChartSkeleton SkeletonSwap Placeholder EmptyState ErrorState` |
| Fields and inputs | `MultiSelect ListboxSelect InlineEdit ColorField CopyField Stepper Rating Slider ProgressBar Checklist MetaList Accordion Pager SearchField FilePicker UploadButton` |
| Pickers and cards | `Chip ToggleChip ChipGroup ChoiceCard Card ChannelPreview QrCode` |
| Wallet | `BalanceHeader ActionButtonsRow AssetRow TransactionRow AmountInput ConfirmScreen ResultScreen` |
| Chat | `ChatBubble ChatList DateDivider TypingIndicator Composer VoiceMessage AttachmentStrip ImageGrid ImageViewer` |
| Sessions | `SessionList SessionRow SessionListHeader` (project selector, search, running/unread states, skeleton, compact density) |
| Overlays | `BottomSheet Drawer Popover Menu Modal ActionSheet Toast/useToast Tooltip` |
| Shell and chrome | `AppShell Sidebar PageHeader Alert JumpButton` |
| Flows | `Paywall (Stars) Onboarding PermissionPrompt` |
| Data (`/data`) | `StatCard StatGrid Delta Sparkline AreaChart Funnel DataTable MasterDetail` |
| Profiles | `PhotoCarousel ProfileCard ProfileDeck CardGrid PhotoGridEditor` (dating/profile building blocks: photo carousel, card, swipeable deck with like/skip, 1-6 photo grid with reorder and main photo) |
| Stickers (`/sticker`) | `Sticker CustomEmoji` |

`Composer` is built for agent chats: hold-to-record (slide left cancels, slide up locks), `hasAttachments`, `running` + `onStop`, `maxVoiceMs`, `handle.stopRecording()`.

Every component is documented with live examples in the [Storybook](https://skiddgoddamn.github.io/telegram-native-ui/). All components are `'use client'` where they use hooks and emit **no `style=""` attributes** in server HTML; dynamic values go through CSS variables set with the CSSOM.

## Layout system

You should not need spacing CSS around kit components. One inset and one rhythm are tokens, and the blocks space themselves.

| Token | Default | What it moves |
| --- | --- | --- |
| `--tnu-inset` | 16px | page gutter, `List` padding, `Cell` side padding (`--tnu-cell-px`), `Section` header and footer, sheet body |
| `--tnu-stack-gap` | 12px | gap between blocks in a `List`, a dialog body, a sheet body, a padded `Section` |
| `--tnu-section-gap` | 12px | gap between two `Section`s, inside or outside a `List`, and between two kit islands |
| `--tnu-modal-px` | 20px | side padding of a `Modal` |

- **Sections** keep one gap between each other with or without a `List`, and never a double one. A `Section` straight in a `Page` gets the page gutter. `variant="fill"` is a tinted group for a surface that already has the card colour (automatic inside `Modal`, `BottomSheet`, `Drawer`, `Card`, `Popover`); `variant="plain"` drops the surface and the side inset so rows line up with the text around them.
- **Cells**: anything in `after` or `action` (an `IconButton` of either size, a `Button`, a `Switch`, a `Badge`) is centred on the row, ends on the same edge and never makes the row taller. Long titles and values wrap inside the row.
- **Badge** with text is the status pill: `<Badge tone="success" variant="soft">Paid</Badge>`. A long label truncates.
- **Dialogs and sheets** are form containers: blocks in the body are spaced by `--tnu-stack-gap`, the body scrolls when the dialog is taller than the screen, a field has one outline (the focus ring is drawn on the same frame), and footer buttons keep their variant (`filled` is filled, `plain` is a text button).
- **SegmentedControl** looks the same on a page, in a `Section`, in a `Card` and in a dialog.
- **PageHeader** takes a `description` that wraps under the title; with `align="start"` the title, the description and the trailing action sit on the same edges as the cards below.
- **Islands in a host page**: wrap each piece in `<AppRoot embedded>` (or a `div.tnu-root` with `data-embedded`). Neighbouring islands keep the section gap, kit headings ignore host `h2` / `p` rules, and overlays opened from an island render in a body-level host that mirrors its theme, so a clipped or transformed host container cannot cut a dialog.

Stories: `Patterns/Layout`. Geometry tests: `tests/layout.spec.ts`.

## Entry points

| Import | Contents |
|---|---|
| `telegram-native-ui` | components, theme utils (`toHexColor`, `applyTheme`) |
| `telegram-native-ui/hooks` | Telegram hooks, `MainButton`, `mockTelegramEnv` |
| `telegram-native-ui/data` | own SVG charts and table, zero extra deps, CSP-safe |
| `telegram-native-ui/qr` | `QrCode`, `encodeQr` (dependency-free QR encoder; split off the main entry in 0.32) |
| `telegram-native-ui/sticker` | `Sticker`, `CustomEmoji` (Lottie/TGS, lazy `lottie-web`, optional peer) |
| `telegram-native-ui/server` | `validateInitData`, `buildCsp`, `generateNonce`, `getCustomEmojiPack` |
| `telegram-native-ui/styles.css` | the one stylesheet |

## Hooks

`useTelegram useInitData useThemeParams useColorScheme useViewport useSafeArea useFullscreen useBackButton useMainButton useSecondaryButton useSettingsButton useHaptics useCloudStorage useBiometrics useStarsPayment useClosingConfirmation useSwipeBehavior usePopup useQrScanner useShare (shareToStory, shareMessage, shareLink) useHomeScreen useLocation`; helpers `openLink` and `openTelegramLink` (WebApp call, `window.open` fallback)

`useLocation()` returns `{ supported, granted, denied, request(): Promise<{ latitude, longitude, ... } | null>, openSettings() }` (`denied`: access was requested and refused, so offer `openSettings()`). `useBiometrics()` returns `{ supported, available, type, authenticate(reason): Promise<{ ok, token? }>, requestAccess, init, updateToken }`; every call resolves `{ ok: false }` / `false` when unsupported.

Every hook feature-detects by Bot API version and returns `supported: false` (or a no-op) instead of throwing. `useCloudStorage` falls back to `localStorage`. Outside Telegram, call `mockTelegramEnv()` for preview and tests.

`@tma.js/sdk` users: the kit reads `window.Telegram.WebApp`; to use a different bridge, pass a WebApp-shaped object to `registerWebApp()`.

## Theming

`themeParams` become `--tg-*` variables (no other variable layer; the kit is not tied to telegram-ui or tgui-dashboard). `data-platform="ios|android|tdesktop|web"` switches radii and fonts; safe areas are `--tg-safe-*` / `--tg-content-safe-*`. Header/background bar colors are always converted to `#RRGGBB` (`toHexColor` handles rgb, hsl, oklch). `themeContrastWarnings` flags combos under 4.5:1.

### Soft variant

`<AppRoot variant="soft">` opts in to a rounded, airy look: large radii, pill buttons with a blue gradient derived from the theme button/accent colors (so light and dark both work), soft card shadows, plus restyled inputs, chips, TabBar and sheets. It is scoped to `data-variant="soft"`; the default look is unchanged. `<VerifiedBadge size={16} label="Verified" />` renders the blue verified check (inline SVG; `label=""` makes it decorative; color via `--tnu-verified`).

## Security

- `validateInitData(initData, botToken)` - HMAC with timing-safe compare and `auth_date` TTL. Never trust `initDataUnsafe`.
- `buildCsp({ nonce })` - `script-src 'self' 'nonce-X' 'strict-dynamic' https://telegram.org`, `style-src 'self'`, Telegram `frame-ancestors`.
- The starter proves it: a Playwright test runs the production build and fails on any CSP violation.

## Animated stickers and custom emoji

`<Sticker src="/x.tgs" />` decodes `.tgs` (gzip Lottie) in the browser and renders with `lottie-web` light canvas (no eval), pauses off-screen, and respects `prefers-reduced-motion`. Install the optional peer: `npm i lottie-web`.

`<CustomEmoji index={3} />` loads from your server route (`/api/emoji/RestrictedEmoji/3` in the starter). The server fetches the set with **your own bot token** via `getCustomEmojiPack`. The kit never ships third-party emoji artwork; the repo contains only own sample animations. For local development run `node scripts/fetch-emoji.mjs` (output is git-ignored).

## Native look per platform

Fallback palettes (outside Telegram: SSR first paint, browser, Storybook) are Telegram's real defaults, separate for iOS light/dark, Android light/dark and Web/Desktop, with sources in [docs/AUDIT-telegram-style.md](docs/AUDIT-telegram-style.md). Inside Telegram `themeParams` take over. Layout follows the platform: iOS inset-grouped lists (radius 11, 44pt rows, colored `CellIcon` tiles, hairline separators, round checkboxes, trailing-checkmark radios); Android full-width sections with blue sentence-case headers, plain icons, no chevrons, 50dp rows, a Material switch, tabs instead of the segmented control, a flat composer with the emoji button inside left and a paper-plane send. Chat bubbles use Telegram's bubble colors, a real tail and grouped corners; `<ChatList wallpaper>` adds the kit's own pattern.

Popups: use Telegram's native ones first, `usePopup().confirm / alert / show` (UIAlertController or AlertDialog drawn by the client). `Modal` and `ActionSheet` are fallbacks for custom content and are styled per platform. Bottom CTAs belong to the native `MainButton`.

## Accessibility

Every story is checked with axe (WCAG 2.1 AA) in light and dark on iOS and Android (`npm run test:a11y`). Telegram's own colors are applied unchanged by default, even where Telegram's defaults miss 4.5:1 (white on the accent fill, grey hints, bubble time stamps). Those exact elements are listed as Telegram-default exceptions in `tests/a11y.spec.ts` (color-contrast only; every other rule still runs on them). Opt into AA with `<AppRoot ensureContrast>` (or `applyTheme(app, el, { ensureContrast: true })`), which nudges text-like colors and the button fill just far enough to pass. Swipe gestures have keyboard and screen-reader alternatives: the voice button starts a locked recording on Enter/Space (Escape cancels), `BottomSheet` snap points resize with arrow keys on the handle and close via an off-screen button, `Tabs` and `SegmentedControl` use roving arrow/Home/End navigation.

## Documentation

- [Storybook](https://skiddgoddamn.github.io/telegram-native-ui/) - every component, light/dark, iOS/Android
- [docs/SPEC.md](docs/SPEC.md), [docs/AUDIT-telegram-style.md](docs/AUDIT-telegram-style.md), [docs/REFERENCE-botfather.md](docs/REFERENCE-botfather.md)
- [CHANGELOG](CHANGELOG.md)

## Contributing

Issues and PRs are welcome, see [CONTRIBUTING.md](CONTRIBUTING.md). Quick check before a PR: `npm run verify` (lint, types, unit tests, build). Bot API support: hooks target 6.1 - 9.x and degrade on older clients.

## License

[MIT](LICENSE). Third-party emoji/sticker sets keep their authors' rights and are never bundled.

## Brand fill for filled buttons

`--tnu-button` (filled buttons, selected rows, badges) defaults to `--tg-button` darkened 24% so white text keeps 4.5:1. Apps with a brand colour set it through the theme: `<AppRoot theme={{ '--tg-accent': brand, '--tg-button': brand, '--tnu-button': brandAA }} />`, where `brandAA` is the brand shade with at least 4.5:1 against `--tg-button-text`.

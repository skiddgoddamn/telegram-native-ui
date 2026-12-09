# SPEC: Telegram Mini App UI kit (working name `tma-native`)

Status: draft design spec, 2026-12-09. No code, no repo yet.

## 1. Goal
One MIT kit that gives any React project a beautiful, native-feeling Telegram Mini App interface (Wallet-grade) with zero hunting: components + Telegram bridge hooks + Next 16 starter. Reused across pocket-agent, retensy-bots, getatom etc. Data-dense components (KPI, charts, table, funnel, master-detail) ship in the same package as the optional `telegram-native-ui/data` entry, implemented from scratch in the kit's own design language (v0.2). There is no dependency on, or compatibility layer for, tgui-dashboard or telegram-ui.

## 2. Market check (npm, 2026-12-09)
| Package | Latest | Last publish | Notes |
|---|---|---|---|
| @telegram-apps/telegram-ui | 2.1.13 | 2025-12-05 | peer `react ^18.2.0` only, no React 19 peer, ~1 yr without release; mobile chrome (Cell, Section, List, Button, Modal) but no chat, composer, paywall, onboarding, Wallet screens; ships global CSS + CSS-in-class, SSR ok-ish |
| @tma.js/sdk / sdk-react | 3.3.0 / 3.0.23 | 2026-11-30 | active, the de facto typed bridge (signals, fullscreen, safe area, buttons, biometry, cloud storage, invoice). Successor of @telegram-apps/sdk(-react) 3.3.9 (frozen 2025-12) |
| konsta | 5.6.0 | 2026-11-27 | Tailwind-based iOS/Material components, active, not Telegram-themed (no themeParams binding) |
| @twa-dev/sdk | 8.0.2 | 2025-02 | thin typed wrapper over telegram-web-app.js, stale vs Bot API 8/9 features |
| telegram-web-app.js | official script | n/a | loaded from telegram.org, required for CSP allowlist |
| tma-kit 0.1.0, tgkit 0.1.11 | early/abandoned | | no traction |

Conclusion: nothing covers React 19 + Next 16 SSR + strict CSP + Wallet-style screens + chat/composer. Gap is real.

## 3. Key decision: own components, telegram-ui NOT a dependency
- telegram-ui peer is React 18 and unmaintained; depending on it means forcing `--legacy-peer-deps` forever.
- Tokens are `--tg-*` (from `themeParams`) plus `--tnu-*`. The former `--tgui--*` alias layer was removed in 0.2.0.
- Bridge: build on `@tma.js/sdk` (peer, optional) for signals/types; fallback adapter over raw `window.Telegram.WebApp` (what retensy-bots/pocket-agent already do) so apps not using tma.js still work. Do not re-implement the bridge protocol.
- Konsta not used (Tailwind lock-in, not Telegram-themed); copy patterns, not code.

## 4. Packages (monorepo, pnpm + changesets)
- `<name>` core React components + CSS tokens (one CSS file, no runtime CSS-in-JS).
- `<name>/hooks` (subpath) Telegram hooks.
- `create-<name>` Next 16 starter template (`npm create <name>`).
- docs site (apps/docs) and Storybook (apps/storybook), not published.
Peers: `react >=19`, `react-dom >=19`, optional `@tma.js/sdk >=3`.

## 5. Runtime constraints
- React 19, Next 16 App Router: every component is either pure (server-safe, no `window`) or marked `'use client'` at the file top; nothing touches `window` at import time.
- SSR: render with CSS defaults from `prefers-color-scheme`; theme hydrates on client without layout shift (variables only, no rerender of tree).
- Strict CSP (pocket-agent proxy.ts pattern: `script-src 'self' 'nonce-X' 'strict-dynamic' https://telegram.org`): no inline `<style>`/`<script>` injection, no `eval`, no `style-src 'unsafe-inline'` requirement -> styles via static CSS file and CSS variables set through `element.style.setProperty` (CSSOM, allowed by CSP). `<TelegramScript nonce>` helper for loading telegram-web-app.js with the request nonce.
- Works outside Telegram (browser preview) with a mock theme and `isTMA()` false; dev `mockTelegramEnv()`.

## 6. Theming
- Source of truth: live `themeParams` -> CSS vars `--tg-*` updated on `themeChanged`.
- Light/dark from `colorScheme`; platform class `data-platform="ios|android|tdesktop|web"` switches radii, fonts (SF vs Roboto), list insets, haptic defaults, back-arrow style.
- Header/bottom/background bar colors only as `#RRGGBB` (Telegram rejects other formats; seen in pocket-agent) -> `toHexColor()` util converting tokens/oklch.
- Brand layer: app can override accent tokens; retensy-bots tokens.css maps 1:1 as a reference theme.
- Fullscreen + safe areas: `--tg-safe-top/bottom/left/right` and `--tg-content-safe-*` combined vars, kept in sync with `safeAreaChanged` / `contentSafeAreaChanged`.

## 7. Hooks (client only, SSR-safe returns)
useTelegram (WebApp + isTMA), useLaunchParams/initData (raw string for backend validation; never trust client-side), useThemeParams, useColorScheme, useViewport (height, stable height, expanded), useFullscreen (request/exit, isFullscreen, orientation lock), useSafeArea, useBackButton(onClick, visible), useMainButton / useSecondaryButton (text, color, progress, disabled; declarative `<MainButton>` component), useSettingsButton, useHaptics (impact/notification/selection, no-op outside TG), useCloudStorage (get/set/remove with localStorage fallback), useBiometrics (init, request access, authenticate, token update), useInvoice / useStarsPayment(openInvoice(link) -> status promise), useClosingConfirmation, useSwipeBehavior (disable vertical swipes for sheets/composer), usePopup/useConfirm, useQrScanner, useShare (shareMessage, shareToStory), useHomeScreen (addToHomeScreen, status), useLocation (optional), useAccelerometer (skip v1).
Rule: every hook feature-detects by Bot API version and returns `supported: false` instead of throwing.

## 8. Components
Primitives: AppRoot (theme+safe-area provider), Page, Section, List, Cell (+switch/checkbox/radio/chevron), Button, IconButton, Input, Textarea, Select, SegmentedControl, Tabs, Avatar, Badge, Divider, Spinner, Skeleton, Placeholder.
Data (`telegram-native-ui/data`): StatCard + StatGrid (KPI, delta, loading), Delta, Sparkline, AreaChart (multi-series, pointer readout, text summary for AT), Funnel, DataTable (sort, pagination, row activation, focusable scroll region; no TanStack), MasterDetail. Own SVG, no Recharts, no inline styles.
Wallet-style: BalanceHeader, ActionButtonsRow (round icon buttons: Send/Receive/Swap/Buy), AssetRow/AssetList, TransactionRow, AmountInput (big centered numeric with currency switch), ConfirmScreen, ResultScreen (success/fail with sticker/Lottie slot).
Chat: ChatBubble (in/out, tails, time, status, reactions slot, markdown slot), ChatList (virtualized, tail-first, stick to bottom), TypingIndicator, DateDivider, Composer (autosize, attach, send, voice record with swipe-up to lock and swipe-left to cancel, pocket-agent behavior), VoiceMessage (waveform, playback).
Overlays: BottomSheet (drag, snap points, respects safe area, disables TG vertical swipe while open), Modal, ActionSheet, Toast/Snackbar (queue, haptic), Tooltip.
Flows: Paywall (Stars price tiers, invoice via useStarsPayment), Onboarding (pager with progress dots, MainButton integration), EmptyState, ErrorState, PermissionPrompt (biometrics, notifications, home screen).
Motion: CSS transitions only, honors `prefers-reduced-motion`.

## 9. Next starter (`create-<name>`)
Next 16 App Router, `proxy.ts` with nonce CSP (pocket-agent pattern), `<TelegramScript nonce>`, AppRoot in layout, example routes: wallet home, chat, paywall, settings; server route validating initData (HMAC, auth_date TTL); mock env for dev; Playwright e2e with mocked WebApp; Dockerfile.

## 10. Docs, tests, quality
- Docs site (Next, static export) with live preview in a phone frame, theme/platform switcher, copyable snippets; Storybook for visual review and Chromatic-like screenshot diffs (Playwright snapshots, light/dark x ios/android).
- Unit: Vitest + Testing Library (hooks with mocked WebApp, feature detection, hex conversion). E2E: Playwright on the starter. CSP test: run starter with strict CSP and fail on any violation report.
- Accessibility: real buttons/labels, focus rings, roles for sheets/dialogs (focus trap, Esc), aria-live for toasts and chat, 44px touch targets, contrast check of theme combos (warn when themeParams contrast < 4.5).
- Bundle: ESM only + types, `sideEffects: ["*.css"]`, per-component subpaths, budget core < 25 kB gz, hooks < 6 kB gz, data < 5 kB gz, size-limit in CI. No heavy deps (no framer-motion; virtualization via small lib or own).

## 11. License, versioning, release
MIT. SemVer, changesets, 0.x until API freeze after use in 2 real projects (pocket-agent, retensy-bots TMA). Bot API support matrix in README; deprecations kept one minor. CI: GitHub Actions (typecheck, test, size, build docs), npm provenance.

## 12. Name options (npm, checked 2026-12-09)
| Name | npm |
|---|---|
| tma-native | free |
| tmakit | free |
| tma-ui-kit | free |
| telegram-native-ui | free |
| miniapp-ui | free |
Taken/blocked: tgkit, tma-kit, tma-ui (unpublished, blocked), tg-ui-kit (unpublished). Recommendation: `tma-native` (short, descriptive), scope `@tma-native/*` if org available on npm (check at creation).

## 13. Open questions
1. Hard require @tma.js/sdk or keep raw-WebApp adapter as first class?
2. (Resolved in 0.2) tgui-dashboard is dropped; its useful data components were re-implemented in `/data`.
3. Icons: own SF/Material-like set vs lucide peer?
4. Chat Markdown renderer included or slot only?
5. Lottie/TGS sticker support for result/empty screens (adds size)?
6. Public repo under personal account or a new org; English-first docs with RU translation?
7. Visual reference: Wallet refs in tgui-dashboard/ref are proprietary; use only as pattern reference, never copy assets/CSS.

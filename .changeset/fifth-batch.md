---
"telegram-native-ui": minor
"create-telegram-native-ui": minor
---

0.5.0.

Fix: outside Telegram (SDK script loaded but no initData) the theme no longer forces `data-scheme="light"`; it follows `prefers-color-scheme`. `AppRoot scheme` accepts `light`, `dark` or `auto`, and an explicit value always wins (for apps with their own theme toggle).

Buttons and fields: Button `size="s"`, `success` and `glass` variants, typed `target`/`rel` with `as="a"`. IconButton accepts any node icon and a `danger` tone. Checkbox and Switch take a ReactNode label (Checkbox shows it). Input/Textarea/Select: `fieldClassName`, `fieldStyle`, `density="compact"`, `mono`. Badge `warning`. SegmentedControl scrolls sideways beyond 5 options. Section can be header-only. Cell `selected` makes a single-choice row (checkmark on iOS, Material radio on Android).

Selects: ListboxSelect and ColorField get `labelHidden` and `compact`; ListboxSelect gets groups, dividers and an option `hint`.

Overlays: `toast()` works without AppRoot or a provider (own themed host), toasts get `info` and `warning` tones, `duration` (0 = sticky) and `action`; `useToast` falls back to it. Modal gets `size` (s/m/l/full), `dismissible`, `beforeClose` guard and a `footer` slot.

Chrome: PageHeader `sticky`, `blur`, `align="start"` (iOS), `linkComponent` for back, actions no longer stretch. AppShell no longer renders an empty top bar on desktop. Sidebar footer is sticky and items can have a `description`.

Chat: Composer controlled `value`/`onChange`, `tools`, `meta`, `notice`, `sendDisabled`, `readOnly`, `counter`. ChatList `unread` count on the jump button and `scrollerRef`. ChatBubble `avatar`/`avatarSpace`; the empty line before the time is gone.

Data: DataTable expandable rows (`renderExpanded`), `rowClassName`, `rowTone`, server sort (`sort`/`onSortChange`), server paging (`total`/`page`/`onPage`) and `mobileCards`. StatCard `spark` slot and value `tone`.

New: Stepper, Slider, ProgressBar, Accordion, Pager. New icons: heart, mail, link, external, qr.

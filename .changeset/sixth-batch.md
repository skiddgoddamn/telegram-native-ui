---
"telegram-native-ui": minor
"create-telegram-native-ui": minor
---

0.6.0.

Modal: a close (X) button, on by default and platform-styled (`closeButton`, `closeLabel`; hidden when `dismissible` is false). The built-in `dialog.*` host keeps its native-looking buttons without it.

Composer: `inputRef`, `onKeyDown` (call `preventDefault()` to take over Enter), `inputLabel` and `title`, and a `pinned` (sticky at the bottom) and `glass` (translucent, blurred) mode.

Menu: `label` can be any node (add `text` for type-ahead and the accessible name), plus a `badge` chip ("new", "soon") and an `after` slot. Tabs and SegmentedControl: `badge` accepts text or a node, Tabs takes `className`, and an option's `linkProps` is passed to the link component (`replace`, `scroll`, ...). Badge: tone `warn` is an alias of `warning`.

Pager: `base` (0 or 1) for zero-based APIs. `dialog.alert/confirm/prompt/choice` accept a ReactNode message (the native Telegram popup is used for plain text only).

InlineEdit: async `onSave` (a rejection shows its message and keeps editing, the field is disabled while saving), `multiline` (Ctrl/Cmd+Enter saves), `renderValue` and `saveErrorMessage`.

Tooltip: `delay`, `placement="auto"` and automatic flipping when there is no room, sideways clamping inside the viewport, keyboard focus, Esc to dismiss and touch long-press.

New: `JumpButton` (scroll to the end or top of long lists), `QrCode` and `encodeQr` (dependency-free QR generator, UTF-8, versions 1-40, error correction L/M/Q/H, theme-aware or classic black on white), `FieldError`. Form fields: `errorId`, and Textarea and Select now link their error with `aria-describedby` and `aria-invalid` like Input.

---
'telegram-native-ui': minor
---

Breaking (import path): `QrCode`, `encodeQr` and the QR types moved out of the main entry to `telegram-native-ui/qr` (main core JS 44.98 to 42.7 kB gz). Change `import { QrCode } from 'telegram-native-ui'` to `from 'telegram-native-ui/qr'`.

Select: `placeholder` now renders a disabled first row while the value is empty, and `searchable` opens the filterable `ListboxSelect` list (needs `options` and a string `label`; use `onValueChange`). Checkbox: `indeterminate`. Chip: `tone="danger"` for invalid values. `NativeSelect` is exported for the plain native field.

Tokens: the default theme now defines `--tnu-shadow-card`, `--tnu-surface-2/3`, `--tnu-border(-strong)`, `--tnu-shadow-pop`, `--tnu-primary-soft`, `--tnu-tint-text`, `--tnu-r-field`, `--tnu-ease-menu`, `--tnu-sep-inset(-icon)` (the kanban card shadow now shows in the default theme), plus theme-independent `--tnu-tap` (44), `--tnu-h-sm` (36) and `--tnu-h-xl` (48) used instead of the hard-coded `min-height` values. `npm run verify` runs `scripts/check-tokens.mjs`. Meta, transaction status and amount-currency text is slightly darker (mixed with the text color) to meet AA with an AA palette.

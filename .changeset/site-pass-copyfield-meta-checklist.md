---
"telegram-native-ui": minor
---

Three additions, nothing existing changes:

- `CopyField`: a read-only value (link, token, address) with the Copy button inside the field. The value takes the free width and never wraps, so the button stays on its line on a phone. Props: `value`, `label`, `hint`, `mono`, `copyLabel`, `copiedLabel`, `onCopy(ok)`.
- `MetaList`: inline facts in one line ("1 200 sent · 12 failed"). It wraps like text, and the separator dot never starts a line. Pass the facts as children, without your own dots.
- `Checklist` and `ChecklistItem`: setup steps with a done mark, a title, an optional description, extra content (for example a `ProgressBar`) and a trailing `action`, which drops under the text on narrow widths.

Migration: none required. If you built these by hand, replace the markup and drop the leading "· " from the strings you pass to `MetaList`.

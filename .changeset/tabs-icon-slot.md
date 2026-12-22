---
"telegram-native-ui": minor
---

`Tabs` now draws `Option.icon` (a kit icon name or any node, e.g. a brand logo) before the label in every variant.

Migration: `icon` was already accepted by the type but ignored by `Tabs`. If you passed it and do not want it shown, remove it.

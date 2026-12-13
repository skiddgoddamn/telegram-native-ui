---
"telegram-native-ui": patch
---

Kit `input`, `textarea` and `select` fields reset against a host app's global `input, textarea, select { border; padding; background; ... }` rule, and the focus ring is no longer overridden by the button reset. The hostile-host check now covers buttons and form fields.

---
"telegram-native-ui": patch
---

Every kit button now resets against a host app's global `button { border; padding; background; ... }` rule (one low-specificity reset at the top of the stylesheet). Fixes the Modal close X pushed off-center, grey rings around DataTable expand and menu buttons, and framed IconButtons. Adds a "Hostile host" story with a Playwright check.

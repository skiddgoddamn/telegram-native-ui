---
"telegram-native-ui": patch
"create-telegram-native-ui": patch
---

Light theme: fields, search, compact controls and field icon buttons now use a translucent fill (`--tnu-field-bg`, `--tnu-ctl-fill-hover`), so they no longer melt into a grey page. Dark theme is unchanged; surfaces that must stay opaque (`--tnu-surface-2`, drawer) are unchanged.

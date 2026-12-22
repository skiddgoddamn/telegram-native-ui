---
"telegram-native-ui": patch
---

Fix see-through popovers in production builds: `-webkit-backdrop-filter` is now written before `backdrop-filter` everywhere (minifiers such as lightningcss dropped the standard property in the other order), and the menu popover (`.tnu-pop`) has an opaque background.

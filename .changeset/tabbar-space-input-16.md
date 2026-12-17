---
"telegram-native-ui": patch
---

TabBar reserves its own room (`--tnu-tabbar-space` on the root, added to Page's bottom padding); a Button directly in a Section sits in a card row on the card surface; Page and AppRoot clip sideways overflow (`overflow-x: clip`); on touch devices every text-entry control is at least 16px (`--tnu-fs-input-min`) so iOS and the Telegram WebView no longer zoom on focus; tests for hostile host button/input resets on kit controls.

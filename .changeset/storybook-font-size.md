---
"telegram-native-ui": minor
"create-telegram-native-ui": minor
---

Base text size is now a token, `--tnu-font-size`, per platform: 17px on iOS (Telegram body text), 16px on Android and web, 14px on Telegram Desktop (unchanged there). Previously every root used 14px. Only inherited text changes (kit components set their own sizes); to keep the old look set `theme={{ '--tnu-font-size': '14px' }}` on `AppRoot`. `haptic()` no longer calls `navigator.vibrate` before the first user gesture, which removes the browser's "Blocked navigator.vibrate" console error.

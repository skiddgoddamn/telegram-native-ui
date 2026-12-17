---
'telegram-native-ui': patch
'create-telegram-native-ui': patch
---

Sticker: the static fallback is now sized to the sticker box (it collapsed to zero height under line-height 0, so the emoji vanished when the lottie download was blocked or slow) and a stalled download times out after 10 s into the fallback. A ProgressBar placed directly in a Page gets the same side inset as section headers.

---
'telegram-native-ui': patch
---

ProfileDeck performance on phones: per-frame writes go straight to transform/opacity of the moving elements (no custom properties on the cards, which restyled the whole card subtree every frame), the size is measured once per gesture, and only the stamp being shown plays its sticker (`StickerPlayback` context in `telegram-native-ui/sticker`, the other stamps hold their first frame).
Sticker: the lottie chunk is imported once and retried once on failure, `preloadSticker` also warms it, and the fallback glyph gently bounces while the animation is unavailable (static under reduced motion).
Cell trailing action: right inset equals the left one (--tnu-cell-px), no 6px pull-in.
TabBar: tapping the already active tab replays its icon animation.

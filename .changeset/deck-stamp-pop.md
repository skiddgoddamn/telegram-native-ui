---
'telegram-native-ui': minor
---

ProfileDeck stamps: `stampVariants` (random variant per card and kind, passed to `renderStamp(kind, { variant, phase })`), `stampPop` (the committed stamp pops over the deck: appear, bounce, fade; also on buttons and arrow keys; a short fade under reduced motion), and the custom stamp keeps growing with the drag distance. `preloadSticker(src)` in `telegram-native-ui/sticker` warms the TGS cache.

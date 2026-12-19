---
"telegram-native-ui": minor
---

ProfileDeck default transition: the card follows the finger in 2D (turning about its bottom edge) and a commit throws it along the release direction, diagonally, with extra spin (`throwDirection`, `velocity2`, `THROW_SPIN`). Per frame only the top card's transform is written (stamp opacity in 0.1 steps); the next card scales in by a CSS transition toggled once per gesture, the sheen is frozen while the card moves, drag stamps are static (no scale, no drop-shadow filter) and drag stickers hold their first frame (the commit pop plays). `transition="pageCurl"` stays available as opt-in. Reduced motion (reported by some iOS WebViews) no longer freezes the deck: the card still follows the finger and a gesture still throws; only button and key swipes cross-fade. The sheen layers drop `will-change` (fewer compositing layers per card on iOS).

---
'telegram-native-ui': patch
---

ProfileDeck: the next card fades and scales in again while the top card is dragged (it stayed invisible until the swipe ended). Compact ProfileCard keeps the age visible: only the name truncates.
Theme sync paints html and body with the background bar color (no white overscroll) and calls the bar setters only on clients that support them (6.1 / 7.10).

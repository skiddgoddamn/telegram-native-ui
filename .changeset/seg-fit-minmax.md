---
"telegram-native-ui": patch
---

Fix the 0.51.1 `fit` SegmentedControl rule: items now use `minmax(max-content, auto)` columns, so they size to their labels without being squeezed over each other (the previous `auto` columns made the 6-option scrolling row overlap).

---
"telegram-native-ui": patch
---

`AreaChart` measures its own width, so axis text and line widths stay true on wide (desktop) containers instead of scaling up with the 320px viewBox.

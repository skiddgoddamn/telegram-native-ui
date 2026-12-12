---
'telegram-native-ui': patch
---

IconButton `variant="field"` resets border, padding and shadow so a host stylesheet's global `button` rule cannot draw a frame around it.

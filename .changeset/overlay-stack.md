---
'telegram-native-ui': patch
---

Stacked overlays are coordinated through one stack: Esc closes only the top layer (a Menu inside a Modal, a ContextMenu inside a Drawer), the page scroll lock is ref-counted and released after the last overlay closes, only the top overlay traps Tab (hidden elements are skipped), and focus returns to the trigger. `useEscape` joins the same stack.

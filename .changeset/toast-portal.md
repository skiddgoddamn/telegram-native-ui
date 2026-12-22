---
'telegram-native-ui': patch
'create-telegram-native-ui': patch
---

Toasts of an embedded root (`AppRoot embedded`) render in the body-level portal host shared with modals, sheets and popovers, so a clipped, transformed or short host container no longer cuts or misplaces them. A full-page root keeps its own stack. `ToastProvider` accepts `portalFrom` (a ref to an embedded root) for hosts that mount the provider themselves.

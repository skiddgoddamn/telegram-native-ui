---
"telegram-native-ui": patch
"create-telegram-native-ui": patch
---

Cabinet appearance final pass: flat full-height `Sidebar variant="rail"` with a `searchHint` kbd in the search slot; grey modal/drawer cards with the original widths; drawer focuses the first content field on open (not the close X); toasts get an optional `dismissible` close button (on by default in cabinet), a status dot, oldest-first order, and a provider-less toast host now picks up the cabinet appearance even when the first toast fires before `AppRoot` mounts; `MultiSelect layout="chips-above"` shows the total option count in "Add (n)" and hides its label and chevron in cabinet; menu, tooltip, segmented control, inline edit and skeleton polish.

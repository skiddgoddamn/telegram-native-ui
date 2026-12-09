---
'telegram-native-ui': minor
'create-telegram-native-ui': minor
---

`AppRoot appearance="cabinet"`, an opt-in desktop/cabinet look for the browser (grey canvas, white surfaces, 12/16px radii, flat buttons with a hover wash and 0.97 press, bordered 44px fields with a 3px focus ring, 52x32 switch, bordered segmented control, 16px popovers with a scale-in, navy pill toasts, floating-island sidebar, Telegram-dark `#0e1621`/`#17212b` palette, AA-safe accent colours). It applies only outside Telegram and forces the `web` platform there; inside a Mini App the native style stays, so one app ships both. Dialog and toast hosts follow it. Storybook toolbar gets an `appearance` switch plus 19 `Parity` stories.

Also: `Modal dismissOutside={false}`, controlled `Menu open`/`onOpenChange`, identical consecutive toasts are replaced instead of stacked, `ListboxSelect disabled`/`name`, `InlineEdit clickToEdit={false}` (no bubbling of click/keys to a parent link while editing), `SkeletonList`/`SkeletonTable`/`SkeletonCards`.

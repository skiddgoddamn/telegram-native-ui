---
"telegram-native-ui": minor
---

Loading states without blinking and jumps:

- A `Skeleton` that replaces another one (route placeholder, then page placeholder, then block placeholder) continues the fade-in and the shimmer instead of vanishing for the start delay. `useSkeletonPhase(ref)` gives the same to your own placeholder element.
- `FormSkeleton`, `StatSkeleton`, `ChartSkeleton`: placeholders with the boxes of labelled inputs, `StatGrid` tiles and a fixed-height chart.
- `SkeletonSwap`: placeholder, then content in one stable box. The content fades in once (opacity only); data that is ready on the first render shows at once.

Migration: none required.

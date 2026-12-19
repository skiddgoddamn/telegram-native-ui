---
"telegram-native-ui": minor
---

ProfileDeck `actionsPlacement="fixed"` without `fill` (deck on a scrolling page with content below it): no empty gap under the card, and the Page's bottom padding clears the fixed bar.

`ProfileCard` takes `aspect` ('3/4' | '1/1' | '4/5', default '3/4'), which it passes to its PhotoCarousel, so grids can show square photos.

Skeletons that match the loaded layout with no layout shift:
- `Skeleton` takes `delay` (ms, default 150, also inherited from skeleton containers): it stays an empty box of its final size until the delay, then fades in; under reduced motion it is static.
- New `ProfileCardSkeleton` ({ aspect, chips, subtitle, highlights, like }), `ProfileDeckSkeleton` (same `fill`/`details`/`actionsPlacement`/`extra`/`swipeOnly` boxes as ProfileDeck), `CellSkeleton` ({ avatar 28/36/44/56, subtitle, after }), `CardSkeleton` ({ media: true | height px, subtitle }) and `SkeletonText`. All of them reuse the real component classes.
- `SkeletonList` with `avatar`/`subtitle` renders CellSkeleton rows for use inside a Section.

TabBar: the avatar `size` also accepts 30 and 32, and a new option `bare` hides the sliding pill while that tab is active, so the avatar ring alone marks it.

TabBar options take `animatedIcon` (an inline SVG). Each time the tab becomes active, its icon pops and the slot gets `tnu-tabbar__icon--play` for ~700ms, so app CSS can animate parts of the SVG. The icon is static when inactive and under reduced motion.

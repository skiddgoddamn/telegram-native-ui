---
"telegram-native-ui": minor
---

ProfileDeck `actionsPlacement="fixed"` without `fill` (deck on a scrolling page with content below it): no empty gap under the card, and the Page's bottom padding clears the fixed bar.

`ProfileCard` takes `aspect` ('3/4' | '1/1' | '4/5', default '3/4'), which it passes to its PhotoCarousel, so grids can show square photos.

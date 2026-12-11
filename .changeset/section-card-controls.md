---
"telegram-native-ui": minor
---

Controls inside section cards: SegmentedControl gets an inset track (4px around a compact 28px pill, card gutters when placed straight in a Section); a ProgressBar placed in a Section gets cell gutters and joins the cell above it without a separator; new ProgressBar `valueText` shows an absolute value (e.g. "1 040") instead of the percentage. Switch: the hidden input now sits above the track, so an `inline` Switch (not wrapped in a label) toggles on a real tap and app-global `input[type=checkbox]` styles cannot shrink it; the off track is neutral gray instead of red. Cells with a chevron leave room so the `after` value does not touch it.

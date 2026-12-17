# Before screenshots (kit as of branch feat/unify-tokens start)

390 = host:telegram, platform ios, viewport 390x844 @2x. cabinet-1280 = same story with globals host:web, appearance:cabinet, viewport 1280x800 @2x. Each row exists as `-light-` and `-dark-`.
Script: scratchpad shots.cjs (not in repo).

| file prefix | story id | observation |
|---|---|---|
| Cell-*-390 / Cell-*-cabinet-1280 | screens--settings-screen | 390: Cell icons are bare glyphs (no tinted squares), radius ~12 cards, bold 17px section headers in grey; checkmark circles shown for all three radios. Cabinet: icons become filled rounded squares (r~8), section titles white/regular and smaller, card radius ~10, rows tighter (~38px vs 43px), toggle styling differs, form input radius ~16 pill-ish vs 12 in 390. Cabinet at 1280 has no max-width, rows stretch full width. |
| Section-*-390 / -cabinet-1280 | foundations-soft-variant--form-in-padded-section | Section card is edge to edge (no side margin, r only on top/bottom corners); header "Booking" bold grey in 390, white in cabinet. Fields use 12px radius and chips fully round; date field in 390 renders an extra leading calendar icon plus inner grey pill (double calendar icons, defect), cabinet clean single icon. |
| Button-*-390 / -cabinet-1280 | components-button--variants | Variants radius ~10 (390) vs ~12 (cabinet) and different heights (42 vs 34 css px); glass variant barely visible in dark cabinet (no border/bg); success text dark on green in cabinet dark, white on green in 390. Story is small, rest of canvas empty. |
| Input-*-390 / -cabinet-1280 | patterns-control-sampler--fields | Input/date/multiselect with grey fill + border in 390 light, no fill in cabinet; inline-edit focused state in 390 white with blue border r12, cabinet has glow ring. Date field double icon in 390 again. Chips inside tags r full pill, light fill in 390, outlined in cabinet. |
| Chip-*-390 / -cabinet-1280 | patterns-field-states--chip-danger | Only two chips shown. 390: grey fill, danger chip pink fill + red border; cabinet dark: dark fill, thin red outline. Canvas is a white-framed padded box with large empty area (story layout padded). |
| Modal-*-390 / -cabinet-1280 | components-modal--open | 390: centered iOS-like alert-style dialog r~20 with text-only Cancel/Save in a split row and a separate grey close circle; title off-centre next to close. Cabinet: dialog r~16, right-aligned filled Save + tinted Cancel, focus ring glow on input. Two completely different modal anatomies. Backdrop in 390 is grey wash, in cabinet dark. |
| TabBar-*-390 / -cabinet-1280 | components-tabbar--five | 390: floating pill bar inset with border, active tab pill with tinted bg, badge in blue. Cabinet at 1280: bar stretches full width of page (very wide tabs, 390px active pill), bottom edge clipped, badge darker; not designed for desktop width. |
| EmptyState-*-390 / -cabinet-1280 | screens--states (closest: Placeholder states, skeleton + placeholders) | 390: icon sits in a big tinted circle, stretched full-width buttons. Cabinet: bare grey icon, no circle, small centred auto-width buttons, smaller title. Different icon treatment and button widths. 390 light shot is 584px wide in display only (file is 780). |
| Card-*-390 / -cabinet-1280 | patterns-control-sampler--pickers-and-cards | No standalone Card story; this is closest (Card variants, plan cards, stat card). 390 dark: selected plan card blue border, accent-bar card r~6 on the left; cabinet light selected card heavy blue fill. Category tabs in 390 dark overlap text ("ShoesCoatsHats", "ScarvesTies" collide: defect), cabinet tabs are spaced with underline. Toggle row badge "3" small. |

## Defects noted
- Radii differ between telegram and cabinet for the same component (button 10 vs 12, input 12 vs 16, card 12 vs 10, modal 20 vs 16).
- Chip/tab strip in 390 dark collides text (Card-dark-390).
- Double calendar icon in DateField at 390 (Section, Input).
- TabBar is full width at 1280 in cabinet appearance.
- Modal anatomy differs completely between appearances.
- Section header weight/colour and row height differ between appearances.

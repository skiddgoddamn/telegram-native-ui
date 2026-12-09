# Audit: does telegram-native-ui match Telegram's own style? (2026-12-09)

> **Update (0.10.0): BotFather is now the top-priority reference.** The default look of the kit follows Telegram's official BotFather Mini App
> (`docs/REFERENCE-botfather.md`): 42/52px rows, 14/12px text, flat rows separated by a 1px gap, 8px group radius, 18/28 sentence-case section titles,
> 42px search, 9x17 chevron, 36x20 toggle (red when off), pill toast, View-Transitions page change, native popup/MainButton. Colors come from the user's
> themeParams; the fallbacks are the BotFather palette in dark and an analogous light palette. The iOS ItemListUI and Android Cells values below are kept as history
> and only still apply where BotFather has no opinion (navigation bars, menus, composer layout, sheets). Where they contradict BotFather, BotFather wins.
> Side-by-side renders (BotFather vs kit, three iterations) are kept in the gitignored `.audit/botfather/compare/`.

Independent visual/UX audit. Kit code was not changed.

## Method and evidence

- Kit: the static Storybook build (`storybook-static`, built 2026-12-09 04:12, matches `src/styles.css`) was served locally. All 14 stories were captured in 4 variants, ios/android × light/dark, at 390x844 @2x (56 PNGs). Script: `.audit/shoot-kit.mjs`. Output: `.audit/kit/<story>__<platform>-<scheme>.png`. Computed metrics are in `.audit/kit/metrics.json`.
- Side-by-side montages:
  - `.audit/m_settings.png`: Settings story in ios-light, android-light, ios-dark and android-dark.
  - `.audit/m_chat.png`: Chat in ios-light and android-dark, Voice record, and Sheets.
- Live Telegram: web.telegram.org/a opened in Playwright (playwright2) at 390x844, but there was no logged-in session (QR login screen only, `.audit/ref/webA-home-light.png`). So I could not capture live settings lists, bubbles, the composer or voice recording.
- Telegram reference values below come from the open-source clients: Telegram-iOS `TelegramPresentationData` default day/night themes and `ItemListUI` metrics, Telegram-Android `Theme.java` and `Cells/*`, and Telegram Web A SCSS. I quoted them from source knowledge and did not re-fetch them in this session. Treat exact hex values marked "(verify)" as needing one check against the source before fixing.
- `.audit/` is gitignored (added to `.gitignore`). Nothing from it should be committed.

Severity scale: **H** means it visibly reads as "not Telegram". **M** means a noticeable difference to a Telegram user. **L** means a polish issue.

## Overall verdict

**Partially native.** The kit already uses the real Telegram native controls: MainButton/SecondaryButton, BackButton, SettingsButton and HapticFeedback (`src/hooks/buttons.tsx`, `src/hooks/webapp.ts:94`). It also maps every `themeParams` key to `--tg-*` CSS variables. Inside Telegram, the colors will therefore come from the client.

But the **layout layer is one iOS-flavoured design applied to every platform**. Android differs from iOS only in corner radius and font stack (see `m_settings.png`: columns 1 and 2 are pixel-identical apart from the radius). On top of that, the fallback palettes are neither Telegram iOS nor Telegram Android. Light uses accessibility-darkened blues. Dark uses the tdesktop/Web "night blue" palette for both platforms.

## 1. Theme / default colors (fallback when not in Telegram, Storybook, SSR first paint)

| Token | Ours light | TG iOS light | TG Android light | Ours dark | TG iOS dark | TG Android dark | Sev | Fix |
|---|---|---|---|---|---|---|---|---|
| bg | #fff | #ffffff | #ffffff | #17212b | #000000 | #212d3b (verify) | H (dark) | Separate the fallback palettes by `data-platform`. |
| secondary_bg | #f2f2f7 | #efeff4 / #f2f2f7 | #f0f0f0 | #0e1621 | #1c1c1d | #151e27 (verify) | M | Same. |
| section_bg | #fff | #ffffff | #ffffff | #17212b | #1c1c1d/#2c2c2e (verify) | #212d3b | M | Same. |
| button / accent | #2362a0 | #007aff | #50a8eb (button), #1c93e3 accent (verify) | #4979ac | #3e88f7 (verify) | #5288c1 | **H** | Our blue is visibly darker and greyer than Telegram's. The darkening was done for WCAG. Keep the TG values and solve contrast in text only. |
| link | #005dc2 | #007aff | #2678b6 | #6ab3f3 | #3e88f7 | #62bcf9 | M | |
| hint | #606064 | #8e8e93 | #a8a8a8 / #999 | #8798a9 | #98989e | #7d8b99 | M | |
| section_header | #6d6d72 | #6d6d72 | #3a95d5 (blue) | #6ab3f3 | #8d8e93 | #79c4fc | **H (Android light)** | On Android the section headers are accent blue. |
| separator | #d9d9de | #c8c7cc | #e6e6e6-ish (verify) | #0e1621 | #545458 @ ~0.6 | #0f1419-ish | L | |
| destructive | #b52a22 | #ff3b30 | #cc2929 | #f16c73 | #eb5545 | #ef5b5b | M | |
| switch-on | #1d6d31 (dark green) | #34c759 | accent blue (see 4) | #34c759 | #34c759 | accent | **H** | Light #1d6d31 is far too dark compared with iOS #34c759. |

Notes:
- iOS dark is AMOLED **black + #1c1c1d cards**. The kit's dark mode is Telegram Desktop/Web K night blue (`.audit/kit/*__ios-dark.png`). Anyone opening the Storybook "iOS dark" will see a non-iOS app.
- `src/theme/apply.ts` does pass real `themeParams` when running inside Telegram, so this mostly affects the fallback (SSR first paint, browser, Storybook docs and screenshots). It is still the kit's public face.

## 2. List / Section / Cell

Screenshots: `.audit/kit/screens--settings-screen__{ios,android}-{light,dark}.png`, montage `.audit/m_settings.png`.

| Property | Ours | Telegram iOS | Telegram Android | Sev | Fix |
|---|---|---|---|---|---|
| Section shape | inset card, radius 16 (ios) / 12 (android), 16px side margin | inset grouped, radius ~10-11pt, 16pt margin | **full-width, no radius, no side margin**; sections separated by a shadow/gap (`ShadowSectionCell`) | **H** | Android: `--tnu-r-card:0` and margin 0 for `.tnu-section__body`/`.tnu-list` padding. iOS: radius 10-11. |
| Section header | 13px/500, UPPERCASE, #6d6d72 | 13pt regular uppercase, #6d6d72. Newer iOS builds use sentence case at ~13pt | **sentence case, 15-16sp medium, accent blue**, inside the white section (`HeaderCell`) | **H (android)** | Per-platform header styles. |
| Footer | 13px hint | 13pt hint | 14sp hint on a gray `TextInfoPrivacyCell` | L | |
| Cell min height | 52px (72 with avatar) | 44pt (single line), ~60 with subtitle | 48-50dp (`TextCell` 50dp, `TextCheckCell` 50dp) | M | iOS 44, Android 50. |
| Title font | 17px on both | 17pt SF regular | **16sp Roboto** regular | M | Android 16px. |
| Line-height | 1.3 | ~22pt for 17 | ~20sp | L | |
| Separator | 1px @0.7 opacity, inset 16 (72 with icon) | 0.33pt (hairline), inset 16 / ~59 with icon | 1px, inset 21dp (~71 with icon) | M | Use 0.5px (`transform: scaleY(.5)`) on iOS; Android insets. |
| Icon tile | 28px square, rounded, solid color | 29-30pt rounded-square colored tile, radius 7 | **no tile**: a plain monochrome 24dp icon in gray (#737373) at 21dp from the left | **H (android)** | Android: plain gray outline icons. |
| Chevron | shown, opacity .7 | chevron, #c7c7cc | **no chevron** on Android | M | Hide the chevron on Android. |
| Pressed state | hint 14% fill | #d9d9d9 flash highlight | ripple | L | Android ripple is optional; acceptable as-is. |

## 3. Buttons

| Property | Ours | Telegram iOS | Telegram Android | Sev | Fix |
|---|---|---|---|---|---|
| Primary in-content button | 44-52px, radius 14 (ios) / 12 (android), 600 weight, press scales to .97 | MainButton-like: 50pt, radius ~10-12, 17pt semibold | MainButton: 48dp, radius ~6-8dp, 14-15sp **medium (500)**, no uppercase in new versions | M | Android radius 8, weight 500, height 48. |
| Bottom CTA | Uses native `MainButton` in Paywall/Onboarding (`flows.tsx:50,74`) | native | native | OK | |
| Tinted/plain | 14% accent fill | Telegram uses plain text buttons; tinted capsules are newer-iOS style | text buttons in accent, uppercase on old builds | L | |
| Press feedback | scale + opacity | opacity/highlight only, no scale | ripple, no scale | L | Drop the scale on Android. |

## 4. Switch / Checkbox / Radio

| Control | Ours | Telegram iOS | Telegram Android | Sev | Fix |
|---|---|---|---|---|---|
| Switch | iOS 51x31 pill, green (#1d6d31 light / #34c759 dark), on both platforms | 51x31 UISwitch, **#34c759** on (Telegram's iOS theme uses its accent in some themes) | **Material-style `Switch`: thin track ~37x14dp, thumb 20dp, accent blue (`switchTrackChecked`)** | **H (android), M (ios light color)** | Android-specific switch; iOS on-color #34c759. |
| Checkbox | 24px rounded square, radius 7, button-color fill | round checkmark circle (22pt) | `CheckBox2`: round (selection) or square radius 4 for settings, accent | M | iOS circle; Android radius ~3-4. |
| Radio | circle with check | checkmark at the trailing side of the row (no radio circle) | `RadioButton` ring 20dp, accent | M | iOS: trailing checkmark pattern. |

## 5. Segmented control / Tabs / TabBar

| Comp | Ours | Telegram | Sev | Fix |
|---|---|---|---|---|
| SegmentedControl | iOS pill, radius 10/8 | iOS: same idea (UISegmentedControl style). Android Telegram does not use segmented controls; it uses tabs | M (android) | Render Tabs on Android. |
| Tabs | 44px, 2.5px underline, 500 weight | Android/Web A: underline ~3px with **rounded top corners**, 14-15sp medium; iOS uses segmented/pill selectors | L | |
| TabBar | blurred bar, 11px labels | iOS tab bar: 10pt labels, 49pt high; Android Telegram has no bottom tab bar (drawer) | L | Document it as iOS-pattern. |

## 6. Header / Back / Settings

| Item | Ours | Telegram | Sev |
|---|---|---|---|
| BackButton / SettingsButton | Native through hooks (`buttons.tsx:6,20`) | native | OK |
| In-content header | none drawn; uses `header_color` sync (`syncBars`) | OK | OK |

## 7. Bottom sheet

Screenshot: `.audit/kit/screens--sheets-screen__ios-light.png`.

| Property | Ours | Telegram iOS | Telegram Android | Sev | Fix |
|---|---|---|---|---|---|
| Top radius | 20 | ~10-14 (`ActionSheet` 14, page sheets 10) | 12-16dp (`BottomSheet` with rounded top in new versions) | L | iOS 14 / Android 12. |
| Handle | 36x5, fill-strong | 36x5 | Android sheets: **no handle** in most cases | L | Hide it on Android. |
| Title | 20px/700 centered | 17pt semibold centered | 20sp medium, **left-aligned** | M | |
| Backdrop | rgba(0,0,0,.45) | ~.4 | .5 | L | |
| Motion | .3s cubic-bezier(.2,.8,.2,1) | spring ~0.4-0.5s | ~250ms decelerate (`CubicBezierInterpolator.EASE_OUT_QUINT`) | L | |

## 8. Modal / ActionSheet vs native popups

| Item | Ours | Telegram native | Sev | Fix |
|---|---|---|---|---|
| `Modal` | custom centered card, radius 20, 19px/700 title | `WebApp.showPopup` / `showConfirm` / `showAlert` give a real UIAlertController (iOS, radius 14, 17pt semibold title, horizontal hairline buttons) or AlertDialog (Android, radius ~10dp, left-aligned title, right-aligned text buttons) | **H** | Simple confirm/alert usage should go through the existing `usePopup` (`hooks/device.ts:93`), and the docs should say so. `Modal` should be custom-content only. Its look is neither iOS alert nor Android dialog (stacked full buttons, centered body on Android). |
| `ActionSheet` | iOS-style stacked sheet with a separate Cancel block, on both platforms | iOS: matches (radius 14, 20pt items, 57pt rows). Android: Telegram's `BottomSheet` list with **left-aligned items, icon + 16sp text, 48dp rows**, no Cancel block | **H (android)** | Android variant; or use `showPopup` with buttons (max 3) where suitable. |

## 9. Toast

| Ours | Telegram | Sev | Fix |
|---|---|---|---|
| Dark pill (#1c1c1e, radius 22) at the **top**, 15px | Telegram "UndoView"/`BulletinFactory`: **bottom**-anchored, dark translucent rect, radius ~10 (iOS) / 6-8dp (Android), 14-15 text, often with a Lottie icon and an action button | M | Bottom placement above the MainButton area, smaller radius. |

## 10. Chat bubbles

Screenshots: `.audit/kit/screens--chat-screen__*.png`, montage `.audit/m_chat.png`.

| Property | Ours | Telegram iOS | Telegram Android | Telegram Web A | Sev | Fix |
|---|---|---|---|---|---|---|
| Outgoing bubble color | `--tg-button` (solid blue, white text) | **#effedd-ish light green (Day Classic) or #e1ffc7**, dark text; Night #313131/#3e88f7-tinted | #effedd light green, dark text; dark #2b5278 | #eeffde light / purple-blue in dark | **H** | Out bubble: light-green tint (or `color-mix(accent 15%, bg)`) with text color; never button blue with white text. |
| Incoming | section_bg, white | white / #1f1f1f | white / #182533 | white / #212121 | OK | |
| Tail | only a reduced corner (5px) | real curved **tail** on the last message in a group | real tail | SVG tail | **H** | Add an SVG tail (Web A has `svg.svg-appendix`). |
| Radius | 18 (ios) / 16 (android) | ~17-18 big, 6-8 small for grouped corners | 18dp big / 6dp grouped | 15/6 | M | Grouped corner radius. |
| Text | 16px / 1.32 | 17pt | 16sp | 16px | L | iOS 17. |
| Time/status | floated meta 11px, .65 opacity, checks in bubble text color | 11-12pt, checks **green** (#4fae4e-ish) on light green bubbles | 12sp, checks green/accent | same | M | Follows the bubble color fix. |
| Spacing | 3px gap | 2pt within a group, ~8 between groups | same | | L | |
| Date pill | 13px, hint fill | 13-14pt **semibold white text on a translucent dark pill** over wallpaper | same | same | M | |
| Background | flat secondary_bg | **chat wallpaper pattern** (doodles/gradient) | wallpaper | wallpaper | M | Optional wallpaper slot. |

## 11. Composer and voice recording

Screenshots: `.audit/kit/gestures--voice-record__*.png`, `.audit/kit/screens--chat-screen__*.png`.

| Property | Ours | Telegram iOS | Telegram Android | Sev | Fix |
|---|---|---|---|---|---|
| Bar | bottom_bar_bg, 1px top border | translucent blurred bar, hairline | solid bar, shadow, **no inner pill** | M | |
| Input | pill, radius 20, **1.5px border that turns accent on focus** | pill radius ~17-18, hairline border, **no accent focus ring** | **no outline at all**: flat field, emoji button inside left | **H** | Remove the focus color ring; Android flat field. |
| Left/right buttons | attach (paperclip) left, mic right | attach left, mic/send right | **emoji left inside the field, attach + mic right** | M (android) | |
| Send button | filled 40px circle | blue circle with an up-arrow (iOS) | **plain blue paper-plane icon, no circle** | M (android) | |
| Recording | red blinking dot, timer, "Slide to cancel", lock hint; mic scales 1.5x | big blue circle (~2.2x) under the finger, **lock pill above it with an animated padlock and arrow**, "< Slide to cancel" centered, red dot + timer at the left | same concept, Material visuals | M | Bigger live circle, a real lock pill animation. The concept already exists (chat.tsx 79-126). |
| Voice message | 40px button, waveform bars | 44pt play button, waveform with rounded bars, duration + **dot for unlistened** | similar, 44dp | L | |

## 12. Typography

| Item | Ours | Telegram | Sev |
|---|---|---|---|
| Font stack | iOS `-apple-system,"SF Pro Text"`; Android `Roboto`; default `system-ui, Segoe UI` | SF Pro / Roboto (Web A uses Roboto + system) | OK |
| Base size | 16px everywhere, list title 17 on both | iOS body 17pt, Android 16sp | M (see 2) |
| Weights | 600/700 heavy headings (placeholders 22/700, paywall 28/800, onboarding 30/800) | iOS large titles 20-24 semibold; Android titles 20sp **medium 500**; 800 weight is never used | M | Cap Android at 500 and iOS at 600-700. |

## 13. Icons, motion, haptics

| Item | Ours | Telegram | Sev | Fix |
|---|---|---|---|---|
| Icons | single custom stroke set (`icons.tsx`), same on both platforms | iOS: SF-like ~1.66 stroke; Android: Telegram's own outline set, 24dp, ~1.8-2 stroke | L | |
| Easing | one `cubic-bezier(.2,.8,.2,1)`, 120-350ms | iOS springs; Android `EASE_OUT_QUINT` / 200-250ms | L | |
| Haptics | native `HapticFeedback` mapped well: selection on toggles/tabs, impact on taps, notification on results (`webapp.ts:94`) | matches the Telegram API | OK. Minor: `haptic('light')` on every Cell tap (`primitives.tsx:62`) is more than Telegram does; iOS Settings rows give no haptic. | L |
| reduced-motion | respected | n/a | OK |

## 14. Native-vs-reimplemented summary

| Native capability | Kit | Verdict |
|---|---|---|
| MainButton / SecondaryButton | hooks + `<MainButton/>` (native) | good |
| BackButton / SettingsButton | native hooks | good |
| showPopup / showConfirm / showAlert | `usePopup` exists, **but `Modal` and `ActionSheet` are custom and are what stories showcase** | **reimplemented**: flag in the docs, prefer native |
| HapticFeedback | native | good |
| Bottom sheet | custom (no native equivalent) | acceptable |
| Toast | custom (no native equivalent) | acceptable, but the style differs |
| In-content `Button` filled/stretched | custom primary CTA still offered | risk of duplicating MainButton. Docs should steer bottom CTAs to MainButton |

## Priority fix list

1. Per-platform fallback palettes: iOS light (#007aff), iOS dark (black/#1c1c1d), Android light/dark (`Theme.java` defaults). Stop using night-blue for iOS dark and #2362a0 for buttons.
2. Android list style: full-width sections, blue sentence-case headers, plain gray icons, no chevrons, 16sp titles, 50dp rows.
3. Android switch (Material, accent) and iOS switch #34c759 in light mode.
4. Chat: outgoing bubble tint plus a real SVG tail, green read checks, grouped radii.
5. Composer: drop the accent focus border; Android flat field + paper-plane send.
6. Modal/ActionSheet: steer to `showPopup`/`showConfirm`; add an Android ActionSheet variant.
7. Toast at the bottom, smaller radius.
8. Recapture with a logged-in Telegram Web A session (or device screenshots) to confirm the "(verify)" values pixel-for-pixel.

---

# Resolution and verified values

All "(verify)" values were re-fetched from GitHub source on 2026-12-09 (default branch `master` of each repo; line numbers refer to that HEAD). The full table with file and line per value is below ("Source values"). Where the source differed from the audit's recollection, the source won:

- iOS default accent is `#0088ff` (not `#007aff`), switch on `#35c759` day / `#67ce67` night, night list `#000` with rows `#1c1c1d`, inset-group radius 11.
- Android defaults come from `ThemeColors.java`, not `Theme.java`: accent `#229af0`, blue header/text `#298acf`, gray `#f1f1f3`, divider `#d9d9d9`, outgoing bubble `#efffde`. `key_windowBackgroundWhiteGrayIcon` is `#1a1d21` (near-black), so Android list icons are plain dark/neutral outline icons, not `#737373`. Cells: 50dp rows, 16sp text, header 14sp, switch 31dp wide with a 20dp thumb on a 14dp track.
- Android dark uses `night.attheme` (neutral): white `#181819`, gray `#000`, header `#6cb6f8`, out bubble `#366caf`. Keys missing there (BlueButton, GrayIcon) are derived from `switchTrackChecked` / the hint color; that is recorded in `src/styles.css`.
- Web A palette (`themes.json`): primary `#3390ec` light / `#8774e1` dark, own bubble `#e1ffc7` / `#766ac8`. The fallback for `web` and `tdesktop` follows it.
- iOS light bubbles: the newest default theme draws a blue gradient; the kit uses the Day Classic light green `#e1ffc7` (check `#19c700`) as requested. iOS dark outgoing is the accent `#3e88f7` (derived from the verified accent of the default dark theme).
- Not found in source (decided, not guessed): iOS icon tile 29/30 radius 7 (icon is supplied by the caller; kit uses 29/7), Android 21dp paddings (kit uses 21/71 insets), Web A composer height/radius.

## Status of findings

| Finding | Status |
|---|---|
| 1 Fallback palettes per platform, accent not darkened | Fixed (`src/styles.css` head). `ensureContrast` is now opt-in, default off |
| 2 List/Section/Cell (Android full-width, blue headers, plain icons, no chevrons, 16sp/50dp; iOS radius 11, 44pt, hairline) | Fixed; `CellIcon` added |
| 3 Buttons (radii, weights, no scale press) | Fixed |
| 4 Switch / checkbox / radio per platform | Fixed (Material switch, iOS round check, trailing-checkmark radio, Android ring radio) |
| 5 Segmented/Tabs | Fixed: Android renders tabs style, tabs get a 3px rounded-top indicator; TabBar documented as iOS pattern |
| 7 Bottom sheet radius/handle/title/backdrop/motion | Fixed per platform |
| 8 Modal/ActionSheet | Fixed: stories and README promote `usePopup`; `Modal`/`ActionSheet` restyled per platform as fallbacks; `usePopup().show` added |
| 9 Toast | Fixed: bottom, smaller radius |
| 10 Bubbles (colors, tails, grouped radii, meta, date pill, wallpaper) | Fixed; own CSS wallpaper pattern, no Telegram asset |
| 11 Composer / voice record | Fixed: no focus ring, Android layout, paper-plane, lock pill with padlock animation, live mic scale and follow |
| 12 Typography weights | Fixed via `--tnu-w-strong` / `--tnu-w-display` (Android capped at 500) |
| 13 Icons, motion, haptics | Android easing `cubic-bezier(.23,1,.32,1)` 250ms applied to sheets; icon set stays a single own set (documented difference) |
| 8-priority "recapture with logged-in Web A" | Not possible without a session; replaced by source verification and side-by-side montages |

## Telegram-default contrast exceptions

Telegram's own defaults miss WCAG AA in places (white on `#0088ff` 3.6:1, on `#229af0` 2.9:1; hint greys 3.3:1; bubble time stamps). The palette is not altered; `tests/a11y.spec.ts` excludes those exact selectors from the `color-contrast` rule only, with a comment, and runs every other axe rule on them. Result: 0 axe violations for all stories on ios/android x light/dark.

# Source values
Raw: raw.githubusercontent.com. Line numbers = line in file at fetched master HEAD. NOT FOUND is marked explicitly.

## 1. Telegram-iOS (TelegramMessenger/Telegram-iOS, branch master)
| value | hex/number | repo | file path | line |
|---|---|---|---|---|
| DAY default accent (defaultDayAccentColor) | 0x0088ff | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 56 |
| DAY list blocksBackgroundColor (grouped bg) | 0xefeff4 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 473 |
| DAY list plainBackgroundColor | 0xffffff | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 475 |
| DAY itemBlocksBackgroundColor (row bg) | 0xffffff | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 484 |
| DAY itemBlocksSeparatorColor / itemPlainSeparatorColor | 0xc8c7cc | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 487 |
| DAY itemHighlightedBackgroundColor | 0xe5e5ea | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 486 |
| DAY itemPrimaryTextColor | 0x000000 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 477 |
| DAY itemSecondaryTextColor | 0x8e8e93 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 478 |
| DAY itemDestructiveColor | 0xff3b30 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 482 |
| DAY sectionHeaderTextColor | 0x6d6d72 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 490 |
| DAY freeTextColor (footer) | 0x6d6d72 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 491 |
| DAY disclosureArrowColor | 0xbab9be | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 489 |
| DAY switch frameColor / handleColor / contentColor | 0xe9e9ea / 0xffffff / 0x35c759 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 465 |
| DAY nav bar blurredBackgroundColor | 0xf2f2f2 alpha 0.9 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 419 |
| DAY nav bar opaqueBackgroundColor | 0xf7f7f7 mixed white 0.14 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 420 |
| DAY nav bar separatorColor | 0xc8c7cc | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 421 |
| DAY nav secondaryTextColor | 0x787878 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 416 |
| DAY CLASSIC incoming bubble fill (message, non-day) | 0xffffff | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 591 |
| DAY CLASSIC outgoing bubble fill | 0xe1ffc7 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 646 |
| DAY CLASSIC outgoing secondaryText (time) | 0x008c09 alpha 0.8 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 679 |
| DAY CLASSIC incoming secondaryText (time) | 0x77828C | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 624 |
| DAY CLASSIC outgoing check (messageDay? no: message) | 0x19c700 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 737 |
| DAY CLASSIC outgoing accentTextColor | 0x00a700 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 684 |
| DAY (new default 'day' variant) incoming bubble fill | 0xffffff (stroke 0xffffff) | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 755 |
| DAY (new default) incoming second fill | 0xf1f1f4 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 771 |
| DAY (new default) outgoing bubble gradient fill | 0x57b2e0 -> 0x0088ff | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 813 |
| DAY (new default) outgoing primaryText / secondaryText | 0xffffff / 0xffffff alpha 0.65 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 846 |
| DAY (new default) incoming primary / secondary text | 0x000000 / 0x525252 alpha 0.6 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 788 |
| DAY (new default) outgoingCheckColor | 0xffffff | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 904 |
| DAY service/date pill fill (day, default wallpaper) | 0xffffff alpha 0.8; text 0x8d8e93 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 926 |
| DAY service/date pill (classic) fill | 0x939fab alpha 0.5; text 0xffffff | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 918 |
| DAY inputPanel panelBackgroundColor | = nav blurredBackground 0xf2f2f2 a0.9 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 941 |
| DAY inputPanel panelBackgroundColorNoWallpaper | 0xffffff | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 942 |
| DAY inputPanel panelSeparatorColor | 0xbec2c6 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 943 |
| DAY inputPanel inputBackgroundColor | white alpha 0.8 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 948 |
| DAY inputPanel inputStrokeColor | 0x000000 alpha 0.1 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 949 |
| DAY inputPanel inputPlaceholderColor | 0x000000 alpha 0.4 | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 950 |
| DAY historyNavigation fill/stroke | 0xf7f7f7 / 0xc8c7cc | iOS | submodules/TelegramPresentationData/Sources/DefaultDayPresentationTheme.swift | 999 |
| NIGHT accent (defaultDarkColorPresentationTheme) | 0x3e88f7 | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 7 |
| NIGHT list blocksBackgroundColor | 0x000000 | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 417 |
| NIGHT list plainBackgroundColor | 0x000000 | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 419 |
| NIGHT itemBlocksBackgroundColor | 0x1c1c1d | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 428 |
| NIGHT itemSecondaryTextColor | 0x98989e | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 422 |
| NIGHT itemDestructiveColor | 0xeb5545 | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 426 |
| NIGHT itemHighlightedBackgroundColor | 0x313135 | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 430 |
| NIGHT itemBlocksSeparatorColor | 0x545458 alpha 0.55 | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 431 |
| NIGHT sectionHeaderTextColor | 0x8d8e93 | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 434 |
| NIGHT switch frame / handle / content | 0x39393d / 0x121212 / 0x67ce67 | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 409 |
| NIGHT nav bar blurredBackgroundColor | 0x1d1d1d alpha 0.9 | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 349 |
| NIGHT incoming bubble fill | 0x1D1D1D (alpha incomingBubbleAlpha) | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 530 |
| NIGHT outgoing bubble gradient | 0x61BCF9 -> 0x0088ff | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 568 |
| NIGHT bubble text primary / secondary | 0xffffff / 0xffffff alpha 0.5 | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 562 |
| NIGHT outgoingCheckColor | 0xffffff | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 637 |
| NIGHT service/date pill fill | 0x1f1f1f alpha 1.0 | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 652 |
| NIGHT inputPanel inputBackgroundColor | white 0xffffff a0.14 over black, alpha 0.95 | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 673 |
| NIGHT inputPanel inputStrokeColor | 0xffffff alpha 0.1 | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 674 |
| NIGHT inputPanel panelBackgroundColor | = nav blurredBackground 0x1d1d1d a0.9 | iOS | submodules/TelegramPresentationData/Sources/DefaultDarkPresentationTheme.swift | 666 |
| NIGHT: inputPanel panelSeparator, tabs, etc. | NOT RECORDED | iOS | - | - |

NOTE: iOS 'Night' above = DefaultDarkPresentationTheme (Night). DefaultDarkTintedPresentationTheme (Night Blue) fetched but not tabulated.

### iOS ItemListUI metrics
| value | number | repo | file path | line |
|---|---|---|---|---|
| Switch row height (blocks and plain) | 44.0 | iOS | submodules/ItemListUI/Sources/Items/ItemListSwitchItem.swift | 319 |
| Disclosure row min height | max(height, 40.0 + verticalInset*2) (verticalInset not tabulated) | iOS | submodules/ItemListUI/Sources/Items/ItemListDisclosureItem.swift | 559 |
| Left inset (text), no icon | 16.0 + params.leftInset | iOS | .../ItemListSwitchItem.swift | 341 |
| Left inset with icon: switch +43, disclosure +43 (+49 noInsets), +46 other | 59 (16+43) / 62 (16+46) | iOS | .../ItemListSwitchItem.swift :343; ItemListDisclosureItem.swift | 343; 423 |
| Switch right margin | 15.0 (UISwitch native size) | iOS | .../ItemListSwitchItem.swift | 561 |
| Inset grouped corner radius | 11.0 (glass variant 26.0) | iOS | submodules/TelegramPresentationData/Sources/Resources/PresentationResourcesItemList.swift | 391 |
| Rounded blocks only when width >= | 320.0 | iOS | submodules/ItemListUI/Sources/ItemListItem.swift | 133 |
| Base item font size (regular) | 17.0 | iOS | submodules/ItemListUI/Sources/ItemListItem.swift | 184 |
| Header font size | floor(base*13/17) = 13 | iOS | submodules/ItemListUI/Sources/ItemListItem.swift | 172 |
| Detail (secondary text) font | floor(base*15/17)=15 (disclosure); switch subtitle base*14/17=14 | iOS | ItemListDisclosureItem.swift / ItemListSwitchItem.swift | 470; 298 |
| Section header: left 15.0, top inset 24 (first) / 28 (other section), height = text height+13 | 15/24/28/13 | iOS | submodules/ItemListUI/Sources/Items/ItemListSectionHeaderItem.swift | 180; 231 |
| Grouped top gap before first section | 24.0 (rounded) / 35.0 (non-rounded) | iOS | submodules/ItemListUI/Sources/ItemListItem.swift | 106 |
| Separator thickness | UIScreenPixel (1px device) | iOS | .../ItemListSwitchItem.swift | 291 |
| Icon tile 29/30, radius 7 | NOT FOUND in ItemListUI sources fetched (icon is image supplied by caller; icon centered in leftInset-16 column) | iOS | - | - |
| ItemListUI.swift | FILE DOES NOT EXIST at that path (404) | iOS | - | - |

## 2. Android (DrKLO/Telegram, branch master)
Default (Android 'Default') colors: TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java createDefaultColors(). Theme.java holds only key ids/fallbacks. Dark/night in assets *.attheme (signed ARGB ints converted to hex).

| value | hex/number | repo | file path | line |
|---|---|---|---|---|
| TELEGRAM_COLOR (accent) | 0xFF229AF0 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 14 |
| TELEGRAM_COLOR_TEXT (blue text/header) | 0xFF298ACF | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 15 |
| DEFAULT_BLACK_TEXT | 0xFF1A1D21 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 16 |
| DEFAULT key_windowBackgroundWhite | 0xffffffff | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 79 |
| DEFAULT key_windowBackgroundGray | 0xffF1F1F3 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 133 |
| DEFAULT key_windowBackgroundWhiteBlueHeader | TELEGRAM_COLOR_TEXT = 0xFF298ACF | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 112 |
| DEFAULT key_windowBackgroundWhiteBlackText | DEFAULT_BLACK_TEXT 0xFF1A1D21 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 107 |
| DEFAULT key_windowBackgroundWhiteGrayText2 | 0xff82868a | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 100 |
| DEFAULT key_windowBackgroundWhiteBlueText4 | 0xff1c93e3 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 88 |
| DEFAULT key_windowBackgroundWhiteBlueButton | 0xff1e88d3 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 92 |
| DEFAULT key_windowBackgroundWhiteValueText | TELEGRAM_COLOR_TEXT 0xFF298ACF | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 109 |
| DEFAULT key_windowBackgroundWhiteGrayIcon | 0xff1a1d21 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 84 |
| DEFAULT key_text_RedRegular | 0xffcc2929 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 96 |
| DEFAULT key_chat_outBubble | 0xffefffde | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 353 |
| DEFAULT key_chat_inBubble | 0xffffffff | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 307 |
| DEFAULT key_chat_messageTextOut | 0xff000000 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 362 |
| DEFAULT key_chat_messageTextIn | 0xff000000 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 361 |
| DEFAULT key_chat_outSentCheck | 0xff5db050 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 369 |
| DEFAULT key_chat_inTimeText | 0xffa1aab3 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 444 |
| DEFAULT key_chat_outTimeText | 0xff70b15c | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 446 |
| DEFAULT key_switchTrack | 0xffa6adb3 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 115 |
| DEFAULT key_switchTrackChecked | TELEGRAM_COLOR 0xFF229AF0 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 116 |
| DEFAULT key_switchTrackBlue | 0xff78828A | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 117 |
| DEFAULT key_switchTrackBlueChecked | 0xff1079C4 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 118 |
| DEFAULT key_switchTrackBlueThumb | 0xffffffff | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 119 |
| DEFAULT key_switchTrackBlueThumbChecked | 0xffffffff | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 120 |
| DEFAULT key_divider | 0xffd9d9d9 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 136 |
| DEFAULT key_chat_messagePanelBackground | 0xffffffff | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 532 |
| DEFAULT key_chat_messagePanelHint | 0xff858a84 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 534 |
| DEFAULT key_chat_messagePanelText | 0xff000000 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 533 |
| DEFAULT key_actionBarDefault | 0xffffffff | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 192 |
| DEFAULT key_dialogTextBlue | 0xff2f8cc9 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 29 |
| DEFAULT key_dialogTextBlue2 | 0xff3a95d5 | Android | TMessagesProj/src/main/java/org/telegram/ui/ActionBar/ThemeColors.java | 30 |

### Android night/dark attheme (signed int -> ARGB hex). Files: TMessagesProj/src/main/assets/{night,darkblue,day}.attheme; line numbers = grep -n in raw file
| theme | key | ARGB hex | file | line |
|---|---|---|---|---|
| darkblue | dialogTextBlue | FF64B5EF | TMessagesProj/src/main/assets/darkblue.attheme | 15 |
| darkblue | switchTrack | FF5D7484 | TMessagesProj/src/main/assets/darkblue.attheme | 33 |
| darkblue | switchTrackBlueThumb | FF1D2733 | TMessagesProj/src/main/assets/darkblue.attheme | 39 |
| darkblue | chat_messagePanelHint | 6EDBEFFF | TMessagesProj/src/main/assets/darkblue.attheme | 63 |
| darkblue | windowBackgroundGray | FF151E27 | TMessagesProj/src/main/assets/darkblue.attheme | 64 |
| darkblue | chat_inBubble | FF232E3B | TMessagesProj/src/main/assets/darkblue.attheme | 86 |
| darkblue | windowBackgroundWhiteBlackText | FFFFFFFF | TMessagesProj/src/main/assets/darkblue.attheme | 89 |
| darkblue | windowBackgroundWhiteBlueHeader | FF79C4FC | TMessagesProj/src/main/assets/darkblue.attheme | 95 |
| darkblue | switchTrackBlueChecked | FF80D5FF | TMessagesProj/src/main/assets/darkblue.attheme | 99 |
| darkblue | divider | 95000000 | TMessagesProj/src/main/assets/darkblue.attheme | 102 |
| darkblue | chat_outSentCheck | FF87C7FF | TMessagesProj/src/main/assets/darkblue.attheme | 110 |
| darkblue | text_RedRegular | FFEE686F | TMessagesProj/src/main/assets/darkblue.attheme | 146 |
| darkblue | chat_messageTextOut | FFFAFAFA | TMessagesProj/src/main/assets/darkblue.attheme | 148 |
| darkblue | windowBackgroundWhite | FF1D2733 | TMessagesProj/src/main/assets/darkblue.attheme | 226 |
| darkblue | switchTrackBlue | FF58626E | TMessagesProj/src/main/assets/darkblue.attheme | 327 |
| darkblue | actionBarDefault | FF242D39 | TMessagesProj/src/main/assets/darkblue.attheme | 347 |
| darkblue | switchTrackChecked | FF61A3D7 | TMessagesProj/src/main/assets/darkblue.attheme | 391 |
| darkblue | chat_outTimeText | FF8FBCDF | TMessagesProj/src/main/assets/darkblue.attheme | 398 |
| darkblue | chat_outBubble | FF3E618A | TMessagesProj/src/main/assets/darkblue.attheme | 399 |
| darkblue | windowBackgroundWhiteBlueText4 | FF64B5EF | TMessagesProj/src/main/assets/darkblue.attheme | 421 |
| darkblue | windowBackgroundWhiteGrayText2 | 6FF1FDFF | TMessagesProj/src/main/assets/darkblue.attheme | 445 |
| darkblue | chat_inTimeText | D98091A0 | TMessagesProj/src/main/assets/darkblue.attheme | 452 |
| darkblue | chat_messagePanelBackground | FF212D3B | TMessagesProj/src/main/assets/darkblue.attheme | 457 |
| darkblue | chat_messageTextIn | FFFAFAFA | TMessagesProj/src/main/assets/darkblue.attheme | 479 |
| night | dialogTextBlue | FF64B5EF | TMessagesProj/src/main/assets/night.attheme | 14 |
| night | switchTrack | FF606060 | TMessagesProj/src/main/assets/night.attheme | 31 |
| night | switchTrackBlueThumb | FF1E1E20 | TMessagesProj/src/main/assets/night.attheme | 36 |
| night | chat_messagePanelHint | 64FFFFFF | TMessagesProj/src/main/assets/night.attheme | 60 |
| night | windowBackgroundGray | FF000000 | TMessagesProj/src/main/assets/night.attheme | 61 |
| night | chat_inBubble | FF1F2123 | TMessagesProj/src/main/assets/night.attheme | 84 |
| night | windowBackgroundWhiteBlackText | FFFFFFFF | TMessagesProj/src/main/assets/night.attheme | 88 |
| night | windowBackgroundWhiteBlueHeader | FF6CB6F8 | TMessagesProj/src/main/assets/night.attheme | 93 |
| night | switchTrackBlueChecked | FF77D1FF | TMessagesProj/src/main/assets/night.attheme | 97 |
| night | divider | FF000000 | TMessagesProj/src/main/assets/night.attheme | 101 |
| night | chat_outSentCheck | E1C9F0FF | TMessagesProj/src/main/assets/night.attheme | 109 |
| night | text_RedRegular | FFEE686F | TMessagesProj/src/main/assets/night.attheme | 145 |
| night | chat_messageTextOut | FFFAFAFA | TMessagesProj/src/main/assets/night.attheme | 148 |
| night | windowBackgroundWhite | FF181819 | TMessagesProj/src/main/assets/night.attheme | 235 |
| night | switchTrackBlue | FF68686A | TMessagesProj/src/main/assets/night.attheme | 341 |
| night | actionBarDefault | FF232326 | TMessagesProj/src/main/assets/night.attheme | 361 |
| night | switchTrackChecked | FF459CE3 | TMessagesProj/src/main/assets/night.attheme | 407 |
| night | chat_outTimeText | FF94D3F6 | TMessagesProj/src/main/assets/night.attheme | 414 |
| night | chat_outBubble | FF366CAF | TMessagesProj/src/main/assets/night.attheme | 415 |
| night | windowBackgroundWhiteBlueText4 | FF64B5EF | TMessagesProj/src/main/assets/night.attheme | 438 |
| night | windowBackgroundWhiteGrayText2 | 6EFDFDFF | TMessagesProj/src/main/assets/night.attheme | 464 |
| night | chat_inTimeText | FF7D7F81 | TMessagesProj/src/main/assets/night.attheme | 471 |
| night | chat_messagePanelBackground | FF1E1E1F | TMessagesProj/src/main/assets/night.attheme | 477 |
| night | chat_messageTextIn | FFFAFAFA | TMessagesProj/src/main/assets/night.attheme | 500 |
| day | dialogTextBlue | FF1F8DD6 | TMessagesProj/src/main/assets/day.attheme | 4 |
| day | chat_inBubble | FFF0F0F0 | TMessagesProj/src/main/assets/day.attheme | 44 |
| day | windowBackgroundWhiteBlackText | FF333333 | TMessagesProj/src/main/assets/day.attheme | 49 |
| day | windowBackgroundWhiteBlueHeader | FF298ACF | TMessagesProj/src/main/assets/day.attheme | 55 |
| day | switchTrackBlueChecked | FF0084CB | TMessagesProj/src/main/assets/day.attheme | 57 |
| day | divider | FFE6E6E6 | TMessagesProj/src/main/assets/day.attheme | 59 |
| day | chat_outSentCheck | F5FFFFFF | TMessagesProj/src/main/assets/day.attheme | 63 |
| day | chat_messageTextOut | FFFFFFFF | TMessagesProj/src/main/assets/day.attheme | 90 |
| day | windowBackgroundWhiteBlueButton | FF2090EA | TMessagesProj/src/main/assets/day.attheme | 202 |
| day | actionBarDefault | FFFFFFFF | TMessagesProj/src/main/assets/day.attheme | 213 |
| day | switchTrackChecked | FF229AF0 | TMessagesProj/src/main/assets/day.attheme | 246 |
| day | chat_outTimeText | FFC7E6FF | TMessagesProj/src/main/assets/day.attheme | 250 |
| day | chat_outBubble | FF2D7ED5 | TMessagesProj/src/main/assets/day.attheme | 251 |
| day | windowBackgroundWhiteBlueText4 | FF3E96E8 | TMessagesProj/src/main/assets/day.attheme | 265 |
| day | chat_inTimeText | FF939599 | TMessagesProj/src/main/assets/day.attheme | 282 |

Note: night.attheme = 'Night' (neutral dark); darkblue.attheme = 'Dark Blue'; day.attheme = 'Day' (Blue) override. Missing key in file => falls back to default (e.g. night windowBackgroundWhiteBlueButton NOT in file). Android Day outgoing bubble = 0xFF2D7ED5 (blue, new default Day) vs ThemeColors default 0xffefffde (classic green).

### Android cell metrics
| value | number | repo | file path | line |
|---|---|---|---|---|
| TextSettingsCell height | dp(50) (+1 if divider) | Android | TMessagesProj/src/main/java/org/telegram/ui/Cells/TextSettingsCell.java | 124 |
| TextSettingsCell text size | 16sp | Android | TMessagesProj/src/main/java/org/telegram/ui/Cells/TextSettingsCell.java | 83 |
| TextCell heightDp | 50 | Android | TMessagesProj/src/main/java/org/telegram/ui/Cells/TextCell.java | 66 |
| TextCell text size / subtitle / value | 16 / 13 / 16 | Android | TMessagesProj/src/main/java/org/telegram/ui/Cells/TextCell.java | 102, 109 |
| TextCell leftPadding param: text offset dp(71+leftPadding) | 71 (text start when icon) | Android | TMessagesProj/src/main/java/org/telegram/ui/Cells/TextCell.java | 197 |
| TextCheckCell text size / value size | 16 / 13 | Android | TMessagesProj/src/main/java/org/telegram/ui/Cells/TextCheckCell.java | 106, 116 |
| TextCheckCell height | dp(64) if value text visible else field 'height' (default value NOT confirmed) | Android | TMessagesProj/src/main/java/org/telegram/ui/Cells/TextCheckCell.java | 153 |
| TextCheckCell divider inset | dp(20) (non-padding variant) | Android | TMessagesProj/src/main/java/org/telegram/ui/Cells/TextCheckCell.java | 406 |
| HeaderCell text size | 14sp; default height 40, topMargin 7 | Android | TMessagesProj/src/main/java/org/telegram/ui/Cells/HeaderCell.java | 95, 45 |
| HeaderCell horizontal padding | caller-supplied 'padding' (commonly 21; not verified in this file) | Android | TMessagesProj/src/main/java/org/telegram/ui/Cells/HeaderCell.java | 92 |
| HeaderCell color key | key_windowBackgroundWhiteBlueHeader | Android | TMessagesProj/src/main/java/org/telegram/ui/Cells/HeaderCell.java | 58 |
| ShadowSectionCell default size | NOT FOUND (size param from ctor; default value not read) | Android | TMessagesProj/src/main/java/org/telegram/ui/Cells/ShadowSectionCell.java | 108 |
| Switch width / thumb / track height | dp(31) width, thumb dp(20), track dpf2(14), track radius dpf2(7), thumb knob center x = x+dp(7)+dp(17)*progress | Android | TMessagesProj/src/main/java/org/telegram/ui/Components/Switch.java | 385, 454 |
| Switch ripple radius | dp(18) | Android | TMessagesProj/src/main/java/org/telegram/ui/Components/Switch.java | 204 |
| RadioButton default size | dp(16) | Android | TMessagesProj/src/main/java/org/telegram/ui/Components/RadioButton.java | 45 |
| CheckBox2 stroke / circle inset | 1.2dp stroke, dp(1.5) inset | Android | TMessagesProj/src/main/java/org/telegram/ui/Components/CheckBox2.java | 119 |
| Paddings 21 / 23 | NOT CONFIRMED from fetched cell files (21 only seen as caller param convention) | Android | - | - |

## 3. Web A (Ajaxy/telegram-tt, branch master)
Light/dark values live in src/styles/themes.json as [light, dark]; SCSS vars in _variables.scss (:root). There is NO src/components/middle/composer/Composer.scss (composer styles in src/components/common/Composer.scss).

| value | light / dark | repo | file path | line |
|---|---|---|---|---|
| --color-primary | "#3390EC", "#8774E1" | Web | src/styles/themes.json | 2 |
| --color-background | "#FFFFFF", "#212121" | Web | src/styles/themes.json | 8 |
| --color-background-secondary | "#F4F4F5", "#0F0F0F" | Web | src/styles/themes.json | 12 |
| --color-background-secondary-accent | "#E4E4E5", "#191919" | Web | src/styles/themes.json | 13 |
| --color-background-own | "#E1FFC7", "#766AC8" | Web | src/styles/themes.json | 15 |
| --color-background-own-selected | "#d0ffac", "#6549d4" | Web | src/styles/themes.json | 17 |
| --color-background-selected | "#F4F4F5", "#2C2C2C" | Web | src/styles/themes.json | 16 |
| --color-item-hover | "#F4F4F5", "#2C2C2C" | Web | src/styles/themes.json | 21 |
| --color-item-active | "#EDEDED", "#292929" | Web | src/styles/themes.json | 22 |
| --color-text | "#000000", "#FFFFFF" | Web | src/styles/themes.json | 23 |
| --color-text-own | "#000000", "#FFFFFF" | Web | src/styles/themes.json | 24 |
| --color-text-secondary | "#707579", "#AAAAAA" | Web | src/styles/themes.json | 26 |
| --color-text-secondary-own | "#707579", "#AAAAAA" | Web | src/styles/themes.json | 25 |
| --color-text-secondary-apple | "#8E8E92", "#AAAAAA" | Web | src/styles/themes.json | 28 |
| --color-borders | "#DADCE0", "#303030" | Web | src/styles/themes.json | 29 |
| --color-borders-input | "#DADCE0", "#5B5B5A" | Web | src/styles/themes.json | 30 |
| --color-dividers | "#C8C6CC", "#3B3B3D" | Web | src/styles/themes.json | 31 |
| --color-dividers-android | "#E7E7E7", "#0F0F0F" | Web | src/styles/themes.json | 32 |
| --color-links | "#3390EC", "#8774E1" | Web | src/styles/themes.json | 33 |
| --color-gray | "#C4C9CC", "#717579" | Web | src/styles/themes.json | 34 |
| --color-green | "#00C73E", "#00C73E" | Web | src/styles/themes.json | 40 |
| --color-message-meta-own | "#4FAE4EFF", "#FFFFFF88" | Web | src/styles/themes.json | 49 |
| --color-text-meta-colored | "#4DCD5E", "#8378DB" | Web | src/styles/themes.json | 43 |
| --color-poll-check-own | "#FFFFFF", "#766AC8" | Web | src/styles/themes.json | 50 |
| --color-composer-button | "#000000", "#FFFFFF" | Web | src/styles/themes.json | 56 |
| --color-toast-background | "#202020", "#000000" | Web | src/styles/themes.json | 80 |
| --color-message-reaction | "#ebf3fd", "#2b2a35" | Web | src/styles/themes.json | 57 |
| --color-error (not themed; same both) | #e53935 | Web | src/styles/_variables.scss | 33 |
| --color-text-green / meta (SCSS source) | #4fae4e | Web | src/styles/_variables.scss | 29 |
| --color-text-meta (SCSS only, not in themes.json) | #686c72 light; dark NOT FOUND (not in themes.json) | Web | src/styles/_variables.scss | 47 |
| --color-links | see table row above (#3390EC / #8774E1) | Web | src/styles/themes.json | 33 |
| --border-radius-messages | 0.9375rem (15px); iOS body class: 1rem | Web | src/styles/_variables.scss | 310; index.scss:94 |
| --border-radius-messages-small | 0.375rem; iOS 0.5rem | Web | src/styles/_variables.scss | 311 |
| --border-radius-default / small / tiny | 1rem / 0.625rem / 0.375rem | Web | src/styles/_variables.scss | 307 |
| --border-radius-list-item / modal / menu / island / button | 1rem / 2rem / 1rem / 1.5rem / 1.75rem | Web | src/styles/_variables.scss | 283 |
| --messages-container-width / message max-width | 47.5rem / --max-width 29rem (own 30rem) | Web | _variables.scss; src/components/middle/message/Message.scss | 313; Message.scss:47 |
| Message own bubble bg usage | var(--color-background-own) | Web | src/components/middle/message/Message.scss | 495 |
| ListItem min-height / padding | 3.25rem (52px) / 0 1rem | Web | src/components/ui/ListItem.scss | 51 |
| ListItem icon margin-end / font-size | 1rem / 1.5rem | Web | src/components/ui/ListItem.scss | 88 |
| Switcher track size | 2.125rem x 0.875rem, radius 0.5rem | Web | src/components/ui/Switcher.scss | 46 |
| Switcher thumb | 1.125rem circle, 0.125rem border, off border/track --color-gray, on --color-primary, translateX(100%) | Web | src/components/ui/Switcher.scss | 24 |
| Tab padding / indicator | 0.625rem 1.125rem; indicator height 0.1875rem, radius 0.1875rem 0.1875rem 0 0, --color-primary | Web | src/components/ui/Tab.scss | 8, 108 |
| Tab badge | h 1.25rem, radius 0.75rem, font 0.875rem | Web | src/components/ui/Tab.scss | 69 |
| Notification container | width 22rem, margin 4.25rem auto 0.25rem, fixed top 0 left 50% | Web | src/components/ui/Notification.scss | 7 |
| Notification bubble padding / radius | 0.9375rem / var(--border-radius-island)=1.5rem; bg --color-toast-background | Web | src/components/ui/Notification.scss | 37 |
| Modal radius / widths | var(--border-radius-modal)=2rem; min 17.5rem max 35rem | Web | src/components/ui/Modal.scss | 120 |
| Composer: --base-height var(--composer-height); main btn height 2.875rem; rich bg radius var(--border-radius-messages) | value of --composer-height NOT FOUND in fetched files | Web | src/components/common/Composer.scss | 4, 284 |
| Composer input radius | NOT FOUND exact value (composer-primitives file has no border-radius match) | Web | src/styles/_composer-primitives.scss | - |
| SettingsHeader / Checkbox / Radio / Tab-list | NOT tabulated (Checkbox.scss, Radio.scss fetched in scratchpad only); RadioGroup.scss and TabList.scss 404 | Web | - | - |

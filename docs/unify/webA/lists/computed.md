# lists zone: Web A computed (chat list, folders, settings tree, right profile)

Method: elementFromPoint + getComputedStyle at fixed points (1280x900), 'ancestor-bg' = nearest ancestor with non-transparent bg/backdrop. Some points land on leaf nodes with transparent bg; use ancestor-bg for the container colour. Chat list rows shift as new messages arrive, so a few points may land on a neighbouring row (the Name column states intent).

## Screenshots (lists/*.png, -light and -dark)
- chatlist-*, chatlist2-*: floating left column (radius ~32px glass card), search pill + burger + avatar/emoji status, folder tab bar (pill, active tab tinted, badge), rows with avatar, title, preview, time, unread badges (blue / grey muted), UNREAD tag chips, pinned icon, Open button (sponsored), selected row filled accent.
- settings-main-top-*: Settings main top: profile header with gradient + gift-sticker particles, name/online, music strip, channel card, phone/username/birthday/business hours card.
- settings-main-mid-*: Money row (balance) + Account/General/Notifications/Privacy/Data/Folders/Animations/Stickers/Language rows with colored icon tiles; hover row Privacy.
- settings-bottom-*: Keyboard Shortcuts, Active Sessions (17), Telegram Premium, My Stars (4), Gram Earnings, Send a Gift, Ask a Question, FAQ, Privacy Policy cards.
- settings-account-*: Edit profile (avatar upload, outlined text fields First/Last/Bio with counter, Birthday, Username).
- settings-general-*: General: font size slider, chat wallpaper, colour theme swatches + System/Light/Dark radios, time format radios, keyboard checkbox.
- settings-notifications-*: checkbox rows with subtitle (Enabled/Disabled), sound volume slider, grouped by Private Chats/Groups/Channels/Other.
- settings-privacy-*: Blocked Users/Passcode/2FA/Passkeys/Active Websites/Auto-Delete rows with icons, Privacy list rows (title + value).
- settings-data-storage-*: Speech to Text, Auto-download checkboxes per media kind.
- settings-chat-folders-*: Create New Folder pill button, folder list with chat counts, red dot, drag handle, three-dots.
- settings-animations-*: animation level slider with 3 labels, expandable checkbox rows.
- settings-stickers-emoji-*: Stickers screen: suggestions checkbox, Custom Emoji (102), Quick Reaction, Dynamic Pack Order, My sticker sets list (one screen only).
- settings-language-*: translate checkboxes, Interface Language radio list (no radio changed).
- settings-shortcuts-*: search pill, radio Send with Enter, rows with kbd chips.
- settings-sessions-*: This device card with red Terminate All Other Sessions row, Active sessions list (nothing terminated).
- profile-right-*: User Info right column (floating card): avatar with gift particles, name, status, Balance pill, music strip, channel card, info card (phone, username with QR, birthday, notifications toggle, saved messages).

## Animations
- Settings sub-screen open/back and chat/panel switching: Transition_slide; fade-in/out-opacity + slide-fade-in/out-move, 300ms linear (keyframes), plus scrollbar-color 300ms ease and opacity 200ms ease-in-out on settings-main-scroll.
- Right column and header: box-shadow 200ms ease-in-out (MiddleHeader), MiddleHeaderPanesIsland opacity 450ms cubic-bezier(0.25,1,0.5,1).
- Root theme custom properties transition 200ms cubic-bezier(0.2,0.8,0.2,1).


## Computed styles

| element | property | light | dark | selector |
|---|---|---|---|---|
| Settings/account: Panel surface | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div.Zsl-9Wg8` |
| Settings/account: Panel surface | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div.Zsl-9Wg8` |
| Settings/account: Panel surface | font-size | `14px` | same | `div.Zsl-9Wg8` |
| Settings/account: Panel surface | font-weight | `400` | same | `div.Zsl-9Wg8` |
| Settings/account: Panel surface | line-height | `16px` | same | `div.Zsl-9Wg8` |
| Settings/account: Panel surface | padding | `8px 16px` | same | `div.Zsl-9Wg8` |
| Settings/account: Panel surface | opacity | `1` | same | `div.Zsl-9Wg8` |
| Settings/account: Panel surface | transition | `all` | same | `div.Zsl-9Wg8` |
| Settings/account: Panel surface | size | `288x80` | same | `div.Zsl-9Wg8` |
| Settings/account: Panel surface | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.Zsl-9Wg8` |
| Settings/account: Header title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3` |
| Settings/account: Header title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3` |
| Settings/account: Header title | font-size | `20px` | same | `h3` |
| Settings/account: Header title | font-weight | `500` | same | `h3` |
| Settings/account: Header title | line-height | `30px` | same | `h3` |
| Settings/account: Header title | opacity | `1` | same | `h3` |
| Settings/account: Header title | transition | `all` | same | `h3` |
| Settings/account: Header title | size | `96x30` | same | `h3` |
| Settings/account: Header title | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `h3` |
| Settings/account: Header back button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/account: Header back button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/account: Header back button | font-size | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/account: Header back button | font-weight | `400` | same | `i.icon.icon-arrow-left` |
| Settings/account: Header back button | line-height | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/account: Header back button | opacity | `1` | same | `i.icon.icon-arrow-left` |
| Settings/account: Header back button | transition | `all` | same | `i.icon.icon-arrow-left` |
| Settings/account: Header back button | size | `24x24` | same | `i.icon.icon-arrow-left` |
| Settings/account: Header back button | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `i.icon.icon-arrow-left` |
| Settings/account: Row title (1st card) | color | `rgb(255, 255, 255)` | same | `label.avatar-label.filled` |
| Settings/account: Row title (1st card) | background-color | `rgb(255, 255, 255)` | `rgb(33, 33, 33)` | `label.avatar-label.filled` |
| Settings/account: Row title (1st card) | border-radius | `50%` | same | `label.avatar-label.filled` |
| Settings/account: Row title (1st card) | border | `0px none rgb(255, 255, 255)` | same | `label.avatar-label.filled` |
| Settings/account: Row title (1st card) | font-size | `48px` | same | `label.avatar-label.filled` |
| Settings/account: Row title (1st card) | font-weight | `400` | same | `label.avatar-label.filled` |
| Settings/account: Row title (1st card) | line-height | `72px` | same | `label.avatar-label.filled` |
| Settings/account: Row title (1st card) | opacity | `1` | same | `label.avatar-label.filled` |
| Settings/account: Row title (1st card) | transition | `border-radius 0.2s` | same | `label.avatar-label.filled` |
| Settings/account: Row title (1st card) | size | `120x120` | same | `label.avatar-label.filled` |
| Settings/account: Row card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.settings-content-header` |
| Settings/account: Row card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.settings-content-header` |
| Settings/account: Row card | font-size | `16px` | same | `div.settings-content-header` |
| Settings/account: Row card | font-weight | `400` | same | `div.settings-content-header` |
| Settings/account: Row card | line-height | `24px` | same | `div.settings-content-header` |
| Settings/account: Row card | padding | `0px 24px` | same | `div.settings-content-header` |
| Settings/account: Row card | opacity | `1` | same | `div.settings-content-header` |
| Settings/account: Row card | transition | `all` | same | `div.settings-content-header` |
| Settings/account: Row card | size | `288x152` | same | `div.settings-content-header` |
| Settings/account: Row card | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.settings-content-header` |
| Settings/general: Panel surface | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `label.Radio` |
| Settings/general: Panel surface | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `label.Radio` |
| Settings/general: Panel surface | font-size | `16px` | same | `label.Radio` |
| Settings/general: Panel surface | font-weight | `400` | same | `label.Radio` |
| Settings/general: Panel surface | line-height | `24px` | same | `label.Radio` |
| Settings/general: Panel surface | padding | `0px 0px 0px 52px` | same | `label.Radio` |
| Settings/general: Panel surface | opacity | `1` | same | `label.Radio` |
| Settings/general: Panel surface | transition | `all` | same | `label.Radio` |
| Settings/general: Panel surface | size | `272x48` | same | `label.Radio` |
| Settings/general: Panel surface | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x294, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x294, radius 41.168px]` | `label.Radio` |
| Settings/general: Header title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3` |
| Settings/general: Header title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3` |
| Settings/general: Header title | font-size | `20px` | same | `h3` |
| Settings/general: Header title | font-weight | `500` | same | `h3` |
| Settings/general: Header title | line-height | `30px` | same | `h3` |
| Settings/general: Header title | opacity | `1` | same | `h3` |
| Settings/general: Header title | transition | `all` | same | `h3` |
| Settings/general: Header title | size | `69x30` | same | `h3` |
| Settings/general: Header title | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `h3` |
| Settings/general: Header back button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/general: Header back button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/general: Header back button | font-size | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/general: Header back button | font-weight | `400` | same | `i.icon.icon-arrow-left` |
| Settings/general: Header back button | line-height | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/general: Header back button | opacity | `1` | same | `i.icon.icon-arrow-left` |
| Settings/general: Header back button | transition | `all` | same | `i.icon.icon-arrow-left` |
| Settings/general: Header back button | size | `24x24` | same | `i.icon.icon-arrow-left` |
| Settings/general: Header back button | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `i.icon.icon-arrow-left` |
| Settings/general: Row title (1st card) | color | `rgb(16, 16, 16)` | `rgb(255, 255, 255)` | `input.RangeSlider__input` |
| Settings/general: Row title (1st card) | border | `0px none rgb(16, 16, 16)` | `0px none rgb(255, 255, 255)` | `input.RangeSlider__input` |
| Settings/general: Row title (1st card) | font-size | `16px` | same | `input.RangeSlider__input` |
| Settings/general: Row title (1st card) | font-weight | `400` | same | `input.RangeSlider__input` |
| Settings/general: Row title (1st card) | line-height | `24px` | same | `input.RangeSlider__input` |
| Settings/general: Row title (1st card) | opacity | `1` | same | `input.RangeSlider__input` |
| Settings/general: Row title (1st card) | transition | `all` | same | `input.RangeSlider__input` |
| Settings/general: Row title (1st card) | size | `240x12` | same | `input.RangeSlider__input` |
| Settings/general: Row title (1st card) | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x130, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x130, radius 41.168px]` | `input.RangeSlider__input` |
| Settings/general: Row card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.KCceXcye` |
| Settings/general: Row card | border-radius | `27.44px` | same | `div.KCceXcye` |
| Settings/general: Row card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.KCceXcye` |
| Settings/general: Row card | font-size | `16px` | same | `div.KCceXcye` |
| Settings/general: Row card | font-weight | `400` | same | `div.KCceXcye` |
| Settings/general: Row card | line-height | `24px` | same | `div.KCceXcye` |
| Settings/general: Row card | padding | `0px 16px 0px 12px` | same | `div.KCceXcye` |
| Settings/general: Row card | opacity | `1` | same | `div.KCceXcye` |
| Settings/general: Row card | transition | `all` | same | `div.KCceXcye` |
| Settings/general: Row card | size | `272x52` | same | `div.KCceXcye` |
| Settings/general: Row card | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x130, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x130, radius 41.168px]` | `div.KCceXcye` |
| Settings/notifications: Panel surface | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div.oj2e-noV` |
| Settings/notifications: Panel surface | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div.oj2e-noV` |
| Settings/notifications: Panel surface | font-size | `14px` | same | `div.oj2e-noV` |
| Settings/notifications: Panel surface | font-weight | `500` | same | `div.oj2e-noV` |
| Settings/notifications: Panel surface | line-height | `20px` | same | `div.oj2e-noV` |
| Settings/notifications: Panel surface | padding | `0px 16px` | same | `div.oj2e-noV` |
| Settings/notifications: Panel surface | opacity | `1` | same | `div.oj2e-noV` |
| Settings/notifications: Panel surface | transition | `all` | same | `div.oj2e-noV` |
| Settings/notifications: Panel surface | size | `288x20` | same | `div.oj2e-noV` |
| Settings/notifications: Panel surface | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.oj2e-noV` |
| Settings/notifications: Header title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3` |
| Settings/notifications: Header title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3` |
| Settings/notifications: Header title | font-size | `20px` | same | `h3` |
| Settings/notifications: Header title | font-weight | `500` | same | `h3` |
| Settings/notifications: Header title | line-height | `30px` | same | `h3` |
| Settings/notifications: Header title | opacity | `1` | same | `h3` |
| Settings/notifications: Header title | transition | `all` | same | `h3` |
| Settings/notifications: Header title | size | `115x30` | same | `h3` |
| Settings/notifications: Header title | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `h3` |
| Settings/notifications: Header back button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/notifications: Header back button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/notifications: Header back button | font-size | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/notifications: Header back button | font-weight | `400` | same | `i.icon.icon-arrow-left` |
| Settings/notifications: Header back button | line-height | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/notifications: Header back button | opacity | `1` | same | `i.icon.icon-arrow-left` |
| Settings/notifications: Header back button | transition | `all` | same | `i.icon.icon-arrow-left` |
| Settings/notifications: Header back button | size | `24x24` | same | `i.icon.icon-arrow-left` |
| Settings/notifications: Header back button | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `i.icon.icon-arrow-left` |
| Settings/notifications: Row title (1st card) | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `span.subLabel` |
| Settings/notifications: Row title (1st card) | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `span.subLabel` |
| Settings/notifications: Row title (1st card) | font-size | `14px` | same | `span.subLabel` |
| Settings/notifications: Row title (1st card) | font-weight | `400` | same | `span.subLabel` |
| Settings/notifications: Row title (1st card) | line-height | `16px` | same | `span.subLabel` |
| Settings/notifications: Row title (1st card) | opacity | `1` | same | `span.subLabel` |
| Settings/notifications: Row title (1st card) | transition | `all` | same | `span.subLabel` |
| Settings/notifications: Row title (1st card) | size | `220x16` | same | `span.subLabel` |
| Settings/notifications: Row title (1st card) | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x190, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x190, radius 41.168px]` | `span.subLabel` |
| Settings/notifications: Row card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `label.disabled.withSubLabel` |
| Settings/notifications: Row card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `label.disabled.withSubLabel` |
| Settings/notifications: Row card | font-size | `16px` | same | `label.disabled.withSubLabel` |
| Settings/notifications: Row card | font-weight | `400` | same | `label.disabled.withSubLabel` |
| Settings/notifications: Row card | line-height | `24px` | same | `label.disabled.withSubLabel` |
| Settings/notifications: Row card | padding | `0px 0px 0px 52px` | same | `label.disabled.withSubLabel` |
| Settings/notifications: Row card | opacity | `0.5` | same | `label.disabled.withSubLabel` |
| Settings/notifications: Row card | transition | `all` | same | `label.disabled.withSubLabel` |
| Settings/notifications: Row card | size | `272x56` | same | `label.disabled.withSubLabel` |
| Settings/notifications: Row card | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x190, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x190, radius 41.168px]` | `label.disabled.withSubLabel` |
| Settings/privacy: Panel surface | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.el8NUNfA` |
| Settings/privacy: Panel surface | background-color | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | `div.el8NUNfA` |
| Settings/privacy: Panel surface | border-radius | `41.168px` | same | `div.el8NUNfA` |
| Settings/privacy: Panel surface | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.el8NUNfA` |
| Settings/privacy: Panel surface | font-size | `16px` | same | `div.el8NUNfA` |
| Settings/privacy: Panel surface | font-weight | `400` | same | `div.el8NUNfA` |
| Settings/privacy: Panel surface | line-height | `24px` | same | `div.el8NUNfA` |
| Settings/privacy: Panel surface | box-shadow | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0px` | `color(srgb 1 1 1 / 0.101961) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.0509804) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0p` | `div.el8NUNfA` |
| Settings/privacy: Panel surface | padding | `8px` | same | `div.el8NUNfA` |
| Settings/privacy: Panel surface | opacity | `1` | same | `div.el8NUNfA` |
| Settings/privacy: Panel surface | transition | `all` | same | `div.el8NUNfA` |
| Settings/privacy: Panel surface | size | `288x864` | same | `div.el8NUNfA` |
| Settings/privacy: Panel surface | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.el8NUNfA` |
| Settings/privacy: Header title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3` |
| Settings/privacy: Header title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3` |
| Settings/privacy: Header title | font-size | `20px` | same | `h3` |
| Settings/privacy: Header title | font-weight | `500` | same | `h3` |
| Settings/privacy: Header title | line-height | `30px` | same | `h3` |
| Settings/privacy: Header title | opacity | `1` | same | `h3` |
| Settings/privacy: Header title | transition | `all` | same | `h3` |
| Settings/privacy: Header title | size | `182x30` | same | `h3` |
| Settings/privacy: Header title | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `h3` |
| Settings/privacy: Header back button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/privacy: Header back button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/privacy: Header back button | font-size | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/privacy: Header back button | font-weight | `400` | same | `i.icon.icon-arrow-left` |
| Settings/privacy: Header back button | line-height | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/privacy: Header back button | opacity | `1` | same | `i.icon.icon-arrow-left` |
| Settings/privacy: Header back button | transition | `all` | same | `i.icon.icon-arrow-left` |
| Settings/privacy: Header back button | size | `24x24` | same | `i.icon.icon-arrow-left` |
| Settings/privacy: Header back button | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `i.icon.icon-arrow-left` |
| Settings/privacy: Row title (1st card) | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span.KTOQUMil` |
| Settings/privacy: Row title (1st card) | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span.KTOQUMil` |
| Settings/privacy: Row title (1st card) | font-size | `16px` | same | `span.KTOQUMil` |
| Settings/privacy: Row title (1st card) | font-weight | `400` | same | `span.KTOQUMil` |
| Settings/privacy: Row title (1st card) | line-height | `20px` | same | `span.KTOQUMil` |
| Settings/privacy: Row title (1st card) | padding | `12px 0px 0px` | same | `span.KTOQUMil` |
| Settings/privacy: Row title (1st card) | opacity | `1` | same | `span.KTOQUMil` |
| Settings/privacy: Row title (1st card) | transition | `all` | same | `span.KTOQUMil` |
| Settings/privacy: Row title (1st card) | size | `198x32` | same | `span.KTOQUMil` |
| Settings/privacy: Row title (1st card) | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x376, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x376, radius 41.168px]` | `span.KTOQUMil` |
| Settings/privacy: Row card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.KCceXcye` |
| Settings/privacy: Row card | border-radius | `27.44px` | same | `div.KCceXcye` |
| Settings/privacy: Row card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.KCceXcye` |
| Settings/privacy: Row card | font-size | `16px` | same | `div.KCceXcye` |
| Settings/privacy: Row card | font-weight | `400` | same | `div.KCceXcye` |
| Settings/privacy: Row card | line-height | `24px` | same | `div.KCceXcye` |
| Settings/privacy: Row card | padding | `0px 16px 0px 12px` | same | `div.KCceXcye` |
| Settings/privacy: Row card | opacity | `1` | same | `div.KCceXcye` |
| Settings/privacy: Row card | transition | `all` | same | `div.KCceXcye` |
| Settings/privacy: Row card | size | `272x64` | same | `div.KCceXcye` |
| Settings/privacy: Row card | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x376, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x376, radius 41.168px]` | `div.KCceXcye` |
| Settings/data-storage: Panel surface | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `label.Checkbox` |
| Settings/data-storage: Panel surface | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `label.Checkbox` |
| Settings/data-storage: Panel surface | font-size | `16px` | same | `label.Checkbox` |
| Settings/data-storage: Panel surface | font-weight | `400` | same | `label.Checkbox` |
| Settings/data-storage: Panel surface | line-height | `24px` | same | `label.Checkbox` |
| Settings/data-storage: Panel surface | padding | `0px 0px 0px 52px` | same | `label.Checkbox` |
| Settings/data-storage: Panel surface | opacity | `1` | same | `label.Checkbox` |
| Settings/data-storage: Panel surface | transition | `all` | same | `label.Checkbox` |
| Settings/data-storage: Panel surface | size | `272x48` | same | `label.Checkbox` |
| Settings/data-storage: Panel surface | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x208, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x208, radius 41.168px]` | `label.Checkbox` |
| Settings/data-storage: Header title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3` |
| Settings/data-storage: Header title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3` |
| Settings/data-storage: Header title | font-size | `20px` | same | `h3` |
| Settings/data-storage: Header title | font-weight | `500` | same | `h3` |
| Settings/data-storage: Header title | line-height | `30px` | same | `h3` |
| Settings/data-storage: Header title | opacity | `1` | same | `h3` |
| Settings/data-storage: Header title | transition | `all` | same | `h3` |
| Settings/data-storage: Header title | size | `154x30` | same | `h3` |
| Settings/data-storage: Header title | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `h3` |
| Settings/data-storage: Header back button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/data-storage: Header back button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/data-storage: Header back button | font-size | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/data-storage: Header back button | font-weight | `400` | same | `i.icon.icon-arrow-left` |
| Settings/data-storage: Header back button | line-height | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/data-storage: Header back button | opacity | `1` | same | `i.icon.icon-arrow-left` |
| Settings/data-storage: Header back button | transition | `all` | same | `i.icon.icon-arrow-left` |
| Settings/data-storage: Header back button | size | `24x24` | same | `i.icon.icon-arrow-left` |
| Settings/data-storage: Header back button | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `i.icon.icon-arrow-left` |
| Settings/data-storage: Row title (1st card) | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.settings-content.custom-scroll.with-notch` |
| Settings/data-storage: Row title (1st card) | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.settings-content.custom-scroll.with-notch` |
| Settings/data-storage: Row title (1st card) | font-size | `16px` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/data-storage: Row title (1st card) | font-weight | `400` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/data-storage: Row title (1st card) | line-height | `24px` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/data-storage: Row title (1st card) | padding | `0px 6px 16px 16px` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/data-storage: Row title (1st card) | opacity | `1` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/data-storage: Row title (1st card) | transition | `scrollbar-color 0.3s` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/data-storage: Row title (1st card) | size | `320x804` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/data-storage: Row title (1st card) | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.settings-content.custom-scroll.with-notch` |
| Settings/data-storage: Row card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.el8NUNfA` |
| Settings/data-storage: Row card | background-color | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | `div.el8NUNfA` |
| Settings/data-storage: Row card | border-radius | `41.168px` | same | `div.el8NUNfA` |
| Settings/data-storage: Row card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.el8NUNfA` |
| Settings/data-storage: Row card | font-size | `16px` | same | `div.el8NUNfA` |
| Settings/data-storage: Row card | font-weight | `400` | same | `div.el8NUNfA` |
| Settings/data-storage: Row card | line-height | `24px` | same | `div.el8NUNfA` |
| Settings/data-storage: Row card | box-shadow | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0px` | `color(srgb 1 1 1 / 0.101961) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.0509804) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0p` | `div.el8NUNfA` |
| Settings/data-storage: Row card | padding | `8px` | same | `div.el8NUNfA` |
| Settings/data-storage: Row card | opacity | `1` | same | `div.el8NUNfA` |
| Settings/data-storage: Row card | transition | `all` | same | `div.el8NUNfA` |
| Settings/data-storage: Row card | size | `288x208` | same | `div.el8NUNfA` |
| Settings/data-storage: Row card | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.el8NUNfA` |
| Settings/chat-folders: Panel surface | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `span.oLUw3n2g` |
| Settings/chat-folders: Panel surface | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `span.oLUw3n2g` |
| Settings/chat-folders: Panel surface | font-size | `14px` | same | `span.oLUw3n2g` |
| Settings/chat-folders: Panel surface | font-weight | `400` | same | `span.oLUw3n2g` |
| Settings/chat-folders: Panel surface | line-height | `16px` | same | `span.oLUw3n2g` |
| Settings/chat-folders: Panel surface | padding | `0px 48px 14px 0px` | same | `span.oLUw3n2g` |
| Settings/chat-folders: Panel surface | opacity | `1` | same | `span.oLUw3n2g` |
| Settings/chat-folders: Panel surface | transition | `all` | same | `span.oLUw3n2g` |
| Settings/chat-folders: Panel surface | size | `216x30` | same | `span.oLUw3n2g` |
| Settings/chat-folders: Panel surface | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x912, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x912, radius 41.168px]` | `span.oLUw3n2g` |
| Settings/chat-folders: Header title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3` |
| Settings/chat-folders: Header title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3` |
| Settings/chat-folders: Header title | font-size | `20px` | same | `h3` |
| Settings/chat-folders: Header title | font-weight | `500` | same | `h3` |
| Settings/chat-folders: Header title | line-height | `30px` | same | `h3` |
| Settings/chat-folders: Header title | opacity | `1` | same | `h3` |
| Settings/chat-folders: Header title | transition | `all` | same | `h3` |
| Settings/chat-folders: Header title | size | `113x30` | same | `h3` |
| Settings/chat-folders: Header title | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `h3` |
| Settings/chat-folders: Header back button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/chat-folders: Header back button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/chat-folders: Header back button | font-size | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/chat-folders: Header back button | font-weight | `400` | same | `i.icon.icon-arrow-left` |
| Settings/chat-folders: Header back button | line-height | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/chat-folders: Header back button | opacity | `1` | same | `i.icon.icon-arrow-left` |
| Settings/chat-folders: Header back button | transition | `all` | same | `i.icon.icon-arrow-left` |
| Settings/chat-folders: Header back button | size | `24x24` | same | `i.icon.icon-arrow-left` |
| Settings/chat-folders: Header back button | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `i.icon.icon-arrow-left` |
| Settings/chat-folders: Row title (1st card) | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `canvas.tlottie-canvas` |
| Settings/chat-folders: Row title (1st card) | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `canvas.tlottie-canvas` |
| Settings/chat-folders: Row title (1st card) | font-size | `16px` | same | `canvas.tlottie-canvas` |
| Settings/chat-folders: Row title (1st card) | font-weight | `400` | same | `canvas.tlottie-canvas` |
| Settings/chat-folders: Row title (1st card) | line-height | `24px` | same | `canvas.tlottie-canvas` |
| Settings/chat-folders: Row title (1st card) | opacity | `1` | same | `canvas.tlottie-canvas` |
| Settings/chat-folders: Row title (1st card) | transition | `all` | same | `canvas.tlottie-canvas` |
| Settings/chat-folders: Row title (1st card) | size | `100x100` | same | `canvas.tlottie-canvas` |
| Settings/chat-folders: Row card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.custom-scroll.settings-content.no-border` |
| Settings/chat-folders: Row card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.custom-scroll.settings-content.no-border` |
| Settings/chat-folders: Row card | font-size | `16px` | same | `div.custom-scroll.settings-content.no-border` |
| Settings/chat-folders: Row card | font-weight | `400` | same | `div.custom-scroll.settings-content.no-border` |
| Settings/chat-folders: Row card | line-height | `24px` | same | `div.custom-scroll.settings-content.no-border` |
| Settings/chat-folders: Row card | padding | `0px 6px 16px 16px` | same | `div.custom-scroll.settings-content.no-border` |
| Settings/chat-folders: Row card | opacity | `1` | same | `div.custom-scroll.settings-content.no-border` |
| Settings/chat-folders: Row card | transition | `scrollbar-color 0.3s` | same | `div.custom-scroll.settings-content.no-border` |
| Settings/chat-folders: Row card | size | `320x804` | same | `div.custom-scroll.settings-content.no-border` |
| Settings/chat-folders: Row card | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.custom-scroll.settings-content.no-border` |
| Settings/animations: Panel surface | color | `rgb(255, 255, 255)` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Panel surface | border | `0px none rgb(255, 255, 255)` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Panel surface | font-size | `16px` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Panel surface | font-weight | `400` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Panel surface | line-height | `24px` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Panel surface | padding | `0px 6px 16px 16px` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Panel surface | opacity | `1` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Panel surface | transition | `scrollbar-color 0.3s` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Panel surface | size | `320x804` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Panel surface | ancestor-bg | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Header title | color | `rgb(255, 255, 255)` | same | `h3` |
| Settings/animations: Header title | border | `0px none rgb(255, 255, 255)` | same | `h3` |
| Settings/animations: Header title | font-size | `20px` | same | `h3` |
| Settings/animations: Header title | font-weight | `500` | same | `h3` |
| Settings/animations: Header title | line-height | `30px` | same | `h3` |
| Settings/animations: Header title | opacity | `1` | same | `h3` |
| Settings/animations: Header title | transition | `all` | same | `h3` |
| Settings/animations: Header title | size | `232x30` | same | `h3` |
| Settings/animations: Header title | ancestor-bg | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | same | `h3` |
| Settings/animations: Header back button | color | `rgb(255, 255, 255)` | same | `i.icon.icon-arrow-left` |
| Settings/animations: Header back button | border | `0px none rgb(255, 255, 255)` | same | `i.icon.icon-arrow-left` |
| Settings/animations: Header back button | font-size | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/animations: Header back button | font-weight | `400` | same | `i.icon.icon-arrow-left` |
| Settings/animations: Header back button | line-height | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/animations: Header back button | opacity | `1` | same | `i.icon.icon-arrow-left` |
| Settings/animations: Header back button | transition | `all` | same | `i.icon.icon-arrow-left` |
| Settings/animations: Header back button | size | `24x24` | same | `i.icon.icon-arrow-left` |
| Settings/animations: Header back button | ancestor-bg | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | same | `i.icon.icon-arrow-left` |
| Settings/animations: Row title (1st card) | color | `rgb(255, 255, 255)` | same | `div.slider-option.active` |
| Settings/animations: Row title (1st card) | border | `0px none rgb(255, 255, 255)` | same | `div.slider-option.active` |
| Settings/animations: Row title (1st card) | font-size | `13px` | same | `div.slider-option.active` |
| Settings/animations: Row title (1st card) | font-weight | `500` | same | `div.slider-option.active` |
| Settings/animations: Row title (1st card) | line-height | `19.5px` | same | `div.slider-option.active` |
| Settings/animations: Row title (1st card) | opacity | `1` | same | `div.slider-option.active` |
| Settings/animations: Row title (1st card) | transition | `color 0.2s` | same | `div.slider-option.active` |
| Settings/animations: Row title (1st card) | size | `80x20` | same | `div.slider-option.active` |
| Settings/animations: Row title (1st card) | ancestor-bg | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x64, radius 41.168px]` | same | `div.slider-option.active` |
| Settings/animations: Row card | color | `rgb(255, 255, 255)` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Row card | border | `0px none rgb(255, 255, 255)` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Row card | font-size | `16px` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Row card | font-weight | `400` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Row card | line-height | `24px` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Row card | padding | `0px 6px 16px 16px` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Row card | opacity | `1` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Row card | transition | `scrollbar-color 0.3s` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Row card | size | `320x804` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/animations: Row card | ancestor-bg | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/stickers-emoji: Panel surface | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `span.oLUw3n2g` |
| Settings/stickers-emoji: Panel surface | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `span.oLUw3n2g` |
| Settings/stickers-emoji: Panel surface | font-size | `14px` | same | `span.oLUw3n2g` |
| Settings/stickers-emoji: Panel surface | font-weight | `400` | same | `span.oLUw3n2g` |
| Settings/stickers-emoji: Panel surface | line-height | `16px` | same | `span.oLUw3n2g` |
| Settings/stickers-emoji: Panel surface | padding | `0px 0px 14px` | same | `span.oLUw3n2g` |
| Settings/stickers-emoji: Panel surface | opacity | `1` | same | `span.oLUw3n2g` |
| Settings/stickers-emoji: Panel surface | transition | `all` | same | `span.oLUw3n2g` |
| Settings/stickers-emoji: Panel surface | size | `188x30` | same | `span.oLUw3n2g` |
| Settings/stickers-emoji: Panel surface | ancestor-bg | `rgba(112, 117, 121, 0.08) [div.StickerSetCard 272x64, radius 27.44px]` | `rgba(170, 170, 170, 0.08) [div.StickerSetCard 272x64, radius 27.44px]` | `span.oLUw3n2g` |
| Settings/stickers-emoji: Header title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3` |
| Settings/stickers-emoji: Header title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3` |
| Settings/stickers-emoji: Header title | font-size | `20px` | same | `h3` |
| Settings/stickers-emoji: Header title | font-weight | `500` | same | `h3` |
| Settings/stickers-emoji: Header title | line-height | `30px` | same | `h3` |
| Settings/stickers-emoji: Header title | opacity | `1` | same | `h3` |
| Settings/stickers-emoji: Header title | transition | `all` | same | `h3` |
| Settings/stickers-emoji: Header title | size | `73x30` | same | `h3` |
| Settings/stickers-emoji: Header title | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `h3` |
| Settings/stickers-emoji: Header back button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/stickers-emoji: Header back button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/stickers-emoji: Header back button | font-size | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/stickers-emoji: Header back button | font-weight | `400` | same | `i.icon.icon-arrow-left` |
| Settings/stickers-emoji: Header back button | line-height | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/stickers-emoji: Header back button | opacity | `1` | same | `i.icon.icon-arrow-left` |
| Settings/stickers-emoji: Header back button | transition | `all` | same | `i.icon.icon-arrow-left` |
| Settings/stickers-emoji: Header back button | size | `24x24` | same | `i.icon.icon-arrow-left` |
| Settings/stickers-emoji: Header back button | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `i.icon.icon-arrow-left` |
| Settings/stickers-emoji: Row title (1st card) | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span.KTOQUMil` |
| Settings/stickers-emoji: Row title (1st card) | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span.KTOQUMil` |
| Settings/stickers-emoji: Row title (1st card) | font-size | `16px` | same | `span.KTOQUMil` |
| Settings/stickers-emoji: Row title (1st card) | font-weight | `400` | same | `span.KTOQUMil` |
| Settings/stickers-emoji: Row title (1st card) | line-height | `24px` | same | `span.KTOQUMil` |
| Settings/stickers-emoji: Row title (1st card) | opacity | `1` | same | `span.KTOQUMil` |
| Settings/stickers-emoji: Row title (1st card) | transition | `all` | same | `span.KTOQUMil` |
| Settings/stickers-emoji: Row title (1st card) | size | `100x24` | same | `span.KTOQUMil` |
| Settings/stickers-emoji: Row title (1st card) | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x168, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x168, radius 41.168px]` | `span.KTOQUMil` |
| Settings/stickers-emoji: Row card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.el8NUNfA` |
| Settings/stickers-emoji: Row card | background-color | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | `div.el8NUNfA` |
| Settings/stickers-emoji: Row card | border-radius | `41.168px` | same | `div.el8NUNfA` |
| Settings/stickers-emoji: Row card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.el8NUNfA` |
| Settings/stickers-emoji: Row card | font-size | `16px` | same | `div.el8NUNfA` |
| Settings/stickers-emoji: Row card | font-weight | `400` | same | `div.el8NUNfA` |
| Settings/stickers-emoji: Row card | line-height | `24px` | same | `div.el8NUNfA` |
| Settings/stickers-emoji: Row card | box-shadow | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0px` | `color(srgb 1 1 1 / 0.101961) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.0509804) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0p` | `div.el8NUNfA` |
| Settings/stickers-emoji: Row card | padding | `8px` | same | `div.el8NUNfA` |
| Settings/stickers-emoji: Row card | opacity | `1` | same | `div.el8NUNfA` |
| Settings/stickers-emoji: Row card | transition | `all` | same | `div.el8NUNfA` |
| Settings/stickers-emoji: Row card | size | `288x168` | same | `div.el8NUNfA` |
| Settings/stickers-emoji: Row card | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.el8NUNfA` |
| Settings/language: Panel surface | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.i2TjsOCY` |
| Settings/language: Panel surface | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.i2TjsOCY` |
| Settings/language: Panel surface | font-size | `16px` | same | `div.i2TjsOCY` |
| Settings/language: Panel surface | font-weight | `400` | same | `div.i2TjsOCY` |
| Settings/language: Panel surface | line-height | `20px` | same | `div.i2TjsOCY` |
| Settings/language: Panel surface | opacity | `1` | same | `div.i2TjsOCY` |
| Settings/language: Panel surface | transition | `all` | same | `div.i2TjsOCY` |
| Settings/language: Panel surface | size | `216x20` | same | `div.i2TjsOCY` |
| Settings/language: Panel surface | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x1696, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x1696, radius 41.168px]` | `div.i2TjsOCY` |
| Settings/language: Header title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3` |
| Settings/language: Header title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3` |
| Settings/language: Header title | font-size | `20px` | same | `h3` |
| Settings/language: Header title | font-weight | `500` | same | `h3` |
| Settings/language: Header title | line-height | `30px` | same | `h3` |
| Settings/language: Header title | opacity | `1` | same | `h3` |
| Settings/language: Header title | transition | `all` | same | `h3` |
| Settings/language: Header title | size | `88x30` | same | `h3` |
| Settings/language: Header title | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `h3` |
| Settings/language: Header back button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/language: Header back button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/language: Header back button | font-size | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/language: Header back button | font-weight | `400` | same | `i.icon.icon-arrow-left` |
| Settings/language: Header back button | line-height | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/language: Header back button | opacity | `1` | same | `i.icon.icon-arrow-left` |
| Settings/language: Header back button | transition | `all` | same | `i.icon.icon-arrow-left` |
| Settings/language: Header back button | size | `24x24` | same | `i.icon.icon-arrow-left` |
| Settings/language: Header back button | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `i.icon.icon-arrow-left` |
| Settings/language: Row title (1st card) | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span.label` |
| Settings/language: Row title (1st card) | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span.label` |
| Settings/language: Row title (1st card) | font-size | `16px` | same | `span.label` |
| Settings/language: Row title (1st card) | font-weight | `400` | same | `span.label` |
| Settings/language: Row title (1st card) | line-height | `20px` | same | `span.label` |
| Settings/language: Row title (1st card) | opacity | `1` | same | `span.label` |
| Settings/language: Row title (1st card) | transition | `all` | same | `span.label` |
| Settings/language: Row title (1st card) | size | `220x20` | same | `span.label` |
| Settings/language: Row title (1st card) | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x164, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x164, radius 41.168px]` | `span.label` |
| Settings/language: Row card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.KCceXcye` |
| Settings/language: Row card | border-radius | `27.44px` | same | `div.KCceXcye` |
| Settings/language: Row card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.KCceXcye` |
| Settings/language: Row card | font-size | `16px` | same | `div.KCceXcye` |
| Settings/language: Row card | font-weight | `400` | same | `div.KCceXcye` |
| Settings/language: Row card | line-height | `24px` | same | `div.KCceXcye` |
| Settings/language: Row card | padding | `0px 16px` | same | `div.KCceXcye` |
| Settings/language: Row card | opacity | `1` | same | `div.KCceXcye` |
| Settings/language: Row card | transition | `all` | same | `div.KCceXcye` |
| Settings/language: Row card | size | `272x52` | same | `div.KCceXcye` |
| Settings/language: Row card | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x164, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x164, radius 41.168px]` | `div.KCceXcye` |
| Settings/shortcuts: Panel surface | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `label.OAvowdgc` |
| Settings/shortcuts: Panel surface | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `label.OAvowdgc` |
| Settings/shortcuts: Panel surface | font-size | `16px` | same | `label.OAvowdgc` |
| Settings/shortcuts: Panel surface | font-weight | `400` | same | `label.OAvowdgc` |
| Settings/shortcuts: Panel surface | line-height | `20px` | same | `label.OAvowdgc` |
| Settings/shortcuts: Panel surface | opacity | `1` | same | `label.OAvowdgc` |
| Settings/shortcuts: Panel surface | transition | `all` | same | `label.OAvowdgc` |
| Settings/shortcuts: Panel surface | size | `171x20` | same | `label.OAvowdgc` |
| Settings/shortcuts: Panel surface | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x406, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x406, radius 41.168px]` | `label.OAvowdgc` |
| Settings/shortcuts: Header title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3` |
| Settings/shortcuts: Header title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3` |
| Settings/shortcuts: Header title | font-size | `20px` | same | `h3` |
| Settings/shortcuts: Header title | font-weight | `500` | same | `h3` |
| Settings/shortcuts: Header title | line-height | `30px` | same | `h3` |
| Settings/shortcuts: Header title | opacity | `1` | same | `h3` |
| Settings/shortcuts: Header title | transition | `all` | same | `h3` |
| Settings/shortcuts: Header title | size | `177x30` | same | `h3` |
| Settings/shortcuts: Header title | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `h3` |
| Settings/shortcuts: Header back button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/shortcuts: Header back button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/shortcuts: Header back button | font-size | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/shortcuts: Header back button | font-weight | `400` | same | `i.icon.icon-arrow-left` |
| Settings/shortcuts: Header back button | line-height | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/shortcuts: Header back button | opacity | `1` | same | `i.icon.icon-arrow-left` |
| Settings/shortcuts: Header back button | transition | `all` | same | `i.icon.icon-arrow-left` |
| Settings/shortcuts: Header back button | size | `24x24` | same | `i.icon.icon-arrow-left` |
| Settings/shortcuts: Header back button | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `i.icon.icon-arrow-left` |
| Settings/shortcuts: Row title (1st card) | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.u9is6fK1` |
| Settings/shortcuts: Row title (1st card) | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.u9is6fK1` |
| Settings/shortcuts: Row title (1st card) | font-size | `16px` | same | `div.u9is6fK1` |
| Settings/shortcuts: Row title (1st card) | font-weight | `400` | same | `div.u9is6fK1` |
| Settings/shortcuts: Row title (1st card) | line-height | `24px` | same | `div.u9is6fK1` |
| Settings/shortcuts: Row title (1st card) | padding | `16px 0px 0px` | same | `div.u9is6fK1` |
| Settings/shortcuts: Row title (1st card) | opacity | `1` | same | `div.u9is6fK1` |
| Settings/shortcuts: Row title (1st card) | transition | `all` | same | `div.u9is6fK1` |
| Settings/shortcuts: Row title (1st card) | size | `288x252` | same | `div.u9is6fK1` |
| Settings/shortcuts: Row card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.Radio-main` |
| Settings/shortcuts: Row card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.Radio-main` |
| Settings/shortcuts: Row card | font-size | `16px` | same | `div.Radio-main` |
| Settings/shortcuts: Row card | font-weight | `400` | same | `div.Radio-main` |
| Settings/shortcuts: Row card | line-height | `24px` | same | `div.Radio-main` |
| Settings/shortcuts: Row card | opacity | `1` | same | `div.Radio-main` |
| Settings/shortcuts: Row card | transition | `all` | same | `div.Radio-main` |
| Settings/shortcuts: Row card | size | `111x24` | same | `div.Radio-main` |
| Settings/shortcuts: Row card | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x208, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x208, radius 41.168px]` | `div.Radio-main` |
| Settings/sessions: Panel surface | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span.title-with-date` |
| Settings/sessions: Panel surface | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span.title-with-date` |
| Settings/sessions: Panel surface | font-size | `16px` | same | `span.title-with-date` |
| Settings/sessions: Panel surface | font-weight | `400` | same | `span.title-with-date` |
| Settings/sessions: Panel surface | line-height | `20px` | same | `span.title-with-date` |
| Settings/sessions: Panel surface | padding | `12px 0px 0px` | same | `span.title-with-date` |
| Settings/sessions: Panel surface | opacity | `1` | same | `span.title-with-date` |
| Settings/sessions: Panel surface | transition | `all` | same | `span.title-with-date` |
| Settings/sessions: Panel surface | size | `198x32` | same | `span.title-with-date` |
| Settings/sessions: Panel surface | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x1392, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x1392, radius 41.168px]` | `span.title-with-date` |
| Settings/sessions: Header title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3` |
| Settings/sessions: Header title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3` |
| Settings/sessions: Header title | font-size | `20px` | same | `h3` |
| Settings/sessions: Header title | font-weight | `500` | same | `h3` |
| Settings/sessions: Header title | line-height | `30px` | same | `h3` |
| Settings/sessions: Header title | opacity | `1` | same | `h3` |
| Settings/sessions: Header title | transition | `all` | same | `h3` |
| Settings/sessions: Header title | size | `142x30` | same | `h3` |
| Settings/sessions: Header title | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `h3` |
| Settings/sessions: Header back button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/sessions: Header back button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-arrow-left` |
| Settings/sessions: Header back button | font-size | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/sessions: Header back button | font-weight | `400` | same | `i.icon.icon-arrow-left` |
| Settings/sessions: Header back button | line-height | `24px` | same | `i.icon.icon-arrow-left` |
| Settings/sessions: Header back button | opacity | `1` | same | `i.icon.icon-arrow-left` |
| Settings/sessions: Header back button | transition | `all` | same | `i.icon.icon-arrow-left` |
| Settings/sessions: Header back button | size | `24x24` | same | `i.icon.icon-arrow-left` |
| Settings/sessions: Header back button | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `i.icon.icon-arrow-left` |
| Settings/sessions: Row title (1st card) | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.el8NUNfA` |
| Settings/sessions: Row title (1st card) | background-color | `color(srgb 1 1 1 / 0.72)` | `color(srgb 0.129412 0.129412 0.129412 / 0.7)` | `div.el8NUNfA` |
| Settings/sessions: Row title (1st card) | border-radius | `41.168px` | same | `div.el8NUNfA` |
| Settings/sessions: Row title (1st card) | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.el8NUNfA` |
| Settings/sessions: Row title (1st card) | font-size | `16px` | same | `div.el8NUNfA` |
| Settings/sessions: Row title (1st card) | font-weight | `400` | same | `div.el8NUNfA` |
| Settings/sessions: Row title (1st card) | line-height | `24px` | same | `div.el8NUNfA` |
| Settings/sessions: Row title (1st card) | box-shadow | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0px` | `color(srgb 1 1 1 / 0.101961) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.0509804) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0p` | `div.el8NUNfA` |
| Settings/sessions: Row title (1st card) | padding | `8px` | same | `div.el8NUNfA` |
| Settings/sessions: Row title (1st card) | opacity | `1` | same | `div.el8NUNfA` |
| Settings/sessions: Row title (1st card) | transition | `all` | same | `div.el8NUNfA` |
| Settings/sessions: Row title (1st card) | size | `288x166` | same | `div.el8NUNfA` |
| Settings/sessions: Row title (1st card) | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.el8NUNfA` |
| Settings/sessions: Row card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.settings-content.custom-scroll.with-notch` |
| Settings/sessions: Row card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.settings-content.custom-scroll.with-notch` |
| Settings/sessions: Row card | font-size | `16px` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/sessions: Row card | font-weight | `400` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/sessions: Row card | line-height | `24px` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/sessions: Row card | padding | `0px 6px 16px 16px` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/sessions: Row card | opacity | `1` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/sessions: Row card | transition | `scrollbar-color 0.3s` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/sessions: Row card | size | `320x804` | same | `div.settings-content.custom-scroll.with-notch` |
| Settings/sessions: Row card | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.settings-content.custom-scroll.with-notch` |
| Settings main (top): Profile header gradient | color | `rgb(255, 255, 255)` | same | `img.avatar-media.opacity-transition.slow` |
| Settings main (top): Profile header gradient | border | `0px none rgb(255, 255, 255)` | same | `img.avatar-media.opacity-transition.slow` |
| Settings main (top): Profile header gradient | font-size | `56px` | same | `img.avatar-media.opacity-transition.slow` |
| Settings main (top): Profile header gradient | font-weight | `700` | same | `img.avatar-media.opacity-transition.slow` |
| Settings main (top): Profile header gradient | line-height | `84px` | same | `img.avatar-media.opacity-transition.slow` |
| Settings main (top): Profile header gradient | opacity | `1` | same | `img.avatar-media.opacity-transition.slow` |
| Settings main (top): Profile header gradient | transition | `opacity 0.3s` | same | `img.avatar-media.opacity-transition.slow` |
| Settings main (top): Profile header gradient | size | `120x120` | same | `img.avatar-media.opacity-transition.slow` |
| Settings main (top): Profile header gradient | ancestor-bg | `rgba(0, 0, 0, 0) linear-gradient(rgb(255, 255, 255) -300%, rgb(23, 158, 66)) [div.inner 120x120, radius 50%]` | `rgba(0, 0, 0, 0) linear-gradient(rgb(255, 255, 255) -300%, rgb(102, 211, 100) [div.inner 120x120, radius 50%]` | `img.avatar-media.opacity-transition.slow` |
| Settings main (top): Profile name | color | `rgb(255, 255, 255)` | same | `span.j3hSz7Pd` |
| Settings main (top): Profile name | border | `0px none rgb(255, 255, 255)` | same | `span.j3hSz7Pd` |
| Settings main (top): Profile name | font-size | `20px` | same | `span.j3hSz7Pd` |
| Settings main (top): Profile name | font-weight | `500` | same | `span.j3hSz7Pd` |
| Settings main (top): Profile name | line-height | `22px` | same | `span.j3hSz7Pd` |
| Settings main (top): Profile name | opacity | `1` | same | `span.j3hSz7Pd` |
| Settings main (top): Profile name | transition | `all` | same | `span.j3hSz7Pd` |
| Settings main (top): Profile name | size | `48x22` | same | `span.j3hSz7Pd` |
| Settings main (top): Profile status | color | `rgb(255, 255, 255)` | same | `div.tZY2RbGe` |
| Settings main (top): Profile status | border | `0px none rgb(255, 255, 255)` | same | `div.tZY2RbGe` |
| Settings main (top): Profile status | font-size | `16px` | same | `div.tZY2RbGe` |
| Settings main (top): Profile status | font-weight | `400` | same | `div.tZY2RbGe` |
| Settings main (top): Profile status | line-height | `24px` | same | `div.tZY2RbGe` |
| Settings main (top): Profile status | opacity | `1` | same | `div.tZY2RbGe` |
| Settings main (top): Profile status | transition | `all` | same | `div.tZY2RbGe` |
| Settings main (top): Profile status | size | `310x312` | same | `div.tZY2RbGe` |
| Settings main (top): Music strip | color | `rgb(255, 255, 255)` | same | `span.SqKmxbG0` |
| Settings main (top): Music strip | border | `0px none rgb(255, 255, 255)` | same | `span.SqKmxbG0` |
| Settings main (top): Music strip | font-size | `12px` | same | `span.SqKmxbG0` |
| Settings main (top): Music strip | font-weight | `500` | same | `span.SqKmxbG0` |
| Settings main (top): Music strip | line-height | `16px` | same | `span.SqKmxbG0` |
| Settings main (top): Music strip | opacity | `1` | same | `span.SqKmxbG0` |
| Settings main (top): Music strip | transition | `all` | same | `span.SqKmxbG0` |
| Settings main (top): Music strip | size | `245x16` | same | `span.SqKmxbG0` |
| Settings main (top): Music strip | ancestor-bg | `color(srgb 0.774902 0.479608 0.0686275) linear-gradient(rgba(255, 255, 255, 0.35) 0px, rgba(255, 255 backdrop:blur(10px) [div._6V0xlP7H 310x24, radius 0px]` | `color(srgb 0.774902 0.479608 0.0686275) linear-gradient(rgba(0, 0, 0, 0.25) 0px, rgba(0, 0, 0, 0.25) backdrop:blur(10px) [div._6V0xlP7H 310x24, radius 0px]` | `span.SqKmxbG0` |
| Settings main (top): Channel label | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `h3.EV576PM1` |
| Settings main (top): Channel label | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `h3.EV576PM1` |
| Settings main (top): Channel label | font-size | `14px` | same | `h3.EV576PM1` |
| Settings main (top): Channel label | font-weight | `500` | same | `h3.EV576PM1` |
| Settings main (top): Channel label | line-height | `21px` | same | `h3.EV576PM1` |
| Settings main (top): Channel label | opacity | `1` | same | `h3.EV576PM1` |
| Settings main (top): Channel label | transition | `all` | same | `h3.EV576PM1` |
| Settings main (top): Channel label | size | `172x21` | same | `h3.EV576PM1` |
| Settings main (top): Channel card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.title` |
| Settings main (top): Channel card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.title` |
| Settings main (top): Channel card | font-size | `16px` | same | `div.title` |
| Settings main (top): Channel card | font-weight | `400` | same | `div.title` |
| Settings main (top): Channel card | line-height | `24px` | same | `div.title` |
| Settings main (top): Channel card | opacity | `1` | same | `div.title` |
| Settings main (top): Channel card | transition | `all` | same | `div.title` |
| Settings main (top): Channel card | size | `97x24` | same | `div.title` |
| Settings main (top): Channel card | ancestor-bg | `rgba(112, 117, 121, 0.08) [a.ListItem-button 272x66, radius 27.44px]` | `rgba(170, 170, 170, 0.08) [a.ListItem-button 272x66, radius 27.44px]` | `div.title` |
| Settings main (top): Info card row title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span.title` |
| Settings main (top): Info card row title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span.title` |
| Settings main (top): Info card row title | font-size | `16px` | same | `span.title` |
| Settings main (top): Info card row title | font-weight | `400` | same | `span.title` |
| Settings main (top): Info card row title | line-height | `20px` | same | `span.title` |
| Settings main (top): Info card row title | opacity | `1` | same | `span.title` |
| Settings main (top): Info card row title | transition | `all` | same | `span.title` |
| Settings main (top): Info card row title | size | `198x20` | same | `span.title` |
| Settings main (top): Info card row title | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x316, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x316, radius 41.168px]` | `span.title` |
| Settings main (top): Info card row subtitle | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `span.subtitle` |
| Settings main (top): Info card row subtitle | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `span.subtitle` |
| Settings main (top): Info card row subtitle | font-size | `14px` | same | `span.subtitle` |
| Settings main (top): Info card row subtitle | font-weight | `400` | same | `span.subtitle` |
| Settings main (top): Info card row subtitle | line-height | `16px` | same | `span.subtitle` |
| Settings main (top): Info card row subtitle | opacity | `1` | same | `span.subtitle` |
| Settings main (top): Info card row subtitle | transition | `all` | same | `span.subtitle` |
| Settings main (top): Info card row subtitle | size | `198x16` | same | `span.subtitle` |
| Settings main (top): Info card row subtitle | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x316, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x316, radius 41.168px]` | `span.subtitle` |
| Settings main (top): Info card icon | color | `rgb(255, 255, 255)` | same | `i.icon.icon-phone-filled` |
| Settings main (top): Info card icon | border | `0px none rgb(255, 255, 255)` | same | `i.icon.icon-phone-filled` |
| Settings main (top): Info card icon | font-size | `24px` | same | `i.icon.icon-phone-filled` |
| Settings main (top): Info card icon | font-weight | `400` | same | `i.icon.icon-phone-filled` |
| Settings main (top): Info card icon | line-height | `24px` | same | `i.icon.icon-phone-filled` |
| Settings main (top): Info card icon | opacity | `1` | same | `i.icon.icon-phone-filled` |
| Settings main (top): Info card icon | transition | `all` | same | `i.icon.icon-phone-filled` |
| Settings main (top): Info card icon | size | `24x24` | same | `i.icon.icon-phone-filled` |
| Settings main (top): Info card icon | ancestor-bg | `rgb(76, 175, 80) [div.ListItem-main-icon 30x30, radius 10px]` | same | `i.icon.icon-phone-filled` |
| Settings main (top): Settings header title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3` |
| Settings main (top): Settings header title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3` |
| Settings main (top): Settings header title | font-size | `20px` | same | `h3` |
| Settings main (top): Settings header title | font-weight | `500` | same | `h3` |
| Settings main (top): Settings header title | line-height | `30px` | same | `h3` |
| Settings main (top): Settings header title | opacity | `1` | same | `h3` |
| Settings main (top): Settings header title | transition | `all` | same | `h3` |
| Settings main (top): Settings header title | size | `74x30` | same | `h3` |
| Settings main (top): Settings header title | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.left-header 320x64, radius 0px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.left-header 320x64, radius 0px]` | `h3` |
| Settings main (top): Settings header bar | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.settings-main-header` |
| Settings main (top): Settings header bar | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.settings-main-header` |
| Settings main (top): Settings header bar | font-size | `16px` | same | `div.settings-main-header` |
| Settings main (top): Settings header bar | font-weight | `400` | same | `div.settings-main-header` |
| Settings main (top): Settings header bar | line-height | `24px` | same | `div.settings-main-header` |
| Settings main (top): Settings header bar | opacity | `1` | same | `div.settings-main-header` |
| Settings main (top): Settings header bar | transition | `all` | same | `div.settings-main-header` |
| Settings main (top): Settings header bar | size | `254x40` | same | `div.settings-main-header` |
| Settings main (top): Settings header bar | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.left-header 320x64, radius 0px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.left-header 320x64, radius 0px]` | `div.settings-main-header` |
| Settings main (mid): Money row | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.KCceXcye` |
| Settings main (mid): Money row | border-radius | `27.44px` | same | `div.KCceXcye` |
| Settings main (mid): Money row | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.KCceXcye` |
| Settings main (mid): Money row | font-size | `16px` | same | `div.KCceXcye` |
| Settings main (mid): Money row | font-weight | `400` | same | `div.KCceXcye` |
| Settings main (mid): Money row | line-height | `24px` | same | `div.KCceXcye` |
| Settings main (mid): Money row | padding | `0px 16px 0px 12px` | same | `div.KCceXcye` |
| Settings main (mid): Money row | opacity | `1` | same | `div.KCceXcye` |
| Settings main (mid): Money row | transition | `all` | same | `div.KCceXcye` |
| Settings main (mid): Money row | size | `272x52` | same | `div.KCceXcye` |
| Settings main (mid): Money row | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x68, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x68, radius 41.168px]` | `div.KCceXcye` |
| Settings main (mid): Money row balance | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `span.settings-item__current-value` |
| Settings main (mid): Money row balance | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `span.settings-item__current-value` |
| Settings main (mid): Money row balance | font-size | `15px` | same | `span.settings-item__current-value` |
| Settings main (mid): Money row balance | font-weight | `400` | same | `span.settings-item__current-value` |
| Settings main (mid): Money row balance | line-height | `16px` | same | `span.settings-item__current-value` |
| Settings main (mid): Money row balance | padding | `0px 0px 0px 8px` | same | `span.settings-item__current-value` |
| Settings main (mid): Money row balance | opacity | `1` | same | `span.settings-item__current-value` |
| Settings main (mid): Money row balance | transition | `all` | same | `span.settings-item__current-value` |
| Settings main (mid): Money row balance | size | `67x16` | same | `span.settings-item__current-value` |
| Settings main (mid): Money row balance | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x68, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x68, radius 41.168px]` | `span.settings-item__current-value` |
| Settings main (mid): Section card | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `span.oLUw3n2g` |
| Settings main (mid): Section card | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `span.oLUw3n2g` |
| Settings main (mid): Section card | font-size | `14px` | same | `span.oLUw3n2g` |
| Settings main (mid): Section card | font-weight | `400` | same | `span.oLUw3n2g` |
| Settings main (mid): Section card | line-height | `16px` | same | `span.oLUw3n2g` |
| Settings main (mid): Section card | padding | `0px 0px 14px` | same | `span.oLUw3n2g` |
| Settings main (mid): Section card | opacity | `1` | same | `span.oLUw3n2g` |
| Settings main (mid): Section card | transition | `all` | same | `span.oLUw3n2g` |
| Settings main (mid): Section card | size | `198x30` | same | `span.oLUw3n2g` |
| Settings main (mid): Section card | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x804, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x804, radius 41.168px]` | `span.oLUw3n2g` |
| Settings main (mid): Item title Account | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span.KTOQUMil` |
| Settings main (mid): Item title Account | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span.KTOQUMil` |
| Settings main (mid): Item title Account | font-size | `16px` | same | `span.KTOQUMil` |
| Settings main (mid): Item title Account | font-weight | `400` | same | `span.KTOQUMil` |
| Settings main (mid): Item title Account | line-height | `20px` | same | `span.KTOQUMil` |
| Settings main (mid): Item title Account | padding | `12px 0px 0px` | same | `span.KTOQUMil` |
| Settings main (mid): Item title Account | opacity | `1` | same | `span.KTOQUMil` |
| Settings main (mid): Item title Account | transition | `all` | same | `span.KTOQUMil` |
| Settings main (mid): Item title Account | size | `198x32` | same | `span.KTOQUMil` |
| Settings main (mid): Item title Account | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x804, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x804, radius 41.168px]` | `span.KTOQUMil` |
| Settings main (mid): Item subtitle | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `span.oLUw3n2g` |
| Settings main (mid): Item subtitle | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `span.oLUw3n2g` |
| Settings main (mid): Item subtitle | font-size | `14px` | same | `span.oLUw3n2g` |
| Settings main (mid): Item subtitle | font-weight | `400` | same | `span.oLUw3n2g` |
| Settings main (mid): Item subtitle | line-height | `16px` | same | `span.oLUw3n2g` |
| Settings main (mid): Item subtitle | padding | `0px 0px 14px` | same | `span.oLUw3n2g` |
| Settings main (mid): Item subtitle | opacity | `1` | same | `span.oLUw3n2g` |
| Settings main (mid): Item subtitle | transition | `all` | same | `span.oLUw3n2g` |
| Settings main (mid): Item subtitle | size | `198x30` | same | `span.oLUw3n2g` |
| Settings main (mid): Item subtitle | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 288x804, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 288x804, radius 41.168px]` | `span.oLUw3n2g` |
| Settings main (mid): Item icon tile | color | `rgb(255, 255, 255)` | same | `i.icon.icon-account-filled` |
| Settings main (mid): Item icon tile | border | `0px none rgb(255, 255, 255)` | same | `i.icon.icon-account-filled` |
| Settings main (mid): Item icon tile | font-size | `24px` | same | `i.icon.icon-account-filled` |
| Settings main (mid): Item icon tile | font-weight | `400` | same | `i.icon.icon-account-filled` |
| Settings main (mid): Item icon tile | line-height | `24px` | same | `i.icon.icon-account-filled` |
| Settings main (mid): Item icon tile | opacity | `1` | same | `i.icon.icon-account-filled` |
| Settings main (mid): Item icon tile | transition | `all` | same | `i.icon.icon-account-filled` |
| Settings main (mid): Item icon tile | size | `24x24` | same | `i.icon.icon-account-filled` |
| Settings main (mid): Item icon tile | ancestor-bg | `rgb(33, 150, 243) [div._5bBisC6g 30x30, radius 10px]` | same | `i.icon.icon-account-filled` |
| Settings main (mid): Hover/active row (Privacy) | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span.KTOQUMil` |
| Settings main (mid): Hover/active row (Privacy) | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span.KTOQUMil` |
| Settings main (mid): Hover/active row (Privacy) | font-size | `16px` | same | `span.KTOQUMil` |
| Settings main (mid): Hover/active row (Privacy) | font-weight | `400` | same | `span.KTOQUMil` |
| Settings main (mid): Hover/active row (Privacy) | line-height | `20px` | same | `span.KTOQUMil` |
| Settings main (mid): Hover/active row (Privacy) | padding | `12px 0px 0px` | same | `span.KTOQUMil` |
| Settings main (mid): Hover/active row (Privacy) | opacity | `1` | same | `span.KTOQUMil` |
| Settings main (mid): Hover/active row (Privacy) | transition | `all` | same | `span.KTOQUMil` |
| Settings main (mid): Hover/active row (Privacy) | size | `198x32` | same | `span.KTOQUMil` |
| Settings main (mid): Hover/active row (Privacy) | ancestor-bg | `rgba(112, 117, 121, 0.08) [div.KCceXcye 272x80, radius 27.44px]` | `rgba(170, 170, 170, 0.08) [div.KCceXcye 272x80, radius 27.44px]` | `span.KTOQUMil` |
| Chat list: Left column surface | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `span.typing-status` |
| Chat list: Left column surface | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `span.typing-status` |
| Chat list: Left column surface | font-size | `16px` | same | `span.typing-status` |
| Chat list: Left column surface | font-weight | `400` | same | `span.typing-status` |
| Chat list: Left column surface | line-height | `20px` | same | `span.typing-status` |
| Chat list: Left column surface | padding | `0px 4px 0px 0px` | same | `span.typing-status` |
| Chat list: Left column surface | opacity | `1` | same | `span.typing-status` |
| Chat list: Left column surface | transition | `all` | same | `span.typing-status` |
| Chat list: Left column surface | size | `222x20` | same | `span.typing-status` |
| Chat list: Header search pill | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `#telegram-search-input` |
| Chat list: Header search pill | border-radius | `22px` | same | `#telegram-search-input` |
| Chat list: Header search pill | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `#telegram-search-input` |
| Chat list: Header search pill | font-size | `16px` | same | `#telegram-search-input` |
| Chat list: Header search pill | font-weight | `400` | same | `#telegram-search-input` |
| Chat list: Header search pill | line-height | `20px` | same | `#telegram-search-input` |
| Chat list: Header search pill | padding | `6px 9px 7px 11px` | same | `#telegram-search-input` |
| Chat list: Header search pill | opacity | `1` | same | `#telegram-search-input` |
| Chat list: Header search pill | transition | `border-color 0.15s` | same | `#telegram-search-input` |
| Chat list: Header search pill | size | `105x40` | same | `#telegram-search-input` |
| Chat list: Header search pill | ancestor-bg | `rgba(112, 117, 121, 0.12) [div.SearchInput 196x44, radius 22px]` | `rgba(170, 170, 170, 0.12) [div.SearchInput 196x44, radius 22px]` | `#telegram-search-input` |
| Chat list: Burger button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.animated-menu-icon` |
| Chat list: Burger button | background-color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.animated-menu-icon` |
| Chat list: Burger button | border-radius | `2px` | same | `div.animated-menu-icon` |
| Chat list: Burger button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.animated-menu-icon` |
| Chat list: Burger button | font-size | `16px` | same | `div.animated-menu-icon` |
| Chat list: Burger button | font-weight | `500` | same | `div.animated-menu-icon` |
| Chat list: Burger button | line-height | `19.2px` | same | `div.animated-menu-icon` |
| Chat list: Burger button | opacity | `1` | same | `div.animated-menu-icon` |
| Chat list: Burger button | transition | `transform 0.25s` | same | `div.animated-menu-icon` |
| Chat list: Burger button | size | `18x2` | same | `div.animated-menu-icon` |
| Chat list: Burger button | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.animated-menu-icon` |
| Chat list: Folder tab bar | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Chat list: Folder tab bar | border-radius | `20px` | same | `div.yrxgAXFU` |
| Chat list: Folder tab bar | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Chat list: Folder tab bar | font-size | `16px` | same | `div.yrxgAXFU` |
| Chat list: Folder tab bar | font-weight | `500` | same | `div.yrxgAXFU` |
| Chat list: Folder tab bar | line-height | `24px` | same | `div.yrxgAXFU` |
| Chat list: Folder tab bar | padding | `6px 16px` | same | `div.yrxgAXFU` |
| Chat list: Folder tab bar | opacity | `1` | same | `div.yrxgAXFU` |
| Chat list: Folder tab bar | transition | `all` | same | `div.yrxgAXFU` |
| Chat list: Folder tab bar | size | `99x36` | same | `div.yrxgAXFU` |
| Chat list: Folder tab bar | ancestor-bg | `color(srgb 1 1 1 / 0.72) backdrop:blur(20px) saturate(1.8) [div.TabList._10Yv3Mna 304x48, radius 24px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) backdrop:blur(20px) saturate(1.8) [div.TabList._10Yv3Mna 304x48, radius 24px]` | `div.yrxgAXFU` |
| Chat list: Folder tab active | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Chat list: Folder tab active | border-radius | `20px` | same | `div.yrxgAXFU` |
| Chat list: Folder tab active | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Chat list: Folder tab active | font-size | `16px` | same | `div.yrxgAXFU` |
| Chat list: Folder tab active | font-weight | `500` | same | `div.yrxgAXFU` |
| Chat list: Folder tab active | line-height | `24px` | same | `div.yrxgAXFU` |
| Chat list: Folder tab active | padding | `6px 16px` | same | `div.yrxgAXFU` |
| Chat list: Folder tab active | opacity | `1` | same | `div.yrxgAXFU` |
| Chat list: Folder tab active | transition | `all` | same | `div.yrxgAXFU` |
| Chat list: Folder tab active | size | `116x36` | same | `div.yrxgAXFU` |
| Chat list: Folder tab active | ancestor-bg | `color(srgb 1 1 1 / 0.72) backdrop:blur(20px) saturate(1.8) [div.TabList._10Yv3Mna 304x48, radius 24px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) backdrop:blur(20px) saturate(1.8) [div.TabList._10Yv3Mna 304x48, radius 24px]` | `div.yrxgAXFU` |
| Chat list: Folder tab inactive | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Chat list: Folder tab inactive | border-radius | `20px` | same | `div.yrxgAXFU` |
| Chat list: Folder tab inactive | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Chat list: Folder tab inactive | font-size | `16px` | same | `div.yrxgAXFU` |
| Chat list: Folder tab inactive | font-weight | `500` | same | `div.yrxgAXFU` |
| Chat list: Folder tab inactive | line-height | `24px` | same | `div.yrxgAXFU` |
| Chat list: Folder tab inactive | padding | `6px 16px` | same | `div.yrxgAXFU` |
| Chat list: Folder tab inactive | opacity | `1` | same | `div.yrxgAXFU` |
| Chat list: Folder tab inactive | transition | `all` | same | `div.yrxgAXFU` |
| Chat list: Folder tab inactive | size | `99x36` | same | `div.yrxgAXFU` |
| Chat list: Folder tab inactive | ancestor-bg | `color(srgb 1 1 1 / 0.72) backdrop:blur(20px) saturate(1.8) [div.TabList._10Yv3Mna 304x48, radius 24px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) backdrop:blur(20px) saturate(1.8) [div.TabList._10Yv3Mna 304x48, radius 24px]` | `div.yrxgAXFU` |
| Chat list: Folder badge | color | `rgb(255, 255, 255)` | same | `span.LLfvn-Uz` |
| Chat list: Folder badge | background-color | `rgb(51, 144, 236)` | `rgb(135, 116, 225)` | `span.LLfvn-Uz` |
| Chat list: Folder badge | border-radius | `12px` | same | `span.LLfvn-Uz` |
| Chat list: Folder badge | border | `0px none rgb(255, 255, 255)` | same | `span.LLfvn-Uz` |
| Chat list: Folder badge | font-size | `12px` | same | `span.LLfvn-Uz` |
| Chat list: Folder badge | font-weight | `500` | same | `span.LLfvn-Uz` |
| Chat list: Folder badge | line-height | `20px` | same | `span.LLfvn-Uz` |
| Chat list: Folder badge | padding | `0px 5px` | same | `span.LLfvn-Uz` |
| Chat list: Folder badge | opacity | `1` | same | `span.LLfvn-Uz` |
| Chat list: Folder badge | transition | `all` | same | `span.LLfvn-Uz` |
| Chat list: Folder badge | size | `24x20` | same | `span.LLfvn-Uz` |
| Chat list: Folder badge | ancestor-bg | `color(srgb 1 1 1 / 0.72) backdrop:blur(20px) saturate(1.8) [div.TabList._10Yv3Mna 304x48, radius 24px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) backdrop:blur(20px) saturate(1.8) [div.TabList._10Yv3Mna 304x48, radius 24px]` | `span.LLfvn-Uz` |
| Chat list: Chat row hovered (mouse) | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `span.last-message-summary.shared-canvas-container` |
| Chat list: Chat row hovered (mouse) | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `span.last-message-summary.shared-canvas-container` |
| Chat list: Chat row hovered (mouse) | font-size | `16px` | same | `span.last-message-summary.shared-canvas-container` |
| Chat list: Chat row hovered (mouse) | font-weight | `400` | same | `span.last-message-summary.shared-canvas-container` |
| Chat list: Chat row hovered (mouse) | line-height | `20px` | same | `span.last-message-summary.shared-canvas-container` |
| Chat list: Chat row hovered (mouse) | opacity | `1` | same | `span.last-message-summary.shared-canvas-container` |
| Chat list: Chat row hovered (mouse) | transition | `all` | same | `span.last-message-summary.shared-canvas-container` |
| Chat list: Chat row hovered (mouse) | size | `218x20` | same | `span.last-message-summary.shared-canvas-container` |
| Chat list: Chat title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3._8IVW0azL` |
| Chat list: Chat title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3._8IVW0azL` |
| Chat list: Chat title | font-size | `16px` | same | `h3._8IVW0azL` |
| Chat list: Chat title | font-weight | `500` | same | `h3._8IVW0azL` |
| Chat list: Chat title | line-height | `20px` | same | `h3._8IVW0azL` |
| Chat list: Chat title | opacity | `1` | same | `h3._8IVW0azL` |
| Chat list: Chat title | transition | `all` | same | `h3._8IVW0azL` |
| Chat list: Chat title | size | `159x20` | same | `h3._8IVW0azL` |
| Chat list: Chat last message | border | `0px none rgba(0, 0, 0, 0)` | same | `img.emoji.emoji-small.opacity-transition` |
| Chat list: Chat last message | font-size | `16px` | same | `img.emoji.emoji-small.opacity-transition` |
| Chat list: Chat last message | font-weight | `400` | same | `img.emoji.emoji-small.opacity-transition` |
| Chat list: Chat last message | line-height | `20px` | same | `img.emoji.emoji-small.opacity-transition` |
| Chat list: Chat last message | opacity | `1` | same | `img.emoji.emoji-small.opacity-transition` |
| Chat list: Chat last message | transition | `opacity 0.3s` | same | `img.emoji.emoji-small.opacity-transition` |
| Chat list: Chat last message | size | `16x16` | same | `img.emoji.emoji-small.opacity-transition` |
| Chat list: Chat time | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `span.time` |
| Chat list: Chat time | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `span.time` |
| Chat list: Chat time | font-size | `12px` | same | `span.time` |
| Chat list: Chat time | font-weight | `400` | same | `span.time` |
| Chat list: Chat time | line-height | `20px` | same | `span.time` |
| Chat list: Chat time | opacity | `1` | same | `span.time` |
| Chat list: Chat time | transition | `all` | same | `span.time` |
| Chat list: Chat time | size | `30x20` | same | `span.time` |
| Chat list: Unread badge muted (grey) | color | `rgb(255, 255, 255)` | same | `span.AZv7Grjw` |
| Chat list: Unread badge muted (grey) | border | `0px none rgb(255, 255, 255)` | same | `span.AZv7Grjw` |
| Chat list: Unread badge muted (grey) | font-size | `14px` | same | `span.AZv7Grjw` |
| Chat list: Unread badge muted (grey) | font-weight | `500` | same | `span.AZv7Grjw` |
| Chat list: Unread badge muted (grey) | line-height | `23px` | same | `span.AZv7Grjw` |
| Chat list: Unread badge muted (grey) | opacity | `1` | same | `span.AZv7Grjw` |
| Chat list: Unread badge muted (grey) | transition | `all` | same | `span.AZv7Grjw` |
| Chat list: Unread badge muted (grey) | size | `8x23` | same | `span.AZv7Grjw` |
| Chat list: Unread badge muted (grey) | ancestor-bg | `rgb(171, 175, 177) [div.NT-X2xr9 22x22, radius 12px]` | `rgb(113, 117, 121) [div.NT-X2xr9 22x22, radius 12px]` | `span.AZv7Grjw` |
| Chat list: Unread badge (blue) | color | `rgb(255, 255, 255)` | same | `span.AZv7Grjw` |
| Chat list: Unread badge (blue) | border | `0px none rgb(255, 255, 255)` | same | `span.AZv7Grjw` |
| Chat list: Unread badge (blue) | font-size | `14px` | same | `span.AZv7Grjw` |
| Chat list: Unread badge (blue) | font-weight | `500` | same | `span.AZv7Grjw` |
| Chat list: Unread badge (blue) | line-height | `23px` | same | `span.AZv7Grjw` |
| Chat list: Unread badge (blue) | opacity | `1` | same | `span.AZv7Grjw` |
| Chat list: Unread badge (blue) | transition | `all` | same | `span.AZv7Grjw` |
| Chat list: Unread badge (blue) | size | `8x23` | same | `span.AZv7Grjw` |
| Chat list: Unread badge (blue) | ancestor-bg | `rgb(51, 144, 236) [div.NT-X2xr9 22x22, radius 12px]` | `rgb(135, 116, 225) [div.NT-X2xr9 22x22, radius 12px]` | `span.AZv7Grjw` |
| Chat list: UNREAD tag | color | `rgb(212, 82, 70)` | same | `div.peer-color-0` |
| Chat list: UNREAD tag | background-color | `rgba(212, 82, 70, 0.1)` | same | `div.peer-color-0` |
| Chat list: UNREAD tag | border-radius | `4px` | same | `div.peer-color-0` |
| Chat list: UNREAD tag | border | `0px none rgb(212, 82, 70)` | same | `div.peer-color-0` |
| Chat list: UNREAD tag | font-size | `12px` | same | `div.peer-color-0` |
| Chat list: UNREAD tag | font-weight | `500` | same | `div.peer-color-0` |
| Chat list: UNREAD tag | line-height | `12px` | same | `div.peer-color-0` |
| Chat list: UNREAD tag | padding | `2px 4px` | same | `div.peer-color-0` |
| Chat list: UNREAD tag | opacity | `1` | same | `div.peer-color-0` |
| Chat list: UNREAD tag | transition | `all` | same | `div.peer-color-0` |
| Chat list: UNREAD tag | size | `54x18` | same | `div.peer-color-0` |
| Chat list: Pinned icon | color | `rgb(171, 175, 177)` | `rgb(162, 162, 162)` | `i.icon.icon-pin-filled` |
| Chat list: Pinned icon | border | `0px none rgb(171, 175, 177)` | `0px none rgb(162, 162, 162)` | `i.icon.icon-pin-filled` |
| Chat list: Pinned icon | font-size | `16px` | same | `i.icon.icon-pin-filled` |
| Chat list: Pinned icon | font-weight | `400` | same | `i.icon.icon-pin-filled` |
| Chat list: Pinned icon | line-height | `16px` | same | `i.icon.icon-pin-filled` |
| Chat list: Pinned icon | opacity | `1` | same | `i.icon.icon-pin-filled` |
| Chat list: Pinned icon | transition | `all` | same | `i.icon.icon-pin-filled` |
| Chat list: Pinned icon | size | `16x22` | same | `i.icon.icon-pin-filled` |
| Chat list: Open button (ad) | color | `rgb(255, 255, 255)` | same | `button.Button.tiny.primary` |
| Chat list: Open button (ad) | background-color | `rgb(51, 144, 236)` | `rgb(135, 116, 225)` | `button.Button.tiny.primary` |
| Chat list: Open button (ad) | border-radius | `12px` | same | `button.Button.tiny.primary` |
| Chat list: Open button (ad) | border | `0px none rgb(255, 255, 255)` | same | `button.Button.tiny.primary` |
| Chat list: Open button (ad) | font-size | `14px` | same | `button.Button.tiny.primary` |
| Chat list: Open button (ad) | font-weight | `500` | same | `button.Button.tiny.primary` |
| Chat list: Open button (ad) | line-height | `23px` | same | `button.Button.tiny.primary` |
| Chat list: Open button (ad) | padding | `0px 7px` | same | `button.Button.tiny.primary` |
| Chat list: Open button (ad) | opacity | `1` | same | `button.Button.tiny.primary` |
| Chat list: Open button (ad) | transition | `background-color 0.2s, color 0.2s, opacity 0.2s` | same | `button.Button.tiny.primary` |
| Chat list: Open button (ad) | size | `55x23` | same | `button.Button.tiny.primary` |
| Chat list: Chat row selected | color | `rgb(255, 255, 255)` | same | `div.info-row` |
| Chat list: Chat row selected | border | `0px none rgb(255, 255, 255)` | same | `div.info-row` |
| Chat list: Chat row selected | font-size | `16px` | same | `div.info-row` |
| Chat list: Chat row selected | font-weight | `400` | same | `div.info-row` |
| Chat list: Chat row selected | line-height | `20px` | same | `div.info-row` |
| Chat list: Chat row selected | opacity | `1` | same | `div.info-row` |
| Chat list: Chat row selected | transition | `all` | same | `div.info-row` |
| Chat list: Chat row selected | size | `222x20` | same | `div.info-row` |
| Chat list: Chat row selected | ancestor-bg | `rgb(51, 144, 236) [a.ListItem-button 302x72, radius 27.44px]` | `rgb(135, 116, 225) [a.ListItem-button 302x72, radius 27.44px]` | `div.info-row` |
| Chat list (by selector): Chat row (.chat-item-clickable first) | color | `rgb(0, 0, 0)` | same | `.chat-item-clickable` |
| Chat list (by selector): Chat row (.chat-item-clickable first) | border | `0px none rgb(0, 0, 0)` | same | `.chat-item-clickable` |
| Chat list (by selector): Chat row (.chat-item-clickable first) | font-size | `16px` | same | `.chat-item-clickable` |
| Chat list (by selector): Chat row (.chat-item-clickable first) | font-weight | `400` | same | `.chat-item-clickable` |
| Chat list (by selector): Chat row (.chat-item-clickable first) | line-height | `24px` | same | `.chat-item-clickable` |
| Chat list (by selector): Chat row (.chat-item-clickable first) | opacity | `1` | same | `.chat-item-clickable` |
| Chat list (by selector): Chat row (.chat-item-clickable first) | transition | `all` | same | `.chat-item-clickable` |
| Chat list (by selector): Chat row (.chat-item-clickable first) | size | `302x72` | same | `.chat-item-clickable` |
| Chat list (by selector): Chat row selected | color | `rgb(0, 0, 0)` | same | `.chat-item-clickable.selected, .ListItem.selected .chat-item-clickable, .selected` |
| Chat list (by selector): Chat row selected | border | `0px none rgb(0, 0, 0)` | same | `.chat-item-clickable.selected, .ListItem.selected .chat-item-clickable, .selected` |
| Chat list (by selector): Chat row selected | font-size | `16px` | same | `.chat-item-clickable.selected, .ListItem.selected .chat-item-clickable, .selected` |
| Chat list (by selector): Chat row selected | font-weight | `400` | same | `.chat-item-clickable.selected, .ListItem.selected .chat-item-clickable, .selected` |
| Chat list (by selector): Chat row selected | line-height | `24px` | same | `.chat-item-clickable.selected, .ListItem.selected .chat-item-clickable, .selected` |
| Chat list (by selector): Chat row selected | opacity | `1` | same | `.chat-item-clickable.selected, .ListItem.selected .chat-item-clickable, .selected` |
| Chat list (by selector): Chat row selected | transition | `all` | same | `.chat-item-clickable.selected, .ListItem.selected .chat-item-clickable, .selected` |
| Chat list (by selector): Chat row selected | size | `302x72` | same | `.chat-item-clickable.selected, .ListItem.selected .chat-item-clickable, .selected` |
| Chat list (by selector): Chat list scroller | color | `rgb(0, 0, 0)` | same | `.chat-list` |
| Chat list (by selector): Chat list scroller | border | `0px none rgb(0, 0, 0)` | same | `.chat-list` |
| Chat list (by selector): Chat list scroller | font-size | `16px` | same | `.chat-list` |
| Chat list (by selector): Chat list scroller | font-weight | `400` | same | `.chat-list` |
| Chat list (by selector): Chat list scroller | line-height | `24px` | same | `.chat-list` |
| Chat list (by selector): Chat list scroller | padding | `30px 0px 8px 8px` | same | `.chat-list` |
| Chat list (by selector): Chat list scroller | opacity | `1` | same | `.chat-list` |
| Chat list (by selector): Chat list scroller | transition | `scrollbar-color 0.3s` | same | `.chat-list` |
| Chat list (by selector): Chat list scroller | size | `320x772` | same | `.chat-list` |
| Chat list (by selector): Left column root | color | `rgb(0, 0, 0)` | same | `#LeftColumn` |
| Chat list (by selector): Left column root | border-radius | `41.168px` | same | `#LeftColumn` |
| Chat list (by selector): Left column root | border | `0px none rgb(0, 0, 0)` | same | `#LeftColumn` |
| Chat list (by selector): Left column root | font-size | `16px` | same | `#LeftColumn` |
| Chat list (by selector): Left column root | font-weight | `400` | same | `#LeftColumn` |
| Chat list (by selector): Left column root | line-height | `24px` | same | `#LeftColumn` |
| Chat list (by selector): Left column root | box-shadow | `rgba(0, 0, 0, 0.16) 0px 4px 20px -4px, rgba(0, 0, 0, 0.03) 0px 0px 0px 1px` | same | `#LeftColumn` |
| Chat list (by selector): Left column root | opacity | `1` | same | `#LeftColumn` |
| Chat list (by selector): Left column root | transition | `all` | same | `#LeftColumn` |
| Chat list (by selector): Left column root | size | `320x868` | same | `#LeftColumn` |
| Profile (right column): Right column surface | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3._8IVW0azL` |
| Profile (right column): Right column surface | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3._8IVW0azL` |
| Profile (right column): Right column surface | font-size | `16px` | same | `h3._8IVW0azL` |
| Profile (right column): Right column surface | font-weight | `500` | same | `h3._8IVW0azL` |
| Profile (right column): Right column surface | line-height | `24px` | same | `h3._8IVW0azL` |
| Profile (right column): Right column surface | opacity | `1` | same | `h3._8IVW0azL` |
| Profile (right column): Right column surface | transition | `all` | same | `h3._8IVW0azL` |
| Profile (right column): Right column surface | size | `133x24` | same | `h3._8IVW0azL` |
| Profile (right column): Right column surface | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 272x82, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 272x82, radius 41.168px]` | `h3._8IVW0azL` |
| Profile (right column): Profile title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3.title` |
| Profile (right column): Profile title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3.title` |
| Profile (right column): Profile title | font-size | `20px` | same | `h3.title` |
| Profile (right column): Profile title | font-weight | `500` | same | `h3.title` |
| Profile (right column): Profile title | line-height | `30px` | same | `h3.title` |
| Profile (right column): Profile title | opacity | `1` | same | `h3.title` |
| Profile (right column): Profile title | transition | `all` | same | `h3.title` |
| Profile (right column): Profile title | size | `81x30` | same | `h3.title` |
| Profile (right column): Profile title | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `h3.title` |
| Profile (right column): Close button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.animated-close-icon` |
| Profile (right column): Close button | background-color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.animated-close-icon` |
| Profile (right column): Close button | border-radius | `2px` | same | `div.animated-close-icon` |
| Profile (right column): Close button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.animated-close-icon` |
| Profile (right column): Close button | font-size | `16px` | same | `div.animated-close-icon` |
| Profile (right column): Close button | font-weight | `500` | same | `div.animated-close-icon` |
| Profile (right column): Close button | line-height | `19.2px` | same | `div.animated-close-icon` |
| Profile (right column): Close button | opacity | `1` | same | `div.animated-close-icon` |
| Profile (right column): Close button | transition | `transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)` | same | `div.animated-close-icon` |
| Profile (right column): Close button | size | `14x14` | same | `div.animated-close-icon` |
| Profile (right column): Close button | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.animated-close-icon` |
| Profile (right column): Edit button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `i.icon.icon-edit` |
| Profile (right column): Edit button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `i.icon.icon-edit` |
| Profile (right column): Edit button | font-size | `24px` | same | `i.icon.icon-edit` |
| Profile (right column): Edit button | font-weight | `400` | same | `i.icon.icon-edit` |
| Profile (right column): Edit button | line-height | `24px` | same | `i.icon.icon-edit` |
| Profile (right column): Edit button | opacity | `1` | same | `i.icon.icon-edit` |
| Profile (right column): Edit button | transition | `all` | same | `i.icon.icon-edit` |
| Profile (right column): Edit button | size | `24x24` | same | `i.icon.icon-edit` |
| Profile (right column): Avatar | color | `rgb(255, 255, 255)` | same | `img.avatar-media.opacity-transition.slow` |
| Profile (right column): Avatar | border | `0px none rgb(255, 255, 255)` | same | `img.avatar-media.opacity-transition.slow` |
| Profile (right column): Avatar | font-size | `56px` | same | `img.avatar-media.opacity-transition.slow` |
| Profile (right column): Avatar | font-weight | `700` | same | `img.avatar-media.opacity-transition.slow` |
| Profile (right column): Avatar | line-height | `84px` | same | `img.avatar-media.opacity-transition.slow` |
| Profile (right column): Avatar | opacity | `1` | same | `img.avatar-media.opacity-transition.slow` |
| Profile (right column): Avatar | transition | `opacity 0.3s` | same | `img.avatar-media.opacity-transition.slow` |
| Profile (right column): Avatar | size | `120x120` | same | `img.avatar-media.opacity-transition.slow` |
| Profile (right column): Avatar | ancestor-bg | `rgba(0, 0, 0, 0) linear-gradient(rgb(255, 255, 255) -300%, rgb(217, 85, 116)) [div.inner 120x120, radius 50%]` | same | `img.avatar-media.opacity-transition.slow` |
| Profile (right column): Name | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span.j3hSz7Pd` |
| Profile (right column): Name | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span.j3hSz7Pd` |
| Profile (right column): Name | font-size | `20px` | same | `span.j3hSz7Pd` |
| Profile (right column): Name | font-weight | `500` | same | `span.j3hSz7Pd` |
| Profile (right column): Name | line-height | `22px` | same | `span.j3hSz7Pd` |
| Profile (right column): Name | opacity | `1` | same | `span.j3hSz7Pd` |
| Profile (right column): Name | transition | `all` | same | `span.j3hSz7Pd` |
| Profile (right column): Name | size | `72x22` | same | `span.j3hSz7Pd` |
| Profile (right column): Name | ancestor-bg | `rgba(0, 0, 0, 0) linear-gradient(0deg, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0) [div._90WkAGEa 294x82, radius 0px]` | same | `span.j3hSz7Pd` |
| Profile (right column): Status | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.tZY2RbGe` |
| Profile (right column): Status | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.tZY2RbGe` |
| Profile (right column): Status | font-size | `16px` | same | `div.tZY2RbGe` |
| Profile (right column): Status | font-weight | `400` | same | `div.tZY2RbGe` |
| Profile (right column): Status | line-height | `24px` | same | `div.tZY2RbGe` |
| Profile (right column): Status | opacity | `1` | same | `div.tZY2RbGe` |
| Profile (right column): Status | transition | `all` | same | `div.tZY2RbGe` |
| Profile (right column): Status | size | `294x340` | same | `div.tZY2RbGe` |
| Profile (right column): Status | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.tZY2RbGe` |
| Profile (right column): Info card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.ListItem-button` |
| Profile (right column): Info card | border-radius | `27.44px` | same | `div.ListItem-button` |
| Profile (right column): Info card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.ListItem-button` |
| Profile (right column): Info card | font-size | `16px` | same | `div.ListItem-button` |
| Profile (right column): Info card | font-weight | `400` | same | `div.ListItem-button` |
| Profile (right column): Info card | line-height | `24px` | same | `div.ListItem-button` |
| Profile (right column): Info card | padding | `0px 16px 0px 12px` | same | `div.ListItem-button` |
| Profile (right column): Info card | opacity | `1` | same | `div.ListItem-button` |
| Profile (right column): Info card | transition | `all` | same | `div.ListItem-button` |
| Profile (right column): Info card | size | `256x64` | same | `div.ListItem-button` |
| Profile (right column): Info card | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 272x312, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 272x312, radius 41.168px]` | `div.ListItem-button` |
| Profile (right column): Info row title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span.title` |
| Profile (right column): Info row title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span.title` |
| Profile (right column): Info row title | font-size | `16px` | same | `span.title` |
| Profile (right column): Info row title | font-weight | `400` | same | `span.title` |
| Profile (right column): Info row title | line-height | `20px` | same | `span.title` |
| Profile (right column): Info row title | opacity | `1` | same | `span.title` |
| Profile (right column): Info row title | transition | `all` | same | `span.title` |
| Profile (right column): Info row title | size | `182x20` | same | `span.title` |
| Profile (right column): Info row title | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 272x312, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 272x312, radius 41.168px]` | `span.title` |
| Profile (right column): Info row subtitle | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `span.subtitle` |
| Profile (right column): Info row subtitle | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `span.subtitle` |
| Profile (right column): Info row subtitle | font-size | `14px` | same | `span.subtitle` |
| Profile (right column): Info row subtitle | font-weight | `400` | same | `span.subtitle` |
| Profile (right column): Info row subtitle | line-height | `16px` | same | `span.subtitle` |
| Profile (right column): Info row subtitle | opacity | `1` | same | `span.subtitle` |
| Profile (right column): Info row subtitle | transition | `all` | same | `span.subtitle` |
| Profile (right column): Info row subtitle | size | `182x16` | same | `span.subtitle` |
| Profile (right column): Info row subtitle | ancestor-bg | `color(srgb 1 1 1 / 0.72) [div.el8NUNfA 272x312, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.7) [div.el8NUNfA 272x312, radius 41.168px]` | `span.subtitle` |
| Profile (right column): Info icon tile | color | `rgb(255, 255, 255)` | same | `i.icon.icon-phone-filled` |
| Profile (right column): Info icon tile | border | `0px none rgb(255, 255, 255)` | same | `i.icon.icon-phone-filled` |
| Profile (right column): Info icon tile | font-size | `24px` | same | `i.icon.icon-phone-filled` |
| Profile (right column): Info icon tile | font-weight | `400` | same | `i.icon.icon-phone-filled` |
| Profile (right column): Info icon tile | line-height | `24px` | same | `i.icon.icon-phone-filled` |
| Profile (right column): Info icon tile | opacity | `1` | same | `i.icon.icon-phone-filled` |
| Profile (right column): Info icon tile | transition | `all` | same | `i.icon.icon-phone-filled` |
| Profile (right column): Info icon tile | size | `24x24` | same | `i.icon.icon-phone-filled` |
| Profile (right column): Info icon tile | ancestor-bg | `rgb(76, 175, 80) [div.ListItem-main-icon 30x30, radius 10px]` | same | `i.icon.icon-phone-filled` |
| Profile (right column): Toggle (Notifications) | color | `rgb(51, 144, 236)` | `rgb(135, 116, 225)` | `span.JcYJmb66` |
| Profile (right column): Toggle (Notifications) | background-color | `rgb(255, 255, 255)` | `rgb(33, 33, 33)` | `span.JcYJmb66` |
| Profile (right column): Toggle (Notifications) | border-radius | `50%` | same | `span.JcYJmb66` |
| Profile (right column): Toggle (Notifications) | border | `2px solid rgb(51, 144, 236)` | `2px solid rgb(135, 116, 225)` | `span.JcYJmb66` |
| Profile (right column): Toggle (Notifications) | font-size | `16px` | same | `span.JcYJmb66` |
| Profile (right column): Toggle (Notifications) | font-weight | `400` | same | `span.JcYJmb66` |
| Profile (right column): Toggle (Notifications) | line-height | `24px` | same | `span.JcYJmb66` |
| Profile (right column): Toggle (Notifications) | opacity | `1` | same | `span.JcYJmb66` |
| Profile (right column): Toggle (Notifications) | transition | `transform 0.15s, border-color 0.15s` | same | `span.JcYJmb66` |
| Profile (right column): Toggle (Notifications) | size | `20x20` | same | `span.JcYJmb66` |
| Profile (right column): Toggle (Notifications) | ancestor-bg | `rgb(51, 144, 236) [span._5wY4L9f0 30x14, radius 10px]` | `rgb(135, 116, 225) [span._5wY4L9f0 30x14, radius 10px]` | `span.JcYJmb66` |

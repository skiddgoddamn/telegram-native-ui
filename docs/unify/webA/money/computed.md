# money zone: Web A computed (Money wallet, Stars, Gifts, Premium)

Method: elementFromPoint + getComputedStyle; 'ancestor-bg' = nearest ancestor with non-transparent bg/backdrop. Classes are hashed, selector column shows tag + stable classes only. Theme switched by emulateMedia colorScheme (works for Web A).

## Screenshots (money/*.png, each in -light and -dark)
- money: Money wallet modal (Settings > Money): GRAM balance card with gift stickers, Add Funds/Send primary buttons, Earn row, Transactions|Collectibles segmented tabs, tx list. Modal is a native dialog element, radius ~41px, width 388.
- money-scrolled: tx list scrolled; tabs/title become sticky translucent header over content.
- tx-detail: Transaction screen (gift image, big amount with small fraction, USD, subtitle, Fee/Date table). Slide transition from list.
- add-funds: Add Funds screen, blue (#3390ec-like) page with QR card and Buy with cash or crypto pill button. Wallet address visible, not copied.
- collectibles: Collectibles tab grid (3 col, On Card ribbon).
- stars: My Stars: Telegram Stars hero, Buy More Stars primary, Gift Stars link, tabs All/Incoming/Outgoing, tx list with negative red amounts.
- stars-tx-detail: stacked slim modal: gift hero (green gradient), Reason/Transaction ID/Date table, Terms note, OK button.
- buy-stars: Buy More Stars options grid (+100 ... +150000) with RUB prices, Show More Options. Viewed only, nothing selected.
- gifts: Gift recipient picker (Gift Premium or Stars), translucent surface, search, contact list.
- gift-shop: after choosing a contact: Gift Premium (3 months/6 months/1 year cards with discount ribbons, Stars alt price), Send a Gift grid with price pills, balance toast pill (Your balance is 4 stars / Get More Stars). Nothing purchased.
- premium: Telegram Premium screen (account is subscribed: You are all set), feature list; surface translucent.

## Animations (document.getAnimations on open)
- Modal open: opacity 150ms ease (Modal, class slim), transform 200ms ease (modal-dialog); close button bg/color 200ms ease; primary Button background-color 200ms ease; opacity-transition 300ms ease for sticker/hero.
- Screen change inside wallet dialog (list to detail): Transition_slide fade-in/out-opacity + slide-fade-in/out-move 300ms linear; header back icon animated-close-icon transform 300ms cubic-bezier(0.25,1,0.5,1); opacity 200ms ease-in-out on header.
- Wallet and stars heroes: AnimatedSticker + sparkle particle canvas.

## Computed styles

| element | property | light | dark | selector |
|---|---|---|---|---|
| Money: Modal dialog | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.Transition_slide.Transition_slide-active` |
| Money: Modal dialog | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.Transition_slide.Transition_slide-active` |
| Money: Modal dialog | font-size | `18px` | same | `div.Transition_slide.Transition_slide-active` |
| Money: Modal dialog | font-weight | `500` | same | `div.Transition_slide.Transition_slide-active` |
| Money: Modal dialog | line-height | `22.5px` | same | `div.Transition_slide.Transition_slide-active` |
| Money: Modal dialog | opacity | `1` | same | `div.Transition_slide.Transition_slide-active` |
| Money: Modal dialog | transition | `all` | same | `div.Transition_slide.Transition_slide-active` |
| Money: Modal dialog | size | `308x56` | same | `div.Transition_slide.Transition_slide-active` |
| Money: Title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span.kJl1q1cH` |
| Money: Title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span.kJl1q1cH` |
| Money: Title | font-size | `18px` | same | `span.kJl1q1cH` |
| Money: Title | font-weight | `500` | same | `span.kJl1q1cH` |
| Money: Title | line-height | `22.5px` | same | `span.kJl1q1cH` |
| Money: Title | opacity | `1` | same | `span.kJl1q1cH` |
| Money: Title | transition | `all` | same | `span.kJl1q1cH` |
| Money: Title | size | `54x23` | same | `span.kJl1q1cH` |
| Money: Balance card | color | `rgb(255, 255, 255)` | same | `div.k-kW-BfL` |
| Money: Balance card | background-image | `linear-gradient(145deg, rgb(92, 200, 255) 0%, rgb(0, 136, 255) 46%, rgb(0, 87, 194) 100%)` | same | `div.k-kW-BfL` |
| Money: Balance card | border-radius | `28px` | same | `div.k-kW-BfL` |
| Money: Balance card | border | `0px none rgb(255, 255, 255)` | same | `div.k-kW-BfL` |
| Money: Balance card | font-size | `16px` | same | `div.k-kW-BfL` |
| Money: Balance card | font-weight | `400` | same | `div.k-kW-BfL` |
| Money: Balance card | line-height | `24px` | same | `div.k-kW-BfL` |
| Money: Balance card | opacity | `1` | same | `div.k-kW-BfL` |
| Money: Balance card | transition | `all` | same | `div.k-kW-BfL` |
| Money: Balance card | size | `388x231` | same | `div.k-kW-BfL` |
| Money: Balance amount | color | `rgb(255, 255, 255)` | same | `span._6DSB8O4t` |
| Money: Balance amount | border | `0px none rgb(255, 255, 255)` | same | `span._6DSB8O4t` |
| Money: Balance amount | font-size | `20.7857px` | same | `span._6DSB8O4t` |
| Money: Balance amount | font-weight | `500` | same | `span._6DSB8O4t` |
| Money: Balance amount | line-height | `32.3333px` | same | `span._6DSB8O4t` |
| Money: Balance amount | opacity | `1` | same | `span._6DSB8O4t` |
| Money: Balance amount | transition | `all` | same | `span._6DSB8O4t` |
| Money: Balance amount | size | `30x32` | same | `span._6DSB8O4t` |
| Money: Balance amount | ancestor-bg | `rgba(0, 0, 0, 0) linear-gradient(145deg, rgb(92, 200, 255) 0%, rgb(0, 136, 25 [div.k-kW-BfL 388x231, radius 28px]` | same | `span._6DSB8O4t` |
| Money: Add Funds button | color | `rgb(255, 255, 255)` | same | `button.Button.default.primary` |
| Money: Add Funds button | background-color | `rgb(51, 144, 236)` | `rgb(135, 116, 225)` | `button.Button.default.primary` |
| Money: Add Funds button | border-radius | `28px` | same | `button.Button.default.primary` |
| Money: Add Funds button | border | `0px none rgb(255, 255, 255)` | same | `button.Button.default.primary` |
| Money: Add Funds button | font-size | `16px` | same | `button.Button.default.primary` |
| Money: Add Funds button | font-weight | `500` | same | `button.Button.default.primary` |
| Money: Add Funds button | line-height | `19.2px` | same | `button.Button.default.primary` |
| Money: Add Funds button | padding | `8px 12px` | same | `button.Button.default.primary` |
| Money: Add Funds button | opacity | `1` | same | `button.Button.default.primary` |
| Money: Add Funds button | transition | `background-color 0.2s, color 0.2s, opacity 0.2s` | same | `button.Button.default.primary` |
| Money: Add Funds button | size | `189x48` | same | `button.Button.default.primary` |
| Money: Earn row | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span.kWcRJt0-` |
| Money: Earn row | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span.kWcRJt0-` |
| Money: Earn row | font-size | `16px` | same | `span.kWcRJt0-` |
| Money: Earn row | font-weight | `500` | same | `span.kWcRJt0-` |
| Money: Earn row | line-height | `20px` | same | `span.kWcRJt0-` |
| Money: Earn row | opacity | `1` | same | `span.kWcRJt0-` |
| Money: Earn row | transition | `all` | same | `span.kWcRJt0-` |
| Money: Earn row | size | `152x20` | same | `span.kWcRJt0-` |
| Money: Earn row | ancestor-bg | `color(srgb 1 1 1) [div.el8NUNfA 388x74, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412) [div.el8NUNfA 388x74, radius 41.168px]` | `span.kWcRJt0-` |
| Money: Earn title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span.kWcRJt0-` |
| Money: Earn title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span.kWcRJt0-` |
| Money: Earn title | font-size | `16px` | same | `span.kWcRJt0-` |
| Money: Earn title | font-weight | `500` | same | `span.kWcRJt0-` |
| Money: Earn title | line-height | `20px` | same | `span.kWcRJt0-` |
| Money: Earn title | opacity | `1` | same | `span.kWcRJt0-` |
| Money: Earn title | transition | `all` | same | `span.kWcRJt0-` |
| Money: Earn title | size | `152x20` | same | `span.kWcRJt0-` |
| Money: Earn title | ancestor-bg | `color(srgb 1 1 1) [div.el8NUNfA 388x74, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412) [div.el8NUNfA 388x74, radius 41.168px]` | `span.kWcRJt0-` |
| Money: Earn subtitle | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `span.kWcRJt0-` |
| Money: Earn subtitle | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `span.kWcRJt0-` |
| Money: Earn subtitle | font-size | `14px` | same | `span.kWcRJt0-` |
| Money: Earn subtitle | font-weight | `400` | same | `span.kWcRJt0-` |
| Money: Earn subtitle | line-height | `16px` | same | `span.kWcRJt0-` |
| Money: Earn subtitle | opacity | `1` | same | `span.kWcRJt0-` |
| Money: Earn subtitle | transition | `all` | same | `span.kWcRJt0-` |
| Money: Earn subtitle | size | `115x16` | same | `span.kWcRJt0-` |
| Money: Earn subtitle | ancestor-bg | `color(srgb 1 1 1) [div.el8NUNfA 388x74, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412) [div.el8NUNfA 388x74, radius 41.168px]` | `span.kWcRJt0-` |
| Money: Tab group container | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.TabList._10Yv3Mna` |
| Money: Tab group container | background-color | `color(srgb 1 1 1)` | `color(srgb 0.129412 0.129412 0.129412)` | `div.TabList._10Yv3Mna` |
| Money: Tab group container | border-radius | `24px` | same | `div.TabList._10Yv3Mna` |
| Money: Tab group container | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.TabList._10Yv3Mna` |
| Money: Tab group container | font-size | `16px` | same | `div.TabList._10Yv3Mna` |
| Money: Tab group container | font-weight | `400` | same | `div.TabList._10Yv3Mna` |
| Money: Tab group container | line-height | `24px` | same | `div.TabList._10Yv3Mna` |
| Money: Tab group container | box-shadow | `color(srgb 1 1 1 / 0.85098) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.54902) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0px` | `color(srgb 1 1 1 / 0.101961) 0px 1px 0px 0px inset, color(srgb 1 1 1 / 0.0509804) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0p` | `div.TabList._10Yv3Mna` |
| Money: Tab group container | padding | `6px 4px` | same | `div.TabList._10Yv3Mna` |
| Money: Tab group container | opacity | `1` | same | `div.TabList._10Yv3Mna` |
| Money: Tab group container | transition | `opacity 0.15s` | same | `div.TabList._10Yv3Mna` |
| Money: Tab group container | size | `388x48` | same | `div.TabList._10Yv3Mna` |
| Money: Tab active | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Money: Tab active | border-radius | `20px` | same | `div.yrxgAXFU` |
| Money: Tab active | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Money: Tab active | font-size | `16px` | same | `div.yrxgAXFU` |
| Money: Tab active | font-weight | `500` | same | `div.yrxgAXFU` |
| Money: Tab active | line-height | `24px` | same | `div.yrxgAXFU` |
| Money: Tab active | padding | `6px 16px` | same | `div.yrxgAXFU` |
| Money: Tab active | opacity | `1` | same | `div.yrxgAXFU` |
| Money: Tab active | transition | `all` | same | `div.yrxgAXFU` |
| Money: Tab active | size | `125x36` | same | `div.yrxgAXFU` |
| Money: Tab active | ancestor-bg | `color(srgb 1 1 1) [div.TabList._10Yv3Mna 388x48, radius 24px]` | `color(srgb 0.129412 0.129412 0.129412) [div.TabList._10Yv3Mna 388x48, radius 24px]` | `div.yrxgAXFU` |
| Money: Tab inactive | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Money: Tab inactive | border-radius | `20px` | same | `div.yrxgAXFU` |
| Money: Tab inactive | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Money: Tab inactive | font-size | `16px` | same | `div.yrxgAXFU` |
| Money: Tab inactive | font-weight | `500` | same | `div.yrxgAXFU` |
| Money: Tab inactive | line-height | `24px` | same | `div.yrxgAXFU` |
| Money: Tab inactive | padding | `6px 16px` | same | `div.yrxgAXFU` |
| Money: Tab inactive | opacity | `1` | same | `div.yrxgAXFU` |
| Money: Tab inactive | transition | `all` | same | `div.yrxgAXFU` |
| Money: Tab inactive | size | `116x36` | same | `div.yrxgAXFU` |
| Money: Tab inactive | ancestor-bg | `color(srgb 1 1 1) [div.TabList._10Yv3Mna 388x48, radius 24px]` | `color(srgb 0.129412 0.129412 0.129412) [div.TabList._10Yv3Mna 388x48, radius 24px]` | `div.yrxgAXFU` |
| Money: Tx list card | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `span.G8pYC8hJ` |
| Money: Tx list card | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `span.G8pYC8hJ` |
| Money: Tx list card | font-size | `14px` | same | `span.G8pYC8hJ` |
| Money: Tx list card | font-weight | `400` | same | `span.G8pYC8hJ` |
| Money: Tx list card | line-height | `18px` | same | `span.G8pYC8hJ` |
| Money: Tx list card | opacity | `1` | same | `span.G8pYC8hJ` |
| Money: Tx list card | transition | `all` | same | `span.G8pYC8hJ` |
| Money: Tx list card | size | `117x18` | same | `span.G8pYC8hJ` |
| Money: Tx list card | ancestor-bg | `color(srgb 1 1 1) [div.el8NUNfA 388x4300, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412) [div.el8NUNfA 388x4300, radius 41.168px]` | `span.G8pYC8hJ` |
| Money: Tx name | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3.aA-bVoHJ` |
| Money: Tx name | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3.aA-bVoHJ` |
| Money: Tx name | font-size | `16px` | same | `h3.aA-bVoHJ` |
| Money: Tx name | font-weight | `500` | same | `h3.aA-bVoHJ` |
| Money: Tx name | line-height | `21px` | same | `h3.aA-bVoHJ` |
| Money: Tx name | opacity | `1` | same | `h3.aA-bVoHJ` |
| Money: Tx name | transition | `all` | same | `h3.aA-bVoHJ` |
| Money: Tx name | size | `214x21` | same | `h3.aA-bVoHJ` |
| Money: Tx name | ancestor-bg | `color(srgb 1 1 1) [div.el8NUNfA 388x4300, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412) [div.el8NUNfA 388x4300, radius 41.168px]` | `h3.aA-bVoHJ` |
| Money: Tx amount positive | color | `rgb(0, 199, 62)` | same | `span._31jwtXm1` |
| Money: Tx amount positive | border | `0px none rgb(0, 199, 62)` | same | `span._31jwtXm1` |
| Money: Tx amount positive | font-size | `16px` | same | `span._31jwtXm1` |
| Money: Tx amount positive | font-weight | `500` | same | `span._31jwtXm1` |
| Money: Tx amount positive | line-height | `21px` | same | `span._31jwtXm1` |
| Money: Tx amount positive | opacity | `1` | same | `span._31jwtXm1` |
| Money: Tx amount positive | transition | `all` | same | `span._31jwtXm1` |
| Money: Tx amount positive | size | `72x21` | same | `span._31jwtXm1` |
| Money: Tx amount positive | ancestor-bg | `color(srgb 1 1 1) [div.el8NUNfA 388x4300, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412) [div.el8NUNfA 388x4300, radius 41.168px]` | `span._31jwtXm1` |
| Money: Tx desc | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `p.wWstRxwr` |
| Money: Tx desc | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `p.wWstRxwr` |
| Money: Tx desc | font-size | `14px` | same | `p.wWstRxwr` |
| Money: Tx desc | font-weight | `400` | same | `p.wWstRxwr` |
| Money: Tx desc | line-height | `20px` | same | `p.wWstRxwr` |
| Money: Tx desc | opacity | `1` | same | `p.wWstRxwr` |
| Money: Tx desc | transition | `all` | same | `p.wWstRxwr` |
| Money: Tx desc | size | `214x20` | same | `p.wWstRxwr` |
| Money: Tx desc | ancestor-bg | `color(srgb 1 1 1) [div.el8NUNfA 388x4300, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412) [div.el8NUNfA 388x4300, radius 41.168px]` | `p.wWstRxwr` |
| Tx detail: Detail dialog bg | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.oqJNc0Cm` |
| Tx detail: Detail dialog bg | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.oqJNc0Cm` |
| Tx detail: Detail dialog bg | font-size | `16px` | same | `div.oqJNc0Cm` |
| Tx detail: Detail dialog bg | font-weight | `400` | same | `div.oqJNc0Cm` |
| Tx detail: Detail dialog bg | line-height | `24px` | same | `div.oqJNc0Cm` |
| Tx detail: Detail dialog bg | padding | `12px 6px 16px 16px` | same | `div.oqJNc0Cm` |
| Tx detail: Detail dialog bg | opacity | `1` | same | `div.oqJNc0Cm` |
| Tx detail: Detail dialog bg | transition | `all` | same | `div.oqJNc0Cm` |
| Tx detail: Detail dialog bg | size | `410x664` | same | `div.oqJNc0Cm` |
| Tx detail: Title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span.kJl1q1cH` |
| Tx detail: Title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span.kJl1q1cH` |
| Tx detail: Title | font-size | `18px` | same | `span.kJl1q1cH` |
| Tx detail: Title | font-weight | `500` | same | `span.kJl1q1cH` |
| Tx detail: Title | line-height | `22.5px` | same | `span.kJl1q1cH` |
| Tx detail: Title | opacity | `1` | same | `span.kJl1q1cH` |
| Tx detail: Title | transition | `all` | same | `span.kJl1q1cH` |
| Tx detail: Title | size | `95x23` | same | `span.kJl1q1cH` |
| Tx detail: Gift image | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `img.opacity-transition.slow.shown` |
| Tx detail: Gift image | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `img.opacity-transition.slow.shown` |
| Tx detail: Gift image | font-size | `16px` | same | `img.opacity-transition.slow.shown` |
| Tx detail: Gift image | font-weight | `400` | same | `img.opacity-transition.slow.shown` |
| Tx detail: Gift image | line-height | `24px` | same | `img.opacity-transition.slow.shown` |
| Tx detail: Gift image | opacity | `1` | same | `img.opacity-transition.slow.shown` |
| Tx detail: Gift image | transition | `opacity 0.3s` | same | `img.opacity-transition.slow.shown` |
| Tx detail: Gift image | size | `120x120` | same | `img.opacity-transition.slow.shown` |
| Tx detail: Gift image | ancestor-bg | `rgb(244, 244, 245) [div.o7cjJj1- 120x120, radius 24px]` | `rgb(15, 15, 15) [div.o7cjJj1- 120x120, radius 24px]` | `img.opacity-transition.slow.shown` |
| Tx detail: Name | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.OjKFCE-t` |
| Tx detail: Name | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.OjKFCE-t` |
| Tx detail: Name | font-size | `18px` | same | `div.OjKFCE-t` |
| Tx detail: Name | font-weight | `500` | same | `div.OjKFCE-t` |
| Tx detail: Name | line-height | `27px` | same | `div.OjKFCE-t` |
| Tx detail: Name | opacity | `1` | same | `div.OjKFCE-t` |
| Tx detail: Name | transition | `all` | same | `div.OjKFCE-t` |
| Tx detail: Name | size | `148x27` | same | `div.OjKFCE-t` |
| Tx detail: Amount big | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span` |
| Tx detail: Amount big | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span` |
| Tx detail: Amount big | font-size | `44px` | same | `span` |
| Tx detail: Amount big | font-weight | `500` | same | `span` |
| Tx detail: Amount big | line-height | `56px` | same | `span` |
| Tx detail: Amount big | opacity | `1` | same | `span` |
| Tx detail: Amount big | transition | `all` | same | `span` |
| Tx detail: Amount big | size | `49x53` | same | `span` |
| Tx detail: Amount fraction | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span.a0rx-InV` |
| Tx detail: Amount fraction | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span.a0rx-InV` |
| Tx detail: Amount fraction | font-size | `28px` | same | `span.a0rx-InV` |
| Tx detail: Amount fraction | font-weight | `500` | same | `span.a0rx-InV` |
| Tx detail: Amount fraction | line-height | `56px` | same | `span.a0rx-InV` |
| Tx detail: Amount fraction | opacity | `1` | same | `span.a0rx-InV` |
| Tx detail: Amount fraction | transition | `all` | same | `span.a0rx-InV` |
| Tx detail: Amount fraction | size | `24x34` | same | `span.a0rx-InV` |
| Tx detail: USD value | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `span.E01W69VK` |
| Tx detail: USD value | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `span.E01W69VK` |
| Tx detail: USD value | font-size | `14px` | same | `span.E01W69VK` |
| Tx detail: USD value | font-weight | `400` | same | `span.E01W69VK` |
| Tx detail: USD value | line-height | `21px` | same | `span.E01W69VK` |
| Tx detail: USD value | opacity | `1` | same | `span.E01W69VK` |
| Tx detail: USD value | transition | `all` | same | `span.E01W69VK` |
| Tx detail: USD value | size | `35x21` | same | `span.E01W69VK` |
| Tx detail: Subtitle | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div._1O2uo25g` |
| Tx detail: Subtitle | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div._1O2uo25g` |
| Tx detail: Subtitle | font-size | `14px` | same | `div._1O2uo25g` |
| Tx detail: Subtitle | font-weight | `400` | same | `div._1O2uo25g` |
| Tx detail: Subtitle | line-height | `21px` | same | `div._1O2uo25g` |
| Tx detail: Subtitle | opacity | `1` | same | `div._1O2uo25g` |
| Tx detail: Subtitle | transition | `all` | same | `div._1O2uo25g` |
| Tx detail: Subtitle | size | `126x21` | same | `div._1O2uo25g` |
| Tx detail: Fee/Date table | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.AEl8NMjg` |
| Tx detail: Fee/Date table | background-color | `rgb(255, 255, 255)` | `rgb(33, 33, 33)` | `div.AEl8NMjg` |
| Tx detail: Fee/Date table | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.AEl8NMjg` |
| Tx detail: Fee/Date table | font-size | `15px` | same | `div.AEl8NMjg` |
| Tx detail: Fee/Date table | font-weight | `400` | same | `div.AEl8NMjg` |
| Tx detail: Fee/Date table | line-height | `22.5px` | same | `div.AEl8NMjg` |
| Tx detail: Fee/Date table | padding | `4px 8px` | same | `div.AEl8NMjg` |
| Tx detail: Fee/Date table | opacity | `1` | same | `div.AEl8NMjg` |
| Tx detail: Fee/Date table | transition | `all` | same | `div.AEl8NMjg` |
| Tx detail: Fee/Date table | size | `338x40` | same | `div.AEl8NMjg` |
| Tx detail: Fee/Date table | ancestor-bg | `rgb(218, 220, 224) [div._25dz4eO- 388x83, radius 16px]` | `rgb(48, 48, 48) [div._25dz4eO- 388x83, radius 16px]` | `div.AEl8NMjg` |
| Tx detail: Table label cell | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.AEl8NMjg` |
| Tx detail: Table label cell | background-color | `rgb(244, 244, 245)` | `rgb(15, 15, 15)` | `div.AEl8NMjg` |
| Tx detail: Table label cell | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.AEl8NMjg` |
| Tx detail: Table label cell | font-size | `15px` | same | `div.AEl8NMjg` |
| Tx detail: Table label cell | font-weight | `400` | same | `div.AEl8NMjg` |
| Tx detail: Table label cell | line-height | `22.5px` | same | `div.AEl8NMjg` |
| Tx detail: Table label cell | padding | `4px 8px` | same | `div.AEl8NMjg` |
| Tx detail: Table label cell | opacity | `1` | same | `div.AEl8NMjg` |
| Tx detail: Table label cell | transition | `all` | same | `div.AEl8NMjg` |
| Tx detail: Table label cell | size | `47x40` | same | `div.AEl8NMjg` |
| Tx detail: Table label cell | ancestor-bg | `rgb(218, 220, 224) [div._25dz4eO- 388x83, radius 16px]` | `rgb(48, 48, 48) [div._25dz4eO- 388x83, radius 16px]` | `div.AEl8NMjg` |
| Tx detail: Table value cell | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `span.YlXiY6lA` |
| Tx detail: Table value cell | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `span.YlXiY6lA` |
| Tx detail: Table value cell | font-size | `15px` | same | `span.YlXiY6lA` |
| Tx detail: Table value cell | font-weight | `400` | same | `span.YlXiY6lA` |
| Tx detail: Table value cell | line-height | `22.5px` | same | `span.YlXiY6lA` |
| Tx detail: Table value cell | opacity | `1` | same | `span.YlXiY6lA` |
| Tx detail: Table value cell | transition | `all` | same | `span.YlXiY6lA` |
| Tx detail: Table value cell | size | `85x23` | same | `span.YlXiY6lA` |
| Tx detail: Table value cell | ancestor-bg | `rgb(255, 255, 255) [div.AEl8NMjg 338x40, radius 0px]` | `rgb(33, 33, 33) [div.AEl8NMjg 338x40, radius 0px]` | `span.YlXiY6lA` |
| Add Funds: Dialog bg (blue) | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.FnJzLLta` |
| Add Funds: Dialog bg (blue) | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.FnJzLLta` |
| Add Funds: Dialog bg (blue) | font-size | `16px` | same | `div.FnJzLLta` |
| Add Funds: Dialog bg (blue) | font-weight | `400` | same | `div.FnJzLLta` |
| Add Funds: Dialog bg (blue) | line-height | `24px` | same | `div.FnJzLLta` |
| Add Funds: Dialog bg (blue) | padding | `16px 6px 16px 16px` | same | `div.FnJzLLta` |
| Add Funds: Dialog bg (blue) | opacity | `1` | same | `div.FnJzLLta` |
| Add Funds: Dialog bg (blue) | transition | `all` | same | `div.FnJzLLta` |
| Add Funds: Dialog bg (blue) | size | `410x664` | same | `div.FnJzLLta` |
| Add Funds: Dialog bg (blue) | ancestor-bg | `rgb(51, 144, 236) [div.custom-scroll 420x720, radius 0px]` | same | `div.FnJzLLta` |
| Add Funds: Title | color | `rgb(255, 255, 255)` | same | `span.kJl1q1cH` |
| Add Funds: Title | border | `0px none rgb(255, 255, 255)` | same | `span.kJl1q1cH` |
| Add Funds: Title | font-size | `18px` | same | `span.kJl1q1cH` |
| Add Funds: Title | font-weight | `500` | same | `span.kJl1q1cH` |
| Add Funds: Title | line-height | `22.5px` | same | `span.kJl1q1cH` |
| Add Funds: Title | opacity | `1` | same | `span.kJl1q1cH` |
| Add Funds: Title | transition | `all` | same | `span.kJl1q1cH` |
| Add Funds: Title | size | `86x23` | same | `span.kJl1q1cH` |
| Add Funds: Title | ancestor-bg | `rgb(51, 144, 236) [div.J-RWxWZc 420x56, radius 0px]` | same | `span.kJl1q1cH` |
| Add Funds: QR card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `svg.undefined` |
| Add Funds: QR card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `svg.undefined` |
| Add Funds: QR card | font-size | `16px` | same | `svg.undefined` |
| Add Funds: QR card | font-weight | `400` | same | `svg.undefined` |
| Add Funds: QR card | line-height | `24px` | same | `svg.undefined` |
| Add Funds: QR card | opacity | `1` | same | `svg.undefined` |
| Add Funds: QR card | transition | `all` | same | `svg.undefined` |
| Add Funds: QR card | size | `180x180` | same | `svg.undefined` |
| Add Funds: QR card | ancestor-bg | `rgb(255, 255, 255) [div._2hc45m5c._9eSm-dXK 220x309, radius 26px]` | same | `svg.undefined` |
| Add Funds: QR card inner text | color | `rgb(112, 117, 121)` | same | `div._7B1b-3vy` |
| Add Funds: QR card inner text | border | `0px none rgb(112, 117, 121)` | same | `div._7B1b-3vy` |
| Add Funds: QR card inner text | font-size | `14px` | same | `div._7B1b-3vy` |
| Add Funds: QR card inner text | font-weight | `400` | same | `div._7B1b-3vy` |
| Add Funds: QR card inner text | line-height | `20px` | same | `div._7B1b-3vy` |
| Add Funds: QR card inner text | opacity | `1` | same | `div._7B1b-3vy` |
| Add Funds: QR card inner text | transition | `all` | same | `div._7B1b-3vy` |
| Add Funds: QR card inner text | size | `133x20` | same | `div._7B1b-3vy` |
| Add Funds: QR card inner text | ancestor-bg | `rgb(255, 255, 255) [div._2hc45m5c._9eSm-dXK 220x309, radius 26px]` | same | `div._7B1b-3vy` |
| Add Funds: Description | color | `rgb(255, 255, 255)` | same | `div.ZwOWdTmH` |
| Add Funds: Description | border | `0px none rgb(255, 255, 255)` | same | `div.ZwOWdTmH` |
| Add Funds: Description | font-size | `16px` | same | `div.ZwOWdTmH` |
| Add Funds: Description | font-weight | `400` | same | `div.ZwOWdTmH` |
| Add Funds: Description | line-height | `21px` | same | `div.ZwOWdTmH` |
| Add Funds: Description | opacity | `1` | same | `div.ZwOWdTmH` |
| Add Funds: Description | transition | `all` | same | `div.ZwOWdTmH` |
| Add Funds: Description | size | `216x42` | same | `div.ZwOWdTmH` |
| Add Funds: Description | ancestor-bg | `rgb(51, 144, 236) [div.custom-scroll 420x720, radius 0px]` | same | `div.ZwOWdTmH` |
| Add Funds: Buy with cash button | color | `rgb(51, 144, 236)` | same | `div.with-icon-start` |
| Add Funds: Buy with cash button | border | `0px none rgb(51, 144, 236)` | same | `div.with-icon-start` |
| Add Funds: Buy with cash button | font-size | `16px` | same | `div.with-icon-start` |
| Add Funds: Buy with cash button | font-weight | `500` | same | `div.with-icon-start` |
| Add Funds: Buy with cash button | line-height | `19.2px` | same | `div.with-icon-start` |
| Add Funds: Buy with cash button | opacity | `1` | same | `div.with-icon-start` |
| Add Funds: Buy with cash button | transition | `all` | same | `div.with-icon-start` |
| Add Funds: Buy with cash button | size | `197x24` | same | `div.with-icon-start` |
| Add Funds: Buy with cash button | ancestor-bg | `rgb(255, 255, 255) [button.Button._7WKuFItf.default 388x48, radius 28px]` | same | `div.with-icon-start` |
| Stars: Dialog bg | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `canvas._8ooQ3s8b` |
| Stars: Dialog bg | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `canvas._8ooQ3s8b` |
| Stars: Dialog bg | font-size | `16px` | same | `canvas._8ooQ3s8b` |
| Stars: Dialog bg | font-weight | `400` | same | `canvas._8ooQ3s8b` |
| Stars: Dialog bg | line-height | `24px` | same | `canvas._8ooQ3s8b` |
| Stars: Dialog bg | opacity | `1` | same | `canvas._8ooQ3s8b` |
| Stars: Dialog bg | transition | `all` | same | `canvas._8ooQ3s8b` |
| Stars: Dialog bg | size | `350x230` | same | `canvas._8ooQ3s8b` |
| Stars: Close button | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.animated-close-icon` |
| Stars: Close button | background-color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.animated-close-icon` |
| Stars: Close button | border-radius | `2px` | same | `div.animated-close-icon` |
| Stars: Close button | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.animated-close-icon` |
| Stars: Close button | font-size | `14px` | same | `div.animated-close-icon` |
| Stars: Close button | font-weight | `500` | same | `div.animated-close-icon` |
| Stars: Close button | line-height | `16.8px` | same | `div.animated-close-icon` |
| Stars: Close button | opacity | `1` | same | `div.animated-close-icon` |
| Stars: Close button | transition | `transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)` | same | `div.animated-close-icon` |
| Stars: Close button | size | `14x14` | same | `div.animated-close-icon` |
| Stars: Close button | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.animated-close-icon` |
| Stars: Balance label | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `span.ZnLYIFKs` |
| Stars: Balance label | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `span.ZnLYIFKs` |
| Stars: Balance label | font-size | `14px` | same | `span.ZnLYIFKs` |
| Stars: Balance label | font-weight | `400` | same | `span.ZnLYIFKs` |
| Stars: Balance label | line-height | `14px` | same | `span.ZnLYIFKs` |
| Stars: Balance label | opacity | `1` | same | `span.ZnLYIFKs` |
| Stars: Balance label | transition | `all` | same | `span.ZnLYIFKs` |
| Stars: Balance label | size | `50x14` | same | `span.ZnLYIFKs` |
| Stars: Balance value | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `img.x2lseSds` |
| Stars: Balance value | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `img.x2lseSds` |
| Stars: Balance value | font-size | `16px` | same | `img.x2lseSds` |
| Stars: Balance value | font-weight | `500` | same | `img.x2lseSds` |
| Stars: Balance value | line-height | `16px` | same | `img.x2lseSds` |
| Stars: Balance value | opacity | `1` | same | `img.x2lseSds` |
| Stars: Balance value | transition | `all` | same | `img.x2lseSds` |
| Stars: Balance value | size | `16x16` | same | `img.x2lseSds` |
| Stars: Star hero | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.QcfrGLdX` |
| Stars: Star hero | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.QcfrGLdX` |
| Stars: Star hero | font-size | `16px` | same | `div.QcfrGLdX` |
| Stars: Star hero | font-weight | `400` | same | `div.QcfrGLdX` |
| Stars: Star hero | line-height | `24px` | same | `div.QcfrGLdX` |
| Stars: Star hero | opacity | `1` | same | `div.QcfrGLdX` |
| Stars: Star hero | transition | `all` | same | `div.QcfrGLdX` |
| Stars: Star hero | size | `100x230` | same | `div.QcfrGLdX` |
| Stars: Title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.QcfrGLdX` |
| Stars: Title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.QcfrGLdX` |
| Stars: Title | font-size | `16px` | same | `div.QcfrGLdX` |
| Stars: Title | font-weight | `400` | same | `div.QcfrGLdX` |
| Stars: Title | line-height | `24px` | same | `div.QcfrGLdX` |
| Stars: Title | opacity | `1` | same | `div.QcfrGLdX` |
| Stars: Title | transition | `all` | same | `div.QcfrGLdX` |
| Stars: Title | size | `100x230` | same | `div.QcfrGLdX` |
| Stars: Description | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.QcfrGLdX` |
| Stars: Description | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.QcfrGLdX` |
| Stars: Description | font-size | `16px` | same | `div.QcfrGLdX` |
| Stars: Description | font-weight | `400` | same | `div.QcfrGLdX` |
| Stars: Description | line-height | `24px` | same | `div.QcfrGLdX` |
| Stars: Description | opacity | `1` | same | `div.QcfrGLdX` |
| Stars: Description | transition | `all` | same | `div.QcfrGLdX` |
| Stars: Description | size | `100x230` | same | `div.QcfrGLdX` |
| Stars: Buy More Stars button | color | `rgb(255, 255, 255)` | same | `button.Button.default.primary` |
| Stars: Buy More Stars button | background-color | `rgb(51, 144, 236)` | `rgb(135, 116, 225)` | `button.Button.default.primary` |
| Stars: Buy More Stars button | border-radius | `28px` | same | `button.Button.default.primary` |
| Stars: Buy More Stars button | border | `0px none rgb(255, 255, 255)` | same | `button.Button.default.primary` |
| Stars: Buy More Stars button | font-size | `16px` | same | `button.Button.default.primary` |
| Stars: Buy More Stars button | font-weight | `500` | same | `button.Button.default.primary` |
| Stars: Buy More Stars button | line-height | `19.2px` | same | `button.Button.default.primary` |
| Stars: Buy More Stars button | padding | `8px 28px` | same | `button.Button.default.primary` |
| Stars: Buy More Stars button | opacity | `1` | same | `button.Button.default.primary` |
| Stars: Buy More Stars button | transition | `background-color 0.2s, color 0.2s, opacity 0.2s` | same | `button.Button.default.primary` |
| Stars: Buy More Stars button | size | `388x48` | same | `button.Button.default.primary` |
| Stars: Gift Stars link | color | `rgb(51, 144, 236)` | `rgb(135, 116, 225)` | `button.Button.default.primary` |
| Stars: Gift Stars link | border-radius | `28px` | same | `button.Button.default.primary` |
| Stars: Gift Stars link | border | `0px none rgb(51, 144, 236)` | `0px none rgb(135, 116, 225)` | `button.Button.default.primary` |
| Stars: Gift Stars link | font-size | `16px` | same | `button.Button.default.primary` |
| Stars: Gift Stars link | font-weight | `500` | same | `button.Button.default.primary` |
| Stars: Gift Stars link | line-height | `19.2px` | same | `button.Button.default.primary` |
| Stars: Gift Stars link | padding | `8px 28px` | same | `button.Button.default.primary` |
| Stars: Gift Stars link | opacity | `1` | same | `button.Button.default.primary` |
| Stars: Gift Stars link | transition | `background-color 0.2s, color 0.2s, opacity 0.2s` | same | `button.Button.default.primary` |
| Stars: Gift Stars link | size | `388x48` | same | `button.Button.default.primary` |
| Stars: Tab list container | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Stars: Tab list container | border-radius | `20px` | same | `div.yrxgAXFU` |
| Stars: Tab list container | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Stars: Tab list container | font-size | `16px` | same | `div.yrxgAXFU` |
| Stars: Tab list container | font-weight | `500` | same | `div.yrxgAXFU` |
| Stars: Tab list container | line-height | `24px` | same | `div.yrxgAXFU` |
| Stars: Tab list container | padding | `6px 16px` | same | `div.yrxgAXFU` |
| Stars: Tab list container | opacity | `1` | same | `div.yrxgAXFU` |
| Stars: Tab list container | transition | `all` | same | `div.yrxgAXFU` |
| Stars: Tab list container | size | `116x36` | `115x36` | `div.yrxgAXFU` |
| Stars: Tab list container | ancestor-bg | `color(srgb 1 1 1) [div.TabList._6-ejOeBF._10Yv3Mna 388x48, radius 24px]` | `color(srgb 0.129412 0.129412 0.129412) [div.TabList._6-ejOeBF._10Yv3Mna 388x50, radius 24px]` | `div.yrxgAXFU` |
| Stars: Tab active | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Stars: Tab active | border-radius | `20px` | same | `div.yrxgAXFU` |
| Stars: Tab active | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Stars: Tab active | font-size | `16px` | same | `div.yrxgAXFU` |
| Stars: Tab active | font-weight | `500` | same | `div.yrxgAXFU` |
| Stars: Tab active | line-height | `24px` | same | `div.yrxgAXFU` |
| Stars: Tab active | padding | `6px 16px` | same | `div.yrxgAXFU` |
| Stars: Tab active | opacity | `1` | same | `div.yrxgAXFU` |
| Stars: Tab active | transition | `all` | same | `div.yrxgAXFU` |
| Stars: Tab active | size | `147x36` | same | `div.yrxgAXFU` |
| Stars: Tab active | ancestor-bg | `color(srgb 1 1 1) [div.TabList._6-ejOeBF._10Yv3Mna 388x48, radius 24px]` | `color(srgb 0.129412 0.129412 0.129412) [div.TabList._6-ejOeBF._10Yv3Mna 388x50, radius 24px]` | `div.yrxgAXFU` |
| Stars: Tab inactive | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Stars: Tab inactive | border-radius | `20px` | same | `div.yrxgAXFU` |
| Stars: Tab inactive | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div.yrxgAXFU` |
| Stars: Tab inactive | font-size | `16px` | same | `div.yrxgAXFU` |
| Stars: Tab inactive | font-weight | `500` | same | `div.yrxgAXFU` |
| Stars: Tab inactive | line-height | `24px` | same | `div.yrxgAXFU` |
| Stars: Tab inactive | padding | `6px 16px` | same | `div.yrxgAXFU` |
| Stars: Tab inactive | opacity | `1` | same | `div.yrxgAXFU` |
| Stars: Tab inactive | transition | `all` | same | `div.yrxgAXFU` |
| Stars: Tab inactive | size | `116x36` | `115x36` | `div.yrxgAXFU` |
| Stars: Tab inactive | ancestor-bg | `color(srgb 1 1 1) [div.TabList._6-ejOeBF._10Yv3Mna 388x48, radius 24px]` | `color(srgb 0.129412 0.129412 0.129412) [div.TabList._6-ejOeBF._10Yv3Mna 388x50, radius 24px]` | `div.yrxgAXFU` |
| Stars: Tx list card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.StarsTransactionItem` |
| Stars: Tx list card | border-radius | `8px` | same | `div.StarsTransactionItem` |
| Stars: Tx list card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.StarsTransactionItem` |
| Stars: Tx list card | font-size | `16px` | same | `div.StarsTransactionItem` |
| Stars: Tx list card | font-weight | `400` | same | `div.StarsTransactionItem` |
| Stars: Tx list card | line-height | `24px` | same | `div.StarsTransactionItem` |
| Stars: Tx list card | padding | `8px 12px 7px 8px` | same | `div.StarsTransactionItem` |
| Stars: Tx list card | opacity | `1` | same | `div.StarsTransactionItem` |
| Stars: Tx list card | transition | `background-color 0.25s ease-out` | same | `div.StarsTransactionItem` |
| Stars: Tx list card | size | `372x76` | same | `div.StarsTransactionItem` |
| Stars: Tx list card | ancestor-bg | `color(srgb 1 1 1) [div.el8NUNfA 388x1916, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412) [div.el8NUNfA 388x1916, radius 41.168px]` | `div.StarsTransactionItem` |
| Stars: Tx title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3.duGsRjd3` |
| Stars: Tx title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3.duGsRjd3` |
| Stars: Tx title | font-size | `16px` | same | `h3.duGsRjd3` |
| Stars: Tx title | font-weight | `500` | same | `h3.duGsRjd3` |
| Stars: Tx title | line-height | `21px` | same | `h3.duGsRjd3` |
| Stars: Tx title | opacity | `1` | same | `h3.duGsRjd3` |
| Stars: Tx title | transition | `all` | same | `h3.duGsRjd3` |
| Stars: Tx title | size | `250x21` | same | `h3.duGsRjd3` |
| Stars: Tx title | ancestor-bg | `color(srgb 1 1 1) [div.el8NUNfA 388x1916, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412) [div.el8NUNfA 388x1916, radius 41.168px]` | `h3.duGsRjd3` |
| Stars: Tx subtitle | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `p._6prfBrNG` |
| Stars: Tx subtitle | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `p._6prfBrNG` |
| Stars: Tx subtitle | font-size | `14px` | same | `p._6prfBrNG` |
| Stars: Tx subtitle | font-weight | `400` | same | `p._6prfBrNG` |
| Stars: Tx subtitle | line-height | `20px` | same | `p._6prfBrNG` |
| Stars: Tx subtitle | opacity | `1` | same | `p._6prfBrNG` |
| Stars: Tx subtitle | transition | `all` | same | `p._6prfBrNG` |
| Stars: Tx subtitle | size | `250x20` | same | `p._6prfBrNG` |
| Stars: Tx subtitle | ancestor-bg | `color(srgb 1 1 1) [div.el8NUNfA 388x1916, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412) [div.el8NUNfA 388x1916, radius 41.168px]` | `p._6prfBrNG` |
| Stars: Tx date | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `p.a61XWwPP` |
| Stars: Tx date | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `p.a61XWwPP` |
| Stars: Tx date | font-size | `14px` | same | `p.a61XWwPP` |
| Stars: Tx date | font-weight | `400` | same | `p.a61XWwPP` |
| Stars: Tx date | line-height | `20px` | same | `p.a61XWwPP` |
| Stars: Tx date | opacity | `1` | same | `p.a61XWwPP` |
| Stars: Tx date | transition | `all` | same | `p.a61XWwPP` |
| Stars: Tx date | size | `250x20` | same | `p.a61XWwPP` |
| Stars: Tx date | ancestor-bg | `color(srgb 1 1 1) [div.el8NUNfA 388x1916, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412) [div.el8NUNfA 388x1916, radius 41.168px]` | `p.a61XWwPP` |
| Stars: Tx amount negative | color | `rgb(255, 59, 48)` | `rgb(235, 85, 69)` | `span.f31CcLC9` |
| Stars: Tx amount negative | border | `0px none rgb(255, 59, 48)` | `0px none rgb(235, 85, 69)` | `span.f31CcLC9` |
| Stars: Tx amount negative | font-size | `16px` | same | `span.f31CcLC9` |
| Stars: Tx amount negative | font-weight | `500` | same | `span.f31CcLC9` |
| Stars: Tx amount negative | line-height | `24px` | same | `span.f31CcLC9` |
| Stars: Tx amount negative | opacity | `1` | same | `span.f31CcLC9` |
| Stars: Tx amount negative | transition | `all` | same | `span.f31CcLC9` |
| Stars: Tx amount negative | size | `18x19` | same | `span.f31CcLC9` |
| Stars: Tx amount negative | ancestor-bg | `color(srgb 1 1 1) [div.el8NUNfA 388x1916, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412) [div.el8NUNfA 388x1916, radius 41.168px]` | `span.f31CcLC9` |
| Stars tx detail: Detail modal hero bg | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `canvas.tlottie-canvas` |
| Stars tx detail: Detail modal hero bg | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `canvas.tlottie-canvas` |
| Stars tx detail: Detail modal hero bg | font-size | `16px` | same | `canvas.tlottie-canvas` |
| Stars tx detail: Detail modal hero bg | font-weight | `400` | same | `canvas.tlottie-canvas` |
| Stars tx detail: Detail modal hero bg | line-height | `24px` | same | `canvas.tlottie-canvas` |
| Stars tx detail: Detail modal hero bg | opacity | `1` | same | `canvas.tlottie-canvas` |
| Stars tx detail: Detail modal hero bg | transition | `transform 0.25s` | same | `canvas.tlottie-canvas` |
| Stars tx detail: Detail modal hero bg | size | `120x120` | same | `canvas.tlottie-canvas` |
| Stars tx detail: Detail close button | color | `rgb(255, 255, 255)` | same | `div.animated-close-icon` |
| Stars tx detail: Detail close button | background-color | `rgb(255, 255, 255)` | same | `div.animated-close-icon` |
| Stars tx detail: Detail close button | border-radius | `2px` | same | `div.animated-close-icon` |
| Stars tx detail: Detail close button | border | `0px none rgb(255, 255, 255)` | same | `div.animated-close-icon` |
| Stars tx detail: Detail close button | font-size | `14px` | same | `div.animated-close-icon` |
| Stars tx detail: Detail close button | font-weight | `500` | same | `div.animated-close-icon` |
| Stars tx detail: Detail close button | line-height | `16.8px` | same | `div.animated-close-icon` |
| Stars tx detail: Detail close button | opacity | `1` | same | `div.animated-close-icon` |
| Stars tx detail: Detail close button | transition | `transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)` | same | `div.animated-close-icon` |
| Stars tx detail: Detail close button | size | `14x14` | same | `div.animated-close-icon` |
| Stars tx detail: Detail close button | ancestor-bg | `rgba(255, 255, 255, 0.08) [button.Button.modal-absolute-close-button.tiny 28x28, radius 50%]` | same | `div.animated-close-icon` |
| Stars tx detail: Hero title | color | `rgb(255, 255, 255)` | same | `h1.C7CHQzt3` |
| Stars tx detail: Hero title | border | `0px none rgb(255, 255, 255)` | same | `h1.C7CHQzt3` |
| Stars tx detail: Hero title | font-size | `24px` | same | `h1.C7CHQzt3` |
| Stars tx detail: Hero title | font-weight | `500` | same | `h1.C7CHQzt3` |
| Stars tx detail: Hero title | line-height | `28px` | same | `h1.C7CHQzt3` |
| Stars tx detail: Hero title | opacity | `1` | same | `h1.C7CHQzt3` |
| Stars tx detail: Hero title | transition | `all` | same | `h1.C7CHQzt3` |
| Stars tx detail: Hero title | size | `108x28` | same | `h1.C7CHQzt3` |
| Stars tx detail: Hero title | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `h1.C7CHQzt3` |
| Stars tx detail: Hero subtitle | color | `rgb(207, 232, 185)` | same | `div.Qw6bsW8G` |
| Stars tx detail: Hero subtitle | border | `0px none rgb(207, 232, 185)` | same | `div.Qw6bsW8G` |
| Stars tx detail: Hero subtitle | font-size | `16px` | same | `div.Qw6bsW8G` |
| Stars tx detail: Hero subtitle | font-weight | `400` | same | `div.Qw6bsW8G` |
| Stars tx detail: Hero subtitle | line-height | `22px` | same | `div.Qw6bsW8G` |
| Stars tx detail: Hero subtitle | opacity | `1` | same | `div.Qw6bsW8G` |
| Stars tx detail: Hero subtitle | transition | `color 0.15s ease-in` | same | `div.Qw6bsW8G` |
| Stars tx detail: Hero subtitle | size | `136x22` | same | `div.Qw6bsW8G` |
| Stars tx detail: Hero subtitle | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.Qw6bsW8G` |
| Stars tx detail: Info table | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.GHPUjDDM` |
| Stars tx detail: Info table | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.GHPUjDDM` |
| Stars tx detail: Info table | font-size | `14px` | same | `div.GHPUjDDM` |
| Stars tx detail: Info table | font-weight | `400` | same | `div.GHPUjDDM` |
| Stars tx detail: Info table | line-height | `21px` | same | `div.GHPUjDDM` |
| Stars tx detail: Info table | opacity | `1` | same | `div.GHPUjDDM` |
| Stars tx detail: Info table | transition | `all` | same | `div.GHPUjDDM` |
| Stars tx detail: Info table | size | `257x21` | same | `div.GHPUjDDM` |
| Stars tx detail: Info table | ancestor-bg | `rgb(255, 255, 255) [div.AEl8NMjg 273x40, radius 0px]` | `rgb(33, 33, 33) [div.AEl8NMjg 273x40, radius 0px]` | `div.GHPUjDDM` |
| Stars tx detail: Table label cell | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.AEl8NMjg` |
| Stars tx detail: Table label cell | background-color | `rgb(244, 244, 245)` | `rgb(15, 15, 15)` | `div.AEl8NMjg` |
| Stars tx detail: Table label cell | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.AEl8NMjg` |
| Stars tx detail: Table label cell | font-size | `15px` | same | `div.AEl8NMjg` |
| Stars tx detail: Table label cell | font-weight | `400` | same | `div.AEl8NMjg` |
| Stars tx detail: Table label cell | line-height | `22.5px` | same | `div.AEl8NMjg` |
| Stars tx detail: Table label cell | padding | `4px 8px` | same | `div.AEl8NMjg` |
| Stars tx detail: Table label cell | opacity | `1` | same | `div.AEl8NMjg` |
| Stars tx detail: Table label cell | transition | `all` | same | `div.AEl8NMjg` |
| Stars tx detail: Table label cell | size | `112x40` | same | `div.AEl8NMjg` |
| Stars tx detail: Table label cell | ancestor-bg | `rgb(218, 220, 224) [div.RMEi5Sgb 388x124, radius 16px]` | `rgb(48, 48, 48) [div.RMEi5Sgb 388x124, radius 16px]` | `div.AEl8NMjg` |
| Stars tx detail: Table value cell | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.AEl8NMjg` |
| Stars tx detail: Table value cell | background-color | `rgb(255, 255, 255)` | `rgb(33, 33, 33)` | `div.AEl8NMjg` |
| Stars tx detail: Table value cell | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.AEl8NMjg` |
| Stars tx detail: Table value cell | font-size | `15px` | same | `div.AEl8NMjg` |
| Stars tx detail: Table value cell | font-weight | `400` | same | `div.AEl8NMjg` |
| Stars tx detail: Table value cell | line-height | `22.5px` | same | `div.AEl8NMjg` |
| Stars tx detail: Table value cell | padding | `4px 8px` | same | `div.AEl8NMjg` |
| Stars tx detail: Table value cell | opacity | `1` | same | `div.AEl8NMjg` |
| Stars tx detail: Table value cell | transition | `all` | same | `div.AEl8NMjg` |
| Stars tx detail: Table value cell | size | `273x40` | same | `div.AEl8NMjg` |
| Stars tx detail: Table value cell | ancestor-bg | `rgb(218, 220, 224) [div.RMEi5Sgb 388x124, radius 16px]` | `rgb(48, 48, 48) [div.RMEi5Sgb 388x124, radius 16px]` | `div.AEl8NMjg` |
| Stars tx detail: Terms text | color | `rgb(51, 144, 236)` | `rgb(135, 116, 225)` | `a.text-entity-link` |
| Stars tx detail: Terms text | border | `0px none rgb(51, 144, 236)` | `0px none rgb(135, 116, 225)` | `a.text-entity-link` |
| Stars tx detail: Terms text | font-size | `14px` | same | `a.text-entity-link` |
| Stars tx detail: Terms text | font-weight | `400` | same | `a.text-entity-link` |
| Stars tx detail: Terms text | line-height | `21px` | same | `a.text-entity-link` |
| Stars tx detail: Terms text | opacity | `1` | same | `a.text-entity-link` |
| Stars tx detail: Terms text | transition | `all` | same | `a.text-entity-link` |
| Stars tx detail: Terms text | size | `137x17` | same | `a.text-entity-link` |
| Stars tx detail: Terms text | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `a.text-entity-link` |
| Stars tx detail: OK button | color | `rgb(255, 255, 255)` | same | `button.Button.default.primary` |
| Stars tx detail: OK button | background-color | `rgb(51, 144, 236)` | `rgb(135, 116, 225)` | `button.Button.default.primary` |
| Stars tx detail: OK button | border-radius | `28px` | same | `button.Button.default.primary` |
| Stars tx detail: OK button | border | `0px none rgb(255, 255, 255)` | same | `button.Button.default.primary` |
| Stars tx detail: OK button | font-size | `16px` | same | `button.Button.default.primary` |
| Stars tx detail: OK button | font-weight | `500` | same | `button.Button.default.primary` |
| Stars tx detail: OK button | line-height | `19.2px` | same | `button.Button.default.primary` |
| Stars tx detail: OK button | padding | `8px` | same | `button.Button.default.primary` |
| Stars tx detail: OK button | opacity | `1` | same | `button.Button.default.primary` |
| Stars tx detail: OK button | transition | `background-color 0.2s, color 0.2s, opacity 0.2s` | same | `button.Button.default.primary` |
| Stars tx detail: OK button | size | `388x48` | same | `button.Button.default.primary` |
| Stars tx detail: OK button | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `button.Button.default.primary` |
| Stars tx detail: Backdrop | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.modal-backdrop` |
| Stars tx detail: Backdrop | background-color | `rgba(0, 0, 0, 0.25)` | same | `div.modal-backdrop` |
| Stars tx detail: Backdrop | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.modal-backdrop` |
| Stars tx detail: Backdrop | font-size | `16px` | same | `div.modal-backdrop` |
| Stars tx detail: Backdrop | font-weight | `400` | same | `div.modal-backdrop` |
| Stars tx detail: Backdrop | line-height | `24px` | same | `div.modal-backdrop` |
| Stars tx detail: Backdrop | opacity | `1` | same | `div.modal-backdrop` |
| Stars tx detail: Backdrop | transition | `all` | same | `div.modal-backdrop` |
| Stars tx detail: Backdrop | size | `1280x900` | same | `div.modal-backdrop` |
| Stars tx detail: Backdrop | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.modal-backdrop` |
| Buy Stars: Option card +100 | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.wgA5YkCl` |
| Buy Stars: Option card +100 | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.wgA5YkCl` |
| Buy Stars: Option card +100 | font-size | `24px` | same | `div.wgA5YkCl` |
| Buy Stars: Option card +100 | font-weight | `500` | same | `div.wgA5YkCl` |
| Buy Stars: Option card +100 | line-height | `24px` | same | `div.wgA5YkCl` |
| Buy Stars: Option card +100 | opacity | `1` | same | `div.wgA5YkCl` |
| Buy Stars: Option card +100 | transition | `all` | same | `div.wgA5YkCl` |
| Buy Stars: Option card +100 | size | `65x24` | same | `div.wgA5YkCl` |
| Buy Stars: Option card +100 | ancestor-bg | `rgb(244, 244, 245) [div._2X6-9ciP 182x79, radius 10px]` | `rgb(15, 15, 15) [div._2X6-9ciP 182x79, radius 10px]` | `div.wgA5YkCl` |
| Buy Stars: Option card amount | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.wgA5YkCl` |
| Buy Stars: Option card amount | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.wgA5YkCl` |
| Buy Stars: Option card amount | font-size | `24px` | same | `div.wgA5YkCl` |
| Buy Stars: Option card amount | font-weight | `500` | same | `div.wgA5YkCl` |
| Buy Stars: Option card amount | line-height | `24px` | same | `div.wgA5YkCl` |
| Buy Stars: Option card amount | opacity | `1` | same | `div.wgA5YkCl` |
| Buy Stars: Option card amount | transition | `all` | same | `div.wgA5YkCl` |
| Buy Stars: Option card amount | size | `65x24` | same | `div.wgA5YkCl` |
| Buy Stars: Option card amount | ancestor-bg | `rgb(244, 244, 245) [div._2X6-9ciP 182x79, radius 10px]` | `rgb(15, 15, 15) [div._2X6-9ciP 182x79, radius 10px]` | `div.wgA5YkCl` |
| Buy Stars: Option card price | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div.GRPtw1Lm` |
| Buy Stars: Option card price | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div.GRPtw1Lm` |
| Buy Stars: Option card price | font-size | `14px` | same | `div.GRPtw1Lm` |
| Buy Stars: Option card price | font-weight | `400` | same | `div.GRPtw1Lm` |
| Buy Stars: Option card price | line-height | `21px` | same | `div.GRPtw1Lm` |
| Buy Stars: Option card price | opacity | `1` | same | `div.GRPtw1Lm` |
| Buy Stars: Option card price | transition | `all` | same | `div.GRPtw1Lm` |
| Buy Stars: Option card price | size | `73x21` | same | `div.GRPtw1Lm` |
| Buy Stars: Option card price | ancestor-bg | `rgb(244, 244, 245) [div._2X6-9ciP 182x79, radius 10px]` | `rgb(15, 15, 15) [div._2X6-9ciP 182x79, radius 10px]` | `div.GRPtw1Lm` |
| Buy Stars: Options grid | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.Upert7zo` |
| Buy Stars: Options grid | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.Upert7zo` |
| Buy Stars: Options grid | font-size | `16px` | same | `div.Upert7zo` |
| Buy Stars: Options grid | font-weight | `400` | same | `div.Upert7zo` |
| Buy Stars: Options grid | line-height | `24px` | same | `div.Upert7zo` |
| Buy Stars: Options grid | opacity | `1` | same | `div.Upert7zo` |
| Buy Stars: Options grid | transition | `all` | same | `div.Upert7zo` |
| Buy Stars: Options grid | size | `372x396` | same | `div.Upert7zo` |
| Buy Stars: Options grid | ancestor-bg | `color(srgb 1 1 1) [div.el8NUNfA 388x412, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412) [div.el8NUNfA 388x412, radius 41.168px]` | `div.Upert7zo` |
| Buy Stars: Show More Options link | color | `rgb(51, 144, 236)` | `rgb(135, 116, 225)` | `button.Button.default.primary` |
| Buy Stars: Show More Options link | border-radius | `28px` | same | `button.Button.default.primary` |
| Buy Stars: Show More Options link | border | `0px none rgb(51, 144, 236)` | `0px none rgb(135, 116, 225)` | `button.Button.default.primary` |
| Buy Stars: Show More Options link | font-size | `16px` | same | `button.Button.default.primary` |
| Buy Stars: Show More Options link | font-weight | `500` | same | `button.Button.default.primary` |
| Buy Stars: Show More Options link | line-height | `19.2px` | same | `button.Button.default.primary` |
| Buy Stars: Show More Options link | padding | `8px` | same | `button.Button.default.primary` |
| Buy Stars: Show More Options link | opacity | `1` | same | `button.Button.default.primary` |
| Buy Stars: Show More Options link | transition | `background-color 0.2s, color 0.2s, opacity 0.2s` | same | `button.Button.default.primary` |
| Buy Stars: Show More Options link | size | `372x48` | same | `button.Button.default.primary` |
| Buy Stars: Show More Options link | ancestor-bg | `color(srgb 1 1 1) [div.el8NUNfA 388x412, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412) [div.el8NUNfA 388x412, radius 41.168px]` | `button.Button.default.primary` |
| Gift recipient picker: Dialog surface | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `button.Button.tiny.translucent` |
| Gift recipient picker: Dialog surface | border-radius | `50%` | same | `button.Button.tiny.translucent` |
| Gift recipient picker: Dialog surface | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `button.Button.tiny.translucent` |
| Gift recipient picker: Dialog surface | font-size | `14px` | same | `button.Button.tiny.translucent` |
| Gift recipient picker: Dialog surface | font-weight | `500` | same | `button.Button.tiny.translucent` |
| Gift recipient picker: Dialog surface | line-height | `16.8px` | same | `button.Button.tiny.translucent` |
| Gift recipient picker: Dialog surface | padding | `7px` | same | `button.Button.tiny.translucent` |
| Gift recipient picker: Dialog surface | opacity | `1` | same | `button.Button.tiny.translucent` |
| Gift recipient picker: Dialog surface | transition | `background-color 0.2s, color 0.2s, opacity 0.2s` | same | `button.Button.tiny.translucent` |
| Gift recipient picker: Dialog surface | size | `28x28` | same | `button.Button.tiny.translucent` |
| Gift recipient picker: Dialog surface | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `button.Button.tiny.translucent` |
| Gift recipient picker: Close | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.animated-close-icon` |
| Gift recipient picker: Close | background-color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.animated-close-icon` |
| Gift recipient picker: Close | border-radius | `2px` | same | `div.animated-close-icon` |
| Gift recipient picker: Close | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.animated-close-icon` |
| Gift recipient picker: Close | font-size | `14px` | same | `div.animated-close-icon` |
| Gift recipient picker: Close | font-weight | `500` | same | `div.animated-close-icon` |
| Gift recipient picker: Close | line-height | `16.8px` | same | `div.animated-close-icon` |
| Gift recipient picker: Close | opacity | `1` | same | `div.animated-close-icon` |
| Gift recipient picker: Close | transition | `transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)` | same | `div.animated-close-icon` |
| Gift recipient picker: Close | size | `14x14` | same | `div.animated-close-icon` |
| Gift recipient picker: Close | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.animated-close-icon` |
| Gift recipient picker: Title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.modal-title` |
| Gift recipient picker: Title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.modal-title` |
| Gift recipient picker: Title | font-size | `20px` | same | `div.modal-title` |
| Gift recipient picker: Title | font-weight | `500` | same | `div.modal-title` |
| Gift recipient picker: Title | line-height | `30px` | same | `div.modal-title` |
| Gift recipient picker: Title | opacity | `1` | same | `div.modal-title` |
| Gift recipient picker: Title | transition | `all` | same | `div.modal-title` |
| Gift recipient picker: Title | size | `304x30` | same | `div.modal-title` |
| Gift recipient picker: Title | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.modal-title` |
| Gift recipient picker: Search input | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `input.zO6rZXP-` |
| Gift recipient picker: Search input | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `input.zO6rZXP-` |
| Gift recipient picker: Search input | font-size | `16px` | same | `input.zO6rZXP-` |
| Gift recipient picker: Search input | font-weight | `400` | same | `input.zO6rZXP-` |
| Gift recipient picker: Search input | line-height | `24px` | same | `input.zO6rZXP-` |
| Gift recipient picker: Search input | padding | `0px 8px` | same | `input.zO6rZXP-` |
| Gift recipient picker: Search input | opacity | `1` | same | `input.zO6rZXP-` |
| Gift recipient picker: Search input | transition | `all` | same | `input.zO6rZXP-` |
| Gift recipient picker: Search input | size | `338x24` | same | `input.zO6rZXP-` |
| Gift recipient picker: Search input | ancestor-bg | `color(srgb 1 1 1 / 0.9) [div.no-scrollbar 388x48, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.9) [div.no-scrollbar 388x48, radius 41.168px]` | `input.zO6rZXP-` |
| Gift recipient picker: List card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div._2FV6Mv9v.PeerPickerItem` |
| Gift recipient picker: List card | border-radius | `20px` | same | `div._2FV6Mv9v.PeerPickerItem` |
| Gift recipient picker: List card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div._2FV6Mv9v.PeerPickerItem` |
| Gift recipient picker: List card | font-size | `16px` | same | `div._2FV6Mv9v.PeerPickerItem` |
| Gift recipient picker: List card | font-weight | `400` | same | `div._2FV6Mv9v.PeerPickerItem` |
| Gift recipient picker: List card | line-height | `20px` | same | `div._2FV6Mv9v.PeerPickerItem` |
| Gift recipient picker: List card | padding | `4px` | same | `div._2FV6Mv9v.PeerPickerItem` |
| Gift recipient picker: List card | opacity | `1` | same | `div._2FV6Mv9v.PeerPickerItem` |
| Gift recipient picker: List card | transition | `background-color 0.15s, opacity 0.15s` | same | `div._2FV6Mv9v.PeerPickerItem` |
| Gift recipient picker: List card | size | `370x56` | same | `div._2FV6Mv9v.PeerPickerItem` |
| Gift recipient picker: List card | ancestor-bg | `color(srgb 1 1 1 / 0.9) [div.el8NUNfA 388x500, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.9) [div.el8NUNfA 388x500, radius 41.168px]` | `div._2FV6Mv9v.PeerPickerItem` |
| Gift recipient picker: Contact name | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h3._8IVW0azL` |
| Gift recipient picker: Contact name | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h3._8IVW0azL` |
| Gift recipient picker: Contact name | font-size | `16px` | same | `h3._8IVW0azL` |
| Gift recipient picker: Contact name | font-weight | `500` | same | `h3._8IVW0azL` |
| Gift recipient picker: Contact name | line-height | `20px` | same | `h3._8IVW0azL` |
| Gift recipient picker: Contact name | opacity | `1` | same | `h3._8IVW0azL` |
| Gift recipient picker: Contact name | transition | `all` | same | `h3._8IVW0azL` |
| Gift recipient picker: Contact name | size | `184x20` | same | `h3._8IVW0azL` |
| Gift recipient picker: Contact name | ancestor-bg | `color(srgb 1 1 1 / 0.9) [div.el8NUNfA 388x500, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.9) [div.el8NUNfA 388x500, radius 41.168px]` | `h3._8IVW0azL` |
| Gift recipient picker: Contact status | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div.BQmdLfXx` |
| Gift recipient picker: Contact status | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div.BQmdLfXx` |
| Gift recipient picker: Contact status | font-size | `14px` | same | `div.BQmdLfXx` |
| Gift recipient picker: Contact status | font-weight | `400` | same | `div.BQmdLfXx` |
| Gift recipient picker: Contact status | line-height | `17.5px` | same | `div.BQmdLfXx` |
| Gift recipient picker: Contact status | padding | `0px 0px 5px` | same | `div.BQmdLfXx` |
| Gift recipient picker: Contact status | opacity | `1` | same | `div.BQmdLfXx` |
| Gift recipient picker: Contact status | transition | `all` | same | `div.BQmdLfXx` |
| Gift recipient picker: Contact status | size | `306x23` | same | `div.BQmdLfXx` |
| Gift recipient picker: Contact status | ancestor-bg | `color(srgb 1 1 1 / 0.9) [div.el8NUNfA 388x500, radius 41.168px]` | `color(srgb 0.129412 0.129412 0.129412 / 0.9) [div.el8NUNfA 388x500, radius 41.168px]` | `div.BQmdLfXx` |
| Gift shop: Dialog surface | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.SF6YmBwL` |
| Gift shop: Dialog surface | background-color | `rgb(244, 244, 245)` | `rgb(33, 33, 33)` | `div.SF6YmBwL` |
| Gift shop: Dialog surface | border-radius | `10px` | same | `div.SF6YmBwL` |
| Gift shop: Dialog surface | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.SF6YmBwL` |
| Gift shop: Dialog surface | font-size | `16px` | same | `div.SF6YmBwL` |
| Gift shop: Dialog surface | font-weight | `400` | same | `div.SF6YmBwL` |
| Gift shop: Dialog surface | line-height | `24px` | same | `div.SF6YmBwL` |
| Gift shop: Dialog surface | padding | `0px 10px 10px` | same | `div.SF6YmBwL` |
| Gift shop: Dialog surface | opacity | `1` | same | `div.SF6YmBwL` |
| Gift shop: Dialog surface | transition | `all` | same | `div.SF6YmBwL` |
| Gift shop: Dialog surface | size | `125x202` | same | `div.SF6YmBwL` |
| Gift shop: Balance toast pill | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div` |
| Gift shop: Balance toast pill | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div` |
| Gift shop: Balance toast pill | font-size | `14px` | same | `div` |
| Gift shop: Balance toast pill | font-weight | `400` | same | `div` |
| Gift shop: Balance toast pill | line-height | `21px` | same | `div` |
| Gift shop: Balance toast pill | opacity | `1` | same | `div` |
| Gift shop: Balance toast pill | transition | `all` | same | `div` |
| Gift shop: Balance toast pill | size | `120x21` | same | `div` |
| Gift shop: Balance toast pill | ancestor-bg | `rgb(255, 255, 255) [div.opacity-transition.fast.shown 160x58, radius 32px]` | `rgb(33, 33, 33) [div.opacity-transition.fast.shown 160x58, radius 32px]` | `div` |
| Gift shop: Hero title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h2.SvV8ZX6B` |
| Gift shop: Hero title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h2.SvV8ZX6B` |
| Gift shop: Hero title | font-size | `24px` | same | `h2.SvV8ZX6B` |
| Gift shop: Hero title | font-weight | `500` | same | `h2.SvV8ZX6B` |
| Gift shop: Hero title | line-height | `36px` | same | `h2.SvV8ZX6B` |
| Gift shop: Hero title | opacity | `1` | same | `h2.SvV8ZX6B` |
| Gift shop: Hero title | transition | `all` | same | `h2.SvV8ZX6B` |
| Gift shop: Hero title | size | `402x36` | same | `h2.SvV8ZX6B` |
| Gift shop: Premium option card | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.SF6YmBwL` |
| Gift shop: Premium option card | background-color | `rgb(244, 244, 245)` | `rgb(33, 33, 33)` | `div.SF6YmBwL` |
| Gift shop: Premium option card | border-radius | `10px` | same | `div.SF6YmBwL` |
| Gift shop: Premium option card | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.SF6YmBwL` |
| Gift shop: Premium option card | font-size | `16px` | same | `div.SF6YmBwL` |
| Gift shop: Premium option card | font-weight | `400` | same | `div.SF6YmBwL` |
| Gift shop: Premium option card | line-height | `24px` | same | `div.SF6YmBwL` |
| Gift shop: Premium option card | padding | `0px 10px 10px` | same | `div.SF6YmBwL` |
| Gift shop: Premium option card | opacity | `1` | same | `div.SF6YmBwL` |
| Gift shop: Premium option card | transition | `all` | same | `div.SF6YmBwL` |
| Gift shop: Premium option card | size | `125x202` | same | `div.SF6YmBwL` |
| Gift shop: Discount ribbon | color | `rgb(255, 255, 255)` | same | `div.XXra7BGp` |
| Gift shop: Discount ribbon | border | `0px none rgb(255, 255, 255)` | same | `div.XXra7BGp` |
| Gift shop: Discount ribbon | font-size | `10px` | same | `div.XXra7BGp` |
| Gift shop: Discount ribbon | font-weight | `500` | same | `div.XXra7BGp` |
| Gift shop: Discount ribbon | line-height | `15px` | same | `div.XXra7BGp` |
| Gift shop: Discount ribbon | opacity | `1` | same | `div.XXra7BGp` |
| Gift shop: Discount ribbon | transition | `all` | same | `div.XXra7BGp` |
| Gift shop: Discount ribbon | size | `26x26` | same | `div.XXra7BGp` |
| Gift shop: Discount ribbon | ancestor-bg | `rgb(244, 244, 245) [div.SF6YmBwL 125x202, radius 10px]` | `rgb(33, 33, 33) [div.SF6YmBwL 125x202, radius 10px]` | `div.XXra7BGp` |
| Gift shop: Price pill | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.SF6YmBwL` |
| Gift shop: Price pill | background-color | `rgb(244, 244, 245)` | `rgb(33, 33, 33)` | `div.SF6YmBwL` |
| Gift shop: Price pill | border-radius | `10px` | same | `div.SF6YmBwL` |
| Gift shop: Price pill | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.SF6YmBwL` |
| Gift shop: Price pill | font-size | `16px` | same | `div.SF6YmBwL` |
| Gift shop: Price pill | font-weight | `400` | same | `div.SF6YmBwL` |
| Gift shop: Price pill | line-height | `24px` | same | `div.SF6YmBwL` |
| Gift shop: Price pill | padding | `0px 10px 10px` | same | `div.SF6YmBwL` |
| Gift shop: Price pill | opacity | `1` | same | `div.SF6YmBwL` |
| Gift shop: Price pill | transition | `all` | same | `div.SF6YmBwL` |
| Gift shop: Price pill | size | `125x202` | same | `div.SF6YmBwL` |
| Gift shop: Stars alt price | color | `rgb(255, 170, 0)` | same | `b` |
| Gift shop: Stars alt price | border | `0px none rgb(255, 170, 0)` | same | `b` |
| Gift shop: Stars alt price | font-size | `12px` | same | `b` |
| Gift shop: Stars alt price | font-weight | `500` | same | `b` |
| Gift shop: Stars alt price | line-height | `18px` | same | `b` |
| Gift shop: Stars alt price | opacity | `1` | same | `b` |
| Gift shop: Stars alt price | transition | `all` | same | `b` |
| Gift shop: Stars alt price | size | `42x14` | same | `b` |
| Gift shop: Stars alt price | ancestor-bg | `rgb(244, 244, 245) [div.SF6YmBwL 125x202, radius 10px]` | `rgb(33, 33, 33) [div.SF6YmBwL 125x202, radius 10px]` | `b` |
| Gift shop: Section title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `h2.SvV8ZX6B` |
| Gift shop: Section title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `h2.SvV8ZX6B` |
| Gift shop: Section title | font-size | `24px` | same | `h2.SvV8ZX6B` |
| Gift shop: Section title | font-weight | `500` | same | `h2.SvV8ZX6B` |
| Gift shop: Section title | line-height | `36px` | same | `h2.SvV8ZX6B` |
| Gift shop: Section title | opacity | `1` | same | `h2.SvV8ZX6B` |
| Gift shop: Section title | transition | `all` | same | `h2.SvV8ZX6B` |
| Gift shop: Section title | size | `402x36` | same | `h2.SvV8ZX6B` |
| Gift shop: Gift filter tab active | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div.G7yJB56g` |
| Gift shop: Gift filter tab active | background-color | `rgb(244, 244, 245)` | `rgba(255, 255, 255, 0.1)` | `div.G7yJB56g` |
| Gift shop: Gift filter tab active | border-radius | `16px` | same | `div.G7yJB56g` |
| Gift shop: Gift filter tab active | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div.G7yJB56g` |
| Gift shop: Gift filter tab active | font-size | `14px` | same | `div.G7yJB56g` |
| Gift shop: Gift filter tab active | font-weight | `500` | same | `div.G7yJB56g` |
| Gift shop: Gift filter tab active | line-height | `21px` | same | `div.G7yJB56g` |
| Gift shop: Gift filter tab active | padding | `6px 12px` | same | `div.G7yJB56g` |
| Gift shop: Gift filter tab active | opacity | `1` | same | `div.G7yJB56g` |
| Gift shop: Gift filter tab active | transition | `background-color 0.15s` | same | `div.G7yJB56g` |
| Gift shop: Gift filter tab active | size | `72x33` | same | `div.G7yJB56g` |
| Gift shop: Gift filter tab inactive | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div.G7yJB56g` |
| Gift shop: Gift filter tab inactive | border-radius | `16px` | same | `div.G7yJB56g` |
| Gift shop: Gift filter tab inactive | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div.G7yJB56g` |
| Gift shop: Gift filter tab inactive | font-size | `14px` | same | `div.G7yJB56g` |
| Gift shop: Gift filter tab inactive | font-weight | `500` | same | `div.G7yJB56g` |
| Gift shop: Gift filter tab inactive | line-height | `21px` | same | `div.G7yJB56g` |
| Gift shop: Gift filter tab inactive | padding | `6px 12px` | same | `div.G7yJB56g` |
| Gift shop: Gift filter tab inactive | opacity | `1` | same | `div.G7yJB56g` |
| Gift shop: Gift filter tab inactive | transition | `background-color 0.15s` | same | `div.G7yJB56g` |
| Gift shop: Gift filter tab inactive | size | `77x33` | same | `div.G7yJB56g` |
| Gift shop: Gift card | color | `rgb(255, 255, 255)` | same | `canvas.tlottie-canvas` |
| Gift shop: Gift card | border | `0px none rgb(255, 255, 255)` | same | `canvas.tlottie-canvas` |
| Gift shop: Gift card | font-size | `16px` | same | `canvas.tlottie-canvas` |
| Gift shop: Gift card | font-weight | `400` | same | `canvas.tlottie-canvas` |
| Gift shop: Gift card | line-height | `24px` | same | `canvas.tlottie-canvas` |
| Gift shop: Gift card | opacity | `1` | same | `canvas.tlottie-canvas` |
| Gift shop: Gift card | transition | `transform 0.25s` | same | `canvas.tlottie-canvas` |
| Gift shop: Gift card | size | `90x90` | same | `canvas.tlottie-canvas` |
| Gift shop: Gift card | ancestor-bg | `rgb(244, 244, 245) [div.interactive-gift._5Q7uErHK.starGiftItem 123x156, radius 16px]` | `rgb(33, 33, 33) [div.interactive-gift._5Q7uErHK.starGiftItem 123x156, radius 16px]` | `canvas.tlottie-canvas` |
| Gift shop: Gift price pill | color | `rgb(255, 255, 255)` | same | `div.interactive-gift._5Q7uErHK.starGiftItem` |
| Gift shop: Gift price pill | background-color | `rgb(244, 244, 245)` | `rgb(33, 33, 33)` | `div.interactive-gift._5Q7uErHK.starGiftItem` |
| Gift shop: Gift price pill | border-radius | `16px` | same | `div.interactive-gift._5Q7uErHK.starGiftItem` |
| Gift shop: Gift price pill | border | `0px none rgb(255, 255, 255)` | same | `div.interactive-gift._5Q7uErHK.starGiftItem` |
| Gift shop: Gift price pill | font-size | `16px` | same | `div.interactive-gift._5Q7uErHK.starGiftItem` |
| Gift shop: Gift price pill | font-weight | `400` | same | `div.interactive-gift._5Q7uErHK.starGiftItem` |
| Gift shop: Gift price pill | line-height | `24px` | same | `div.interactive-gift._5Q7uErHK.starGiftItem` |
| Gift shop: Gift price pill | padding | `14px` | same | `div.interactive-gift._5Q7uErHK.starGiftItem` |
| Gift shop: Gift price pill | opacity | `1` | same | `div.interactive-gift._5Q7uErHK.starGiftItem` |
| Gift shop: Gift price pill | transition | `outline-color 0.15s ease-out` | same | `div.interactive-gift._5Q7uErHK.starGiftItem` |
| Gift shop: Gift price pill | size | `123x156` | same | `div.interactive-gift._5Q7uErHK.starGiftItem` |
| Premium (subscribed state): Dialog surface | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.ListItem-button` |
| Premium (subscribed state): Dialog surface | border-radius | `27.44px` | same | `div.ListItem-button` |
| Premium (subscribed state): Dialog surface | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.ListItem-button` |
| Premium (subscribed state): Dialog surface | font-size | `16px` | same | `div.ListItem-button` |
| Premium (subscribed state): Dialog surface | font-weight | `400` | same | `div.ListItem-button` |
| Premium (subscribed state): Dialog surface | line-height | `24px` | same | `div.ListItem-button` |
| Premium (subscribed state): Dialog surface | padding | `8px` | same | `div.ListItem-button` |
| Premium (subscribed state): Dialog surface | opacity | `1` | same | `div.ListItem-button` |
| Premium (subscribed state): Dialog surface | transition | `all` | same | `div.ListItem-button` |
| Premium (subscribed state): Dialog surface | size | `477x80` | same | `div.ListItem-button` |
| Premium (subscribed state): Close | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.animated-close-icon` |
| Premium (subscribed state): Close | background-color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.animated-close-icon` |
| Premium (subscribed state): Close | border-radius | `2px` | same | `div.animated-close-icon` |
| Premium (subscribed state): Close | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.animated-close-icon` |
| Premium (subscribed state): Close | font-size | `14px` | same | `div.animated-close-icon` |
| Premium (subscribed state): Close | font-weight | `500` | same | `div.animated-close-icon` |
| Premium (subscribed state): Close | line-height | `16.8px` | same | `div.animated-close-icon` |
| Premium (subscribed state): Close | opacity | `1` | same | `div.animated-close-icon` |
| Premium (subscribed state): Close | transition | `transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)` | same | `div.animated-close-icon` |
| Premium (subscribed state): Close | size | `14x14` | same | `div.animated-close-icon` |
| Premium (subscribed state): Close | ancestor-bg | `rgb(189, 205, 140) [#root 1280x900, radius 0px]` | `rgb(0, 0, 0) [#root 1280x900, radius 0px]` | `div.animated-close-icon` |
| Premium (subscribed state): Star hero | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.QcfrGLdX` |
| Premium (subscribed state): Star hero | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.QcfrGLdX` |
| Premium (subscribed state): Star hero | font-size | `16px` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Star hero | font-weight | `400` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Star hero | line-height | `24px` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Star hero | opacity | `1` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Star hero | transition | `all` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Star hero | size | `100x230` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.QcfrGLdX` |
| Premium (subscribed state): Title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.QcfrGLdX` |
| Premium (subscribed state): Title | font-size | `16px` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Title | font-weight | `400` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Title | line-height | `24px` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Title | opacity | `1` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Title | transition | `all` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Title | size | `100x230` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Description | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div.QcfrGLdX` |
| Premium (subscribed state): Description | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div.QcfrGLdX` |
| Premium (subscribed state): Description | font-size | `16px` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Description | font-weight | `400` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Description | line-height | `24px` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Description | opacity | `1` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Description | transition | `all` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Description | size | `100x230` | same | `div.QcfrGLdX` |
| Premium (subscribed state): Feature icon | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `img.IQBcy7gs` |
| Premium (subscribed state): Feature icon | background-color | `rgb(242, 134, 45)` | same | `img.IQBcy7gs` |
| Premium (subscribed state): Feature icon | border-radius | `10px` | same | `img.IQBcy7gs` |
| Premium (subscribed state): Feature icon | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `img.IQBcy7gs` |
| Premium (subscribed state): Feature icon | font-size | `16px` | same | `img.IQBcy7gs` |
| Premium (subscribed state): Feature icon | font-weight | `400` | same | `img.IQBcy7gs` |
| Premium (subscribed state): Feature icon | line-height | `24px` | same | `img.IQBcy7gs` |
| Premium (subscribed state): Feature icon | opacity | `1` | same | `img.IQBcy7gs` |
| Premium (subscribed state): Feature icon | transition | `all` | same | `img.IQBcy7gs` |
| Premium (subscribed state): Feature icon | size | `32x32` | same | `img.IQBcy7gs` |
| Premium (subscribed state): Feature title | color | `rgb(0, 0, 0)` | `rgb(255, 255, 255)` | `div` |
| Premium (subscribed state): Feature title | border | `0px none rgb(0, 0, 0)` | `0px none rgb(255, 255, 255)` | `div` |
| Premium (subscribed state): Feature title | font-size | `16px` | same | `div` |
| Premium (subscribed state): Feature title | font-weight | `400` | same | `div` |
| Premium (subscribed state): Feature title | line-height | `24px` | same | `div` |
| Premium (subscribed state): Feature title | opacity | `1` | same | `div` |
| Premium (subscribed state): Feature title | transition | `all` | same | `div` |
| Premium (subscribed state): Feature title | size | `385x24` | same | `div` |
| Premium (subscribed state): Feature description | color | `rgb(112, 117, 121)` | `rgb(170, 170, 170)` | `div.oY8zjMr8` |
| Premium (subscribed state): Feature description | border | `0px none rgb(112, 117, 121)` | `0px none rgb(170, 170, 170)` | `div.oY8zjMr8` |
| Premium (subscribed state): Feature description | font-size | `14px` | same | `div.oY8zjMr8` |
| Premium (subscribed state): Feature description | font-weight | `400` | same | `div.oY8zjMr8` |
| Premium (subscribed state): Feature description | line-height | `20px` | same | `div.oY8zjMr8` |
| Premium (subscribed state): Feature description | opacity | `1` | same | `div.oY8zjMr8` |
| Premium (subscribed state): Feature description | transition | `all` | same | `div.oY8zjMr8` |
| Premium (subscribed state): Feature description | size | `385x40` | same | `div.oY8zjMr8` |

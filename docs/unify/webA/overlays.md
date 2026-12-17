# Telegram Web A: дизайн-метрики overlays

Источник: локальный клон telegram-tt (только чтение). Значения разрешены из SCSS-переменных и миксинов.
Формат: свойство → light / dark (если отличается) → файл:строка. Код не копировался, только числа и описания.

Базовые токены (src/styles/_variables.scss, themes.json):
- --border-radius-menu: 1rem (_variables.scss:286)
- --border-radius-modal: 2rem (_variables.scss:285)
- --border-radius-island: 1.5rem (_variables.scss:289 область)
- --glass-tint: 72% light / 70% dark (_variables.scss:295, 431)
- --glass-filter: blur(1.25rem) saturate(180%) (_mixins.scss:281)
- --glass-light-strength: 100% (_variables.scss:302)
- --color-background: #FFFFFF / #212121 (themes.json)
- --color-background-compact-menu: #FFFFFFBB / #212121DD (themes.json)
- --color-background-compact-menu-hover: #00000011 / #00000066 (themes.json)
- --color-toast-background: #202020 / #000000 (themes.json, _variables.scss:116)
- --color-text: #000000 / #FFFFFF; --color-text-secondary: #707579 / #AAAAAA (themes.json)
- --color-borders: #DADCE0 / #303030; --color-dividers: #C8C6CC / #3B3B3D (themes.json)
- --color-borders-alternate: rgba(0,0,0,0.1) light (_variables.scss:103)
- --color-placeholders: #a2acb4 (_variables.scss:27)
- --color-default-shadow: #72727240 / #1010109c (themes.json)
- --color-item-hover / --color-chat-hover: #F4F4F5 / #2C2C2C; --color-item-active: #EDEDED / #292929 (themes.json)
- --color-interactive-element-hover: rgba(text-secondary-rgb, 0.08); -active: 0.16; -rest: 0.12 (_variables.scss:111-114)
- --color-primary: #3390EC / #8774E1 (themes.json)
- --border-width: 1px (_forms.scss:129)
- --color-background-menu-separator: rgba(0,0,0,0.10) / rgba(255,255,255,0.10) (themes.json)
- --shadow-glass (light): 0 0.25rem 1.25rem -0.25rem rgba(0,0,0,0.16), 0 0 0 1px rgba(0,0,0,0.03) (_variables.scss:306)
- --shadow-glass (dark): 0 0.25rem 1.25rem -0.25rem rgba(0,0,0,0.48) (_mixins.scss:275)
- --shadow-glass-edge / light: highlight rgba(255,255,255,0.85), reflection 0.55, rim 0.2 (_variables.scss:296-300); dark: highlight 0.10, reflection 0.05, rim 0.03 (_mixins.scss:272-274)
- --shadow-island: 0 1px 4px 0 #0000000D (_variables.scss:290)
- --slide-transition: 300ms cubic-bezier(0.25,1,0.5,1) (_variables.scss:399); iOS 450ms; Android 350ms cubic-bezier(0.16,1,0.3,1)
- --select-transition: 200ms ease-out (_variables.scss)
- --layer-transition: 300ms cubic-bezier(0.33,1,0.68,1)

## 1. Меню (src/components/ui/Menu.scss)

| Элемент | Свойство | Значение | Источник |
|---|---|---|---|
| bubble | min-width | 13.5rem | Menu.scss:42 |
| bubble | padding | 0.5rem 0 | Menu.scss:44 |
| bubble | border-radius | var(--border-radius-menu) = 1rem | Menu.scss:45 |
| bubble | corner-shape | squircle | Menu.scss:52 |
| bubble | z-index | var(--z-menu-bubble) = 21 | Menu.scss:35 |
| bubble | offset-y | calc(100% + 0.5rem) | Menu.scss:25 |
| bubble | фон | var(--color-background-compact-menu) | mixins.scss:404 |
| bubble | backdrop-filter | $glass-filter (blur 1.25rem saturate 180%) | mixins.scss:405 |
| bubble | без glass | blur(10px), фон --color-background | mixins.scss:408-410, 413 |
| bubble | box-shadow | var(--shadow-glass-light), var(--shadow-glass) | mixins.scss:406 |
| bubble | open-анимация | scale(0.85) → 1, opacity; 150ms cubic-bezier(0.2,0,0.2,1) | Menu.scss:27, 50 |
| bubble | closing | 0.2s ease-in, transform 0.2s ease-in | Menu.scss:65 |
| bubble | close-fast | 70ms | Menu.scss:69 |
| bubble | no-context-menu-animations | opacity 0.15s | Menu.scss:75 |
| backdrop | z-index | var(--z-menu-backdrop) = 20 | Menu.scss:17 |
| compact bubble | padding | 0.25rem 0 | Menu.scss:136 |
| footer | font-size / padding | 0.75rem; 0.25rem 0.5rem | Menu.scss:114-116 |
| footer без glass | фон | --color-chat-hover | Menu.scss:122 |
| .in-portal | z-index | var(--z-portal-menu) = 10000 | Menu.scss:151 |

Мобильная ветка (picture-in-picture): max-height calc(100dvh - 2rem), Menu.scss:105.

## 2. MenuItem (src/components/ui/MenuItem.scss)

| Элемент | Свойство | Значение | Источник |
|---|---|---|---|
| item | padding | 0.75rem 1rem | MenuItem.scss:16 |
| item | line-height | 1.5rem | MenuItem.scss:19 |
| item | hover (pointer) | background --color-chat-hover | MenuItem.scss:243 |
| item | active (touch) | --color-item-active | MenuItem.scss:82 |
| item | icon | margin-right 2rem; font-size 1.5rem | MenuItem.scss:57-58 |
| item | destructive | color var(--color-error) | MenuItem.scss:78 |
| item | disabled | opacity 0.5 | MenuItem.scss:67 |
| item.compact | margin | 0.125rem 0.25rem | MenuItem.scss:126 |
| item.compact | padding | 0.25rem, inline-end 0.75rem | MenuItem.scss:127-128 |
| item.compact | radius | 0.75rem | MenuItem.scss:129 |
| item.compact | font | 0.875rem / weight medium | MenuItem.scss:131-132 |
| item.compact | hover | --color-interactive-element-hover | MenuItem.scss:150 |
| item.compact | active | scale(0.98), --color-interactive-element-active | MenuItem.scss:154-156 |
| item.compact | transition | 0.15s ease-in-out transform | MenuItem.scss:134 |
| subtitle | font / line | 0.75rem / 1rem; color text-secondary; max-width 15rem | MenuItem.scss:207-210 |
| right-badge | height / radius | 1.5rem / 0.75rem; bg --color-badge-muted | MenuItem.scss:30-42 |
| ripple | цвет | rgba(0,0,0,0.08) | MenuItem.scss:4 |

## 3. Modal (src/components/ui/Modal.scss)

| Элемент | Свойство | Значение | Источник |
|---|---|---|---|
| dialog | width / max-width | 100% / 35rem; min-width 17.5rem | Modal.scss:116-118 |
| dialog | margin | 2rem auto | Modal.scss:119 |
| dialog | radius | var(--border-radius-modal) = 2rem | Modal.scss:120 |
| dialog | squircle | corner-shape squircle | Modal.scss:130 |
| dialog | box-shadow | 0 0.25rem 0.5rem 0.125rem var(--color-default-shadow) | Modal.scss:124 |
| dialog | glass tint | --modal-glass-tint = max(var(--glass-tint), 90%) | Modal.scss:99 |
| dialog | island | color-mix(background, tint), shadow 0 1px 4px 0 #0000000D | Modal.scss:101-102 |
| dialog | open/close | translate Y -1rem → 0 (open), 0 → 1rem (closing); 0.2s ease | Modal.scss:111, 126-128, 164-170 |
| dialog | max-width 450px | calc(100vw - 3rem) | Modal.scss:137-139 |
| dialog.confirm/delete/error/pin | max-width | 24rem | Modal.scss:22-30 |
| dialog.narrow | max-width | 20rem | Modal.scss:38-42 |
| dialog.slim | max-width / content max-height | 26.25rem; min(92vh, 36rem) | Modal.scss:44-51 |
| header | padding | 1.3125rem 1.375rem 0; min-height condensed 3.5rem | Modal.scss:177, 197 |
| header-condensed | padding | 0.375rem 0.75rem | Modal.scss:201 |
| title | font | 1.25rem / weight medium | Modal.scss:184-185 |
| content | padding | 1rem 1.5rem 1.1875rem; max-height min(92vh, 50rem) | Modal.scss:218-219 |
| help text | font / color | 0.9375rem / 1.3 / text-secondary | Modal.scss:243-245 |
| backdrop | фон | rgba(0,0,0,0.25) | Modal.scss:88 |
| z-index | modal / confirm / low-priority | 1510 / 10500 / 1400 | _variables.scss:350,335,354 |
| dialog-checkbox | margin | 1rem -1.125rem | Modal.scss:267 |
| modal-more-button / close | offset | 0.875rem от края | Modal.scss:290-298 |

## 4. Уведомления и тосты (src/components/ui/Notification.scss, Notification.tsx)

| Элемент | Свойство | Значение | Источник |
|---|---|---|---|
| container | width / max-width | 22rem / 100vw | Notification.scss:7-8 |
| container | margin | 4.25rem auto 0.25rem | Notification.scss:9 |
| container | z-index | var(--z-notification) = 1700 | Notification.scss:5 |
| toast | padding | 0.9375rem | Notification.scss:37 |
| toast | radius | var(--border-radius-island) = 1.5rem | Notification.scss:38 |
| toast | squircle | yes | Notification.scss:52 |
| toast | фон | glass-fill(--color-toast-background, tint max(var(--glass-tint), 80%)) | Notification.scss:45 |
| toast | без glass | color-mix(toast-bg 80%), blur(0.5rem) | Notification.scss:48-49 |
| toast | текст | #fff всегда (light и dark) | Notification.scss:40 |
| toast | content font | 0.9375rem / 1.25 | Notification.scss:63-64 |
| toast | icon | 1.75rem; gap inline 0.75rem | Notification.scss:78, 86 |
| toast | action button | height 2rem; color --color-toast-action = primary | Notification.scss:94-99 |
| toast | таймер по умолчанию | 3000 ms | Notification.tsx:42 |
| toast | анимация | ANIMATION_DURATION 150 + ANIMATION_END_DELAY 100 (config.ts:266) | Notification.tsx:43, 107 |

## 5. SearchInput (src/components/ui/SearchInput.scss)

| Элемент | Свойство | Значение | Источник |
|---|---|---|---|
| root | border | 2px solid transparent | SearchInput.scss:12 |
| root | radius | 1.375rem | SearchInput.scss:13 |
| root | фон | --color-interactive-element-rest (light rgba text-secondary 0.12) | SearchInput.scss:17 |
| root | color | rgba(text-secondary-rgb, 0.5) | SearchInput.scss:15 |
| root | transition | border-color 0.15s ease | SearchInput.scss:19 |
| focus | border-color | --color-primary | SearchInput.scss:41 |
| focus | фон | --color-island | SearchInput.scss:43 |
| island | фон / shadow | --color-island; --shadow-island | SearchInput.scss:52-53 |
| island dark без glass | border | --color-borders; shadow none | SearchInput.scss:60-61 |
| input | height | 2.5rem | SearchInput.scss:66 |
| input | radius | 1.375rem (мобайл 1.25rem) | SearchInput.scss:72, 137 |
| input | padding | 0.4375rem / 0.75rem минус border-width | SearchInput.scss:68-70 |
| placeholder | цвет | glass-text-color(--color-placeholders) | SearchInput.scss:78 |
| icon | font-size | 1.5rem | SearchInput.scss:101 |

## 6. Композер: меню символов, скрепки, пикеры

SymbolMenu (src/components/middle/composer/SymbolMenu.scss):
- .bubble width: calc(var(--symbol-menu-width) + scrollbar) = 24rem; padding 0; transition 200ms (SymbolMenu.scss:152-158)
- --symbol-menu-height 22.375rem; --symbol-menu-footer-height 3rem (_variables.scss)
- footer кнопки: 2.125rem; margin 0 0.25rem; symbol-tab margin 0 0.75rem; footer box-shadow 0 -0.5px var(--color-borders-alternate) (SymbolMenu.scss:76-95)
- mobile-menu: фон --color-background, transition var(--layer-transition), z-index var(--z-symbol-menu-mobile) (SymbolMenu.scss:9-23)
- section title: 1rem / medium / line 1.6875rem (SymbolMenu.scss:204-206)
- section amount: 0.875rem; color text-secondary 0.75 (SymbolMenu.scss:226-228)
- section chat-badge: bg text-secondary, color background, radius 1rem (SymbolMenu.scss:237-240)
- section remove: hover/active --color-interactive-element-hover; radius 50% (SymbolMenu.scss:258-268)
- symbol-set-container: grid cell --emoji-size (default 4.5rem), row-gap 0.25rem, column-gap 0.625rem; мобайл gap 0.5rem (SymbolMenu.scss:290-316)
- effect-emojis: --emoji-size 2.25rem (SymbolMenu.scss:286-288)

AttachMenu (AttachMenu.scss): bubble max-height 20rem; overflow auto; top -3rem (мобайл -2.875rem); backdrop 2.5rem wide (AttachMenu.scss:10-37).
CustomSendMenu (CustomSendMenu.scss): bubble width 16rem; items с эффектами используют glass-menu, radius var(--border-radius-menu), padding 0.25rem 0 (CustomSendMenu.scss:23, 44-50).
SendAsMenu (SendAsMenu.scss): menu-container max-width 20rem; max-height 40vh; width calc(100% - 4rem) (SendAsMenu.scss:15-17); selected avatar 2px ring --color-primary (SendAsMenu.scss:45-61); subtitle 0.9375rem / 1.3125.
BotCommand (ChatCommand.scss): item padding 0 1rem; subtitle line 1.3125; radius 0.

EmojiPicker (EmojiPicker.scss):
- --emoji-size 2.25rem; header height 3rem; search height 3.375rem (EmojiPicker.scss:4-6)
- main padding 0 0.75rem 2rem; мобайл 0 0.25rem 2rem (EmojiPicker.scss:50-57)
- header pill active фон rgba(text-secondary-rgb, 0.12); symbol-set-button radius 0.5rem; pill radius 50% (EmojiPicker.scss:101-118)
- header-cover: 2.125rem, padding 0.1875rem (EmojiPicker.scss:122-124)
- cover-lock: 1rem круг, rgba(0,0,0,0.3), blur(4px) (EmojiPicker.scss:146-153)
- переключение поиска: transform var(--select-transition) (EmojiPicker.scss:31)

EmojiSearch (EmojiSearch.module.scss): root высота 2.375rem; margin-block 0.75rem; radius 1.1875rem; фон #00000010, dark rgba(255,255,255,0.05) (lines 9-19). chip 2rem круг; hover rgba(text-secondary,0.08); active 0.12; chipIcon opacity 0.3, active 0.7 (lines 142-169). input font 1rem; placeholder --color-placeholders.

EmojiCategoryPill (EmojiCategoryPill.module.scss): свёрнутая 2.5rem круг (radius 1.25rem); развёрнутая 10rem × 1.875rem; фон --color-interactive-element-hover (без glass --color-chat-hover); transition width/height/bg var(--select-transition); category icon 1.5rem, scale 0.8 при expanded (lines 7-60).

EmojiButton (EmojiButton.scss): 2.25rem; margin 0.3125rem (мобайл 0.25rem); radius var(--border-radius-messages-small) = 0.375rem; font 1.875rem; hover фон --color-interactive-element-hover (без glass --color-background-selected); transition background 0.15s ease (lines 10-33).

StickerPicker (StickerPicker.module.scss): --emoji-size 4.5rem; header 3rem; header cover 2.25rem с radius var(--border-radius-messages-small); activated фон --color-interactive-element-hover; trending pack 2.125rem; found pack 4.5rem wide, radius 0.75rem; section title 0.9375rem / medium / text-secondary (lines 7-234).

GifPicker (GifPicker.module.scss): grid 3 колонки, gap 0.125rem; padding 0 0.5rem 0.1875rem; radius 1.125rem 1.125rem 0 0; пустое состояние 15rem высотой (lines 3-58).

Tooltips (src/components/common/tooltips): EmojiTooltip.module.scss — горизонтальная полоса, overflow-x scroll, кнопки flex 0 0 2.25rem; CustomEmojiTooltip — кнопка 2rem, margin 0.5rem 0 0.5rem 0.25rem.

## 7. Поиск (src/components/left/search)
LeftSearch.scss не разбирался построчно в этом проходе: использовать SearchInput (раздел 5) как токен поля. Детали списков результатов — в следующем проходе.

## 8. Модалки (src/components/modals)
Сэмплировались общие классы через src/components/ui/Modal.scss (раздел 3) и ConfirmDialog.tsx (классы confirm, dialog-buttons, confirm-dialog-button). Отдельные модалки (poll, gift, boost и др.) не разбирались построчно.

## Анимации (сводка)
- Меню: open scale 0.85→1, 150ms cubic-bezier(0.2,0,0.2,1); close 0.2s ease-in; fast 70ms (Menu.scss:27,50,65,69)
- Модалка: 0.2s ease, translate ±1rem (Modal.scss:126-128, 164-170)
- Тост: вход/выход 150ms + задержка 100ms; автоскрытие 3000ms (Notification.tsx:42-43, config.ts:266)
- Выбор/переключение пикеров: var(--select-transition) 200ms ease-out
- Слайды панелей: var(--slide-transition) 300ms cubic-bezier(0.25,1,0.5,1); iOS 450ms; Android 350ms cubic-bezier(0.16,1,0.3,1)
- Слои: var(--layer-transition) 300ms cubic-bezier(0.33,1,0.68,1)

## Стекло (сводка)
- Меню: фон compact-menu (light #FFFFFFBB, dark #212121DD), backdrop blur(1.25rem) saturate(180%), тень glass-light + shadow-glass
- Модалка: фон surface с tint max(glass-tint, 90%), backdrop через --glass-filter, тень 0 0.25rem 0.5rem 0.125rem default-shadow
- Тост: тёмный фон #202020 (dark #000000) tint max(glass-tint, 80%), белый текст всегда
- Без glass (body.no-glass-effect или нет backdrop-filter): tint 100%, filter none, light strength 0%; меню blur(10px), фон --color-background
- Скругления: меню 1rem, модалка 2rem, тост/island 1.5rem, кнопки-пилюли 1.75rem; corner-shape squircle на меню, модалке, тосте

## Радиусы / corner-shape
- squircle: Menu.scss:52, Modal.scss:130, Notification.scss:52, CustomSendMenu items (CustomSendMenu.scss:48), SendAsMenu без squircle
- Пилюли: SearchInput 1.375rem; EmojiSearch 1.1875rem; EmojiCategoryPill 1.25rem
- Кнопки эмодзи/стикеров: var(--border-radius-messages-small) = 0.375rem; hover circle 50% у chip и pill

## Что применить в ките
1. Токен menu-radius = 1rem, modal-radius = 2rem, island-radius = 1.5rem, pill = 1.75rem (как в Web A).
2. Токен glass-tint: light 72%, dark 70%; modal tint = max(glass-tint, 90%); toast tint = max(glass-tint, 80%).
3. Фон compact-menu: light #FFFFFFBB, dark #212121DD; hover light #00000011, dark #00000066.
4. Тень меню: 0 0.25rem 1.25rem -0.25rem rgba(0,0,0,0.16) + 0 0 0 1px rgba(0,0,0,0.03) (light); dark rgba(0,0,0,0.48).
5. Блюр меню: blur(1.25rem) saturate(180%); fallback blur(10px).
6. Анимация меню: scale 0.85→1, 150ms cubic-bezier(0.2,0,0.2,1); закрытие 200ms ease-in.
7. Анимация модалки: 200ms ease, сдвиг ±1rem; backdrop rgba(0,0,0,0.25).
8. Тост: фон #202020 / #000000, текст #fff, padding 0.9375rem, автоскрытие 3000ms, exit 150ms+100ms.
9. Пикер эмодзи: header 3rem, main padding 0 0.75rem 2rem, cell 2.25rem, margin 0.3125rem, hover --interactive-element-hover (0.08 alpha).
10. Пикер стикеров: cell 4.5rem, row-gap 0.25rem, column-gap 0.25rem.
11. SearchInput: высота 2.5rem, radius 1.375rem, border 2px transparent, focus border --color-primary.
12. Таблица «active» item: 0.16 alpha (--color-interactive-element-active), rest 0.12.
13. Заголовок модалки: padding 1.3125rem 1.375rem 0, title 1.25rem medium.
14. Компакт-пункт меню: padding 0.25rem, radius 0.75rem, font 0.875rem medium, hover scale active 0.98.
15. Плейсхолдер поиска: --color-placeholders #a2acb4 с glass-text-color.

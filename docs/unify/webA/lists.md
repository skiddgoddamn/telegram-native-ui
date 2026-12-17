# Telegram Web A: дизайн-метрики списков, контролов, шапок и переходов

Источник: локальный клон telegram-tt (только чтение). Пути относительно корня клона `src/`.
Формат: значения из CSS/SCSS, SCSS-переменные разрешены в конечные значения. `light` / `dark` указаны, если отличаются.
Код не скопирован, только числа и короткие описания. Строки `file:line` приблизительные там, где указано `~`.

Базовые правила:
- `rem` = 16px (`styles/index.scss:36`).
- Шрифт: Roboto, системный стек (`styles/index.scss:15-19`). Веса: normal 400, medium 500, semibold 500 по умолчанию (`styles/index.scss:23`, `styles/_variables.scss:413`). В iOS/Android/Mac semibold = 600 (`styles/index.scss:78`).
- Тема: `html.theme-dark` и `.component-theme-dark` (`styles/index.scss` ~L520-560). Цвета в `styles/themes.json` (пары light, dark).
- Платформенные классы `body.is-ios`, `body.is-android`, `body.is-macos` меняют разделители, шрифты и цвета (см. ListItem.scss:6-40).

---

## 1. Строки списков (ListItem, чаты, настройки)

| ID | Элемент | Свойство | light | dark | Источник |
|---|---|---|---|---|---|
| L-01 | Строка списка, кнопка | min-height | 3.25rem (52px) | то же | `components/ui/ListItem.scss:51` |
| L-02 | Строка, кнопка | padding | 0 1rem | то же | `ListItem.scss:52` |
| L-03 | Строка, кнопка | border-radius | 1rem (squircle через corner-shape) | то же | `ListItem.scss:54`, `:64` |
| L-04 | Строка на iOS/Android и на ширине <=600px | border-radius | 0 (края без скругления) | то же | `ListItem.scss:68`, `:97` |
| L-05 | Строка, hover и focus-visible (только hover: hover) | background | `--color-chat-hover` = #F4F4F5 | #2C2C2C | `ListItem.scss:149-154`; `themes.json` |
| L-06 | Строка, нажатие на ширине >=600px (без ripple) | background | `--color-item-active` = #EDEDED | #292929 | `ListItem.scss:~396` (`@media (min-width:600px)`); `themes.json` |
| L-07 | Строка, нажатие на мобильной ширине | background | `--color-chat-hover` | то же | `ListItem.scss:156-160` |
| L-08 | Строка, открытое меню | background | `--color-chat-hover` | то же | `ListItem.scss:164-166` |
| L-09 | Ripple в строке | цвет | rgba(0,0,0,0.08) | то же | `ListItem.scss:43` |
| L-10 | Иконка слева в строке | отступ справа, размер | margin-inline-end 1rem; font-size 1.5rem (24px); контейнер max-height 4rem | то же | `ListItem.scss:76-89` |
| L-11 | Строка с иконкой, отступ слева | padding-inline-start | 0.75rem | то же | `ListItem.scss:71-73` |
| L-12 | Разделитель строки (iOS/Android) | позиция старта | 4.5rem (72px) | то же | `ListItem.scss:8` |
| L-13 | Разделитель, строка с иконкой | сдвиг | -1rem (старт 3.5rem) | то же | `ListItem.scss:10-13` |
| L-14 | Разделитель, малая иконка / меньшая / narrow / без иконки | старт | 3.875rem / 3.25rem / 4.1875rem / 1rem | то же | `ListItem.scss:21-35` |
| L-15 | Разделитель, цвет (iOS/Android) | box-shadow inset 0 -0.03125rem | `--color-dividers` = #C8C6CC | #3B3B3D | `styles/_mixins.scss:524-541`; `themes.json` |
| L-16 | Разделитель, цвет Android | цвет | `--color-dividers-android` = #E7E7E7 | #0F0F0F | `_mixins.scss:543-548`; `themes.json` |
| L-17 | Разделитель, высота | height | 0.0625rem (1px), линия 0.5px через inset shadow | то же | `_mixins.scss:532-535` |
| L-18 | Разделитель | скрыт у последнего и у выбранного / строки над выбранной | display none | то же | `_mixins.scss:538-540`, `ListItem.scss:15-19` |
| L-19 | Заголовок строки | line-height | 1.25rem | то же | `ListItem.scss:369-371` (`.title`) |
| L-20 | Подзаголовок строки | font-size / line-height / цвет | 0.875rem / 1rem / --color-text-secondary (#707579) | #AAAAAA | `ListItem.scss:371-376` (`.multiline-item .subtitle`, `:374`) |
| L-21 | Многострочная строка | padding | 0.75rem 0 0.875rem 0 | то же | `ListItem.scss:348-351` |
| L-22 | Подзаголовок, отступ сверху | margin-top | 0.125rem | то же | `ListItem.scss:~375` |
| L-23 | Строка контакта/чата | padding | 0.5625rem (чат), 0.5rem (контакт) | то же | `ListItem.scss:189-207` (`.chat-item-clickable`) |
| L-24 | Аватар в чате | margin-inline-end | 0.5rem | то же | `ListItem.scss:209-211` |
| L-25 | Аватар размер | размер | large = 3.375rem (54px), medium (превью) = 2.75rem; tiny 2rem; small 2.125rem; giant 5.625rem | то же | `components/common/Avatar.tsx:53-62`; `components/left/main/Chat.tsx:485` |
| L-26 | Заголовок чата (h3) | font-weight | semibold (500 Roboto, 600 iOS) | то же | `ListItem.scss:258-262` |
| L-27 | Последнее сообщение / статус / typing | font-size, line | 1rem (Chat, iOS/Mac 0.9375rem); статус 0.875rem / line 1.25rem | то же | `ListItem.scss:238-250`, `:276-296`; `Chat.scss` (`.last-message`, `~L200`) |
| L-28 | Статус «online» | цвет | --color-primary | то же | `ListItem.scss:~281`; `Chat.scss` |
| L-29 | Превью отправителя | цвет | --color-chat-username = #3C7EB0 | #E9EEF4 | `themes.json`; `Chat.scss` (`.sender-name`) |
| L-30 | Метка «Черновик» | цвет | --color-error | то же | `Chat.scss` (`.draft`) |
| L-31 | Текст вторичный в строке (Apple) | цвет | --color-text-secondary-apple = #8E8E92 (iOS/Mac) | #AAAAAA | `themes.json` |
| L-32 | Строка чата, выбранная (>=600px) | background | --color-chat-active = #3390EC | #766AC8 | `Chat.scss` (`.selected:not(.forum)`), `themes.json` |
| L-33 | Строка чата, выбранная: текст | цвет | #FFFFFF | то же | `Chat.scss` (`--color-text`, `.custom-emoji`) |
| L-34 | Строка чата, выбранная на мобильной | background | --color-chat-hover | то же | `Chat.scss:~400` (`max-width: 600px`) |
| L-35 | Forum-индикатор (полоса слева) | ширина / радиус / высота | 0.3125rem; border-radius = --border-radius-default (1rem) на правом конце; top/bottom 0.625rem; scaleY 0.5 закрытая | то же | `Chat.scss:93-115` |
| L-36 | Строка чата с тегами | высота info / padding | info height 3.75rem; padding 0.375rem 0.5625rem | то же | `Chat.scss:144-149`, `:~216` |
| L-37 | Значок «онлайн» на аватаре | размер / рамка | 0.875rem; рамка 2px, цвет #0AC630 | то же | `Chat.scss:~188` (`.avatar-online`) |
| L-38 | Иконка muted | размер / цвет | 1.125rem; --color-list-icon = #ABAFB1 | #A2A2A2 | `Chat.scss:~268`; `themes.json` |
| L-39 | Нижний отступ последней строки чата | border-bottom | 0.5rem transparent | то же | `Chat.scss:64-66` |
| L-40 | Список чатов (контейнер) | padding | 0.5rem; фон --color-background (без glass) | то же | `styles/_common.scss:138-143` |
| L-41 | Список с табами | padding-top | 1.875rem; margin-top контента 2rem | то же | `left/main/LeftMain.scss:~70-76` |
| L-42 | Шапка колонки | высота | --column-header-height = 4rem | то же | `styles/_variables.scss` (~L300-340, `--column-header-height`) |
| L-43 | Ширина колонки левой | ширина | folders sidebar 4.5rem; (ширина LeftColumn задаётся в Main.scss) | то же | `_variables.scss` (`--folders-sidebar-width`) |
| L-44 | Заголовок настроек, дата | font-size / margin | 0.75rem (normal); margin-inline-start 1rem; цвет text-secondary | то же | `left/settings/Settings.scss:20-33` |
| L-45 | Отступ рядом с датой | margin-inline-start | 1rem | то же | `Settings.scss:27` |

---

## 2. Заголовки секций и карточки (settings)

| ID | Элемент | Свойство | light | dark | Источник |
|---|---|---|---|---|---|
| S-01 | Контейнер контента настроек | padding | 1rem, верх 0 | то же | `left/settings/Settings.scss:105-110` |
| S-02 | Контейнер контента настроек | фон | --color-background-secondary = #F4F4F5 | #0F0F0F | `Settings.scss:112`; `themes.json` |
| S-03 | Карточка-секция (island-блок) | padding | 0.5rem 0.5rem 1rem | то же | `Settings.scss:~152-157` (`.settings-item`, `.settings-item-simple`) |
| S-04 | Карточка-секция | разделение между секциями | border-bottom 0.625rem solid transparent (вертикальный зазор 10px) | то же | `styles/_mixins.scss:196-205` (`side-panel-section`) |
| S-05 | Карточка-секция | фон | --color-island, иначе --color-background | то же | `_mixins.scss:198`, `Settings.scss:~223` |
| S-06 | Карточка-секция: разделитель между строками | box-shadow inset 0 -0.0625rem | --color-background-secondary-accent = #E4E4E5 | #191919 | `_mixins.scss:200` |
| S-07 | Последняя карточка | border / shadow | none | то же | `_mixins.scss:203-205` |
| S-08 | Заголовок секции | padding-inline-start | 1rem | то же | `Settings.scss:~251-257` (`.settings-item-header`) |
| S-09 | Заголовок секции | font-size / weight / цвет | 1rem / semibold (500-600) / --color-text-secondary | то же | `Settings.scss:~254-260` |
| S-10 | Заголовок секции (вверх карточки) | position | relative | то же | `Settings.scss:~253` |
| S-11 | Шапка экрана настроек (контент) | высота | calc(100% - --column-header-height) | то же | `left/settings/SettingsMain.module.scss:3-8` |
| S-12 | Шапка экрана: заголовок | padding | 0 .8125rem (шапка RightHeader; LeftColumn .left-header padding-right 0.8125rem) | то же | `Settings.scss:53-62`; `right/RightHeader.scss:9-10` |
| S-13 | Блок профиля настроек | margin | -1rem 0 0.75rem -1rem (выравнивание профиля под padding) | то же | `left/settings/SettingsMain.module.scss:19-30` |
| S-14 | Блок профиля настроек: фон | фон | transparent (glass) | то же | `SettingsMain.module.scss:23-25` |
| S-15 | Заголовок пустого экрана настроек (контент по центру) | align | text-align center, margin-bottom 1rem; padding-inline 1.5rem | то же | `Settings.scss:~150-167` (`.settings-content-header`) |
| S-16 | Иконка экрана настроек | margin-bottom | 2.5rem | то же | `Settings.scss:~177` (`.settings-content-icon`) |
| S-17 | Подсветка настройки (highlight) | анимация | 1.6s ease-in-out 0.2s, primary-opacity 15%->70% | то же | `Settings.scss:72-92` |
| S-18 | Значение слайдера в настройках | margin-inline-start | 2rem; цвет --color-primary | то же | `Settings.scss:~160-165` |
| S-19 | Подписи карточки: passcode | цвет | low error / medium warning / high text-green | то же | `Settings.scss:~121-135` |
| S-20 | Шапка колонки: вторичный / прокрученный | фон | color-mix(background, --left-column-glass-tint) | то же | `Settings.scss:53-62` |
| S-21 | Разделитель декоративный (Separator) | border | 0.0625rem solid --color-dividers; margin 0.5rem вокруг текста | то же | `components/ui/Separator.module.scss` (`.separator`) |

---

## 3. Шапки экранов (RightHeader, LeftColumn)

| ID | Элемент | Свойство | light | dark | Источник |
|---|---|---|---|---|---|
| H-01 | Шапка правой колонки | высота | --column-header-height = 4rem | то же | `right/RightHeader.scss:9` |
| H-02 | Шапка правой колонки | padding | 0.5rem 0.8125rem (13px) | то же | `RightHeader.scss:10` |
| H-03 | Шапка правой колонки | фон | color-mix(--color-background, --right-column-glass-tint); при прокрутке 100% | то же | `RightHeader.scss:13`, `right/RightColumn.scss:5,110` |
| H-04 | Шапка, вторичный режим | фон | transparent (glass) / --color-background-secondary (без glass) | то же | `RightHeader.scss:17-23` |
| H-05 | Заголовок шапки | font-size / weight / margin-left | 1.25rem / medium (500) / 1.1875rem | то же | `RightHeader.scss:45-50` |
| H-06 | Заголовок шапки (вторичный) | font-size / margin-left | 1rem / margin-left 0 (блок .header: margin-left 1.375rem) | то же | `RightHeader.scss:52-58` |
| H-07 | Подзаголовок шапки | font-size / цвет | 0.875rem / --color-text-secondary | то же | `RightHeader.scss:60-63` |
| H-08 | Кнопка закрыть | flex-shrink | 0 | то же | `RightHeader.scss:31-33` |
| H-09 | Кнопка «danger» (текст) в шапке без glass | фон / текст | --color-background; текст --color-error-foreground на --color-error-background | то же | `RightHeader.scss:70-77` |
| H-10 | Поиск в шапке | — | см. SearchInput (не разбирал полностью) | — | `RightHeader.scss:80` |
| H-11 | Левая шапка (LeftColumn) | высота | 4rem (--column-header-height), z-index 11 | то же | `styles/_variables.scss` (`--z-left-header`) |
| H-12 | Ширина правой колонки | ширина | --right-column-width = 26.5rem (25vw на 1276-1920px; 100vw на <=600px) | то же | `styles/_variables.scss` (~L300-340); `styles/index.scss` (~L590-600) |
| H-13 | Внутренний отступ правой колонки | padding | --right-column-padding = 1rem | то же | `_variables.scss` (`--right-column-padding`) |
| H-14 | Отступ средней панели | padding | --middle-panel-inline-padding = 1rem (0.5rem на <=600px) | то же | `_variables.scss` (`--middle-panel-inline-padding`) |
| H-15 | Тень/рамка шапки при прокрутке | линия | ::after 1px, цвет --color-borders, opacity 0.6 при .scrolled | то же | `left/main/LeftMain.scss:~44-60` |

---

## 4. Переключатели, чекбоксы, радио

| ID | Элемент | Свойство | light | dark | Источник |
|---|---|---|---|---|---|
| C-01 | Switcher, трек | размер / радиус | 2.125rem x 0.875rem; radius 0.5rem | то же | `components/ui/Switcher.scss:39-55` |
| C-02 | Switcher, трек выключен | фон | --color-gray = #C4C9CC | #717579 | `Switcher.scss:52`; `themes.json` |
| C-03 | Switcher, ползунок | размер / рамка | 1.125rem круг; рамка 0.125rem solid --color-gray; фон --color-background | то же | `Switcher.scss:57-72` |
| C-04 | Switcher, ползунок | положение | top -0.125rem, left 0; включен translateX(100%) | то же | `Switcher.scss:57-81` |
| C-05 | Switcher, включен | трек / рамка | --color-primary (#3390EC) | #8774E1 | `Switcher.scss:74-81` |
| C-06 | Switcher, анимация | длительность | трек 150ms (background-color); ползунок transform 200ms (без easing = ease) | то же | `Switcher.scss:54`, `:71` |
| C-07 | Switcher, disabled | opacity | 0.5 | то же | `Switcher.scss:7-10` |
| C-08 | Чекбокс / радио, строка | min-height | 3rem | то же | `components/ui/Checkbox.scss:13`, `Radio.scss:12` |
| C-09 | Чекбокс / радио, отступ слева под контрол | padding-inline-start | 3.25rem (с иконкой 1rem) | то же | `Checkbox.scss:15,67`, `Radio.scss:14,29` |
| C-10 | Чекбокс, квадрат | размер | 1.25rem x 1.25rem | то же | `Checkbox.scss:139-140` |
| C-11 | Чекбокс, квадрат | рамка / радиус | 0.125rem (2px) solid --color-borders-input; radius 0.25rem | рамка #5B5B5A (dark borders-input) | `Checkbox.scss:144-145`; `themes.json` |
| C-12 | Чекбокс, квадрат, позиция | left | 0.875rem; translateY(-50%) | то же | `Checkbox.scss:173-181` |
| C-13 | Чекбокс, отмечен | фон / рамка | --color-primary | то же | `Checkbox.scss:249-253` |
| C-14 | Чекбокс, галочка | размер / цвет | 1.25rem; --color-white | то же | `Checkbox.scss:166-168` |
| C-15 | Чекбокс, hover / focus | фон | --color-chat-hover; radius --border-radius-default (1rem) | то же | `Checkbox.scss:19-23` |
| C-16 | Чекбокс, круглый | радиус | 50% | то же | `Checkbox.scss:44-48` |
| C-17 | Чекбокс, заблокирован | рамка / фон | --color-error, иконка remove | то же | `Checkbox.scss:97-117` |
| C-18 | Чекбокс, подпись | размер | label line-height 1.25rem; subLabel 0.875rem / 1rem, margin-top 0.25rem, цвет text-secondary | то же | `Checkbox.scss:183-212` |
| C-19 | Чекбокс с подписью, паддинг | padding | 0.4375rem 0 0.5625rem | то же | `Checkbox.scss:215-225` |
| C-20 | Чекбокс, аватар-вариант | margin / padding | margin-inline-start 3.125rem; padding 3.5rem | то же | `Checkbox.scss:329-332` |
| C-21 | Чекбокс, вложенный список | анимация | max-height 0 -> 100vh; 0.3s / 0.6s ease-in-out; padding-inline-start 2rem | то же | `Checkbox.scss:366-389` |
| C-22 | Радио, кольцо | размер / рамка | 1.25rem; рамка 2px solid --color-borders-input; фон --color-background | рамка #5B5B5A | `components/ui/Radio.scss:87-98` |
| C-23 | Радио, точка | размер / цвет | 0.625rem круг; --color-primary; left 1.1875rem | то же | `Radio.scss:108-119` |
| C-24 | Радио, отмечен | рамка | --color-primary; точка opacity 0->1 за 0.1s | то же | `Radio.scss:146-154` |
| C-25 | Радио, label | line-height | 1.5rem; subLabel 0.875rem / 1rem | то же | `Radio.scss:121-139` |
| C-26 | Радио, hover | фон | --color-chat-hover, radius 1rem | то же | `Radio.scss:18-21` |
| C-27 | Радио, ширина | width | 100% | то же | `Radio.scss:11` |
| C-28 | Радио, переход рамки | transition | border-color 0.1s ease; opacity 0.1s ease | то же | `Radio.scss:98,118` |

---

## 5. Слайдер (RangeSlider)

| ID | Элемент | Свойство | light | dark | Источник |
|---|---|---|---|---|---|
| R-01 | Контейнер | margin | 0.5rem 0 0; inline 1rem с обеих сторон | то же | `components/ui/RangeSlider.scss:25-27` |
| R-02 | Верхняя строка значений | margin-bottom | 0.625rem | то же | `RangeSlider.scss:39-42` |
| R-03 | Подписи min/max/value | цвет / margin | --color-text-secondary; margin-left 1rem (min/max 0) | то же | `RangeSlider.scss:44-55` |
| R-04 | Дорожка (фон) | высота / радиус | 0.125rem; radius 0.125rem; цвет --color-borders, opacity 0.5; top 0.3125rem | то же | `RangeSlider.scss:65-84` |
| R-05 | Дорожка, жирная (bold) | высота | 0.25rem; top 0.25rem | то же | `RangeSlider.scss:100-110` |
| R-06 | Заполнение | цвет | --slider-color = --color-primary | #8774E1 | `RangeSlider.scss:23,86-98` |
| R-07 | Ползунок | размер / форма | 0.75rem круг, без рамки | то же | `RangeSlider.scss:3-20` |
| R-08 | Ползунок, hover | transform | scale(1.2) | то же | `RangeSlider.scss:17-19` |
| R-09 | Ползунок, анимация | transition | transform 0.25s ease-in-out | то же | `RangeSlider.scss:15` |
| R-10 | Ползунок, disabled | цвет | --color-text-secondary | то же | `RangeSlider.scss:29-33` |
| R-11 | Опции под слайдером | font-size / цвет | 0.8125rem / --color-text-secondary; hover/active --color-text; active weight medium | то же | `RangeSlider.scss:140-156` |
| R-12 | Опции, выравнивание | align | первая left, последняя right, остальные center | то же | `RangeSlider.scss:158-164` |
| R-13 | Курсор | cursor | pointer (custom-cursor) | то же | `RangeSlider.scss:4,141` |

---

## 6. Поля ввода (InputText, .form-control / .input-group)

| ID | Элемент | Свойство | light | dark | Источник |
|---|---|---|---|---|---|
| I-01 | Поле | высота | 3rem | то же | `styles/_forms.scss:128-135` |
| I-02 | Поле | padding | calc(0.75rem - 1px) calc(1.1875rem - 1px) 0.6875rem (текст 1rem / 1.25rem line) | то же | `_forms.scss:135` |
| I-03 | Поле | рамка / радиус | 1px solid --color-borders-input (#DADCE0); radius --border-radius-default (1rem) | #5B5B5A | `_forms.scss:136-137`; `themes.json` |
| I-04 | Поле | фон | --color-background | то же | `_forms.scss:145` |
| I-05 | Поле, текст | font-size / line-height | 1rem / 1.25rem; цвет --color-text | то же | `_forms.scss:139-141` |
| I-06 | Поле, hover | border-color | --color-primary | то же | `_forms.scss:173-179` |
| I-07 | Поле, focus | border-color + inset shadow | --color-primary; box-shadow inset 0 0 0 1px primary | то же | `_forms.scss:181-189` |
| I-08 | Поле, transition | border-color | 0.15s ease | то же | `_forms.scss:148` |
| I-09 | Поле, disabled | фон | none; на glass: --color-background | то же | `_forms.scss:191-198` |
| I-10 | Плавающий label (placeholder) | позиция / размер | top 0.6875rem, left 1rem; font 1rem; цвет --color-placeholders = #A2ACB4 | то же | `_forms.scss:28-45`, `styles/_variables.scss:` `--color-placeholders` |
| I-11 | Плавающий label, поднятый | transform | scale(0.75) translate(0, -2rem); цвет text-secondary (touched) / primary (focus) | то же | `_forms.scss:69-84` |
| I-12 | Плавающий label, фон | фон | --color-background (ставит «вкладку» на рамку) | то же | `_forms.scss:47-48` |
| I-13 | Label, transition | transition | transform 0.15s ease-out, color 0.15s ease-out | то же | `_forms.scss:50` |
| I-14 | Label, ошибка / успех | цвет | --color-error / --color-text-green | то же | `_forms.scss:86-92` |
| I-15 | Межполевой отступ | margin-bottom | --input-group-margin, по умолчанию 1.125rem | то же | `_forms.scss:20-22` |
| I-16 | Счётчик длины | позиция / размер | right 0.75rem; bottom -0.5625rem; font 0.75rem; фон --color-background | то же | `_forms.scss:6-18` |
| I-17 | Каретка | caret-color | --color-primary | то же | `_forms.scss:2-4` |
| I-18 | Поле в настройках | padding | label left 1rem (см. I-10) | то же | `_forms.scss:28` |

---

## 7. Кнопки (Button)

| ID | Элемент | Свойство | light | dark | Источник |
|---|---|---|---|---|---|
| B-01 | Кнопка, базовая | высота / padding | 3rem; padding 0.5rem | то же | `components/ui/Button.scss:43-45` |
| B-02 | Кнопка, радиус | border-radius | --border-radius-button = 1.75rem (28px, pill) | то же | `Button.scss:47`; `_variables.scss` (~L282) |
| B-03 | Кнопка, текст | font / weight / case | weight medium (500); line-height 1.2; UPPERCASE | то же | `Button.scss:49-53` |
| B-04 | Кнопка, transition | transition | background-color 0.2s, color 0.2s, opacity 0.2s | то же | `Button.scss:59-62` |
| B-05 | Кнопка, primary | фон / текст | --color-primary (#3390EC) / #FFFFFF | #8774E1 / #FFFFFF | `Button.scss:125-132` |
| B-06 | Кнопка, primary, active | фон | --color-primary-shade (mix 92% black ~ #4A95D6 light; dark ~ #7B71C6) | то же | `Button.scss:130`, `themes.json` |
| B-07 | Кнопка, secondary | фон / текст | --color-background / --color-text | то же | `Button.scss:134-141` |
| B-08 | Кнопка, gray | текст / фон | --color-text-secondary / --color-background; active text --color-primary | то же | `Button.scss:143-149` |
| B-09 | Кнопка, danger | текст | --color-error (#E53935) / active bg --color-error-background (#B3261E) | то же | `Button.scss:151-158` |
| B-10 | Кнопка, green | фон | --color-green #00C73E; active #00A734 | то же | `Button.scss:236-243` |
| B-11 | Кнопка, translucent | фон | transparent; active --color-interactive-element-hover (rgba text-secondary 0.08) | то же | `Button.scss:172-185` |
| B-12 | Кнопка, ripple / active | цвет | rgba(0,0,0,0.08) | то же | `Button.scss:126`, `:135` |
| B-13 | Кнопка, disabled | opacity | 0.5 | то же | `Button.scss:81-91` |
| B-14 | Кнопка, smaller | высота / padding / радиус | 2.5rem; padding 0.3125rem; pill: padding 0.3125rem 1rem, radius 1.25rem | то же | `Button.scss:273-295` |
| B-15 | Кнопка, tiny | высота / радиус / шрифт | 2.25rem; radius --border-radius-button-tiny = 1.125rem; font 0.875rem | то же | `Button.scss:297-327` |
| B-16 | Кнопка, round | размер | 3rem (base), 2.5rem (smaller), 1.75rem (tiny) | то же | `Button.scss:330-340`, `:273-281` |
| B-17 | Кнопка, с иконкой | размер иконки | 1.5rem; margin-end 0.5rem | то же | `Button.scss:278-285` |
| B-18 | Кнопка, dark (overlay) | фон | rgba(0,0,0,0.75) / active 0.85 | то же | `Button.scss:227-234` |
| B-19 | Кнопка, stars | фон | #FFB727 (dark #CF8920) | то же | `Button.scss:245-256` |
| B-20 | Кнопка, premium gradient | градиент | linear-gradient(88.39deg, #6C93FF, #976FFF, #DF69D1) | то же | `Button.scss:29` |

---

## 8. Табы (Tab, TabList, ChatFolderTabList)

| ID | Элемент | Свойство | light | dark | Источник |
|---|---|---|---|---|---|
| T-01 | Tab (legacy) | padding | 0.625rem 1.125rem | то же | `components/ui/Tab.scss:8` |
| T-02 | Tab (legacy) | font / цвет | weight semibold; --color-text-secondary; active --color-primary | то же | `Tab.scss:13-14,41-43` |
| T-03 | Tab (legacy), полоса-индикатор | высота / радиус / отступы | 0.1875rem; radius 0.1875rem 0.1875rem 0 0; left/right -0.5rem; bottom -0.625rem | то же | `Tab.scss:98-109` |
| T-04 | Tab (legacy), hover | фон | --color-interactive-element-hover | то же | `Tab.scss:25-38` |
| T-05 | Tab badge | размер / радиус | 1.25rem высота, min-width 1.25rem; radius 0.75rem; font 0.875rem; margin-start 0.3125rem | то же | `Tab.scss:62-83` |
| T-06 | Tab badge, активный | фон | --color-primary | то же | `Tab.scss:85-87` |
| T-07 | Tab badge, muted | фон | --color-badge-muted (= --color-list-icon; dark: --color-gray) | то же | `_variables.scss:77`, `index.scss` (`.theme-dark`) |
| T-08 | TabList контейнер | padding / радиус | 0.375rem 0.25rem; radius 1.5rem (vertical 1.875rem) | то же | `components/ui/TabList.module.scss:9-23,39-43` |
| T-09 | TabList контейнер | фон / тень | --color-island или --color-background; shadow-island 0 1px 4px 0 #0000000D | то же | `TabList.module.scss:26-27`; `_variables.scss:` `--shadow-island` |
| T-10 | TabList, таб | padding / радиус | 0.375rem 1rem; radius --tab-radius 1.25rem (vertical 1.75rem) | то же | `TabList.module.scss:80-90` |
| T-11 | TabList, таб | font | 1rem / medium (500); цвет --color-text-secondary; active --color-primary | то же | `TabList.module.scss:91-93,100-102` |
| T-12 | TabList, таб, hover | opacity | 0.85 | то же | `TabList.module.scss:96-98` |
| T-13 | TabList, индикатор | фон | --color-background + linear-gradient(--color-primary-opacity) (rgba primary 0.2) | dark: primary-opacity #8378DB1E | `TabList.module.scss:66-69`; `themes.json` |
| T-14 | TabList, индикатор, анимация | transition | clip-path --slide-transition | то же | `TabList.module.scss:71` |
| T-15 | TabList, иконка | размер | 1.25rem; line-height 1.25rem; lock icon 0.875rem | то же | `TabList.module.scss:114-124` |
| T-16 | TabList, fade-маска | градиент | 100%->transparent, фон --color-background | то же | `TabList.module.scss:131-149` |
| T-17 | Папки (ChatFolderTabList) | inset / top | inset-inline var(--chat-list-inline-inset)=0.5rem; top 0.25rem | то же | `left/main/ChatFolderTabList.module.scss:5-10` |
| T-18 | Папки, badge | flex-shrink | 0 (как T-05) | то же | `ChatFolderTabList.module.scss:13-15` |

---

## 9. Пустые состояния (NothingFound, пустой экран)

| ID | Элемент | Свойство | light | dark | Источник |
|---|---|---|---|---|---|
| E-01 | NothingFound, цвет | цвет | --color-text-meta = #686C72 | то же | `components/common/NothingFound.scss:5` |
| E-02 | NothingFound, описание | margin / шрифт | margin 1rem 0 0; 0.875rem; цвет --color-text-secondary; центр | то же | `NothingFound.scss:20-28` |
| E-03 | NothingFound, стикер | margin-bottom | 1rem | то же | `NothingFound.scss:12-14` |
| E-04 | NothingFound, вертикальный режим | flex-direction | column (with-description / with-sticker) | то же | `NothingFound.scss:7-10` |
| E-05 | Пустой экран подарков (профиль) | padding-top | 5rem | то же | `right/Profile.module.scss:135-141` |
| E-06 | Пустой экран подарков, описание | шрифт | margin-block 1rem; 1rem / medium (500); --color-text-secondary | то же | `Profile.module.scss:143-150` |
| E-07 | Пустой экран: контейнер | align | flex column, center / center | то же | `Profile.module.scss:136-139` |

---

## 10. Профиль (правая колонка)

| ID | Элемент | Свойство | light | dark | Источник |
|---|---|---|---|---|---|
| P-01 | Корень профиля | фон | transparent (glass) / --color-background-secondary (без glass) | то же | `right/Profile.module.scss:3-12`, `:41-43` |
| P-02 | Блоки профиля, отступ | margin / padding | 1rem (блоки chatExtra, linkedCommunity: margin 1rem, margin-bottom 0) | то же | `Profile.module.scss:55-61` |
| P-03 | Блоки, паддинг menu | padding | 1rem (menuSection / selfProfile) | то же | `left/settings/SettingsMain.module.scss:12-17` |
| P-04 | Вкладки общих медиа (sticky) | позиция / отступы | sticky top 1rem; margin-top 1rem; padding-inline 1rem | то же | `Profile.module.scss:92-104` |
| P-05 | Вкладки общих медиа, fade | blur | blur(0.5rem); dark blur(1rem); mask 65%->85% | то же | `Profile.module.scss:106-127` |
| P-06 | Линкованный чат, заголовок | padding | 0.75rem 0 0.875rem; line-height 1.25rem | то же | `Profile.module.scss:81-90` |
| P-07 | Ширина контента профиля | ширина | --right-column-content-width = calc(26.5rem - 1rem) | то же | `_variables.scss` (`--right-column-content-width`) |

---

## 11. Анимации перехода (Transition, slide)

Длительности и кривые берутся из переменных. Базовые значения в `styles/_variables.scss`, платформенные переопределения в `body.is-ios` и `body.is-android`.

| ID | Элемент | Свойство | light/дефолт | iOS | Android | Источник |
|---|---|---|---|---|---|---|
| A-01 | slide (вперёд), --slide-transition | длительность / кривая | 300ms cubic-bezier(0.25, 1, 0.5, 1) | 450ms cubic-bezier(0.25, 1, 0.5, 1) | 350ms cubic-bezier(0.16, 1, 0.3, 1) | `_variables.scss:399,~419,~424-426`; `index.scss` |
| A-02 | layer (модалки/слои), --layer-transition | длительность / кривая | 300ms cubic-bezier(0.33, 1, 0.68, 1) | 650ms cubic-bezier(0.22, 1, 0.36, 1) | как дефолт | `_variables.scss:397`, `~420` |
| A-03 | top-stack | длительность | 450ms cubic-bezier(0.25, 1, 0.5, 1) | — | — | `_variables.scss` (`--top-stack-transition`) |
| A-04 | select / маска | длительность | select 200ms ease-out; mask-glide 150ms; chat-transform 0.2s ease-out | — | — | `_variables.scss` |
| A-05 | Панели (pane) без переходов | длительность | --pane-slide-transition: 0s при body.no-page-transitions | — | — | `styles/index.scss` (~L101-103) |
| A-06 | slide-in (ключевой кадр) | transform | translateX(100%) -> translateX(0) | — | — | `components/ui/Transition.scss:421-428` |
| A-07 | slide-out | transform | translateX(0) -> translateX(-100%) | — | — | `Transition.scss:430-437` |
| A-08 | slide назад (in/out backwards) | transform | зеркально: translateX(0)->100%, (-100%)->0 | — | — | `Transition.scss:439-455` |
| A-09 | slideVertical | transform | translateY(100%) (вход), translateY(-100%) (назад) | — | — | `Transition.scss:87-107` |
| A-10 | slideFade (вход) | transform / opacity | to: translateX(1.5rem) opacity 0 -> 1; from: opacity 1 -> 0 | — | — | `Transition.scss:131-145` |
| A-11 | fade / fadeBackwards | длительность | 0.2s ease (opacity) | — | — | `Transition.scss:239-250` |
| A-12 | semiFade | длительность | 250ms ease (вход opacity 0->1, from остаётся 1) | — | — | `Transition.scss:252-265` |
| A-13 | zoomFade | длительность | fade 0.15s ease; zoom-fade-in-move 0.15s ease | — | — | `Transition.scss:198-214` |
| A-14 | zoomFadeBackwards | scale | to: scale(0.95); from: scale(1) | — | — | `Transition.scss:216-226` |
| A-15 | zoomBounceSemiFade | длительность | 250ms fade + zoom-bounce 0.25s ease-in-out | — | — | `Transition.scss:228-237`, keyframes `:698` |
| A-16 | slideFadeAndroid | transform / фон | translateX(1.5rem) вход; фон --slide-background-color = --color-background | — | — | `Transition.scss:165-179` |
| A-17 | slideLayers | длительность | --layer-transition; from: slide-layers-out --layer-transition-behind; фон black | — | — | `Transition.scss:279-296` |
| A-18 | Переходы таба (индикатор) | длительность | clip-path --slide-transition | — | — | `TabList.module.scss:71` |
| A-19 | Переход ListItem (цвет) | длительность | background-color 150ms ease-in-out (класс with-color-transition) | — | — | `ListItem.scss:101-104` |
| A-20 | Переход Switcher | длительность | 150ms (фон); 200ms (ползунок) | — | — | `Switcher.scss:54,71` |
| A-21 | Переход Checkbox/Radio | длительность | 0.1s (рамка/фон); 0.15s (blocking, spinner fade-in 0.2s) | — | — | `Checkbox.scss:147-149,171`; `Radio.scss:98,118` |
| A-22 | Переход Button | длительность | 0.2s (bg/color/opacity); none при :active и no-page-transitions | — | — | `Button.scss:59-71` |
| A-23 | Переход Input label | длительность | 0.15s ease-out | — | — | `_forms.scss:50` |
| A-24 | Раскрытие вложенного списка | длительность | 0.3s cubic-bezier(0.25, 0.8, 0.25, 1) (сворачивание); 0.6s ease-in-out (раскрытие) | — | — | `Checkbox.scss:366-389` |
| A-25 | Выделение настройки | анимация | settings-highlight 1.6s ease-in-out 0.2s | — | — | `left/settings/Settings.scss:72-92` |
| A-26 | Фон шапки правой колонки | transition | background-color 150ms | — | — | `RightHeader.scss:15` |
| A-27 | Тень/подсветка прокрутки в шапке модалки | transition | mask-position 0.25s ease-out | — | — | `styles/_mixins.scss` (`scroll-header-mask`) |

---

## 12. Стекло (liquid glass)

Стекло включено по умолчанию (`body:not(.no-glass-effect)` + `@supports backdrop-filter`). Отключается настройкой или без поддержки blur.

| ID | Элемент | Свойство | light | dark | Источник |
|---|---|---|---|---|---|
| G-01 | Фильтр backdrop | backdrop-filter | blur(1.25rem) saturate(180%) | то же | `styles/_mixins.scss` (`$glass-filter`); `_variables.scss:294` |
| G-02 | Заливка стекла (glass-tint) | доля цвета в color-mix | 72% | 70% | `_variables.scss:295`; `:~433` (dark) |
| G-03 | Заливка без glass | glass-tint / filter / свет | 100% / none / light 0% | то же | `_variables.scss:~440-445`; `index.scss` (`body.no-glass-effect`) |
| G-04 | Тень стекла (внешняя) | box-shadow | 0 0.25rem 1.25rem -0.25rem rgba(0,0,0,0.16), 0 0 0 1px rgba(0,0,0,0.03) | 0 0.25rem 1.25rem -0.25rem rgba(0,0,0,0.48) | `_variables.scss:306`; `_mixins.scss:272-276` (`glass-light-dark`) |
| G-05 | Блик верхнего края | inset 0 1px 0 0 | rgba(255,255,255,0.85) (highlight) | rgba(255,255,255,0.1) | `_variables.scss:299`; `_mixins.scss:272` |
| G-06 | Блик нижнего края | inset 0 -1px 0 0 | rgba(255,255,255,0.55) (reflection) | rgba(255,255,255,0.05) | `_variables.scss:300`; `_mixins.scss:273` |
| G-07 | Кромка (rim, 1px) | inset 0 0 0 1px | rgba(255,255,255,0.2) | rgba(255,255,255,0.03) | `_variables.scss:301`; `_mixins.scss:274` |
| G-08 | Градиентный свет (inner) | inset 0 0.625rem 0.75rem -0.625rem | highlight 70%, reflection 70% | то же (от dark-значений) | `_mixins.scss:256-270` (`glass-light-shadows`) |
| G-09 | Сила света | --glass-light-strength | 100% | 100%; 0% без glass | `_variables.scss:302`; `index.scss` |
| G-10 | Тёмное стекло (диалоги, всегда тёмное) | фон | #212121 с tint calc(glass-tint*2.5-150%) | то же | `_mixins.scss` (`glass-surface-dark`) |
| G-11 | Стекло: pseudo-элемент | z-index / corner-shape | ::before z -1, corner-shape: inherit, backdrop-filter | то же | `_mixins.scss` (`glass-surface`) |
| G-12 | Кнопка accent на стекле | фон / блик | --color-primary с max(glass-tint, 80%); верхний блик inset 0 1px 0 rgba(255,255,255,0.25) | то же | `_mixins.scss` (`glass-accent-button`, `$glass-accent-edge`) |
| G-13 | Строки на стекле: hover | фон | --color-interactive-element-hover = rgba(text-secondary, 0.08) | то же | `Settings.scss:4-8`; `_variables.scss` |
| G-14 | Строки на стекле: pressed | фон | --color-interactive-element-active = rgba(text-secondary, 0.16) | то же | `Settings.scss:6-7` |
| G-15 | Поля / чипы на стекле: покой | фон | --color-interactive-element-rest = rgba(text-secondary, 0.12) (без glass: --color-chat-hover) | то же | `_variables.scss`; `index.scss` |
| G-16 | Текст на стекле | цвет | color-mix(color, --glass-tint) + остаток text | то же | `_mixins.scss` (`glass-text-color`) |
| G-17 | Аватар-кольца на стекле | outline | --color-background (контур) | то же | `Chat.scss:165-167` |
| G-18 | Фон колонки на стекле | фон | transparent; сверху --left-column-glass-tint (100% на узком экране) | то же | `components/main/Main.scss:87,269` |

---

## 13. Радиусы и corner-shape

| ID | Токен / элемент | Значение | Источник |
|---|---|---|---|
| RD-01 | --border-radius-button | 1.75rem (pill кнопки) | `_variables.scss:282-ish` |
| RD-02 | --border-radius-button-tiny | 1.125rem | `_variables.scss` |
| RD-03 | --border-radius-modal | 2rem | `_variables.scss` |
| RD-04 | --border-radius-menu | 1rem | `_variables.scss` |
| RD-05 | --border-radius-list-item | 1rem (0 на iOS/Android и <=600px) | `_variables.scss`; `ListItem.scss:54,68,97` |
| RD-06 | --border-radius-island | 1.5rem | `_variables.scss` |
| RD-07 | --border-radius-pane | 1.5rem | `_variables.scss:289` |
| RD-08 | --border-radius-default | 1rem (поля, hover строк, forum-индикатор) | `_variables.scss:307` |
| RD-09 | --border-radius-default-small / -tiny | 0.625rem / 0.375rem | `_variables.scss` |
| RD-10 | --border-radius-messages-small | 0.375rem (iOS 0.5rem) | `_variables.scss:311`; `index.scss` (`body.is-ios`) |
| RD-11 | Табы: --tab-radius | 1.25rem (vertical 1.75rem); контейнер 1.5rem (vertical 1.875rem) | `TabList.module.scss:14,23,40-42` |
| RD-12 | corner-shape: squircle | ListItem-button; Menu; Modal; Notification; AvatarEditable | `ListItem.scss:64`, `Menu.scss:52`, `Modal.scss:130`, `Notification.scss:52`, `AvatarEditable.scss:117` |
| RD-13 | Glass pseudo corner-shape | inherit | `_mixins.scss` (`glass-surface`) |
| RD-14 | Круглый чекбокс / радио / switch-ползунок | 50% / 0.5rem трек | `Checkbox.scss:44-48`; `Switcher.scss:48,67` |

---

## Что применить в ките

1. Строка списка: `min-height` 3.25rem, `padding` 0 1rem, `border-radius` 1rem, hover-фон #F4F4F5 / #2C2C2C, pressed #EDEDED / #292929 (L-01..L-06).
2. Разделитель строки: начало от 4.5rem, сдвиг -1rem для строк с иконкой; цвет #C8C6CC / #3B3B3D; высота 1px с линией 0.5px (L-12..L-18).
3. Секции настроек: зазор между карточками 0.625rem (`border-bottom: 0.625rem solid transparent`), внутренний padding 0.5rem 0.5rem 1rem, заголовок секции 1rem semibold, цвет text-secondary (S-03..S-09).
4. Переключатель: трек 2.125 x 0.875rem, радиус 0.5rem, ползунок 1.125rem с рамкой 0.125rem, включенный цвет primary, ползунок translateX(100%) (C-01..C-07).
5. Чекбокс и радио: min-height 3rem, отступ контрола 3.25rem, квадрат 1.25rem, рамка 2px #DADCE0 / #5B5B5A, позиция left 0.875rem (C-08..C-13, C-22..C-23).
6. Слайдер: дорожка 0.125rem с opacity 0.5, ползунок 0.75rem, hover scale(1.2) за 0.25s, опции 0.8125rem (R-02..R-11).
7. Поле ввода: высота 3rem, радиус 1rem, рамка 1px, focus = primary + inset 1px, плавающий label scale(0.75) translate(0,-2rem) за 0.15s, межполевой отступ 1.125rem (I-01..I-15).
8. Кнопка: высота 3rem, pill-радиус 1.75rem, weight 500, UPPERCASE, фоны primary/secondary/gray/danger, transition 0.2s, disabled opacity 0.5; варианты smaller 2.5rem и tiny 2.25rem (B-01..B-16).
9. Табы-капсула (TabList): контейнер радиус 1.5rem, padding 0.375rem 0.25rem, таб 0.375rem 1rem с радиусом 1.25rem, шрифт 1rem medium, индикатор primary-opacity (rgba 0.2) с clip-path --slide-transition (T-08..T-14).
10. Шапка экрана: высота 4rem, padding 0.5rem 0.8125rem, заголовок 1.25rem medium с margin-left 1.1875rem, подзаголовок 0.875rem text-secondary, фон color-mix(background, glass-tint) (H-01..H-07).
11. Токены переходов: --slide-transition 300ms cubic-bezier(0.25,1,0.5,1) (iOS 450ms, Android 350ms cubic-bezier(0.16,1,0.3,1)); --layer-transition 300ms cubic-bezier(0.33,1,0.68,1) (iOS 650ms) (A-01, A-02). Слайд: translateX(100%) -> 0 и обратно (A-06..A-08).
12. Glass-токены: blur(1.25rem) saturate(180%), glass-tint 72% light / 70% dark, тени 0 0.25rem 1.25rem -0.25rem rgba(0,0,0,0.16) (dark 0.48), блики 0.85/0.55/0.2 light и 0.1/0.05/0.03 dark, отключение при no-glass (G-01..G-09).
13. Пустое состояние: текст 0.875rem text-secondary по центру, margin-top 1rem, стикер margin-bottom 1rem, верхний отступ экрана 5rem (E-01..E-05).
14. Радиусы: list-item 1rem с обнулением на мобильной ширине, default 1rem, button 1.75rem, modal 2rem, menu 1rem, island 1.5rem; squircle через corner-shape (R-01..R-12).
15. Токены цвета для светлой и тёмной темы брать из `styles/themes.json` (пары light, dark): primary #3390EC / #8774E1, chat-hover #F4F4F5 / #2C2C2C, borders-input #DADCE0 / #5B5B5A, dividers #C8C6CC / #3B3B3D, background-secondary #F4F4F5 / #0F0F0F (сводно).

---

## Не извлечено / ограничения

- Не разбирались подробно: `Modal`, `Menu`, `SearchInput`, `Avatar` (общие компоненты), `ripple` (кроме цвета), `ChatFolderModal`, `settings/*` внутренние экраны, которые не входят в список лейаута.
- `h3` в списках: размер шрифта не задан в разобранных файлах, наследуется от UA/reboot (см. `styles/reboot.css:48-54`, там только margin и weight).
- Keyframes `slide-vertical-in`, `slide-fade-in-move`, `zoom-fade-in-move`, `zoom-bounce` есть в `components/ui/Transition.scss` (строки 457, 537, 591, 698), значения не переписаны.
- Номера строк отмечены как `~` там, где точная позиция не проверялась.

Всего строк-элементов в таблицах: 45 (ListItem и чаты) + 21 (settings) + 15 (шапки) + 28 (switch/checkbox/radio) + 13 (slider) + 18 (input) + 20 (button) + 18 (tabs) + 7 (empty) + 7 (profile) + 27 (transitions) + 18 (glass) + 14 (radii) = 251 элемент.

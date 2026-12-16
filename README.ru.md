# telegram-native-ui

Нативный по ощущениям UI-кит для Telegram Mini App на **React 19** и **Next 16**: компоненты, хуки Telegram и тема, следующая `themeParams`. Работает под **строгим CSP** (без inline-стилей и eval).

[English version](README.md)

| Wallet | Чат | Настройки | Paywall |
|---|---|---|---|
| ![wallet](docs/screenshots/wallet-home-ios-light.png) | ![chat](docs/screenshots/chat-screen-ios-dark.png) | ![settings](docs/screenshots/settings-screen-android-light.png) | ![paywall](docs/screenshots/paywall-screen-android-dark.png) |

## Зачем

`@telegram-apps/telegram-ui` рассчитан на React 18 и не развивается. Ничего другого с React 19 + Next 16 SSR + строгий CSP + экраны в стиле Wallet + чат и композер нет. Здесь один статический CSS-файл и никакого runtime CSS-in-JS.

## Быстрый старт

```bash
npm create telegram-native-ui@latest my-app   # стартер на Next 16 (CSP с nonce, проверка initData)
cd my-app && npm install && cp .env.example .env.local   # укажите BOT_TOKEN
npm run dev
```

В существующий проект: `npm i telegram-native-ui`, подключите `telegram-native-ui/styles.css`, оберните приложение в `<AppRoot>`, скрипт Telegram грузите через `<TelegramScript nonce={nonce} />`.

## Точки входа

| Импорт | Что внутри |
|---|---|
| `telegram-native-ui` | компоненты, утилиты темы |
| `telegram-native-ui/hooks` | хуки Telegram, `MainButton`, `mockTelegramEnv` |
| `telegram-native-ui/data` | `StatCard`, `StatGrid`, `Delta`, `Sparkline`, `AreaChart`, `Funnel`, `DataTable`, `MasterDetail` (свои SVG-графики и таблица, без доп. зависимостей, совместимо со строгим CSP) |
| `telegram-native-ui/sticker` | `Sticker`, `CustomEmoji` (Lottie/TGS, `lottie-web` подгружается лениво) |
| `telegram-native-ui/server` | `validateInitData`, `buildCsp`, `getCustomEmojiPack` |
| `telegram-native-ui/styles.css` | единственный файл стилей |

## Профили и знакомства

`PhotoCarousel` (фото с сегментными полосками и тапом по краям), `ProfileCard` (карточка анкеты: имя, возраст, общее, чипы), `ProfileDeck` (стопка карточек со свайпом: `getKey`, `getLabel`, `renderCard`, `onSwipe`, `threshold`, `onEmpty`, `empty`, подписи `label`/`likeLabel`/`skipLabel`) и `PhotoGridEditor` (1-6 фото, перестановка, главное фото). Хук `useLocation` из `telegram-native-ui/hooks` оборачивает LocationManager (Bot API 8.0).

```tsx
<ProfileDeck items={people} getKey={(p) => p.id} getLabel={(p) => p.name}
  renderCard={(p) => <ProfileCard photos={p.photos} name={p.name} age={p.age} />}
  onSwipe={(p, dir) => send(p.id, dir)} />
```

## Безопасность

- `validateInitData` проверяет HMAC (timing-safe) и срок `auth_date`. `initDataUnsafe` не доверять.
- `buildCsp({ nonce })` даёт `script-src 'self' 'nonce-X' 'strict-dynamic'`, `style-src 'self'`.
- Тест Playwright на production-сборке стартера падает при любом нарушении CSP.

## Анимированные стикеры и кастомные эмодзи

`<Sticker src="/x.tgs" />` распаковывает `.tgs` в браузере, рисует через `lottie-web` (canvas, без eval), ставит на паузу вне экрана и уважает `prefers-reduced-motion`.

`<CustomEmoji index={3} />` берёт файл с вашего серверного маршрута. Сервер загружает набор через Bot API **вашим токеном бота** (`getCustomEmojiPack`). Чужие наборы эмодзи в пакет не включены, в репозитории только собственные примеры. Для локальной разработки: `node scripts/fetch-emoji.mjs` (результат в git-ignore).

- `Composer` для чатов с агентом: `hasAttachments` (отправка при пустом поле), `running` + `onStop` (кнопка Stop), `maxVoiceMs` (автозавершение записи), `handle.stopRecording()`.

## Разработка

```bash
npm test
npm run build && npm run size
npm run build-storybook && npm run test:visual
npm run test:starter
```

## Лицензия

MIT.

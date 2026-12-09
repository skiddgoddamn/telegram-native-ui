/** Loads telegram-web-app.js with the request CSP nonce. Server-safe (no hooks): put it in the root layout <head> or <body>. */
export function TelegramScript({ nonce, src = 'https://telegram.org/js/telegram-web-app.js' }: { nonce?: string; src?: string }) {
  return <script src={src} nonce={nonce} async />;
}

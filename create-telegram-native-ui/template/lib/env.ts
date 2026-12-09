/** Fail fast on a missing secret instead of at the first request. */
export function botToken(): string {
  const t = process.env.BOT_TOKEN;
  if (!t) throw new Error('BOT_TOKEN is not set');
  return t;
}

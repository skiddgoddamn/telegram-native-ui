/** Decode a `.tgs` (gzip-compressed Lottie JSON) or plain `.json` Lottie into an object. Uses native DecompressionStream, no deps, no eval. */
export async function decodeLottie(data: ArrayBuffer | Uint8Array): Promise<Record<string, unknown>> {
  const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
  const gz = bytes.length > 2 && bytes[0] === 0x1f && bytes[1] === 0x8b;
  let text: string;
  if (gz) {
    if (typeof DecompressionStream === 'undefined') throw new Error('DecompressionStream is not available');
    const stream = new Response(bytes as BodyInit).body!.pipeThrough(new DecompressionStream("gzip"));
    text = await new Response(stream).text();
  } else text = new TextDecoder().decode(bytes);
  const json = JSON.parse(text) as Record<string, unknown>;
  if (!json || typeof json !== 'object' || !('layers' in json)) throw new Error('Not a Lottie animation');
  return json;
}

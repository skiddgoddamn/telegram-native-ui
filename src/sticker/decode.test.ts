import { describe, it, expect } from 'vitest';
import { gzipSync } from 'node:zlib';
import { decodeLottie } from './decode';

const anim = { v: '5.7.0', fr: 30, ip: 0, op: 30, w: 100, h: 100, layers: [] };
describe('decodeLottie', () => {
  it('decodes gzip .tgs', async () => {
    const buf = gzipSync(Buffer.from(JSON.stringify(anim)));
    expect(await decodeLottie(new Uint8Array(buf))).toMatchObject({ fr: 30 });
  });
  it('decodes plain json', async () => {
    expect(await decodeLottie(new TextEncoder().encode(JSON.stringify(anim)))).toMatchObject({ w: 100 });
  });
  it('rejects non-lottie', async () => {
    await expect(decodeLottie(new TextEncoder().encode('{"a":1}'))).rejects.toThrow('Not a Lottie');
  });
});

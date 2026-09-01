/** Classic Perlin 3D, seeded permutation. */

function fade(t: number) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(a: number, b: number, t: number) {
  return a + t * (b - a);
}

function grad(hash: number, x: number, y: number, z: number) {
  const h = hash & 15;
  const u = h < 8 ? x : y;
  const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
  return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
}

export class Perlin3 {
  private perm: Uint8Array;

  constructor(seed: number) {
    const src = new Uint8Array(256);
    for (let i = 0; i < 256; i++) src[i] = i;
    let s = seed >>> 0 || 1;
    for (let i = 255; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const j = s % (i + 1);
      const t = src[i]!;
      src[i] = src[j]!;
      src[j] = t;
    }
    const perm = new Uint8Array(512);
    perm.set(src);
    perm.set(src, 256);
    this.perm = perm;
  }

  noise(x: number, y: number, z: number) {
    const p = this.perm;
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    const Z = Math.floor(z) & 255;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);
    const zf = z - Math.floor(z);
    const u = fade(xf);
    const v = fade(yf);
    const w = fade(zf);
    const A = p[X]! + Y;
    const AA = p[A]! + Z;
    const AB = p[A + 1]! + Z;
    const B = p[X + 1]! + Y;
    const BA = p[B]! + Z;
    const BB = p[B + 1]! + Z;
    return lerp(
      lerp(
        lerp(grad(p[AA]!, xf, yf, zf), grad(p[BA]!, xf - 1, yf, zf), u),
        lerp(grad(p[AB]!, xf, yf - 1, zf), grad(p[BB]!, xf - 1, yf - 1, zf), u),
        v,
      ),
      lerp(
        lerp(grad(p[AA + 1]!, xf, yf, zf - 1), grad(p[BA + 1]!, xf - 1, yf, zf - 1), u),
        lerp(grad(p[AB + 1]!, xf, yf - 1, zf - 1), grad(p[BB + 1]!, xf - 1, yf - 1, zf - 1), u),
        v,
      ),
      w,
    );
  }
}

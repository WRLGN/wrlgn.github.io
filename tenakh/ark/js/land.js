// The meadow, the hills and where the plants stand.
import * as T from 'three';
const H = (x, y) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263); n = Math.imul(n ^ n >>> 13, 1103515245); return ((n ^ n >>> 16) >>> 0) / 4294967295; };
export function noise(x, y) { const X = Math.floor(x), Y = Math.floor(y), f = t => t * t * (3 - 2 * t), u = f(x - X), v = f(y - Y), L = (a, b, t) => a + (b - a) * t; return L(L(H(X, Y), H(X + 1, Y), u), L(H(X, Y + 1), H(X + 1, Y + 1), u), v) * 2 - 1; }
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export const TOPX = 13, TOPZ = -27, TOPH = 10.5;   // the hill where the dove finds a home
export function height(x, z) {
  const back = ss(-5, -30, z), side = ss(11, 26, Math.abs(x)); let h = back * (3.2 + 2.2 * noise(x * .09 + 3, z * .09) + 1.3 * noise(x * .22, z * .2 + 7)) + side * (1.2 + noise(x * .13, z * .13 + 2)) * 1.1;
  h += 7.2 * Math.exp(-(((x - TOPX) / 6.5) ** 2 + ((z - TOPZ) / 7) ** 2)) + 4.6 * Math.exp(-(((x + 16) / 8) ** 2 + ((z + 34) / 8) ** 2)); return h + .06 * noise(x * .5, z * .5) * ss(5, 9, Math.hypot(x, z * 2));
}
export function ground(n) {
  const nx = n, nz = n, p = [], c = [], idx = [], a = new T.Color(), G = ['#8ccf5c', '#6fba50', '#b9d96a', '#5a9f55', '#e2cd97', '#86b7a0'].map(k => new T.Color(k));
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const u = i / nx * 2 - 1, x = 58 * Math.sign(u) * Math.abs(u) ** 1.5, w = j / nz, z = 62 - 122 * w ** .9, h = height(x, z); p.push(x, h, z);
    const f = .5 + .5 * noise(x * .22 + 9, z * .3), f2 = .5 + .5 * noise(x * 1.1, z * 1.3 + 4); a.copy(G[0]).lerp(G[1], f * .8).lerp(G[2], ss(.55, .95, f2) * .55); a.lerp(G[3], ss(2, 7, h) * .7);
    const path = Math.exp(-(((x + .5 * Math.sin(z * .6)) / 1.25) ** 2)) * ss(1.2, 2.6, z) * (1 - ss(9, 20, z)) + .85 * Math.exp(-((x / 7.2) ** 6 + ((z - .2) / 2.3) ** 4)); a.lerp(G[4], Math.min(.85, path * (.75 + .4 * f2))); a.multiplyScalar(.95 + .1 * f2); c.push(a.r, a.g, a.b);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = j * (nx + 1) + i; idx.push(k, k + 1, k + nx + 2, k, k + nx + 2, k + nx + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
export function plants(dense) {
  let s = 41; const R = () => (s = (s * 16807) % 2147483647) / 2147483647, out = [];
  const put = (kind, x, z, k, room) => { if (out.some(q => q.room && room && Math.hypot(q.x - x, q.z - z) < (q.room + room) * .5)) return false; out.push({ kind, x, z, y: height(x, z) - .05, s: k * (.8 + .45 * R()), r: R() * 6.28, room }); return true; };
  put('oak', TOPX, TOPZ + 1.5, 2.6, 3);
  for (let n = 0, t = 0; n < 62 && t < 900; t++) { const x = (R() * 2 - 1) * 34, z = -6 - 27 * R() ** 1.2; if (Math.hypot(x - TOPX, z - TOPZ) < 5) continue; if (put(R() < .55 ? 'pine' : R() < .7 ? 'oak' : 'apple', x, z, 1.75, 2.2)) n++; }
  for (const [x, z, k] of [[-10.5, -2.5, 'oak'], [10.8, -3, 'apple'], [-13, 2.5, 'pine'], [13.4, 1.5, 'oak'], [-9.2, -5.5, 'pine'], [9, -6, 'pine'], [-17, -1, 'oak'], [17, -2, 'pine']]) put(k, x, z, 1.7, 2);
  for (let i = 0; i < 95 * dense; i++) { const z = 3.2 + 24 * R() ** 1.5, x = (R() * 2 - 1) * (9 + z * .5); if (Math.abs(x) < 1.7) continue; put(['flowerp', 'flowerw', 'flowerb', 'tuft', 'tuft', 'tuft'][i % 6], x, z, i % 6 < 3 ? .85 : .55, 0); }
  for (let i = 0; i < 60 * dense; i++) put('tuft', (R() * 2 - 1) * 20, -3 - 9 * R(), .7, 0);
  return out;
}

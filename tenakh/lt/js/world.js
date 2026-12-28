// The shape of the little planet: seven lands around it, their heights, colours and plants.
import * as T from 'three';
export const R0 = 3;
const D = Math.PI / 180, rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
export const dirOf = (lon, lat) => new T.Vector3(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon));
//        lon  lat  size  height
const DEF = [
  [0, 16, .62, .17],     // grass: tall golden grass
  [54, -20, .62, .14],   // plain: wide open, room to stomp
  [103, 20, .60, .18],   // tall: tall shade trees
  [156, -17, .61, .23],  // hills: soft green hills
  [206, 19, .61, .16],   // sand: dunes and palms
  [256, -16, .63, .21],  // forest: pines below a snowy mountain
  [307, 17, .61, .16],   // meadow: blossom and flowers, where the people will be
].map(([lon, lat, r, h]) => ({ lon: lon * D, lat: lat * D, r, h, c: dirOf(lon * D, lat * D) }));
export const REG = DEF;
// value noise, smooth and repeatable
const H = (x, y, z) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177); n = Math.imul(n ^ n >>> 13, 1103515245); return ((n ^ n >>> 16) >>> 0) / 4294967295; };
export function noise(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = t => t * t * t * (t * (t * 6 - 15) + 10), u = f(x - X), v = f(y - Y), w = f(z - Z), L = (a, b, t) => a + (b - a) * t;
  return L(L(L(H(X, Y, Z), H(X + 1, Y, Z), u), L(H(X, Y + 1, Z), H(X + 1, Y + 1, Z), u), v), L(L(H(X, Y, Z + 1), H(X + 1, Y, Z + 1), u), L(H(X, Y + 1, Z + 1), H(X + 1, Y + 1, Z + 1), u), v), w) * 2 - 1;
}
const fbm = (d, s, o = 3) => { let a = 0, k = .5; for (let i = 0; i < o; i++) { a += k * noise(d.x * s + 9, d.y * s + 5, d.z * s + 7); s *= 2.1; k *= .5; } return a; };
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export const DEEP = .11;
const PEAK = dirOf(262 * D, 3 * D), PEAK2 = dirOf(243 * D, 1 * D);
// how much each land lifts this spot (all seven, before the sea depth is taken off)
export function lifts(d, out) {
  const warp = fbm(d, 2.6) * .3 + fbm(d, 7, 2) * .07;
  for (let i = 0; i < 7; i++) {
    const g = DEF[i], a = g.c.angleTo(d) + warp * (.4 + .6 * ss(.1, .4, g.c.angleTo(d))), k = ss(0, .62, (g.r - a) / g.r);
    let h = .1 + g.h * .62;
    if (k > 0) {
      if (i === 3) h += .1 * Math.max(0, fbm(d, 5, 2) + .25) * 1.6;
      else if (i === 4) h += .03 * Math.sin(d.y * 26 + fbm(d, 4, 2) * 7);
      else if (i === 5) { const p = PEAK.angleTo(d), q = PEAK2.angleTo(d); h += .62 * Math.pow(Math.max(0, 1 - p / .25), 1.35) * (1 + .5 * fbm(d, 11, 2)) + .3 * Math.pow(Math.max(0, 1 - q / .18), 1.35); }
      else h += .045 * fbm(d, 4.5, 2);
    }
    out[i] = k * h;
  }
  return out;
}
const tmp = new Float32Array(7);
export function heightAt(d) { lifts(d, tmp); let h = -DEEP; for (let i = 0; i < 7; i++) h += tmp[i]; return h; }
export function landAt(d) { lifts(d, tmp); let b = 0, k = -1; for (let i = 0; i < 7; i++) if (tmp[i] > b) { b = tmp[i]; k = i; } return k; }
export const isSea = d => heightAt(d) < -.015;
const C = h => new T.Color(h);
const PAL = {
  bare: [C('#c79b6a'), C('#a97c52')], beach: C('#f3dda6'), rock: C('#9a8c86'), snow: C('#ffffff'),
  g: [[C('#d9c452'), C('#b9b04a')], [C('#c5cf62'), C('#dba766')], [C('#7fbf4d'), C('#5ea546')], [C('#8fd05a'), C('#64b04c')], [C('#f5d489'), C('#e9b968')], [C('#5f9f55'), C('#467f4b')], [C('#a3d86b'), C('#79c05b')]],
};
export function buildGlobe(n) {   // n squares along each side of a cube, puffed out into a ball
  const N = 6 * (n + 1) * (n + 1), pos = new Float32Array(N * 3), A = new Float32Array(N * 4), B = new Float32Array(N * 4), bare = new Float32Array(N * 3), green = new Float32Array(N * 3), nor = new Float32Array(N * 3), idx = new Uint32Array(36 * n * n), l = new Float32Array(7);
  const ax = [[1, 0, 0, 0, 1, 0, 0, 0, 1], [-1, 0, 0, 0, 1, 0, 0, 0, -1], [0, 0, -1, 0, 1, 0, 1, 0, 0], [0, 0, 1, 0, 1, 0, -1, 0, 0], [1, 0, 0, 0, 0, -1, 0, 1, 0], [1, 0, 0, 0, 0, 1, 0, -1, 0]];
  let v = 0, q = 0; const d = new T.Vector3(), t1 = new T.Vector3(), t2 = new T.Vector3(), a = new T.Vector3(), b = new T.Vector3(), c = new T.Color(), nn = new T.Vector3(), c2 = new T.Color();
  for (const m of ax) {
    const v0 = v;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++, v++) {
      const x = Math.tan((i / n - .5) * Math.PI / 2), y = Math.tan((j / n - .5) * Math.PI / 2);
      d.set(m[0] * x + m[3] * y + m[6], m[1] * x + m[4] * y + m[7], m[2] * x + m[5] * y + m[8]).normalize();
      lifts(d, l); let h = -DEEP, best = 0, bi = 0, sum = 0; for (let k = 0; k < 7; k++) { h += l[k]; sum += l[k]; if (l[k] > best) { best = l[k]; bi = k; } }
      pos.set([d.x, d.y, d.z], v * 3); A.set([l[0], l[1], l[2], l[3]], v * 4); B.set([l[4], l[5], l[6], noise(d.x * 5, d.y * 5, d.z * 5) * .5 + .5], v * 4);
      let slope = 0;
      if (sum > 0) {
        t1.set(-d.z, 0, d.x).normalize(); t2.crossVectors(d, t1); const e = .012;
        const hx = heightAt(a.copy(d).addScaledVector(t1, e).normalize()) - h, hy = heightAt(b.copy(d).addScaledVector(t2, e).normalize()) - h;
        nn.copy(d).multiplyScalar(e * R0).addScaledVector(t1, -hx).addScaledVector(t2, -hy).normalize(); slope = 1 - nn.dot(d);
      } else nn.copy(d);
      nor.set([nn.x, nn.y, nn.z], v * 3);
      const f = fbm(d, 9, 2) * .9 + .5, f2 = .93 + .12 * fbm(d, 24, 2);
      c.copy(PAL.bare[0]).lerp(PAL.bare[1], ss(.2, .8, f)).lerp(PAL.beach, 1 - ss(.02, .055, h)).multiplyScalar(f2); bare.set([c.r, c.g, c.b], v * 3);
      // neighbours' colours blend where lands meet
      c.setRGB(0, 0, 0); for (let k = 0; k < 7; k++) if (l[k] > 0) { const w = Math.pow(l[k] / sum, 2); c2.copy(PAL.g[k][0]).lerp(PAL.g[k][1], ss(.25, .75, f)); c.r += c2.r * w; c.g += c2.g * w; c.b += c2.b * w; }
      let W = 0; for (let k = 0; k < 7; k++) if (l[k] > 0) W += Math.pow(l[k] / sum, 2); if (W) c.multiplyScalar(1 / W); else c.copy(PAL.beach);
      c.lerp(PAL.beach, 1 - ss(.018, .05, h + .02 * (f - .5)));
      if (bi === 5) { c.lerp(PAL.rock, ss(.24, .36, h + .06 * (f - .5))); c.lerp(PAL.snow, ss(.44, .5, h + .08 * (f - .5))); } else if (bi !== 4) c.lerp(PAL.rock, ss(.24, .5, slope) * .6);
      c.multiplyScalar(f2); green.set([c.r, c.g, c.b], v * 3);
    }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = v0 + j * (n + 1) + i; idx.set([k, k + 1, k + n + 2, k, k + n + 2, k + n + 1], q); q += 6; }
  }
  const g = new T.BufferGeometry(), at = (n, a, k) => g.setAttribute(n, new T.BufferAttribute(a, k));
  at('position', pos, 3); at('normal', nor, 3); at('la', A, 4); at('lb', B, 4); at('bare', bare, 3); at('green', green, 3); g.setIndex(new T.BufferAttribute(idx, 1)); g.boundingSphere = new T.Sphere(new T.Vector3(), 4);
  return g;
}
// where every plant stands: {kind, land, d, s (size), r (turn), delay}
export function plants(dense) {
  const R = rnd(77), out = [], want = [
    { tuft: 130, oak: 4, flowerw: 6 }, { oak: 5, tuft: 44, flowerp: 6 }, { oak: 13, apple: 7, tuft: 16, flowerw: 8 }, { apple: 6, oak: 4, flowerw: 16, tuft: 22 }, { palm: 15, tuft: 8 }, { pine: 38, tuft: 16, flowerb: 7 }, { blossom: 10, apple: 3, flowerp: 17, flowerb: 14, flowerw: 11, tuft: 12 }];
  const size = { oak: .40, apple: .38, blossom: .38, pine: .40, palm: .40, flowerp: .30, flowerw: .28, flowerb: .28, tuft: .3 }, room = { oak: .1, apple: .1, blossom: .1, pine: .07, palm: .085 }, d = new T.Vector3(), t1 = new T.Vector3(), t2 = new T.Vector3();
  want.forEach((w, land) => {
    const g = DEF[land], mine = []; t1.set(-g.c.z, 0, g.c.x).normalize(); t2.crossVectors(g.c, t1);
    for (const kind in w) for (let n = Math.round(w[kind] * (room[kind] ? 1 : dense)), tries = 0; n > 0 && tries < 1500; tries++) {
      const a = R() * 6.283, r = g.r * (.06 + 1.0 * Math.sqrt(R())); d.copy(g.c).addScaledVector(t1, Math.cos(a) * r).addScaledVector(t2, Math.sin(a) * r).normalize();
      const h = heightAt(d), big = room[kind]; if (h < .035 || landAt(d) !== land || h > (kind === 'pine' ? .4 : .34)) continue;
      const cl = g.c.angleTo(d); if (cl < (big ? .27 : kind === 'tuft' && land === 0 ? .16 : .19)) continue;   // keep the middle clear for the animals
      if (mine.some(p => p.d.angleTo(d) < (big && room[p.kind] ? (big + room[p.kind]) / 1.5 : .045))) continue;
      const p = { kind, land, d: d.clone(), h, s: size[kind] * (.8 + .45 * R()) * (land === 2 && kind === 'oak' ? 1.3 : 1) * (land === 0 && kind === 'tuft' ? 1.35 : 1), r: R() * 6.283, delay: cl * 1.5 + R() * .35 }; mine.push(p); out.push(p); n--;
    }
  });
  return out;
}

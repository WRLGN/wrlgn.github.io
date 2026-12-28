// the minnows swim in and circle the still hand
const N = 6; let home = null, q = 0;
export default { 2: {
  start(w) { q = 0; home = [...Array(N)].map((_, i) => { const p = w.get('m' + i).g.position; return [p.x, p.z]; }); },
  prog(w, p) { q = Math.max(q, p); },
  tick(w, t) { const h = w.get('ha').g.position; for (let i = 0; i < N; i++) { const f = w.get('m' + i), k = Math.min(1, Math.max(0, q * 1.6 - i * .1)), a = t * .7 + i * 1.05, r = 1.15 + .15 * (i % 2), x = h.x + Math.cos(a) * r, z = h.z + Math.sin(a) * r * .8, e = k * k * (3 - 2 * k), ox = f.x, oz = f.z; f.g.position.x = home[i][0] * (1 - e) + x * e + .12 * Math.sin(t * 1.3 + i); f.g.position.z = home[i][1] * (1 - e) + z * e; if (k > .2) f.face = Math.atan2(f.x - ox, f.z - oz); } }
} };

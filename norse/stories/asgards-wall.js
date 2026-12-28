// Special moments for the Norse stories. build.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const D = Math.PI / 180, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), it = (w, i) => w.by[i];
const snd = (w, n, x) => w.snd.play(n, x);
// something that trails behind (or runs ahead of) the traveller in a steer game
const chase = (w, g, o) => { const t = w.add({ at: [0, 0], fix: true, y: 0, ...o }); t.lagY = null; g.ch = t; t.dx = o.dx; t.dz = o.dz || 0; return t; };
const chased = (w, g, k = .05) => { const a = g.act, c = g.ch; if (!c || !a || !a.t || !c.g.visible) return; const p = a.t.g.position, air = a.air, y = air ? p.y : p.z; c.lagY = c.lagY == null ? y : c.lagY + (y - c.lagY) * k; const x = p.x + c.dx * (w.portrait ? .62 : 1); if (air) c.g.position.set(x, c.lagY + .3 * Math.sin(w.clock), c.dz - .8); else { const z = c.lagY + c.dz; c.g.position.set(x, w.h(x, z), z); c.walk = .1; } c.face = 90 * D; };
const away = (w, t, side = 1, sp = 4) => t && t.goTo(side * 11, t.z, sp);
const bg = (w, dx) => w.things.filter(t => t.id && t.id.startsWith('crowd'));
const clear = w => { if (w.portrait && w.cur?.fog) { w.cur.fog[0] = 34; w.cur.fog[1] = 95; } };   // under water, an upright phone stands further back: keep the fish in sight
export default {
  1: { hit(w, i) { it(w, 'sv').hop(); snd(w, 'munch'); }, done(w) { snd(w, 'hooves'); } },
  2: { hit(w, i) { it(w, 'sv').hop(); if (i % 3 === 0) snd(w, 'hooves'); }, done(w) { it(w, 'builder').pose('up').hop(2); } },
  3: { tick(w, t, g) { const a = g.act, m = it(w, 'mare'); if (!a || !a.pts || !m) return; const s = Math.min(a.N - 1, a.s + 52), p = a.pts[Math.floor(s)], q = a.pts[Math.min(a.N, Math.floor(s) + 3)]; const x = p.x, z = p.z; if (Math.hypot(x - m.x, z - m.z) > .01) { m.face = Math.atan2(q.x - p.x || .01, q.z - p.z); m.walk = .12; } m.g.position.set(x + .1, w.h(x, z), z); }, hit(w) { snd(w, 'hooves'); }, done(w) { it(w, 'mare').goTo(9, 0, 4); it(w, 'sv').goTo(9, 1, 3.6); } },
  4: { done(w) { const b = it(w, 'builder'); b.mood('stern'); b.shake(); snd(w, 'steps'); w.after(.5, () => away(w, b, 1, 3)); it(w, 'thor').pose('up').hop(2); it(w, 'odin').hop(2); }, pause: 1.6 },
  5: { done(w) { it(w, 'sl').hop(3); snd(w, 'hooves'); it(w, 'loki').pose('up'); } }
};

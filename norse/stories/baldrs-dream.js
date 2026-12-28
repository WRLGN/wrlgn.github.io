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
  1: { done(w) { it(w, 'frigg').pose('hug'); w.puff(it(w, 'baldr'), 'heart', 14); } },
  2: { hit(w, i, t) { snd(w, { a1: 'fire', a5: 'bear', a6: 'bird' }[t.id] || 'sparkle'); } },
  3: { hit(w, i, t) { it(w, 'baldr').hop(2); w.puff(it(w, 'baldr'), 'heart', 8); } },
  4: { done(w) { const l = it(w, 'loki'); l.mood('stern'); w.time('night'); w.after(.5, () => away(w, l, -1, 2)); }, pause: 1.4 },
  5: { hit(w, i, t) { t.goTo(t.x, t.z - .4, .4); }, done(w) { w.tw(4, u => { it(w, 'sh').g.position.z = -2 - 1.2 * u; }); }, pause: 1.6 }
};

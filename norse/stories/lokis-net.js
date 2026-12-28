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
  1: { hit(w, i, t) { const l = it(w, 'loki'); l.look(t.x, t.z); l.hop(); snd(w, 'door'); } },
  2: { done(w) { const n = w.add({ m: 'net', at: [0, 1.6], s: .05 }); n.size(1.9, .7); n.glow('#ffe9a0', .8); it(w, 'loki').pose('up').hop(2); } },
  3: { tick: clear, hit(w, i) { snd(w, 'splash'); } },
  4: { hit(w, i, t) { w.puff(t, 'water', 14); snd(w, 'splash'); }, done(w) { const f = it(w, 'f2'), t = it(w, 'thor'); f.flyTo(t.x + .7, 1.5, t.z + .4, .8); f.size(1.2, .5); t.pose('up'); w.after(.8, () => t.hop(2)); }, pause: 1.5 },
  5: { hit(w, i) { snd(w, 'plop'); }, done(w) { it(w, 'loki').shake(); snd(w, 'thunder'); } }
};

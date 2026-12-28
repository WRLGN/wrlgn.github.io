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
  1: { done(w) { it(w, 'loki').mood('oh').shake(); it(w, 'sif').look(it(w, 'loki').x, 0); it(w, 'thor').mood('stern').look(it(w, 'loki').x, 0); } },
  2: { hit(w) { it(w, 'ivaldi').hop(2); it(w, 'dw').hop(2); snd(w, 'hammer'); } },
  3: { tick(w, t) { const f = it(w, 'fly'); if (f) { f.g.position.set((w.portrait ? -.9 : -1.6) + .9 * Math.sin(t * 2.1), 2.3 + .35 * Math.sin(t * 5.3), .5 + .4 * Math.cos(t * 1.7)); f.face = t * 2; } }, hit(w) { snd(w, 'hammer'); it(w, 'brokk').hop(); }, done(w) { const h = w.add({ m: 'hammer', at: [1.4, 1.2], y: 1.2, s: .01 }); h.size(1, .6); h.glow('#ffe08a', 1.2); } },
  4: { hit(w, i, t) { if (i === 4) snd(w, 'boar'); } },
  5: { done(w) { it(w, 'sif').hop(3); it(w, 'loki').pose('pray'); it(w, 'thor').pose('up').hop(2); } }
};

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
  1: { done(w) { w.time('dawn'); const v = it(w, 'v4'), g = w.add({ who: 'gerd', at: [3.6, -.4], s: .9 }); g.glow('#fff3c4', 1); g.pose('up').hop(1); it(w, 'freyr').mood('oh'); snd(w, 'light'); }, pause: 1.4 },
  2: { hit(w) { it(w, 'hr').hop(); }, done(w) { snd(w, 'hooves'); it(w, 'skirnir').pose('wave'); } },
  3: { hit(w, i) { if (i % 2 === 0) snd(w, 'hooves'); }, done(w) { snd(w, 'hooves'); } },
  4: { done(w) { it(w, 'gerd').hop(2); w.puff(it(w, 'gerd'), 'heart', 14); } },
  5: { prog(w, p) { w.time(Math.round(p * 9) % 2 ? 'night' : 'gold'); }, done(w) { w.time('gold'); const k = w.portrait ? .6 : 1; it(w, 'freyr').goTo(-.8 * k, -1, 2.6); it(w, 'gerd').goTo(.8 * k, -1, 2.6, t => { w.puff(t, 'heart', 20); t.hop(2); }); }, pause: 2 }
};

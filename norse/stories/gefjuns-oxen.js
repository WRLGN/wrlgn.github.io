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
  1: { hit(w) { it(w, 'gylfi').hop(); snd(w, 'people'); }, done(w) { it(w, 'gylfi').pose('up').hop(3); } },
  2: { hit(w, i) { if (i % 2 === 0) snd(w, 'cow'); } },
  3: { prog(w, p) { w.time(p < .3 ? 'gold' : p < .8 ? 'night' : 'dawn'); }, done(w) { w.time('dawn'); snd(w, 'cow'); } },
  4: { prog(w, p) { for (const k of ['isle', 'tree1', 'gefjun', 'oxa', 'oxb']) { const t = it(w, k); t.x0 ??= t.x; t.g.position.x = t.x0 - (w.portrait ? .7 : 1.2) * p; } }, hit(w) { snd(w, 'splash'); }, done(w) { const y = -.35; for (const x of [2.6, 4.2]) { const f = w.add({ m: 'whale', at: [x, 1.6], y, r: -60, s: .01 }); f.size(.7, .6); w.puff(f, 'water', 14); } snd(w, 'whale'); } }
};

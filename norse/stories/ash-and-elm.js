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
  2: { hit(w, i, t) { t.pose('wave'); } },
  4: { before(w, g) { chase(w, g, { m: 'wolf', s: .55, dx: -2.3 }); const b = w.add({ m: 'wolf', s: .5, at: [0, 0], fix: true, y: 0 }); g.ch2 = b; }, tick(w, t, g) { if (!g.act) return; chased(w, g, .03); if (g.ch2 && g.ch) { const p = g.ch.g.position; g.ch2.g.position.set(p.x + .5, p.y - .75, p.z - .9); g.ch2.face = 90 * D; } }, done(w) { w.time('dusk'); snd(w, 'wolf'); } },
  5: { done(w) { const b = it(w, 'bow'), s = b.s; b.show(true); b.s = .05; b.size(s, 1.1); b.glow('#fff3c4', .8); snd(w, 'light'); ['askr', 'embla'].forEach(k => it(w, k).hop(3)); }, pause: 1.6 }
};

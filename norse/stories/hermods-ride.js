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
  1: { hit(w) { it(w, 'sl').hop(); }, done(w) { snd(w, 'hooves'); it(w, 'frigg').pose('wave'); } },
  2: { start(w) { const h = w.add({ who: 'hermod', id: 'rider', at: [-3, 0], s: .75, y: 1.2 }); }, tick(w, t, g) { const a = g.act?.t || it(w, 'sl'), h = it(w, 'rider'); if (h && a) { h.g.position.set(a.x - .1, a.g.position.y + .85 + a.b.position.y, a.z); h.face = a.face; } }, hit(w, i) { if (i % 2 === 0) snd(w, 'hooves'); }, done(w) { w.time('dusk'); } },
  3: { start(w) { w.add({ who: 'hermod', id: 'rider', at: [-4, 1], s: .7, y: 1.2 }); }, tick(w, t, g) { const a = it(w, 'sl'), h = it(w, 'rider'), b = it(w, 'br'), k = w.portrait ? .6 : 1, u = (a.x - b.x) / (3.5 * (w.portrait ? 1 : 1)); a.o.y = Math.abs(u) < 1 ? .05 + 1.0 * (1 - u * u) : undefined; if (a.o.y != null) a.g.position.y = a.o.y; h.g.position.set(a.x, a.g.position.y + .75 + a.b.position.y, a.z); h.face = a.face; }, hit(w) { snd(w, 'hooves'); }, done(w) { it(w, 'modgud').pose('point').hop(1); } },
  4: { hit(w) { it(w, 'baldr').hop(); }, done(w) { ['baldr', 'nanna'].forEach(k => it(w, k).pose('wave')); } },
  5: { hit(w, i, t) { const p = t.mid(), d = w.add({ m: 'drop', at: [0, 0], y: 0, fix: true, s: .7 }); d.g.position.set(p.x, p.y + .5, p.z + .6); w.tw(.9, u => { d.g.position.y = p.y + .5 - (p.y + .4) * u * u; }, () => { w.puff(d, 'water', 10); w.drop(d); snd(w, 'plop'); }); } }
};

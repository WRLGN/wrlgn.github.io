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
  1: { done(w) { it(w, 'doll').hold('staff'); it(w, 'grid').pose('wave'); } },
  2: { tick(w, t, g) { const a = g.act; if (w.waterM && a && a.N) w.waterM.position.y = -.28 + .62 * Math.sin(Math.PI * cl(a.s / a.N)); }, hit(w) { snd(w, 'splash'); it(w, 'thor').mood('oh'); } },
  3: { prog(w, p) { const t = it(w, 'thor'); t.x0 ??= t.x; t.g.position.x = t.x0 + (it(w, 'ro').x - .9 - t.x0) * p; }, done(w) { const k = w.portrait ? .6 : 1; snd(w, 'splash'); it(w, 'thor').mood('smile').flyTo(1.6 * k, 0, 2.6, .8, t => t.pose('up').hop(2)); }, pause: 1.6 },
  4: { start(w) { const c = it(w, 'ch'), t = it(w, 'thor'); w.tw(1, u => { c.g.position.y = 2.6 * u; t.g.position.set(c.x, c.g.position.y + .95, c.z + .15); }); t.mood('oh').pose('up'); t.turn(0); snd(w, 'whoosh'); }, tick(w, t, g) { const c = it(w, 'ch'), h = it(w, 'thor'); if (!this.out) h.g.position.set(c.x, c.g.position.y + .95, c.z + .15); }, hit(w, i, t, a) { const c = it(w, 'ch'), y = c.g.position.y, y1 = 2.6 * (1 - a.count / a.n); w.tw(.3, u => { c.g.position.y = y + (y1 - y) * u; }); snd(w, 'bump'); }, done(w) { this.out = 1; const h = it(w, 'thor'); h.flyTo(it(w, 'ch').x - 1.6, 0, .8, .5); h.mood('smile'); for (const k of ['gjalp', 'greip']) { const q = it(w, k); q.show(true).pose('up').hop(3); } snd(w, 'people'); }, pause: 1.2 },
  5: { hit(w) { snd(w, 'splash'); w.puff(it(w, 'po'), 'white', 20); it(w, 'geirrod').shake(); }, done(w) { const k = w.portrait ? .6 : 1; it(w, 'geirrod').goTo(6.2 * k, -2.6, 3); } }
};

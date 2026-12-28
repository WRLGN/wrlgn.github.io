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
  1: { hit(w) { snd(w, 'hooves'); } },
  2: { before(w, g) { chase(w, g, { m: 'goldmane', s: 1, dx: -2.1, dz: -.9 }); }, tick(w, t, g) { chased(w, g, .04); }, hit(w, i) { if (i % 2 === 0) snd(w, 'hooves'); } },
  3: { hit(w) { snd(w, 'munch'); it(w, 'hrungnir').hop(); }, done(w) { it(w, 'freyja').mood('stern'); it(w, 'odin').mood('stern'); it(w, 'hrungnir').pose('up').hop(2); } },
  4: { start(w) { const c = it(w, 'cg'); c.S = c.s; c.s *= .35; }, hit(w, i, t) { const c = it(w, 'cg'); c.size(c.S * (.35 + .65 * ((i + 1) / (w.hn || 4))), .5); t.size(.01, .3, q => q.show(false)); snd(w, 'plop'); }, done(w) { const c = it(w, 'cg'); w.after(1, () => { w.time('storm'); snd(w, 'thunder'); c.shake(); w.after(.7, () => { snd(w, 'plop'); w.puff(c, 'dust', 40); w.tw(.8, u => { c.b.scale.set(1 + .5 * u, 1 - .88 * u, 1 + .5 * u); }, () => w.time('day')); it(w, 'hrungnir').mood('oh'); }); }); }, pause: 3 },
  5: { prog(w, p) { it(w, 'magni').pose('up'); it(w, 'bo').g.position.y = .9 * p; }, done(w) { it(w, 'bo').flyTo(5, .4, -4, 1); snd(w, 'whoosh'); const t = it(w, 'thor'); t.sleep(false); t.mood('smile').pose('up').hop(2); it(w, 'magni').hop(3); w.after(1, () => { const k = w.portrait ? .6 : 1, h = w.add({ m: 'goldmane', at: [8, 0], s: 1.1, r: -90 }); h.goTo(3.6 * k, 0, 5); snd(w, 'hooves'); }); }, pause: 2.4 }
};

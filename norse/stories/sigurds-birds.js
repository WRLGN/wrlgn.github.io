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
  1: { hit(w, i, t) { w.puff(t, 'water', 14); snd(w, 'splash'); }, done(w) { const h = it(w, 'h1'), k = w.portrait ? .6 : 1; h.o.y = undefined; h.goTo(-2.6 * k, 2.4, 2.4, q => q.hop(2)); snd(w, 'hooves'); it(w, 'sigurd').pose('up').hop(2); }, pause: 2 },
  2: { hit(w) { snd(w, 'hammer'); }, done(w) { const s = it(w, 'sw'); s.glow('#fff3c4', 1.4); s.rise(1.9, .7); it(w, 'sigurd').pose('up'); } },
  3: { start(w) { snd(w, 'snore'); }, hit(w, i) { if (i % 2) snd(w, 'snore'); it(w, 'dr').hop(); }, done(w) { const d = it(w, 'dr'); snd(w, 'wind'); d.sleep(false); d.shake(); w.after(.8, () => { snd(w, 'flap'); d.flyTo(w.portrait ? 4 : 8, 10, -6, 2.6); }); it(w, 'sigurd').mood('oh'); }, pause: 3 },
  4: { hit(w) { snd(w, 'bird'); }, done(w) { it(w, 'sigurd').hop(2); snd(w, 'bird'); } },
  5: { hit(w) { snd(w, 'fire'); }, done(w) { const s = it(w, 'sigrdrifa'); s.sleep(false); s.mood('smile').pose('up').hop(3); w.time('dawn'); snd(w, 'light'); it(w, 'sigurd').hop(2); } }
};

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
  1: { hit(w, i, t) { snd(w, { cat: 'cat', raven: 'raven', fish1: 'fish' }[t?.o?.m] || 'clunk'); it(w, 'thor').shake(); }, done(w) { it(w, 'thor').mood('stern').pose('up'); } },
  2: { hit(w, i) { if (i % 3 === 0) snd(w, 'flap'); }, done(w) { const k = w.portrait ? .6 : 1; const t = w.add({ who: 'thrym', at: [0, 0], fix: true, y: 0 }); t.g.position.set(3.4 * k + 4, .4, -1); t.flyTo(3.2 * k, .4, -1, .9, () => { t.pose('wave').hop(2); }); }, pause: 1.7 },
  3: { done(w) { it(w, 'k1').hop(2); it(w, 'k2').hop(2); snd(w, 'cat'); it(w, 'loki').pose('up').hop(3); it(w, 'heimdall').hop(2); } },
  4: { hit(w, i) { snd(w, 'munch'); if (i % 3 === 1) it(w, 'thrym').shake(); } },
  5: { prog(w, p) { const h = it(w, 'hm'); h.y0 ??= h.g.position.y; h.g.position.y = h.y0 + .9 * p; }, done(w) { const th = it(w, 'thor'), k = w.portrait ? .6 : 1; it(w, 'hm').size(.9, .4); it(w, 'hm').flyTo(th.x + .7, 1.7, th.z + .4, .5); th.pose('up').hop(3); snd(w, 'thunder'); w.time('storm'); w.after(.5, () => { w.time('lamp'); [it(w, 'thrym'), ...bg(w)].forEach((t, i) => { t.mood('oh'); t.pose('up'); w.after(i * .08, () => away(w, t, 1, 5)); }); }); }, pause: 2 }
};

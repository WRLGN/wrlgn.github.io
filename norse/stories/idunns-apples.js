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
  1: { done(w) { ['idunn', 'bragi'].forEach(k => it(w, k).hop(2)); } },
  2: { done(w) { const e = it(w, 'ea'), i = it(w, 'idunn'); snd(w, 'flap'); w.puff(e, 'dust', 14); e.become('eaglefly'); e.turn(60); w.after(.35, () => { const k = w.portrait ? .6 : 1; i.mood('oh').pose('up'); e.flyTo(6 * k, 9, -3, 2.4); i.flyTo(6 * k, 7.6, -3, 2.4); it(w, 'loki').mood('oh'); }); }, pause: 2.6 },
  4: { before(w, g) { chase(w, g, { m: 'eaglefly', s: 1.8, dx: -2.6 }); g.nut = w.add({ m: 'nut', at: [0, 0], y: 0, fix: true, s: .7 }); }, tick(w, t, g) { chased(w, g, .025); if (g.nut && g.act?.t) { const p = g.act.t.g.position; g.nut.g.position.set(p.x, p.y - .55, p.z + .1); } }, done(w, g) { g.ch.goTo(-12, g.ch.z, 4); } },
  5: { hit(w, i) { const t = it(w, ['odin', 'thor', 'frigg', 'njord'][i]); t && w.after(.4, () => { t.pose('up').hop(3); snd(w, 'munch'); }); } }
};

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
  1: { rub(w, t, p) { t.s0 ||= t.s; t.s = t.s0 * (1 - .55 * p); if (Math.random() < .15) w.puff(t, 'water', 2); }, hit(w) { snd(w, 'plop'); } },
  2: { hit(w, i) { const b = it(w, 'block'), c = it(w, 'cow'); c.hop(); b.s0 ||= b.s; b.size(b.s0 * (1 - .1 * (i + 1)), .3); w.puff(b, 'water', 8); if (i === 1 || i === 4) snd(w, 'cow'); }, done(w) { const b = it(w, 'block'), u = it(w, 'buri'); w.puff(b, 'water', 26); b.size(.01, .35, q => q.show(false)); u.show(true); u.pop(); u.pose('up'); u.hop(3); snd(w, 'cow'); } },
  3: { done(w) { ['odin', 'vili', 've'].forEach(k => it(w, k).pose('up').hop(2)); } },
  4: { done(w) { ['dnorth', 'dsouth', 'deast', 'dwest'].forEach(k => it(w, k).hop(2)); } }
};

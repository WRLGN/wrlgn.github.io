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
  1: { hit(w, i, t) { it(w, 'nid').shake(); it(w, 'sq').hop(2); }, done(w) { it(w, 'nid').hop(); } },
  2: { tick(w, t, g) { const a = g.act; if (!a || !a.pts) return; const u = cl((a.s / a.N - .42) / .58), s = a.t; s.o.y = u > 0 ? 4.3 * u : undefined; if (u > 0) { s.b.rotation.x = -1.2 * Math.min(1, u * 3); s.face = 180 * D; s.g.position.y = s.o.y; s.g.position.z = Math.max(s.g.position.z, w.spot(0, -.35).z); } }, hit(w) { snd(w, 'leaf'); } },
  3: { hit(w) { it(w, 'ea').hop(); it(w, 'hk').hop(2); }, done(w) { it(w, 'sq').hop(3); snd(w, 'bird'); } },
  4: { hit(w, i, t) { const s = it(w, 'st' + (i + 1)); s && s.hop(2); snd(w, 'munch'); if (i === 2) snd(w, 'deer'); } },
  5: { hit(w, i, t) { for (let k = 0; k < 3; k++) { const f = w.add({ m: ['flowerw', 'flowerp', 'flowerb'][k], at: [0, 0], fix: true, s: .05 }); f.g.position.set(t.x + (k - 1) * .5, w.h(t.x, t.z), t.z + .45 + .2 * (k % 2)); f.size(.75, .5 + k * .15); } snd(w, 'splash'); }, done(w) { ['urd', 'verdandi', 'skuld'].forEach(k => it(w, k).pose('up').hop(2)); snd(w, 'goose'); } }
};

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
  1: { hit(w) { const f = it(w, 'wolf'); w.after(.45, () => { f.size(f.s * 1.18, .4); snd(w, 'munch'); }); }, done(w) { snd(w, 'wolf'); it(w, 'tyr').hop(2); }, pause: 1.2 },
  2: { prog(w) { if (!this.t || w.clock - this.t > .35) { this.t = w.clock; it(w, 'wolf').shake(); } }, hit(w) { snd(w, 'clunk'); it(w, 'wolf').hop(2); it(w, 'odin').mood('oh'); } },
  3: { hit(w, i, t) { snd(w, { i1: 'cat', i4: 'bear', i5: 'fish', i6: 'bird' }[t.id] || 'sparkle'); } },
  4: { start(w) { it(w, 'tyr').pose('point'); }, done(w) { w.time('night'); it(w, 'tyr').pose('rest').mood('sad'); } },
  5: { hit(w, i) { snd(w, 'wolf'); }, done(w) { const f = it(w, 'wolf'); snd(w, 'wolf'); w.tw(1.4, u => { f.b.position.y = 0; f.b.rotation.x = .16 * u; f.b.scale.y = 1 - .3 * u; }); it(w, 'tyr').sleep(true); }, pause: 2.2 }
};

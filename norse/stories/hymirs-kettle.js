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
  1: { tick: clear, hit(w, i) { snd(w, 'note', ['bell', 72 - i * 3, 0]); }, done(w) { it(w, 'tyr').pose('point').hop(2); } },
  2: { hit(w) { snd(w, 'splash'); } },
  3: { hit(w, i, t) { w.puff(t, 'water', 16); snd(w, t.o.m === 'whale' ? 'whale' : 'fish'); it(w, 'hymir').pose('up').hop(); } },
  4: { prog(w, p) { const s = it(w, 'sea'); s.g.position.y = -4.2 + 3.9 * p; if (Math.random() < .2) w.puff({ mid: () => s.g.position.clone().setY(.2) }.mid(), 'water', 4); }, start(w) { it(w, 'sea').g.position.y = -4.2; }, done(w) { const s = it(w, 'sea'); snd(w, 'splash'); it(w, 'thor').hop(2); w.after(1.5, () => { s.rise(-4.6, 1.1); snd(w, 'splash'); w.puff(s, 'water', 40); }); }, pause: 2.8 },
  5: { tick(w, t, g) { const k = it(w, 'ke'), h = it(w, 'thor'); if (k && h) { k.g.position.set(h.x, h.g.position.y + 1.72 + .05 * Math.abs(Math.sin(t * 9)), h.z); k.face = h.face; } }, hit(w, i) { snd(w, 'note', ['bell', 55 + i * 2, 0]); snd(w, 'clunk'); }, done(w) { it(w, 'aegir').pose('up').hop(3); } }
};

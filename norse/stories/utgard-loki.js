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
  1: { start(w) { snd(w, 'snore'); }, hit(w) { snd(w, 'snore'); it(w, 'mit').shake(); }, done(w) { w.time('dawn'); const s = w.add({ who: 'skrymir', at: [0, -4.4], y: -4, fix: true, s: 1.3 }); s.rise(-.2, 1.2); s.pose('wave'); ['thor', 'loki', 'thjalfi', 'roskva'].forEach(k => it(w, k).mood('oh').hop(2)); }, pause: 2 },
  2: { hit(w) { snd(w, 'munch'); it(w, 'loki').hop(); it(w, 'logi').hop(2); }, done(w) { const t = it(w, 'tb'); w.puff(t, 'fire', 24); snd(w, 'fire'); t.size(.01, .6, q => q.show(false)); it(w, 'logi').glow('#ff9a3c', 1.2).pose('up'); }, pause: 1.2 },
  3: { before(w, g) { chase(w, g, { who: 'hugi', dx: 2.9, dz: -.7 }); }, tick(w, t, g) { chased(w, g, .08); }, hit(w, i) { if (i % 2 === 0) snd(w, 'steps'); }, done(w, g) { g.ch.turn(0); g.ch.pose('wave').hop(3); } },
  4: { prog(w, p) { const c = it(w, 'cat'); it(w, 'thor').pose('up'); c.b.rotation.x = -.16 * p; c.b.position.y = 0; c.g.position.y = .35 * p; }, done(w) { snd(w, 'cat'); it(w, 'utgard').mood('oh').hop(1); } },
  5: { hit(w, i, t) { w.after(.25, () => { t.idle = null; const to = { a1: 'flame', a2: 'serpent', a3: 'whale' }[t.id]; if (to) { t.become(to); if (to === 'serpent') t.size(.42, .4); if (to === 'whale') t.size(.7, .4); t.turn(20); } else { t.show(false); const g = w.add({ who: 'grid', at: [3, 1.4], s: .8 }); g.pop(); } snd(w, ['fire', 'cat', 'whale', 'sparkle'][+t.id[1] - 1]); }); }, done(w) { it(w, 'thor').mood('oh').hop(2); it(w, 'utgard').pose('wave'); } }
};

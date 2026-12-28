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
  1: { hit(w, i, t) { const l = it(w, 'loki'), g = it(w, 'g'); (t === l ? g : l).hop(2); if (i % 2) snd(w, 'sheep'); }, done(w) { const l = it(w, 'loki'); l.idle = it(w, 'g').idle = null; w.tw(.5, u => { l.b.rotation.x = -1.4 * u; }); snd(w, 'plop'); w.after(.4, () => it(w, 'skadi').mood('smile').pose('up').hop(4)); }, pause: 1.3 },
  2: { hit(w) { snd(w, 'splash'); }, done(w) { it(w, 'cu').rise(6, .9); const n = w.add({ who: 'njord', at: [1, .1] }); n.pose('wave'); n.pop(); it(w, 'ft3').show(false); it(w, 'skadi').hop(2); }, pause: 1.4 },
  3: { before(w, g) { g.sk = w.add({ m: 'skis', at: [0, 0], fix: true, s: .8, y: 0 }); }, tick(w, t, g) { const a = g.act; if (!g.sk || !a?.t) return; const p = a.t.g.position; g.sk.g.position.set(p.x + .1, p.y + .02, p.z); g.sk.face = 0; a.t.walk = 0; }, done(w) { snd(w, 'wolf'); } },
  4: { hit(w) { snd(w, 'bird'); it(w, 'skadi').shake(); }, done(w) { it(w, 'skadi').sleep(false); it(w, 'skadi').mood('stern').shake(); } },
  5: { done(w) { w.time('night'); for (const x of [-1, 1]) { const s = w.add({ m: 'star', at: [x, -3], y: 5.2, s: .01, fix: true }); s.size(.9, .8); s.glow('#ffe9a0', 1.4); } ['skadi', 'njord'].forEach(k => it(w, k).pose('wave')); } }
};

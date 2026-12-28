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
  1: { start(w) { snd(w, 'wind'); }, done(w) { snd(w, 'note', ['horn', 60, 0]); it(w, 'heimdall').hold('shofar'); it(w, 'horn').show(false); } },
  2: { prog(w, p) { if (!this.t || w.clock - this.t > 1.6) { this.t = w.clock; snd(w, 'thunder'); } }, done(w) { w.time('dawn'); ['lif', 'lifthrasir'].forEach(k => it(w, k).pose('hug')); it(w, 'tree').glow('#fff0b8', .6); } },
  3: { start(w) { it(w, 'is').g.position.y = -5.4; }, prog(w, p) { const y = -5.4 + 3.6 * p; it(w, 'is').g.position.y = y; if (Math.random() < .25) w.puff({ x: 0 } && it(w, 'i1').mid(), 'water', 3); }, done(w) { const k = 1; w.time('day'); [[-1.6, 1.2, 1.4], [1.5, 1.1, 1.5], [.2, 2.2, .9]].forEach(([x, y, z], i) => { const t = w.add({ m: ['oak', 'pine', 'apple'][i], at: [0, 0], y: 0, fix: true, s: .01 }); t.g.position.set(x, y, z); w.after(.3 + i * .25, () => { t.size(.9, .6); w.puff(t, 'leaf', 12); snd(w, 'grow'); }); }); }, pause: 2 },
  4: { hit(w, i) { snd(w, 'grow'); }, done(w) { it(w, 'sunmaid').pose('up').hop(2); snd(w, 'bird'); const e = it(w, 'ea'); e.flyTo(6, 5.4, -4, 3); } },
  5: { done(w) { ['baldr', 'hod', 'magni', 'modi', 'lif', 'lifthrasir'].forEach((k, i) => w.after(i * .1, () => it(w, k).pose('up').hop(3))); } }
};

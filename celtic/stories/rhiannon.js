// Special moments for the Celtic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const D = Math.PI / 180, it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const harp = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['harp', m]));
const tune = (w, L, gap = .28) => L.forEach((m, i) => harp(w, m, i * gap));
const cheer = (w, who) => { snd(w, 'crowd'); (who || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
// swap one thing for another in the same place, in a puff
const swap = (w, a, o, puff = 'white', n = 18) => { const p = a.g.position; w.puff(a, puff, n); a.show(false); const t = w.add({ at: [0, 0], fix: true, y: p.y, ...o }); t.g.position.copy(p); t.face = a.face; t.pop(); return t; };
// a child becomes a swan, and settles on the water
const lake = (w, t, i) => { const s = swap(w, t, { m: 'lirswan', s: [1.35, 1.2, 1.05, 1][i] }); s.flyTo(s.x, -.28 - .42 * [1.35, 1.2, 1.05, 1][i], 2 * (w.portrait ? 1.35 : 1), .8, () => snd(w, 'splash')); return s; };
export default {
  1: { done(w) { const p = it(w, 'pwyll'); p.look(0, 6); p.pose('hold'); const r = w.add({ m: 'riderhiannon', at: [-7.5, 2.5], s: 1.12 }); r.goTo(8 * (w.portrait ? .6 : 1), r.z, 1.25); r.glow('#ffe28a', .85); snd(w, 'steps'); snd(w, 'light'); w.after(2, () => p.mood('oh').hop()); }, pause: 2.2 },
  2: { start(w) { const r = it(w, 'rh'); r.glow('#ffe28a', .65); }, hit(w, i) { const k = w.portrait ? .6 : 1, b = it(w, 'bo'), r = it(w, 'rh'); b.goTo((-4.6 + .42 * (i + 1)) * k, b.z, 3); r.goTo((-1.6 + .82 * (i + 1)) * k, r.z, 2); snd(w, 'steps'); }, done(w) { const b = it(w, 'bo'); b.shake(); w.puff(b, 'dust', 24); } },
  3: { start(w) { it(w, 'rh').glow('#ffe28a', .65); }, tick(w, t, g) { const a = g.act, r = it(w, 'rh'); if (!r || !a?.t || a.pos == null) return; const k = w.portrait ? .6 : 1; r.lag = r.lag == null ? a.pos : r.lag + (a.pos - r.lag) * .025; const x = (3.1 + .25 * Math.sin(t)) * k, z = r.lag - .4; r.tx = null; r.g.position.set(x, w.h(x, z), z); r.face = 90 * D; r.walk = .08; }, hit(w, i) { if (i % 2) snd(w, 'steps'); } },
  4: { start(w) { it(w, 'rh').glow('#ffe28a', .65); }, done(w) { const r = it(w, 'rh'), p = it(w, 'pw'); r.turn(-60); r.hop(); p.goTo(r.x - 2.3 * (w.portrait ? .75 : 1), r.z + .2, 1.6, () => p.hop()); w.puff(r, 'heart', 24); tune(w, [62, 66, 69, 74], .2); }, pause: 1.4 },
  5: { hit(w, i) { snd(w, 'clunk'); }, done(w) { cheer(w); const a = it(w, 'pwyll'), b = it(w, 'rhi'); w.after(1.4, () => { a.look(b.x, b.z); b.look(a.x, a.z); a.pose('hug'); b.pose('hug'); w.puff(b, 'heart', 24); }); tune(w, [62, 66, 69, 74, 69, 66, 62], .22); }, pause: 1.6 }
};

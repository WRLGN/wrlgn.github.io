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
  1: { hit(w, i) { it(w, 'gate').shake(); }, done(w) { snd(w, 'door'); const d = w.add({ who: 'door', at: [1.7, .9], r: -70, s: .1 }); d.size(1, .5); d.look(-2.2, .9); it(w, 'lugh').hop(); }, pause: 1.6 },
  2: { hit(w, i) { it(w, 'door').shake(); }, done(w) { it(w, 'lugh').pose('up').hop(2); const d = it(w, 'door'); w.after(.7, () => d.mood('oh').hop(2)); } },
  3: { hit(w, i) { snd(w, 'clunk'); if (i % 2) it(w, 'nuada').hop(); }, done(w) { it(w, 'nuada').mood('smile').pose('up').hop(2); it(w, 'door').mood('oh').pose('up').hop(); snd(w, 'crowd'); } },
  4: { start(w) { it(w, 'ogma').pose('up'); }, prog(w, p, i, q = 0) { const s = it(w, 'stone'); s.y0 ??= s.g.position.y; s.g.position.y = s.y0 + .35 * p + .25 * q; it(w, 'lugh').pose(q > .3 ? 'up' : 'push'); }, hit(w, i) { snd(w, 'bump'); it(w, 'lugh').shake(); },
    done(w) { const s = it(w, 'stone'), h = it(w, 'hall'); it(w, 'lugh').pose('up'); snd(w, 'whoosh'); s.flyTo(h.x - .3, 1.6, h.z + .6, 1.1, () => { s.show(false); w.puff(h, 'dust', 30); snd(w, 'bump'); h.shake(); cheer(w); it(w, 'ogma').mood('oh'); }); }, pause: 2.2 },
  5: { start(w) { tune(w, [62, 66, 69, 74, 69, 66, 62], .3); }, hit(w, i) { tune(w, [62, 66, 69].map(m => m + i * 2), .14); }, done(w) { const l = it(w, 'lugh'); l.look(0, 6); l.hold('harpc', '#a8683a'); cheer(w, folk(w).filter(t => t !== l)); tune(w, [62, 66, 69, 74, 78, 81], .2); }, pause: 1.6 }
};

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
  1: { start(w) { w.after(1, () => snd(w, 'bird')); }, hit(w, i) { snd(w, i === 2 ? 'bird' : 'clunk'); if (i === 2) it(w, 'branwen').mood('smile').hop(); }, done(w) { it(w, 'branwen').mood('smile'); snd(w, 'bird'); } },
  2: { start(w) { it(w, 'branwen').pose('point'); }, hit(w, i, t) { const b = it(w, 'branwen'), x0 = t.g.position; snd(w, 'bird'); const T = [[.55, 1.0], [-.2, .95], [b.x + .62, 1.35]][i]; t.flyTo(T[0] * (i < 2 && w.portrait ? .6 : 1), T[1], i < 2 ? x0.z : b.z + .35, .45); }, done(w) { it(w, 'branwen').mood('smile').hop(); w.after(.6, () => { it(w, 'sb').hop(3); snd(w, 'bird'); }); } },
  3: { start(w) { snd(w, 'bird'); }, hit(w, i) { snd(w, 'bird'); it(w, 'sb').hop(2); it(w, 'branwen').mood('smile').hop(); }, done(w) { it(w, 'branwen').pose('up'); it(w, 'sb').hop(4); } },
  4: { start(w) { snd(w, 'flap'); }, hit(w, i) { if (i % 3 === 1) snd(w, 'bird'); if (i === 5) w.time('gold'); }, done(w) { snd(w, 'flap'); snd(w, 'bird'); } },
  5: { start(w) { snd(w, 'bird'); }, rub(w) { if (Math.random() < .08) { snd(w, 'bird'); w.puff(it(w, 'sb'), 'white', 4); } }, done(w) { const b = it(w, 'bran'), s = it(w, 'sb'); s.become('starling'); snd(w, 'bird'); b.hold('scroll').mood('oh'); w.after(6, () => { b.hold(null); b.mood('smile'); b.pose('push'); snd(w, 'steps'); s.show(false); b.goTo(b.x + (w.portrait ? 1.2 : 2.2), 3.4, 1.3, () => snd(w, 'splash')); }); }, pause: 1.3 }
};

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
  1: { hit(w, i) { snd(w, 'leaf'); }, done(w) { ['o1', 'o2', 'o3'].forEach(k => w.puff(it(w, k), 'leaf', 24)); it(w, 'gwyd').pose('up'); } },
  2: { rub(w, t) { if (Math.random() < .15) { snd(w, 'leaf'); w.puff(t, 'gold', 3); } }, hit(w, i, t) { t.hop(); }, done(w) { it(w, 'math_').pose('up').hop(); it(w, 'gwyd').hop(2); } },
  3: { start(w) { snd(w, 'water'); }, hit(w, i) { snd(w, 'leaf'); it(w, i % 2 ? 'gwyd' : 'math_').hop(); } },
  4: { hit(w, i) { snd(w, 'leaf'); }, done(w) { it(w, 'math_').pose('up'); it(w, 'gwyd').pose('up'); snd(w, 'light'); const F = w.things.filter(t => /^q\d/.test(t.id || '') || /flower|meadow/.test(t.o.m || '')); F.forEach((t, i) => { t.glow('#fff1c4', 1); w.after(.9 + i * .03, () => { w.puff(t, i % 2 ? 'gold' : 'white', 10); t.show(false); }); }); w.after(1.2, () => { const b = w.add({ id: 'lady', who: 'blod', at: [0, -.4], s: .1 }); b.sleep(true); b.size(1.05, .7); w.after(4.5, () => { b.sleep(false); b.mood('smile').hop(); snd(w, 'light'); }); }); }, pause: 2.4 },
  5: { start(w) { snd(w, 'bird'); }, hit(w, i) { it(w, ['llew', 'math_', 'gwyd', 'llew'][i % 4]).pose('up').hop(); }, done(w) { const b = it(w, 'blod'); b.pose('hail').hop(2); w.puff(b, 'heart', 30); snd(w, 'bird'); folk(w).forEach((t, i) => t !== b && w.after(i * .1, () => t.hop(2))); } }
};

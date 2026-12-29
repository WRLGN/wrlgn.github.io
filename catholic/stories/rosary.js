// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { hit(w, i) { ring(w, 67 + i * 2); }, done(w) { cheer(w); } },
  2: { start(w) { it(w, 'mary').mood('oh'); it(w, 'gabriel').pose('hail'); }, hit(w, i) { ring(w, 72 + i * 4); }, done(w) { it(w, 'mary').mood('smile').pose('pray'); w.puff(it(w, 'lt'), 'gold', 40); snd(w, 'light'); } },
  3: { done(w) { ['mary', 'eliz'].forEach(k => it(w, k).mood('smile').pose('hug').hop(2)); w.puff(it(w, 'eliz'), 'heart', 40); } },
  4: { hit(w, i) { ring(w, 72 + [0, 2, 4, 7, 9, 12][i % 6]); }, done(w) { it(w, 'bb').glow('#ffe6b0', .5); w.puff(it(w, 'mg'), 'gold', 40); chime(w, [79, 76, 72, 76, 79], .3); } },
  5: { hit(w, i) { ring(w, 60 + [0, 2, 4, 5, 7, 9, 11, 12, 14, 16][i % 10]); }, done(w) { ['gran', 'girl'].forEach(k => it(w, k).mood('smile').pose('hug')); w.puff(it(w, 'cr'), 'petal', 60); } }
};

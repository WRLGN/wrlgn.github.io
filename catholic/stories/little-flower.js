// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { hit(w) { it(w, 'therese').hop(); }, done(w) { const t = it(w, 'therese'); t.hold('basket').mood('smile').hop(3); it(w, 'bk').show(false); it(w, 'celine').mood('oh'); it(w, 'leonie').mood('oh'); } },
  2: { done(w) { it(w, 'therese').pose('up').mood('smile').hop(2); } },
  3: { start(w) { const s = it(w, 'nunt'); s.mood('sad'); }, prog(w, p) { it(w, 'nunt').g.position.y = .5 + 1.9 * p; it(w, 'lf').g.position.y = .02 + 1.9 * p; }, hit(w) { it(w, 'nunt').mood('smile').pose('up'); snd(w, 'rise'); }, done(w) { w.puff(it(w, 'lf'), 'gold', 40); snd(w, 'light'); } },
  4: { start(w) { const t = it(w, 'nunt'); w.after(.8, () => { snd(w, 'splash'); w.puff(t, 'water', 30); t.mood('oh').shake(); }); }, hit(w) { it(w, 'nuns').hop(); w.puff(it(w, 'nunt'), 'water', 14); snd(w, 'splash'); }, done(w) { it(w, 'nunt').mood('smile').pose('hug').hop(2); it(w, 'nuns').mood('smile'); w.puff(it(w, 'nunt'), 'heart', 24); } },
  5: { done(w) { const k = it(w, 'kidt'); k.hold('rosecut').hop(3); w.puff(k, 'petal', 50); } }
};

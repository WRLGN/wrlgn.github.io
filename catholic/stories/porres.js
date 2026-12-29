// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { hit(w) { snd(w, 'leaf'); }, done(w) { const s = it(w, 'sick'); it(w, 'porres').hold('bowl'); w.puff(it(w, 'mb'), 'leaf', 20); w.after(.8, () => { s.mood('smile').pose('up').hop(2); }); } },
  2: { rub(w) { if (Math.random() < .06) it(w, 'porres').hop(); }, done(w) { snd(w, 'mouse'); it(w, 'porres').mood('oh'); const m = w.add({ m: 'mouse', at: [6, 1.6], s: 1.4 }); m.goTo(.8, 1.4, 4); } },
  3: { done(w) { it(w, 'porres').hold('mouse').mood('smile').hop(); snd(w, 'mouse'); } },
  4: { done(w) { it(w, 'porres').pose('up').hop(2); ['m1', 'm2', 'm3', 'm4'].forEach((k, i) => w.after(i * .15, () => it(w, k).hop(3))); } },
  5: { hit(w, i, t) { snd(w, t.id === 'dg' ? 'dog' : t.id === 'ct' ? 'cat' : 'mouse'); }, done(w) { const b = it(w, 'bw'); w.puff(b, 'heart', 40); it(w, 'porres').mood('smile').pose('up').hop(2); ['dg', 'ct', 'ms'].forEach(k => it(w, k).hop(2)); } }
};

// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { hit(w) { snd(w, 'leaf'); }, done(w) { cheer(w); } },
  2: { hit(w, i) { if (i === 0) snd(w, 'cow'); }, done(w) { snd(w, 'cow'); } },
  3: { hit(w, i, t) { t.hold(i % 2 ? 'torchlit' : 'candle'); t.glow('#ffb45a', .4); }, done(w) { w.time('dusk'); chime(w); }, pause: 1.4 },
  4: { hit(w, i) { snd(w, 'cow'); }, done(w) { chime(w, [72, 74, 76, 79, 76, 74, 72], .22); cheer(w); } },
  5: { done(w) { const m = it(w, 'mg'), b = w.add({ m: 'babya', at: [0, 0], fix: true, s: .95 }); b.g.position.set(m.x, m.g.position.y + .95, m.z + .1); b.glow('#ffe6b0', .5); b.pop(); w.puff(m, 'gold', 40); snd(w, 'light'); it(w, 'francis').mood('smile'); it(w, 'john').mood('oh'); chime(w, [79, 76, 72, 76, 79], .35); }, pause: 2.6 }
};

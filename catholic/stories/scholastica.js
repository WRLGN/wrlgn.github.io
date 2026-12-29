// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { hit(w) { snd(w, 'steps'); }, done(w) { it(w, 'bene').mood('smile').pose('hug').hop(2); it(w, 'schola').pose('hug'); w.puff(it(w, 'schola'), 'heart', 20); } },
  2: { hit(w, i) { it(w, i % 2 ? 'schola' : 'bene').hop(); }, done(w) { snd(w, 'munch'); folk(w).forEach(t => t.mood('smile')); w.time('dusk'); } },
  3: { start(w) { it(w, 'bene').pose('point'); }, done(w) { snd(w, 'thunder'); it(w, 'bene').mood('oh').hop(2); it(w, 'schola').mood('smile'); }, pause: 1.6 },
  4: { hit(w, i) { if (i === 0) { w.time('storm'); snd(w, 'thunder'); } if (i === 3) snd(w, 'thunder'); snd(w, 'pour'); }, done(w) { snd(w, 'thunder'); } },
  5: { done(w) { ['schola', 'bene'].forEach(k => it(w, k).mood('smile').pose('hug')); w.after(3.4, () => { const d = w.add({ m: 'bird1', at: [-1, .4], y: 1.4, s: 1.2, fly: 1, fix: true, glow: '#fff6d8' }); snd(w, 'dove'); w.time('dawn'); d.flyTo(1.5, 7, -2, 4); it(w, 'bene').pose('wave'); }); }, pause: 5 }
};

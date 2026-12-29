// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { hit(w, i) { const b = it(w, 'bl'); swing(w, b); ring(w, i % 2 ? 60 : 64); }, done(w) { chime(w, [72, 67, 69, 64, 72, 67], .25); cheer(w); } },
  2: { start(w) { snd(w, 'water'); }, hit(w, i) { it(w, 'big').pose('one').mood('smile'); ring(w, [79, 72, 74, 76][i]); }, done(w) { it(w, 'big').pose('pray').hop(); } },
  3: { done(w) { cheer(w); } },
  4: { hit(w) { snd(w, 'steps'); }, done(w) { const p = it(w, 'priest'); p.mood('smile').pose('pray'); ['k1', 'k2'].forEach(k => { const t = it(w, k); t.hold(null); t.pose('pray'); }); it(w, 'al').glow('#ffe9b0', .35); ring(w, 84, .8); ring(w, 84, 1.1); ring(w, 84, 1.4); }, pause: 2.2 },
  5: { done(w) { chime(w, [72, 67, 69, 64, 72, 67], .25); } }
};

// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { done(w) { cheer(w, [it(w, 'k1'), it(w, 'k2')]); chime(w); } },
  2: { done(w) { chime(w, [79, 76, 72, 76, 79], .25); it(w, 'priest').mood('smile').hop(2); it(w, 'bb').glow('#ffe6b0', .5); } },
  3: { hit(w, i, t) { if (i === 0) { const b = it(w, 'bc'), f = w.add({ m: 'flame', at: [0, 0], fix: true, s: .7, idle: 'flicker' }); f.g.position.set(b.x, b.g.position.y + 2.42 * b.s, b.z); f.glow('#ffb45a', 1.6); snd(w, 'fire'); } else { t.hold('candle').mood('smile'); t.glow('#ffb45a', .3); } }, done(w) { w.time('gold'); chime(w, [72, 67, 69, 64, 72, 67, 72, 76, 79], .2); w.after(.5, () => cheer(w)); }, pause: 1.6 },
  4: { hit(w, i) { if (i % 3 === 0) snd(w, 'wind'); }, done(w) { w.puff(it(w, 'girlr'), '#e2323a', 60); it(w, 'girlr').hop(3); } },
  5: { done(w) { it(w, 'priest').pose('up').mood('smile').hop(2); chime(w); } }
};

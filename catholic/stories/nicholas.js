// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { hit(w) { snd(w, 'clunk'); }, done(w) { it(w, 'nich').hold('bag').mood('smile').hop(); } },
  2: { hit(w, i) { if (i === 2) { it(w, 'ct').hop(); snd(w, 'cat'); } }, done(w) { it(w, 'nich').pose('up'); } },
  3: { hit(w, i) { snd(w, 'clunk'); it(w, 'win').glow('#ffd98a', 1.3); }, done(w) { ['d1', 'd2', 'd3'].forEach((k, i) => w.after(.3 + i * .25, () => { const x = [.9, 2.2, 3.6][i], t = w.add({ who: k, at: [x, 1.5] }); t.pop(); t.hold('goldbag').mood('smile').hop(2); })); snd(w, 'crowd'); it(w, 'nich').goTo(-6.4, 1.4, 2.4); }, pause: 2 },
  4: { hit(w, i, t) { if (i === 0) snd(w, 'cat'); if (i === 1) snd(w, 'mouse'); }, done(w) { it(w, 'father').mood('smile').pose('hug').hop(2); w.things.filter(t => t.id === 'nf').forEach(t => t.mood('oh')); } },
  5: { done(w) { it(w, 'nich').wear('o_halo').hop(2); cheer(w, ['d1', 'd2', 'd3', 'father'].map(k => it(w, k))); chime(w); }, pause: 1.5 }
};

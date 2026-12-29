// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { done(w) { snd(w, 'clunk'); it(w, 'dr').shake(); folk(w).forEach(t => t.pose('pray')); } },
  2: { hit(w, i) { it(w, 'c' + (i % 4 + 1)).hop(); }, done(w) { folk(w).forEach(t => t.mood('oh')); } },
  3: { hit(w) { const s = it(w, 'sv'); for (let i = 0; i < 4; i++) w.after(i * .12, () => { const p = w.add({ m: 'smokepuff', c: '#55555f', at: [0, 0], fix: true, s: .3 }); p.g.position.set(s.x, 4.2, s.z); p.size(.9, 1.2); p.flyTo(s.x + (i - 1.5) * .8, 5.6, s.z, 1.8, () => p.show(false)); }); }, done(w) { ['c1', 'c2'].forEach(k => it(w, k).mood('sad')); } },
  4: { hit(w, i, t) { ring(w, [60, 64, 67, 72, 76][i % 5]); t.size(1.15, .5); it(w, 'p' + (i + 1)).pose('up').hop(2); }, done(w) { chime(w, [60, 55, 57, 52, 60, 64, 67, 72], .2); cheer(w); }, pause: 1.6 },
  5: { done(w) { const p = it(w, 'pope'); w.puff(p, 'gold', 30); w.after(.6, () => { p.flyTo(0, 1.98, -2.3, .9, () => p.pose('wave').mood('smile')); }); chime(w, [72, 67, 69, 64, 72, 67], .22); w.after(1.6, () => cheer(w, [it(w, 'p1'), it(w, 'p2')])); }, pause: 3 }
};

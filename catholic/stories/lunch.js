// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { rub(w) { if (Math.random() < .12) snd(w, 'plop'); }, done(w) { it(w, 'habak').hold('bowl').mood('smile').hop(2); } },
  2: { start(w) { snd(w, 'light'); it(w, 'habak').mood('oh'); }, prog(w, p) { const h = it(w, 'habak'), a = it(w, 'angel'); h.g.position.y = 1.5 * p; a.g.position.y = 1.5 + 1.5 * p; }, done(w) { snd(w, 'whoosh'); ['habak', 'angel'].forEach(k => { const t = it(w, k); t.flyTo(t.x + 7, t.g.position.y + 2.5, t.z - 1, 1.6); }); ['f1', 'f2'].forEach(k => it(w, k).mood('oh').pose('up').hop(2)); }, pause: 1.6 },
  3: { start(w, g) { snd(w, 'whoosh'); g.an = w.add({ who: 'angel', at: [0, 0], fix: true, y: 0, r: 60 }); }, tick(w, t, g) { const h = it(w, 'habakfly'); if (h && g.an) { g.an.g.position.set(h.x - .15, h.g.position.y + 1.45 + .06 * Math.sin(t * 3), h.z - .35); } } },
  4: { hit(w) { snd(w, 'snore'); }, done(w) { const d = it(w, 'daniel'), y = 3.4, h = w.add({ who: 'habakfly', at: [1.5, -1.2], y, fix: true }), a = w.add({ who: 'angel', at: [1.4, -1.6], y: y + 1.2, fix: true }); snd(w, 'whoosh'); h.flyTo(1.3, .9, -1, 1.2, () => { h.hold(null); d.hold('bowl').mood('smile').hop(2); }); a.flyTo(1.2, 2.3, -1.4, 1.2); }, pause: 2.4 },
  5: { start(w) { it(w, 'king').mood('oh'); }, prog(w, p) { it(w, 'daniel').g.position.y = 1.1 * p; }, done(w) { const d = it(w, 'daniel'); d.flyTo(-.6, 0, -1.3, 1, () => { d.pose('up'); cheer(w); }); snd(w, 'purr'); }, pause: 2 }
};

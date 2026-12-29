// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { hit(w, i) { it(w, ['sis', 'jeanne', 'berna'][i % 3]).hop(); }, done(w) { const b = it(w, 'berna'); w.after(.4, () => { snd(w, 'splash'); it(w, 'sis').goTo(-3, 5, 2.4); it(w, 'jeanne').goTo(3, 5, 2.4); b.pose('wave'); }); } },
  2: { start(w) { snd(w, 'wind'); w.after(1.8, () => snd(w, 'wind')); }, prog(w, p) { it(w, 'berna').pose('pray'); if (p > .5 && !w._seen) { w._seen = 1; ['ry', 'ladyl'].forEach(k => { it(w, k).show(true); it(w, k).pop(); }); snd(w, 'light'); w.time('gold'); } }, done(w) { ['ry', 'ladyl'].forEach(k => it(w, k).show(true)); w.puff(it(w, 'ry'), 'gold', 40); }, pause: 2 },
  3: { rub(w) { if (Math.random() < .1) snd(w, 'plop'); it(w, 'berna').pose('push'); }, done(w) { const m = it(w, 'md'); m.show(false); const s = w.add({ id: 'sp', m: 'spring', at: [0, 1.5], s: 1.5 }); s.pop(); w.puff(s, 'water', 50); snd(w, 'pour'); it(w, 'berna').mood('smile').pose('up').hop(2); ['p1', 'p2'].forEach(k => it(w, k).mood('oh').pose('up').hop(2)); }, pause: 1.6 },
  4: { hit(w, i) { if (i === 2) w.time('night'); }, done(w) { w.puff(it(w, 'ry'), 'gold', 40); it(w, 'berna').hop(); chime(w, [79, 76, 72], .4); } },
  5: { start(w) { snd(w, 'water'); }, hit(w, i, t) { t.hold('jug'); }, done(w) { cheer(w); chime(w); } }
};

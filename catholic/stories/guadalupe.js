// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { start(w) { snd(w, 'bird'); }, hit(w, i) { snd(w, 'bird'); it(w, 'b' + (i % 3 + 1)).hop(); }, done(w) { it(w, 'juan').mood('oh'); snd(w, 'light'); w.time('gold'); } },
  2: { start(w) { snd(w, 'light'); it(w, 'juan').mood('oh'); }, hit(w, i) { w.puff(it(w, 'ry'), 'gold', 30); ring(w, 76 + i * 3); if (i === 1) w.time('gold'); }, done(w) { it(w, 'juan').mood('smile').pose('pray'); w.things.filter(t => /^np/.test(t.id || '')).forEach(t => t.glow('#ffd873', .4)); }, pause: 1.6 },
  3: { hit(w) { it(w, 'dr').shake(); }, done(w) { snd(w, 'door'); const b = w.add({ who: 'bish', at: [1.8, .4], r: -40 }); b.pop(); it(w, 'juan').pose('hail'); w.after(.8, () => b.pose('point')); }, pause: 1.6 },
  4: { hit(w) { it(w, 'juan').pose('hug'); snd(w, 'leaf'); }, done(w) { const j = it(w, 'juan'); j.pose('hug').mood('smile').hop(2); w.puff(j, 'petal', 40); } },
  5: { start(w) { it(w, 'juan').pose('hug'); it(w, 'bish').mood('stern'); }, hit(w) { it(w, 'juan').shake(); }, done(w) { const j = it(w, 'juan'); j.pose('up').mood('smile'); const p = w.add({ m: 'tilmapic', at: [0, 0], fix: true, s: .84 }); p.g.position.set(j.x, .02, j.z + .45); p.glow('#ffd873', .25); p.pop(); snd(w, 'light'); for (let i = 0; i < 12; i++) { const a = (i / 11 - .5) * 2, r = w.add({ m: 'rosecut', at: [0, 0], fix: true, s: 1.1 }); r.g.position.set(j.x + a * .4, 1.5, j.z + .8); r.flyTo(j.x + a * (w.portrait ? 2 : 2.6), .05, j.z + 1.4 + .8 * Math.sin(i * 2.3), .8 + .05 * i); } w.puff(j, 'petal', 60); ['bish', 'fri', 'fri2'].forEach((k, i) => w.after(.6 + .2 * i, () => it(w, k).mood('oh').pose('pray').hop())); chime(w); }, pause: 3 }
};

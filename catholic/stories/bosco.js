// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { hit(w) { it(w, 'jug').hop(); }, done(w) { cheer(w); } },
  2: { start(w) { it(w, 'john').pose('hug'); }, hit(w, i) { const j = it(w, 'john'); j.pose(i % 2 ? 'up' : 'hug'); if (i === 2) [1, 2, 3, 4].forEach(k => it(w, 'k' + k).mood('oh')); }, done(w) { it(w, 'john').pose('up').hop(2); cheer(w); }, pause: 1.4 },
  3: { start(w) { snd(w, 'wolf'); }, hit(w) { snd(w, 'sheep'); it(w, 'john').mood('oh').hop(); }, done(w) { w.time('dawn'); snd(w, 'sheep'); it(w, 'john').mood('smile').pose('up'); w.things.filter(t => /^a\d/.test(t.id || '')).forEach(t => t.hop(3)); } },
  4: { done(w) { cheer(w); chime(w); } },
  5: { done(w) { cheer(w); [60, 64, 67, 72, 67, 72].forEach((m, i) => w.after(i * .2, () => snd(w, 'note', ['horn', m]))); const d = it(w, 'don'); ['#e2473f', '#3f7fd0', '#ffc93c'].forEach((c, i) => { const b = w.add({ m: 'ball', c, s: .6, at: [0, 0], fix: true }); w.tw(6, u => { const a = u * 30 + i * 2.1; b.g.position.set(d.x + .55 * Math.cos(a), 2.3 + .45 * Math.sin(a), d.z + .4); }); }); }, pause: 2 }
};

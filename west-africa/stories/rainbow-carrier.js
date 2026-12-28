// Special moments for the West African stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const D = Math.PI / 180, it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x), K = w => w.portrait ? .6 : 1;
const folk = w => w.things.filter(t => t.cast);
const drum = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['drum', m])), beat = (w, L = [60, 60, 67, 60, 67], g = .17) => L.forEach((m, i) => drum(w, m, i * g));
const pluck = (w, L, g = .16) => L.forEach((m, i) => w.after(i * g, () => snd(w, 'note', ['harp', m])));
const cheer = (w, who) => { snd(w, 'crowd'); beat(w); (who || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const clouds = w => w.things.filter(t => /^c\d$/.test(t.id || ''));
// swap one thing for another in the same place, in a puff
const swap = (w, a, o, puff = 'white', n = 18) => { const p = a.g.position; w.puff(a, puff, n); a.show(false); const t = w.add({ at: [0, 0], fix: true, y: p.y, ...o }); t.g.position.copy(p); t.face = a.face; t.pop(); return t; };
const rain = (w, n = 26) => { for (let i = 0; i < n; i++) w.after(i * .09, () => { const t = w.add({ m: 'raindrop1', at: [0, 0], fix: true, s: .8 }), x = (Math.random() * 10 - 5) * K(w), z = Math.random() * 4 - 1.5; t.g.position.set(x, 5.5, z); t.flyTo(x, 0, z, .7, () => { w.puff(t, 'water', 3); t.show(false); }); }); };
export default {
  1: { start(w) { w.snd.around(0, .7, 0); }, hit(w, i) { it(w, 'titi').hop(); if (i === 2) w.time('day'); }, done(w) { w.snd.around(0, 0, .6); w.time('day'); const r = w.add({ m: 'bigrainbow', at: [0, -5], fix: true, y: -6, s: w.portrait ? .8 : 1.15 }); r.rise(-.2, 1.6); snd(w, 'light'); it(w, 'titi').mood('smile').pose('up').hop(3); }, pause: 2 },
  2: { hit(w, i, t) { const o = w.add({ m: 'fullwater', at: [0, 0], fix: true, s: .3 }); o.g.position.set(t.x, 1.18, t.z); o.pop(); it(w, 'titi').hop(); }, done(w) { it(w, 'titi').pose('up').hop(2); it(w, 'rb').hop(2); } },
  3: { hit(w, i) { if (i === 4) snd(w, 'bird'); if (i === 5) w.time('gold'); }, done(w) { it(w, 'rb').hop(3); snd(w, 'light'); } },
  4: { hit(w, i) { it(w, 'shan').mood('smile').hop(); snd(w, 'splash'); }, done(w) { it(w, 'shan').pose('up').hop(2); beat(w); } },
  5: { start(w) { w.after(.2, () => snd(w, 'thunder')); }, hit(w, i) { if (i) snd(w, 'thunder'); it(w, 'shan').hop(2); ['c1', 'c2'].forEach(k => it(w, k).hop()); }, done(w) { snd(w, 'thunder'); beat(w, [60, 60, 67, 60, 67, 67, 60, 67]); w.snd.around(0, .6, 0); rain(w, 30); it(w, 'shan').mood('smile').pose('up').hop(2); }, pause: 2.6 }
};

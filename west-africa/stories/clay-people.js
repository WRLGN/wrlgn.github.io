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
  1: { hit(w, i) { it(w, i % 2 ? 'ade' : 'obat').hop(); }, done(w) { it(w, 'ade').pose('up').mood('smile').hop(2); } },
  2: { prog(w, p, i, q = 0) { const t = it(w, 'k' + (i + 1)); if (t) t.k = 1 + .5 * q; }, hit(w, i, t) { if (t.made) return; t.made = 1; snd(w, 'grow'); swap(w, t, { who: ['ca', 'cb', 'cc', 'cd'][i], sleep: true }, 'dust', 26); it(w, 'ade').hop(); }, done(w) { [1, 2, 3, 4].forEach(k => { const t = it(w, 'k' + k); if (!t.made) { t.made = 1; swap(w, t, { who: ['ca', 'cb', 'cc', 'cd'][k - 1], sleep: true }, 'dust', 20); } }); it(w, 'ade').pose('up').hop(2); } },
  3: { hit(w) { it(w, 'ade').hop(); }, done(w) { it(w, 'p').hop(2); it(w, 'ade').mood('smile').pose('up').hop(3); snd(w, 'giggle'); } },
  4: { hit(w, i, t) { if (t.live) return; t.live = swap(w, t, { who: 'l' + 'abcd'[i] }, 'white', 34); t.live.mood('smile').hop(2); snd(w, 'light'); }, done(w) { ['ca', 'cb', 'cc', 'cd'].forEach((k, i) => { const t = it(w, k); if (!t.live) w.after(.4 * i, () => { t.live = swap(w, t, { who: 'l' + 'abcd'[i] }, 'white', 30); t.live.mood('smile').hop(2); }); }); w.time('dawn'); it(w, 'ade').pose('up').hop(3); w.after(1.4, () => snd(w, 'giggle')); }, pause: 1.8 },
  5: { hit(w, i) { if (i < 4) snd(w, 'giggle'); }, done(w) { cheer(w, ['lb', 'la', 'le', 'lc', 'ld', 'ade'].map(k => it(w, k))); it(w, 'obat').mood('smile').hop(); }, pause: 1.4 }
};

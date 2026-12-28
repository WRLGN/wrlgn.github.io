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
  1: { hit(w, i, t) { ['kid1a', 'kid2a', 'kid3a'].forEach(k => { const c = it(w, k); c.look(t.x, t.z); }); it(w, ['kid1a', 'kid1a', 'kid2a', 'kid2a', 'kid3a', 'kid3a'][i]).hop(2); if (i % 2) snd(w, 'giggle'); }, done(w) { folk(w).forEach(t => t.turn(0).hop(2)); } },
  2: { start(w) { beat(w, [60, 60, 60], .4); }, hit(w, i) { clouds(w).forEach((c, k) => { c.shake(); c.rise(2.75 + .25 * (k % 2) + .7 * (i + 1), .8); }); it(w, 'granny').mood('oh').hop(); snd(w, 'rise'); }, done(w) { clouds(w).forEach((c, k) => w.after(2.2, () => c.rise(9 + .3 * k, 2.4))); w.after(2.2, () => snd(w, 'whoosh')); folk(w).forEach(t => t.mood('oh').pose('up')); }, pause: 2.4 },
  3: { hit(w, i) { snd(w, 'munch'); it(w, ['ak4', 'kid1a', 'granny', 'kid2a', 'ak5'][i])?.mood('smile').hop(); }, done(w) { folk(w).forEach(t => t.hop()); w.after(1.6, () => it(w, 'granny').pose('one').hop(2)); } },
  4: { hit(w, i) { drum(w, 60 + i * 2); it(w, i % 2 ? 'kid3a' : 'granny').hop(); }, done(w) { it(w, 'granny').pose('up'); } },
  5: { hit(w, i) { [2, 3, 4, 5, 6].forEach(k => it(w, 's' + k).shake()); const s = it(w, 's1'), x = .22 * (i + 1) * K(w); s.g.position.x = s.x0 = x; it(w, 'granny').hop(); },
    done(w) { const s = it(w, 's1'); s.flyTo(2 * K(w), 0, 2.3, .4); [2, 3, 4, 5, 6].forEach((k, i) => { const t = it(w, 's' + k); w.after(.35 + i * .13, () => t.flyTo([-1.5, 1.2, -.7, .5, -.1][i] * K(w), 0, [1.1, .9, 2, 1.5, .2][i], .6, () => { snd(w, 'clunk'); drum(w, 60 + i * 3); w.puff(t, 'dust', 14); })); }); folk(w).forEach(t => t.mood('oh')); w.after(2, () => { snd(w, 'giggle'); cheer(w); }); clouds(w).forEach(c => w.after(2.4, () => c.rise(8.2, 2))); }, pause: 2.2 }
};

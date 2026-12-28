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
  1: { hit(w, i) { it(w, 'oran').hop(); }, done(w) { const b = it(w, 'bn'), k = K(w); b.show(false); w.puff(b, 'gold', 30); const c = w.add({ m: 'wacock', at: [0, 0], fix: true, s: 1.1, c: '#c9502f' }); c.g.position.set(b.x, .3, b.z); c.pop(); c.hop(3); snd(w, 'rooster'); [['landpatch', -.9, .35], ['ironbar', 1.1, .9]].forEach(([m, x, s]) => { const t = w.add({ m, at: [0, 0], fix: true, s }); t.g.position.set(b.x + x * k, .32, b.z + .25); t.pop(); }); it(w, 'oran').mood('smile').pose('up').hop(2); }, pause: 1.6 },
  2: { hit(w) { snd(w, 'splash'); it(w, 'oran').hop(); }, done(w) { const c = it(w, 'ck'); snd(w, 'flap'); c.flyTo(1.7 * K(w), .12, .5 * (w.portrait ? 1.35 : 1), .9, () => { c.hop(3); snd(w, 'rooster'); }); }, pause: 1.6 },
  3: { hit(w, i) { const l = it(w, 'ln'), c = it(w, 'ck'), s = 2.2 + (w.portrait ? .5 : .8) * (i + 1), o = it(w, 'oran'), f = it(w, 'rf'); l.size(s, .5); l.rise(.34 - .19 * s, .5); c.turn([40, -40, 90, -90, 20, -60, 60, 0][i % 8]); w.puff(c, 'dust', 26); if (i === 3) { o.flyTo(-2.7 * K(w), .3, .1, .7); w.after(.3, () => f.show(false)); o.mood('smile').hop(); } }, done(w) { const c = it(w, 'ck'); c.turn(0).hop(3); snd(w, 'rooster'); it(w, 'oran').mood('smile').pose('up').hop(2); }, pause: 1.4 },
  4: { hit(w, i, t) { w.puff(t, 'leaf', 20); it(w, 'ck').hop(); }, done(w) { snd(w, 'bird'); it(w, 'oran').pose('up').hop(2); } },
  5: { hit(w, i) { snd(w, 'clunk'); it(w, 'ck').hop(); }, done(w) { const L = ['yo2', 'yo1', 'titi', 'yo4', 'yo3']; L.forEach((q, i) => w.after(.25 * i, () => { const p = w.add({ who: q, at: [[-3.6, 1.3], [-1.9, 1.7], [1.5, 2], [3, 1.6], [4.6, 1.2]][i] }); p.pop(); p.pose('wave').mood('smile'); })); w.after(1.5, () => cheer(w)); snd(w, 'rooster'); }, pause: 2 }
};

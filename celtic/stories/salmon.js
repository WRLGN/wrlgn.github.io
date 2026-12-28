// Special moments for the Celtic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const D = Math.PI / 180, it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const harp = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['harp', m]));
const tune = (w, L, gap = .28) => L.forEach((m, i) => harp(w, m, i * gap));
const cheer = (w, who) => { snd(w, 'crowd'); (who || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
// swap one thing for another in the same place, in a puff
const swap = (w, a, o, puff = 'white', n = 18) => { const p = a.g.position; w.puff(a, puff, n); a.show(false); const t = w.add({ at: [0, 0], fix: true, y: p.y, ...o }); t.g.position.copy(p); t.face = a.face; t.pop(); return t; };
// a child becomes a swan, and settles on the water
const lake = (w, t, i) => { const s = swap(w, t, { m: 'lirswan', s: [1.35, 1.2, 1.05, 1][i] }); s.flyTo(s.x, -.28 - .42 * [1.35, 1.2, 1.05, 1][i], 2 * (w.portrait ? 1.35 : 1), .8, () => snd(w, 'splash')); return s; };
export default {
  1: { hit(w, i) { snd(w, 'plop'); snd(w, 'munch'); const f = it(w, 'fish'); f.size(1.5 + .05 * (i + 1), .2); }, done(w) { const f = it(w, 'fish'); f.glow('#ffe28a', .85).hop(3); snd(w, 'light'); } },
  2: { hit(w, i) { it(w, i % 2 ? 'finn' : 'poet').hop(); snd(w, 'splash'); }, done(w) { const p = it(w, 'poet'); p.hold('wisesalmon').pose('hold').mood('smile').hop(3); it(w, 'finn').pose('up').hop(2); snd(w, 'splash'); } },
  3: { prog(w, p) { it(w, 'fish').b.rotation.z = p * Math.PI * 4; }, hit(w) { it(w, 'finn').hop(); snd(w, 'fire'); }, done(w) { const f = it(w, 'fish'); f.b.rotation.z = 0; f.glow('#ffb45a', .85); it(w, 'finn').mood('oh'); snd(w, 'plop'); } },
  4: { rub(w) { if (Math.random() < .1) snd(w, 'water'); }, done(w) { const f = it(w, 'finn'), t = it(w, 'th'); t.flyTo(f.x + .3, 1.2, f.z + .4, .8, () => { t.show(false); f.mood('smile').glow('#ffe28a', .85).pose('one').hop(3); w.puff(f, 'gold', 40); snd(w, 'light'); }); w.time('gold'); }, pause: 1.7 },
  5: { hit(w, i) { snd(w, ['bird', 'splash', 'steps', 'purr', 'deer'][i]); it(w, 'finn').pose('one'); }, done(w) { it(w, 'finn').pose('up').glow('#ffe28a', .85).hop(3); it(w, 'poet').hop(2); } }
};

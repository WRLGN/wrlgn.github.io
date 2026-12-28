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
  1: { hit(w, i, t) { const l = it(w, 'lir'); l.goTo(t.x + (t.x > 0 ? -.7 : .7), t.z - .35, 6, () => { l.look(t.x, t.z); l.pose('hug'); }); t.mood('smile').pose('hug'); }, done(w) { folk(w).forEach((t, i) => w.after(i * .12, () => t.pose('up').hop(2))); } },
  2: { hit(w, i, t) { if (t.swan) return; t.swan = lake(w, t, i); snd(w, 'goose'); snd(w, 'whoosh'); }, done(w) { ['fin', 'aod', 'fia', 'con'].forEach((k, i) => { const t = it(w, k); if (!t.swan) t.swan = lake(w, t, i); w.after(.4 + i * .15, () => t.swan.hop(2)); }); it(w, 'aoife').mood('oh').pose('sad'); w.after(.9, () => tune(w, [69, 72, 76, 74], .3)); }, pause: 1.6 },
  3: { start(w) { folk(w).forEach(t => t.mood('sad')); snd(w, 'goose'); }, hit(w, i) { if (i === 0) snd(w, 'bird'); folk(w).forEach((t, k) => w.after(k * .15, () => i < 2 ? t.mood('smile').hop() : (t.pose('rest'), t.sleep(true)))); if (i === 2) snd(w, 'snore'); } },
  4: { start(w) { snd(w, 'wind'); w.after(1.2, () => snd(w, 'thunder')); }, hit(w, i, t) { snd(w, i < 3 ? 'goose' : 'splash'); }, done(w) { const f = it(w, 'f'); ['a', 'i', 'o'].forEach((k, i) => { const t = it(w, k), a = [150, 30, -90][i] * D; t.goTo(f.x + .75 * Math.cos(a), f.z + .55 * Math.sin(a), 2.2, () => t.sleep(true)); }); f.glow('#fff1c4', .85); w.after(1.2, () => w.time('night')); }, pause: 2 },
  5: { start(w) { snd(w, 'bell'); w.after(1, () => snd(w, 'bell')); }, hit(w, i) { snd(w, 'bell'); it(w, 'monk').hop(); },
    done(w) { const L = ['f', 'a', 'i', 'o'], P = ['fino', 'aodo', 'fiao', 'cono'], k = w.portrait ? .6 : 1; w.time('gold'); snd(w, 'light'); L.forEach((q, i) => w.after(.3 + i * .3, () => { const s = it(w, q); s.goTo((-1.9 + i * 1.15) * k, .9, 5, () => { w.puff(s, 'white', 30); s.show(false); const o = w.add({ who: P[i], at: [0, 0], fix: true, y: 0 }); const z = .9; o.g.position.set((-1.9 + i * 1.15) * k, w.h((-1.9 + i * 1.15) * k, z), z); o.pop(); o.turn(0).mood('smile'); w.after(7, () => o.sleep(true)); }); })); it(w, 'monk').pose('wave'); }, pause: 3.4 }
};

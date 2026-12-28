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
  1: { rub(w) { if (Math.random() < .12) snd(w, 'plop'); if (Math.random() < .3) it(w, 'gwion').pose(Math.random() < .5 ? 'push' : 'hold'); }, done(w) { it(w, 'gwion').pose('up').hop(2); w.puff(it(w, 'pot'), 'purple', 30); snd(w, 'plop'); } },
  2: { start(w) { snd(w, 'plop'); }, hit(w, i) { snd(w, 'plop'); it(w, 'gwion').mood('oh').shake(); }, done(w) { const g = it(w, 'gwion'); g.pose('one').glow('#ffe28a', .85); snd(w, 'light'); w.after(2.2, () => { const c = w.add({ who: 'cerid', at: [-4.6, -1], r: 50, pose: 'up' }); c.mood('stern').hop(); w.puff(c, 'purple', 20); }); }, pause: 1.4 },
  3: { hit(w, i) { const a = it(w, 'me'), b = it(w, 'she'), S = [['wisesalmon', 1.2, 'otter', 1.4, .5, undefined, 'splash'], ['starling', .8, 'falconfly', .75, 1.3, 1.6, 'flap'], ['grainseed', 1.6, 'hen', 1.2, .05, undefined, 'bird'], null][i]; if (!S) { a.show(false); w.puff(it(w, 'gh'), 'gold', 24); return; } a.become(S[0], S[0] === 'grainseed' ? '#f0c45a' : undefined).size(S[1], .2); b.become(S[2]).size(S[3], .2); a.o.y = S[4]; b.o.y = S[5]; w.puff(a, 'white', 22); w.puff(b, 'purple', 22); snd(w, S[6]); if (i === 0) w.after(.5, () => snd(w, 'otter')); }, done(w) { snd(w, 'leaf'); const h = it(w, 'she'); h.hop(3); } },
  4: { hit(w, i, t) { const h = it(w, 'hen'); snd(w, 'clunk'); h.look(t.x, t.z); h.hop(); }, done(w) { const h = it(w, 'hen'), g = it(w, 'g3'); g.flyTo(h.x, 1, h.z + .5, .5, () => { g.show(false); snd(w, 'munch'); h.hop(2); }); ['g1', 'g2', 'g4', 'g5', 'g6'].forEach(k => it(w, k).glow(null)); w.after(4.2, () => { h.show(false); w.puff(h, 'purple', 40); snd(w, 'light'); const c = w.add({ who: 'cerid', at: [0, -.4] }); c.mood('smile').hold('babybag'); c.glow('#ffe28a', .85); }); }, pause: 1.4 },
  5: { hit(w, i) { snd(w, 'splash'); it(w, 'elphin').hop(); }, done(w) { const b = it(w, 'bag'), e = it(w, 'elphin'); b.become('babybag').size(1.5, .4); b.glow('#ffe28a', .85); w.puff(b, 'gold', 40); snd(w, 'light'); e.mood('smile'); e.goTo(b.x - 1.1, b.z - .1, 3, () => { b.show(false); e.look(0, 6); e.hold('babybag').glow('#ffe28a', .85).hop(2); }); }, pause: 2 }
};

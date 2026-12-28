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
  1: { start(w) { snd(w, 'bird'); }, hit(w, i, t) { t.size(1.5 * (1 - .13 * (i + 1)), .25); it(w, 'bb').hop(); it(w, 'bb').look(t.x, t.z); }, done(w) { const a = it(w, 'an'); a.become('hazelnut').size(1.6, .3); w.puff(a, 'dust', 16); snd(w, 'bird'); it(w, 'bb').hop(3); } },
  2: { start(w) { snd(w, 'deer'); }, prog(w, p) { const t = it(w, 'tr'); t.s = .35 + 2.1 * p; }, hit(w, i) { snd(w, 'grow'); }, done(w) { const t = it(w, 'tr'); w.after(1, () => { w.puff(t, 'leaf', 50); snd(w, 'bump'); t.become('oakstump').size(1.7, .3); it(w, 'stag').hop(2); snd(w, 'deer'); }); }, pause: 1.8 },
  3: { start(w) { snd(w, 'owl'); }, hit(w, i) { snd(w, ['leaf', 'rabbit', 'leaf', 'owl', 'mouse'][i]); }, done(w) { snd(w, 'owl'); } },
  4: { start(w) { snd(w, 'flap'); }, hit(w, i) { if (i % 3 === 1) snd(w, 'flap'); if (i === 4) w.time('night'); } },
  5: { tick(w) { const s = it(w, 'sm'); ['gwr2', 'kai2'].forEach((k, i) => { const p = it(w, k); if (!p || !s || p.off) return; const d = i ? -.42 : .28; p.g.position.set(s.x + Math.sin(s.face) * d, s.g.position.y + .78, s.z + Math.cos(s.face) * d); p.face = s.face; p.tx = null; }); }, start(w) { snd(w, 'splash'); }, hit(w, i) { snd(w, 'splash'); },
    done(w) { const m = it(w, 'mabon'), o = it(w, 'modron'); w.puff(it(w, 'tw'), 'dust', 24); snd(w, 'door'); w.after(.8, () => { m.show(true).pop(); m.pose('up').hop(3); snd(w, 'light'); }); w.after(2, () => { o.show(true).pop(); o.go(2.6, -.8, 3, () => { o.look(m.x, m.z); m.look(o.x, o.z); o.pose('hug'); m.pose('hug'); w.puff(o, 'heart', 20); }); }); it(w, 'gwr2').pose('up'); it(w, 'kai2').pose('up'); w.time('dawn'); }, pause: 2.8 }
};

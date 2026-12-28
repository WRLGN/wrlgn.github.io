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
  1: { hit(w, i) { if (i === 0) snd(w, 'band', 2); if (i === 2) snd(w, 'note', ['horn', 64]); if (i === 3) { snd(w, 'note', ['drum', 60]); w.after(.2, () => snd(w, 'note', ['drum', 68])); } const d = it(w, 'dagda'); d.shake(); }, done(w) { it(w, 'dagda').mood('sad').pose('sad'); } },
  2: { start(w) { snd(w, 'owl'); }, hit(w, i) { if (i === 2) { snd(w, 'owl'); it(w, 'ow').hop(); } }, done(w) { it(w, 'dagda').mood('smile'); w.after(.5, () => tune(w, [57, 60, 64], .3)); } },
  3: { prog(w, p) { const h = it(w, 'hp'); if (Math.random() < .12) harp(w, 60 + [0, 2, 3, 7, 9][Math.random() * 5 | 0]); h.shake(); }, hit(w, i) { const f = it(w, ['foma', 'fomb', 'fomd'][i]); f?.mood('oh').hop(); },
    done(w) { const h = it(w, 'hp'), d = it(w, 'dagda'); snd(w, 'whoosh'); h.flyTo(d.x + .5, 1.2, d.z + .4, 1.1, () => { h.show(false); d.hold('harpc', '#b5743a').mood('smile').hop(2); w.puff(d, 'gold', 26); tune(w, [62, 65, 69, 74], .13); it(w, 'lugh').pose('up').hop(); it(w, 'ogma').pose('up').hop(2); }); }, pause: 2 },
  4: { hit(w, i) { const F = folk(w).filter(t => t.id !== 'dagda'), little = false; F.forEach((t, k) => w.after(k * .1, () => { if (i === 0) { t.mood('sad').pose('sad').shake(); w.puff(t, 'water', 8); } else if (i === 1) { t.mood('smile').pose('up').hop(4); } else { t.pose('rest').sleep(true); } })); if (i === 1) snd(w, 'crowd'); if (i === 2) snd(w, 'snore'); },
    done(w) { const d = it(w, 'dagda'); w.after(1, () => { snd(w, 'steps'); d.goTo(d.x - 7, 3.2, 2); }); w.after(2.4, () => snd(w, 'snore')); }, pause: 2.4 },
  5: { start(w) { snd(w, 'cow'); }, hit(w, i) { snd(w, 'cow'); }, done(w) { const d = it(w, 'dagda'); d.pose('hold').hop(2); snd(w, 'cow'); tune(w, [62, 66, 69, 74, 71, 69, 66, 62], .3); }, pause: 1.4 }
};

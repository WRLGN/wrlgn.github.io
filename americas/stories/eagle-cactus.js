export default {
  1: { done(w) { ['ld', 'm1', 'k1', 'm4', 'k2'].forEach((k, i) => w.after(i * .12, () => w.get(k).hop(2))); w.get('ld').pose('point'); } },
  2: { done(w) { const e = w.get('e2'); [0, 1, 3, 4].forEach(i => w.get('e' + i).show(false)); e.show(true); e.pop(); e.size(1.35, .5); e.glow('#ffe08a', 1.2); w.puff(e, 'gold', 30); w.snd.play('flap'); w.time('dawn'); }, pause: 1.5 },
  3: { start(w) { const b = w.get('boat'); [['ld', -.5, .72], ['k1', .5, .5]].forEach(([k, z, s]) => { const t = w.get(k); b.b.add(t.g); t.g.position.set(0, .3, z); t.s = s; t.o.live = 1; }); }, hit(w) { w.get('k1').hop(); } },
  5: { done(w) { ['ld', 'k1'].forEach(k => w.get(k).hop(3)); w.snd.play('crowd'); } }
};

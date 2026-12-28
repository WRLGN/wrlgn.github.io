export default {
  1: { done(w) { const a = w.get('s8').mid(), b = w.get('s0').mid(), l = w.line(a, b); l.material.opacity = 0; w.tw(.5, u => { l.material.opacity = .8 * u; }); w.get('builder').hop(3).pose('up'); }, pause: 1.3 },
  2: { hit(w, i, t, act) { this.act = act; }, done(w) { const a = this.act, x = a.tops[a.tops.length - 1].x, d = w.add({ m: 'nonadome', at: [0, 0], fix: true, y: 0, s: .72 }); d.g.position.set(x, a.y + 3, a.base.z); w.frame({ w: 13, h: 11, y: 3.6, el: .2 }); w.tw(.6, u => { d.g.position.y = a.y + 3 * (1 - u * u); }, () => { d.pop(); w.snd.play('clunk'); w.puff(d, 'gold', 26); ['builder', 'k1'].forEach(k => w.get(k).hop(3)); }); }, pause: 1.6 },
  3: { hit(w, i, t) { const f = w.add({ m: ['flowerp', 'flowerw', 'flowerb', 'flowerp', 'flowerw'][i], at: [t.at[0] + .9, t.at[1] + .5], s: 1.1 }); f.pop(); } },
  4: { done(w) { for (let i = 0; i < 5; i++) w.get('g' + i).pose('up').hop(2); } },
  5: { done(w) { ['v0', 'v1', 'v2', 'v3'].forEach((k, i) => w.after(i * .12, () => { w.get(k).pose('up').hop(2); w.puff(w.get(k), 'heart', 10); })); } }
};

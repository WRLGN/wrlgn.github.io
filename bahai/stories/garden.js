export default {
  2: { hit(w, i, t) { t.hop(); }, done(w) { ['gardener', 'gardener2'].forEach(k => w.get(k).hop(2)); } },
  3: { hit(w, i) { const p = w.get('pile'); p.size(.5 + .2 * (i + 1), .4); }, prog(w, p) { w.get('pile').size(.5 + 1.35 * p, .4); }, done(w) { w.time('day'); ['gardener', 'gardener2'].forEach(k => w.get(k).pose('up').hop(2)); } },
  4: { done(w) { ['g1', 'g2', 'g3', 'g4'].forEach((k, i) => { const t = w.get(k); t.show(true); t.hold('rosecut'); w.after(i * .15, () => t.hop(2)); }); }, pause: 1.3 },
  5: { done(w) { ['n0', 'n1', 'n2', 'n3'].forEach((k, i) => { w.after(i * .15, () => { w.get(k).hop(2); w.puff(w.get(k), 'heart', 10); }); }); ['kid1', 'kid2'].forEach(k => w.get(k).pose('up')); } }
};

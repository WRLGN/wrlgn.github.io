// The sea opens while the child holds, and stays open for the walk across.
export default {
  3: { start(w) { this.set = w.parted(2.7); this.set(.02); }, prog(w, p) { this.set(.02 + .98 * p); }, done(w) { w.time('dawn'); ['moses', 'f1', 'f2', 'f3'].forEach(k => w.get(k).pose('up').hop(2)); }, pause: 1.6 },
  4: { start(w) { w.parted(2.7)(1); }, hit(w, i, t) { t.goTo(t.x * .7, -3.4 - .5 * (i % 3)); } },
  5: { done(w) { ['miriam', 'moses', 'd1', 'd2', 'd3'].forEach((k, i) => w.after(i * .12, () => w.get(k).hop(3))); } }
};

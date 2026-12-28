export default {
  1: { hit(w, i) { w.get('fl').size(.55 + .13 * (i + 1), .4); } },
  3: { hit(w) { w.get('baker').pose('up').hop(); } },
  4: { hit(w, i, t, a) { w.get('k' + Math.min(2, a.count - 1)).hop(2); }, done(w) { ['k0', 'k1', 'k2'].forEach((k, i) => w.after(i * .15, () => w.get(k).hop(2))); } },
  5: { done(w) { w.get('fl').size(.7, 1.2); } }
};

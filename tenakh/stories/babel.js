export default {
  2: { hit(w) { ['a', 'b', 'c', 'd'].forEach(k => w.get(k).hop()); } },
  3: { start(w) { ['r1', 'g1', 'b1', 'y1'].forEach((k, i) => w.get(k).mood('oh')); }, hit(w, i, t) { t.mood('smile').pose('wave'); const k = t.o.key + '1'; w.get(k).mood('smile').hop(2); w.puff(w.get(k), 'heart', 12); } }
};
